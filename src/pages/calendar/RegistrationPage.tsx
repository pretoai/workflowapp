import React from 'react';
import { Typography } from 'antd';
import RegistrationForm from '../../components/forms/RegistrationForm';

const { Title } = Typography;

const RegistrationPage: React.FC = () => {
  return (
    <div className="p-4">
      <div className="mb-4">
        <Title level={2} className="text-xl font-semibold text-gray-800 m-0">
          Registration Data
        </Title>
      </div>
      <div className="bg-white rounded-lg p-4">
        <RegistrationForm />
      </div>
    </div>
  );
};

export default RegistrationPage; 