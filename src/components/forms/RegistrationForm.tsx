import React, { useState } from 'react';
import FormElement, { FormElementType, ValidationRule } from '../common/Form/FormElement';
import { Button, Card, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';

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
        placeholder: 'Select Office',
        options: [
          { label: 'Select Office', value: '' },
          { label: 'Office 1', value: 'office1' },
          { label: 'Office 2', value: 'office2' },
        ],
        className: 'col-span-1',
        rules: [{ required: true, message: 'Please select an office' }],
      },
      {
        type: 'select',
        label: 'District',
        name: 'district',
        value: formData.district,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          { label: 'District 1', value: 'district1' },
          { label: 'District 2', value: 'district2' },
        ],
        className: 'col-span-1',
        rules: [{ required: true, message: 'Please select a district' }],
      },
      {
        type: 'select',
        label: 'Select Taluka',
        name: 'taluka',
        value: formData.taluka,
        required: true,
        placeholder: 'Select one',
        options: [
          { label: 'Select one', value: '' },
          { label: 'Taluka 1', value: 'taluka1' },
          { label: 'Taluka 2', value: 'taluka2' },
        ],
        className: 'col-span-1',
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
    <div className="space-y-6">
      <Card className="shadow-sm">
        <h2 className="text-2xl font-semibold mb-6">Registration Data</h2>
        <form onSubmit={handleSubmit}>
          {formElements.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-4 gap-6 mb-6">
              {row.map((element) => (
                <FormElement
                  key={element.name}
                  {...element}
                  error={errors[element.name]}
                  onChange={(value) => handleInputChange(element.name, value)}
                  onButtonClick={element.name === 'mobileNo' ? handleVerify : undefined}
                />
              ))}
            </div>
          ))}
          <div className="flex justify-start mt-6">
            <Button type="primary" htmlType="submit" className="bg-[#6366F1] hover:bg-[#5558F0]">
              Add
            </Button>
          </div>
        </form>
      </Card>

      <Card className="shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Registration List</h3>
          <div className="space-x-2">
            <Button>CSV</Button>
            <Button>Excel</Button>
            <Button>Print</Button>
          </div>
        </div>
        <Table
          columns={columns}
          dataSource={registrations}
          rowKey="id"
          pagination={{
            total: registrations.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Showing 1 to 10 of ${total} entries`,
          }}
        />
      </Card>
    </div>
  );
};

export default RegistrationForm; 