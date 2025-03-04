import React from 'react';
import { Form, Checkbox } from 'antd';
import Button from '../../common/Button/Button';
import Input from '../../common/Input/Input';
import type { LoginCredentials } from '../../../types/auth.types';

const LoginForm: React.FC = () => {
  const [form] = Form.useForm<LoginCredentials>();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: LoginCredentials) => {
    try {
      setLoading(true);
      // TODO: Implement login logic using React Query mutation
      console.log('Success:', values);
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container max-w-md w-full mx-auto">
      <h2 className="text-2xl font-heading font-semibold mb-6">
        Hon. Deputy Chief Minister Office
      </h2>
      <p className="text-sm mb-8">Log in to your account.</p>

      <Form
        form={form}
        name="login"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        layout="vertical"
        className="text-white"
      >
        <Form.Item
          label="Username / Phone Number"
          name="username"
          rules={[
            { required: true, message: 'Please input your username!' },
            { min: 3, message: 'Username must be at least 3 characters!' }
          ]}
        >
          <Input 
            size="large"
            placeholder="Enter your username or phone number"
          />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: 'Please input your password!' },
            { min: 6, message: 'Password must be at least 6 characters!' }
          ]}
        >
          <Input.Password 
            size="large"
            placeholder="Enter your password"
            className="w-full rounded-md bg-white"
          />
        </Form.Item>

        <Form.Item>
          <div className="flex items-center justify-between">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox className="text-white">Remember me</Checkbox>
            </Form.Item>
            <Button 
              variant="outline" 
              className="p-0 border-none shadow-none hover:bg-transparent"
            >
              Forgot password?
            </Button>
          </div>
        </Form.Item>

        <Form.Item>
          <Button 
            variant="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="w-full"
          >
            Login
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default LoginForm; 