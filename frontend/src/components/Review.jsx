import { Button, message, Card } from "antd";
import API from "../api/api";

const Review = ({ prev, data }) => {

  const userId = localStorage.getItem("onboardingUserId");

  const submit = async () => {

    try {

      await API.post(`/submit/${userId}`);

      message.success("Subscription Completed 🎉");

      // clear session
      localStorage.removeItem("onboardingUserId");

      setTimeout(() => {
        window.location.href = "/";
      }, 2000);



    } catch (error) {

      message.error("Failed to complete subscription");

      console.error(error);

    }

  };

  return (
    <div className="max-w-lg mx-auto">

      <h2 className="text-xl font-bold mb-6 text-center">
        Review Your Details
      </h2>

      <Card className="shadow-sm">

        <div className="space-y-3">

          <p>
            <b>Name:</b>{" "}
            {data?.basicInfo?.fullName || "Not provided"}
          </p>

          <p>
            <b>Email:</b>{" "}
            {data?.basicInfo?.email || "Not provided"}
          </p>

          <p>
            <b>Age:</b>{" "}
            {data?.basicInfo?.age || "Not provided"}
          </p>

          <p>
            <b>Country:</b>{" "}
            {data?.basicInfo?.country || "Not provided"}
          </p>

          <p>
            <b>Conditions:</b>{" "}
            {data?.health?.conditions?.length
              ? data.health.conditions.join(", ")
              : "None"}
          </p>

          <p>
            <b>Selected Plan:</b>{" "}
            {data?.plan || "Not selected"}
          </p>

          {data?.health?.answers &&
            Object.entries(data.health.answers).map(([key, value]) => (
              <p key={key}>
                <b>{key} question:</b> {value}
              </p>
            ))}

        </div>

      </Card>

      <div className="flex justify-between mt-6">

        <Button onClick={prev}>
          Back
        </Button>

        <Button type="primary" onClick={submit}>
          Confirm & Subscribe
        </Button>

      </div>

    </div>
  );
};

export default Review;