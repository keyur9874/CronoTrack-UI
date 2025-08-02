import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Card, Form, Input, Button, Divider, message, Typography } from "antd";
import {
  GoogleOutlined,
  LinkedinOutlined,
  WindowsOutlined,
} from "@ant-design/icons";
import { Clock } from "lucide-react";

import { loginUser } from "../../store/slices/authSlice";
import type { AppDispatch } from "../../store";

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  //   const { error } = useAuth();

  const handleLogin = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      await dispatch(loginUser(values)).unwrap();
      message.success("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      message.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider: string) => {
    setLoading(true);
    try {
      // Mock social login - in production, integrate with real OAuth
      const email =
        provider === "google"
          ? "admin@company.com"
          : provider === "linkedin"
          ? "lead@company.com"
          : "user@company.com";

      await dispatch(loginUser({ email, password: "", provider })).unwrap();
      message.success(`${provider} login successful!`);
      navigate("/dashboard");
    } catch (err) {
      message.error(`${provider} login failed.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <Title level={2} className="!mb-0 !text-2xl text-gray-900">
                TimeTracker
              </Title>
              <Text className="text-gray-500">Project Management Suite</Text>
            </div>
          </div>
          <Text className="text-gray-600">
            Sign in to access your projects and manage timesheets
          </Text>
        </div>

        <Card className="shadow-lg border-0">
          <Form
            name="login"
            layout="vertical"
            onFinish={handleLogin}
            autoComplete="off"
            className="space-y-4"
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                size="large"
                placeholder="Enter your email"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Enter your password"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item className="mb-0">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={loading}
                className="w-full rounded-lg h-12 text-base font-medium"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <Divider className="my-6">
            <Text className="text-gray-400">or continue with</Text>
          </Divider>

          <div className="space-y-3">
            <Button
              size="large"
              className="w-full rounded-lg h-12 flex items-center justify-center space-x-2 border-gray-200 hover:border-blue-300 hover:text-blue-600"
              onClick={() => handleSocialLogin("google")}
              loading={loading}
            >
              <GoogleOutlined className="text-lg" />
              <span>Continue with Google</span>
            </Button>

            <Button
              size="large"
              className="w-full rounded-lg h-12 flex items-center justify-center space-x-2 border-gray-200 hover:border-blue-600 hover:text-blue-600"
              onClick={() => handleSocialLogin("linkedin")}
              loading={loading}
            >
              <LinkedinOutlined className="text-lg" />
              <span>Continue with LinkedIn</span>
            </Button>

            <Button
              size="large"
              className="w-full rounded-lg h-12 flex items-center justify-center space-x-2 border-gray-200 hover:border-blue-600 hover:text-blue-600"
              onClick={() => handleSocialLogin("microsoft")}
              loading={loading}
            >
              <WindowsOutlined className="h-4 w-4" />
              <span>Continue with Microsoft</span>
            </Button>
          </div>

          <div className="mt-6 text-center">
            <Text className="text-gray-500 text-sm">
              Demo credentials: admin@company.com, lead@company.com, or
              user@company.com
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
