import { Steps } from "antd";
import { useState,useEffect } from "react";
import Step1 from "../components/BasicInfo";
import Step2 from "../components/Health";
import Step3 from "../components/Plan";
import Step4 from "../components/Review";
import API from "../api/api";
const Onboarding = () => {

  const [step, setStep] = useState(0);
  const [userId, setUserId] = useState(null);
  const [data, setData] = useState({});

  useEffect(() => {

    const userId = localStorage.getItem("onboardingUserId");

    if (!userId) return;

    const resume = async () => {

      try {

        const res = await API.get(`/resume/${userId}`);

        setStep(res.data.currentStep);
        setData(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    resume();

  }, []);

const next = (backendStep) => {
  if (backendStep !== undefined) {
    setStep(backendStep);
  } else {
    setStep(step + 1);
  }
};
  const prev = () => setStep(step - 1);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-10 rounded-xl shadow-xl w-[700px]">

        <Steps
          current={step}
          items={[
            { title: "Basic Info" },
            { title: "Health Screening" },
            { title: "Plan" },
            { title: "Review" }
          ]}
        />

        <div className="mt-8">

          {step === 0 && (
            <Step1
              next={next}
              setData={setData}
            />
          )}

          {step === 1 && (
            <Step2
              next={next}
              prev={prev}
              setData={setData}
            />
          )}

          {step === 2 && (
            <Step3
              next={next}
              prev={prev}
              setData={setData}
            />
          )}

          {step === 3 && (
            <Step4
              prev={prev}
              data={data}
            />
          )}

        </div>

      </div>

    </div>
  );
};

export default Onboarding;