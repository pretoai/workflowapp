import React, { useState } from 'react';
import FormElement, { FormElementType, ValidationRule } from '../common/Form/FormElement';
import { Button, Table, Select, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;

interface RegistrationFormData {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  address: string;
  office: string;
  district: string;
  taluka: string;
  villageName: string;
  constituency: string;
  pincode: string;
  dateOfBirth: string;
  mobileNo: string;
  whatsappNo: string;
  whatsAppAlternateNo: string;
  typeOfWork: string;
  emailId: string;
  documentType: string;
  document?: string;
}

interface FormElementConfig {
  type: FormElementType;
  label: string;
  name: keyof RegistrationFormData;
  value?: any;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  options?: { label: string; value: string }[];
  rules?: ValidationRule[];
  showVerifyButton?: boolean;
  buttonText?: string;
  onButtonClick?: () => void;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    id: '7CD87F19F145',
    firstName: '',
    middleName: '',
    lastName: '',
    address: '',
    office: '',
    district: '',
    taluka: '',
    villageName: '',
    constituency: '',
    pincode: '',
    dateOfBirth: '',
    mobileNo: '',
    whatsappNo: '',
    whatsAppAlternateNo: '',
    typeOfWork: '',
    emailId: '',
    documentType: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
  const [registrations, setRegistrations] = useState<RegistrationFormData[]>([]);

  const handleVerify = () => {
    // Handle mobile verification
    console.log('Verifying mobile:', formData.mobileNo);
  };

  const formElements: FormElementConfig[][] = [
    [
      {
        type: 'text',
        label: 'ID',
        name: 'id',
        value: formData.id,
        required: true,
        disabled: true,
        className: 'col-span-1',
      },
      {
        type: 'text',
        label: 'First Name',
        name: 'firstName',
        value: formData.firstName,
        required: true,
        className: 'col-span-1',
        rules: [
          { required: true, message: 'Please enter first name' },
          { pattern: /^[A-Za-z\s]+$/, message: 'Only letters allowed' }
        ],
      },
      {
        type: 'text',
        label: 'Middle Name',
        name: 'middleName',
        value: formData.middleName,
        className: 'col-span-1',
        rules: [
          { pattern: /^[A-Za-z\s]+$/, message: 'Only letters allowed' }
        ],
      },
      {
        type: 'text',
        label: 'Last Name',
        name: 'lastName',
        value: formData.lastName,
        required: true,
        className: 'col-span-1',
        rules: [
          { required: true, message: 'Please enter last name' },
          { pattern: /^[A-Za-z\s]+$/, message: 'Only letters allowed' }
        ],
      },
    ],
    [
      {
        type: 'text',
        label: 'Address',
        name: 'address',
        value: formData.address,
        required: true,
        className: 'col-span-1',
        rules: [
          { required: true, message: 'Please enter address' },
          { min: 5, message: 'Address must be at least 5 characters' }
        ],
      },
      {
        type: 'select',
        label: 'Hon. Deputy Chief Minister Office',
        name: 'office',
        value: formData.office,
        required: true,
        className: 'col-span-1',
        placeholder: 'Select Office',
        options: [
          { label: 'Mumbai Office', value: 'mumbai' },
          { label: 'Pune Office', value: 'pune' },
          { label: 'Nagpur Office', value: 'nagpur' },
          { label: 'Nashik Office', value: 'nashik' }
        ],
        rules: [{ required: true, message: 'Please select an office' }],
      },
      {
        type: 'select',
        label: 'District',
        name: 'district',
        value: formData.district,
        required: true,
        className: 'col-span-1',
        placeholder: 'Select District',
        options: [
          { label: 'Mumbai', value: 'mumbai' },
          { label: 'Pune', value: 'pune' },
          { label: 'Thane', value: 'thane' },
          { label: 'Nagpur', value: 'nagpur' },
          { label: 'Nashik', value: 'nashik' }
        ],
        rules: [{ required: true, message: 'Please select a district' }],
      },
      {
        type: 'select',
        label: 'Select Taluka',
        name: 'taluka',
        value: formData.taluka,
        required: true,
        className: 'col-span-1',
        placeholder: 'Select Taluka',
        options: [
          { label: 'Taluka 1', value: 'taluka1' },
          { label: 'Taluka 2', value: 'taluka2' },
          { label: 'Taluka 3', value: 'taluka3' },
          { label: 'Taluka 4', value: 'taluka4' }
        ],
        rules: [{ required: true, message: 'Please select a taluka' }],
      },
    ],
    [
      {
        type: 'text',
        label: 'Village Name',
        name: 'villageName',
        value: formData.villageName,
        required: true,
        className: 'col-span-1',
      },
      {
        type: 'select',
        label: 'Select Constituency',
        name: 'constituency',
        value: formData.constituency,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          // Add constituency options here
        ],
        className: 'col-span-1',
      },
      {
        type: 'text',
        label: 'Pincode',
        name: 'pincode',
        value: formData.pincode,
        required: true,
        className: 'col-span-1',
      },
      {
        type: 'date',
        label: 'Date of Birth',
        name: 'dateOfBirth',
        value: formData.dateOfBirth,
        required: true,
        placeholder: 'dd/mm/yyyy',
        className: 'col-span-1',
      },
    ],
    [
      {
        type: 'text',
        label: 'Mobile No',
        name: 'mobileNo',
        value: formData.mobileNo,
        required: true,
        className: 'col-span-1',
        buttonText: 'Verify',
        onButtonClick: handleVerify,
      },
      {
        type: 'select',
        label: 'Whatsapp Number (Same as Mobile No.)',
        name: 'whatsappNo',
        value: formData.whatsappNo,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          { label: 'Yes', value: 'yes' },
          { label: 'No', value: 'no' },
        ],
        className: 'col-span-1',
      },
      {
        type: 'text',
        label: 'WhatsApp No',
        name: 'whatsAppAlternateNo',
        value: formData.whatsAppAlternateNo,
        className: 'col-span-1',
      },
      {
        type: 'select',
        label: 'Type of Work',
        name: 'typeOfWork',
        value: formData.typeOfWork,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          { label: 'Visit', value: 'visit' },
          { label: 'Work', value: 'work' },
        ],
        className: 'col-span-1',
      },
    ],
    [
      {
        type: 'text',
        label: 'Email ID',
        name: 'emailId',
        value: formData.emailId,
        required: true,
        className: 'col-span-1',
        rules: [
          { required: true, message: 'Please enter email' },
          { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' }
        ],
      },
      {
        type: 'select',
        label: 'Document Type',
        name: 'documentType',
        value: formData.documentType,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          { label: 'Aadhar Card', value: 'aadhar' },
          { label: 'PAN Card', value: 'pan' },
          { label: 'Voter ID', value: 'voter' }
        ],
        className: 'col-span-1',
        rules: [{ required: true, message: 'Please select document type' }],
      },
      {
        type: 'file',
        label: 'Upload Document',
        name: 'document' as keyof RegistrationFormData,
        required: true,
        buttonText: 'Choose file',
        className: 'col-span-2',
        rules: [{ required: true, message: 'Please upload a document' }],
      },
    ],
  ];

  const handleInputChange = (name: keyof RegistrationFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof RegistrationFormData, string>> = {};
    let isValid = true;

    formElements.flat().forEach((element) => {
      if (element.rules) {
        const value = formData[element.name];
        for (const rule of element.rules) {
          if (rule.required && !value) {
            newErrors[element.name] = rule.message || 'This field is required';
            isValid = false;
            break;
          }
          if (rule.pattern && value && !rule.pattern.test(value)) {
            newErrors[element.name] = rule.message || 'Invalid format';
            isValid = false;
            break;
          }
          if (rule.min && value && value.length < rule.min) {
            newErrors[element.name] = rule.message || `Minimum ${rule.min} characters required`;
            isValid = false;
            break;
          }
          if (rule.max && value && value.length > rule.max) {
            newErrors[element.name] = rule.message || `Maximum ${rule.max} characters allowed`;
            isValid = false;
            break;
          }
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setRegistrations((prev) => [...prev, formData]);
      // Reset form after successful submission
      setFormData({
        ...formData,
        firstName: '',
        middleName: '',
        lastName: '',
        // ... reset other fields but keep the ID
      });
    }
  };

  const columns: ColumnsType<RegistrationFormData> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      sorter: true,
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      sorter: true,
    },
    {
      title: 'Mobile No',
      dataIndex: 'mobileNo',
      key: 'mobileNo',
    },
    {
      title: 'Email ID',
      dataIndex: 'emailId',
      key: 'emailId',
    },
    {
      title: 'Type of Work',
      dataIndex: 'typeOfWork',
      key: 'typeOfWork',
    },
  ];

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        {formElements.map((row, rowIndex) => (
          <div 
            key={rowIndex} 
            className="grid grid-cols-4 gap-6 mb-6"
            style={{ position: 'relative', zIndex: formElements.length - rowIndex }}
          >
            {row.map((element, elementIndex) => (
              <div 
                key={element.name}
                style={{ 
                  position: 'relative',
                  zIndex: row.length - elementIndex 
                }}
              >
                <FormElement
                  {...element}
                  error={errors[element.name]}
                  onChange={(value) => handleInputChange(element.name, value)}
                  onButtonClick={element.name === 'mobileNo' ? handleVerify : undefined}
                  showVerifyButton={element.name === 'mobileNo'}
                />
              </div>
            ))}
          </div>
        ))}
        <div className="mt-6">
          <Button 
            type="primary" 
            htmlType="submit" 
            className="bg-[#4F46E5] hover:bg-[#4338CA] h-8 px-4"
          >
            Add
          </Button>
        </div>
      </form>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <Title level={5} className="m-0">Registration Data</Title>
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <span className="mr-2">Show</span>
              <Select 
                defaultValue="10" 
                style={{ width: 70 }}
                options={[
                  { value: '10', label: '10' },
                  { value: '25', label: '25' },
                  { value: '50', label: '50' }
                ]}
              />
              <span className="ml-2">entries</span>
            </div>
            <div className="flex gap-2">
              <Button size="small">CSV</Button>
              <Button size="small">Excel</Button>
              <Button size="small">Print</Button>
            </div>
          </div>
        </div>
        <Table
          columns={columns}
          dataSource={registrations}
          rowKey="id"
          size="small"
          pagination={{
            total: registrations.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
          }}
          className="border border-gray-200"
        />
      </div>
    </div>
  );
};

export default RegistrationForm; 