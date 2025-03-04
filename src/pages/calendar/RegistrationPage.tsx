import React from 'react';
import RegistrationForm from '../../components/forms/RegistrationForm';

const RegistrationPage: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Registration Form</h1>
        <p className="text-sm text-gray-600">Create a new registration entry</p>
      </div>
      <RegistrationForm />
    </div>
  );
};

export default RegistrationPage; 