import { Form, Input, Button } from "antd";
import API from "../api/api";

const BasicInfo = ({ next, setData }) => {

//   const onFinish = async (values) => {

//     const res = await API.post("/addUser", values);

//     const userId = res.data.userId;
//     localStorage.setItem("onboardingUserId", userId);
//     setData(prev => ({ ...prev, basicInfo: values }));

//     next();
//   };

const onFinish = async (values) => {

  if (values.age < 18) {
    alert("Age cannot be less than 18");
    return;
  }

  try {

    const res = await API.post("/addUser", values);

    localStorage.setItem("onboardingUserId", res.data.userId);

    setData(prev => ({ ...prev, basicInfo: values }));

    next();

  } catch (error) {

    message.error("Something went wrong");

  }

};

  return (
    <Form layout="vertical" onFinish={onFinish}>

      <Form.Item label="Full Name" name="fullName" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Email" name="email" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Age" name="age" rules={[{ required: true }]}>
        <Input type="number" />
      </Form.Item>

      <Form.Item label="Country" name="country" rules={[{ required: true }]}>
        <Input />
      </Form.Item>

      <Button type="primary" htmlType="submit" className="w-full">
        Continue
      </Button>

    </Form>
  );
};

export default BasicInfo;