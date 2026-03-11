// import { Checkbox, Button, Radio } from "antd";
// import { useState } from "react";
// import API from "../api/api";

// const Health = ({ next, prev, setData }) => {

//   const [conditions, setConditions] = useState([]);
//   const [diabetesControl, setDiabetesControl] = useState("");
//   const [cardiacEvent, setCardiacEvent] = useState("");
//     const userId = localStorage.getItem("onboardingUserId");

//   const submit = async () => {

//     const payload = {
//         conditions
//         };

//         if (conditions.includes("diabetes")) {
//         payload.diabetesControl = diabetesControl;
//         }

//         if (conditions.includes("heartDisease")) {
//         payload.cardiacEventLast12Months = cardiacEvent;
//         }

//     const res = await API.post(`/userScreening/${userId}`, payload);

//     if (res.data.eligibility === "ineligible") {
//       alert("You are not eligible for subscription");
//       return;
//     }

//     setData(prev => ({
//       ...prev,
//       health: { conditions, diabetesControl, cardiacEvent }
//     }));

//     next();
//   };

//   return (
//     <div>

//       <h2 className="font-semibold text-lg mb-4">
//         Existing Conditions
//       </h2>

//       <Checkbox.Group
//         options={[
//           "diabetes",
//           "highBloodPressure",
//           "sleepApnea",
//           "heartDisease"
//         ]}
//         onChange={setConditions}
//       />

//       {conditions.includes("diabetes") && (
//         <div className="mt-6">

//           <p>Is diabetes under control?</p>

//           <Radio.Group onChange={(e)=>setDiabetesControl(e.target.value)}>
//             <Radio value="yes">Yes</Radio>
//             <Radio value="no">No</Radio>
//           </Radio.Group>

//         </div>
//       )}

//       {conditions.includes("heartDisease") && (
//         <div className="mt-6">

//           <p>Cardiac event in last 12 months?</p>

//           <Radio.Group onChange={(e)=>setCardiacEvent(e.target.value)}>
//             <Radio value="yes">Yes</Radio>
//             <Radio value="no">No</Radio>
//           </Radio.Group>

//         </div>
//       )}

//       <div className="flex justify-between mt-8">

//         <Button onClick={prev}>Back</Button>

//         <Button type="primary" onClick={submit}>
//           Continue
//         </Button>

//       </div>

//     </div>
//   );
// };

// export default Health;

import { Checkbox, Button, Radio, message } from "antd";
import { useState } from "react";
import API from "../api/api";

const Health = ({ next, prev, setData }) => {

  const [conditions, setConditions] = useState([]);
  const [answers, setAnswers] = useState({});

  const userId = localStorage.getItem("onboardingUserId");

  const questions = {
    diabetes: "Is your diabetes currently under medical control?",
    highBloodPressure: "Is your blood pressure currently under medical control?",
    sleepApnea: "Are you currently receiving treatment for sleep apnea?",
    heartDisease: "Have you had any cardiac events in the past 12 months?"
  };

  const handleConditionChange = (checkedValues) => {

    if (checkedValues.includes("none")) {
      setConditions(["none"]);
      setAnswers({});
      return;
    }

    const filtered = checkedValues.filter(v => v !== "none");
    setConditions(filtered);
  };

  const handleAnswer = (condition, value) => {
    setAnswers(prev => ({
      ...prev,
      [condition]: value
    }));
  };

//   const submit = async () => {

//     try {

//       // Validate all questions answered
//       for (let condition of conditions) {

//         if (condition !== "none" && !answers[condition]) {
//           message.error(`Please answer the ${condition} question`);
//           return;
//         }
//       }

//       const payload = {
//         conditions,
//         answers
//       };

//       const res = await API.post(`/userScreening/${userId}`, payload);

//       if (res.data.eligibility === "ineligible") {

//         message.error(res.data.reason);

//         localStorage.removeItem("onboardingUserId");

//         setTimeout(() => {
//           window.location.href = "/";
//         }, 2000);

//         return;
//       }

//       setData(prev => ({
//         ...prev,
//         health: { conditions, answers }
//       }));

//       next();

//     } catch (error) {
//       message.error("Something went wrong");
//       console.error(error);
//     }
//   };

const submit = async () => {

  try {

    // Validate answers
    for (let condition of conditions) {

      if (condition !== "none" && !answers[condition]) {
        message.error(`Please answer the ${condition} question`);
        return;
      }

    }

    const payload = {
      conditions,
      answers
    };

    const res = await API.post(`/userScreening/${userId}`, payload);

    if (res.data.eligibility === "ineligible") {
      message.error("You are not eligible for subscription");
      return;
    }

    setData(prev => ({
      ...prev,
      health: { conditions, answers }
    }));

    next(); // move to plan step

  } catch (error) {

    message.error("Something went wrong");
    console.log(error);

  }

};


  return (
    <div>

      <h2 className="font-semibold text-lg mb-4">
        Do you currently have any of the following conditions?
      </h2>

      <Checkbox.Group
        options={[
          { label: "Diabetes", value: "diabetes" },
          { label: "High Blood Pressure", value: "highBloodPressure" },
          { label: "Sleep Apnea", value: "sleepApnea" },
          { label: "Heart Disease", value: "heartDisease" },
          { label: "None of the above", value: "none" }
        ]}
        value={conditions}
        onChange={handleConditionChange}
      />

      {/* Dynamic Questions */}

      {conditions.map(condition => {

        if (condition === "none") return null;

        return (
          <div key={condition} className="mt-6">

            <p className="mb-2">
              {questions[condition]}
            </p>

            <Radio.Group
              value={answers[condition]}
              onChange={(e) =>
                handleAnswer(condition, e.target.value)
              }
            >
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>

          </div>
        );
      })}

      <div className="flex justify-between mt-8">

        <Button onClick={prev}>
          Back
        </Button>

        <Button type="primary" onClick={submit}>
          Continue
        </Button>

      </div>

    </div>
  );
};

export default Health;