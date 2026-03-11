import { Card, Button } from "antd";
import API from "../api/api";

const Plan = ({ next, prev, setData }) => {

     const userId = localStorage.getItem("onboardingUserId");

  const choosePlan = async (plan) => {

    await API.post(`/planSelection/${userId}`, {
      selectedPlan: plan
    });

    setData(prev => ({ ...prev, plan }));

    next();
  };

  return (

    <div className="grid grid-cols-3 gap-4">

      <Card hoverable>
        <h2 className="text-lg font-bold">Monthly</h2>
        <p>$20</p>
        <Button onClick={()=>choosePlan("monthly")}>
          Select
        </Button>
      </Card>

      <Card hoverable>
        <h2 className="text-lg font-bold">Quarterly</h2>
        <p>$50</p>
        <Button onClick={()=>choosePlan("quarterly")}>
          Select
        </Button>
      </Card>

      <Card hoverable>
        <h2 className="text-lg font-bold">Annual</h2>
        <p>$180</p>
        <Button onClick={()=>choosePlan("annual")}>
          Select
        </Button>
      </Card>

      {/* Back Button */}

      <div className="mt-6">
        <Button onClick={prev}>
          Back
        </Button>
      </div>

    </div>
  );
};

export default Plan;