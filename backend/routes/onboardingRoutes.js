const express = require("express");
const router = express.Router();
const User = require("../models/UserOnboarding");


// STEP 1 - Basic Information
router.post("/addUser", async (req, res) => {

  const { fullName, email, age, country } = req.body;

  if (!fullName || !email || !age || !country) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (age < 18) {
    return res.status(400).json({ message: "User must be 18+" });
  }

  const user = await User.create({
    fullName,
    email,
    age,
    country,
    currentStep: 2
  });

  res.json({
    message: "Step 1 completed",
    userId: user._id
  });
});



router.post("/userScreening/:id", async (req, res) => {

  try {

    const { conditions = [], answers = {} } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    let eligible = true;
    let reason = "";

    // Diabetes rule
    if (conditions.includes("diabetes") && answers.diabetes === "no") {
      eligible = false;
      reason = "Diabetes is not under medical control.";
    }

    // Heart disease rule
    if (conditions.includes("heartDisease") && answers.heartDisease === "yes") {
      eligible = false;
      reason = "Recent cardiac event detected.";
    }

    // Combination rule
    if (
      conditions.includes("diabetes") &&
      conditions.includes("highBloodPressure") &&
      conditions.includes("sleepApnea")
    ) {
      eligible = false;
      reason =
        "Combination of diabetes, high blood pressure and sleep apnea increases risk.";
    }

    user.conditions = conditions;
    user.answers = answers;

    if (!eligible) {

      user.eligibility = "ineligible";
      await user.save();

      return res.json({
        eligibility: "ineligible",
        reason
      });
    }

    user.eligibility = "eligible";
    user.currentStep = 3;

    await user.save();

    res.json({
      eligibility: "eligible",
      message: "Health screening completed"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server error"
    });

  }

});

// STEP 3 - Plan Selection
router.post("/planSelection/:id", async (req, res) => {

  const { selectedPlan } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.eligibility !== "eligible") {
    return res.status(400).json({
      message: "User not eligible for plan selection"
    });
  }

  user.selectedPlan = selectedPlan;
  user.currentStep = 4;

  await user.save();

  res.json({
    message: "Plan selected successfully"
  });

});


// STEP 4 - Review
router.get("/review/:id", async (req, res) => {

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    basicInfo: {
      fullName: user.fullName,
      email: user.email,
      age: user.age,
      country: user.country
    },

    // healthScreening: {
    //   conditions: user.conditions,
    //   diabetesControl: user.diabetesControl,
    //   cardiacEventLast12Months: user.cardiacEventLast12Months
    // },

    health: {
        conditions: user.conditions || [],
        answers: user.answers || {}
      },

    selectedPlan: user.selectedPlan
  });

});


// STEP 4 - Final Submit
router.post("/submit/:id", async (req, res) => {

  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.status = "completed";

  await user.save();

  res.json({
    message: "Subscription completed successfully"
  });

});

// RESUME USER ONBOARDING
router.get("/resume/:id", async (req, res) => {

  try {

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      currentStep: user.currentStep,
      basicInfo: {
        fullName: user.fullName,
        email: user.email,
        age: user.age,
        country: user.country
      },
      health: {
        conditions: user.conditions || [],
        answers: user.answers || {}
      },
      plan: user.selectedPlan || null
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server error"
    });

  }

});


module.exports = router;