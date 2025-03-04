import React from 'react';
import { Form, Input, Button, Select, DatePicker, Upload, Radio, Space } from 'antd';

const { Item } = Form;

const MacApplication: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log('Form values:', values);
  };

  const handleVerify = () => {
    console.log('Verifying mobile number...');
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-6">Add MAC Application</h1>
        
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            id: 'FA03DE1EDC41'
          }}
        >
          <div className="mb-6">
            <h2 className="text-lg font-medium mb-4">Applicant's Information</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="ID"
                name="id"
              >
                <Input disabled />
              </Item>

              <Item
                label="Applicant's First Name"
                name="firstName"
                required
              >
                <Input />
              </Item>

              <Item
                label="Applicant's Middle Name"
                name="middleName"
              >
                <Input />
              </Item>

              <Item
                label="Applicant's Last Name"
                name="lastName"
                required
              >
                <Input />
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Aadhar Number"
                name="aadharNumber"
                required
              >
                <Input />
              </Item>

              <Item
                label="House No"
                name="houseNo"
              >
                <Input />
              </Item>

              <Item
                label="Road Name"
                name="roadName"
              >
                <Input />
              </Item>

              <Item
                label="Area Name"
                name="areaName"
              >
                <Input />
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Select District"
                name="district"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">District 1</Select.Option>
                  <Select.Option value="2">District 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Select Taluka"
                name="taluka"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Taluka 1</Select.Option>
                  <Select.Option value="2">Taluka 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="City"
                name="city"
              >
                <Input />
              </Item>

              <Item
                label="Select Constituency"
                name="constituency"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Constituency 1</Select.Option>
                  <Select.Option value="2">Constituency 2</Select.Option>
                </Select>
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Pin-Code"
                name="pinCode"
                required
              >
                <Input />
              </Item>

              <Item label="Mobile Number" required className="flex-grow">
                <Space>
                  <Item
                    name="mobileNumber"
                    noStyle
                  >
                    <Input />
                  </Item>
                  <Button type="primary" onClick={handleVerify}>
                    Verify
                  </Button>
                </Space>
              </Item>

              <Item
                label="Relation with Patient"
                name="relationWithPatient"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="self">Self</Select.Option>
                  <Select.Option value="parent">Parent</Select.Option>
                  <Select.Option value="child">Child</Select.Option>
                </Select>
              </Item>

              <Item
                label="Email ID"
                name="emailId"
                required
              >
                <Input />
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Reference Details</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Select Reference"
                name="reference"
              >
                <Space direction="vertical" style={{ width: '100%' }}>
                  <Select placeholder="Select one">
                    <Select.Option value="1">Reference 1</Select.Option>
                    <Select.Option value="2">Reference 2</Select.Option>
                  </Select>
                  <Button type="link" className="p-0">Create new reference</Button>
                </Space>
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Patient Details</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Patient Name"
                name="patientName"
                required
              >
                <Input />
              </Item>

              <Item
                label="Patient DOB"
                name="patientDob"
                required
              >
                <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Aadhar Number"
                name="patientAadhar"
                required
              >
                <Input />
              </Item>

              <Item
                label="Gender"
                name="gender"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="male">Male</Select.Option>
                  <Select.Option value="female">Female</Select.Option>
                  <Select.Option value="other">Other</Select.Option>
                </Select>
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="House No"
                name="patientHouseNo"
              >
                <Input />
              </Item>

              <Item
                label="Road Name"
                name="patientRoadName"
              >
                <Input />
              </Item>

              <Item
                label="Area Name"
                name="patientAreaName"
              >
                <Input />
              </Item>

              <Item
                label="City"
                name="patientCity"
              >
                <Input />
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Patient Phone Number"
                name="patientPhone"
              >
                <Input />
              </Item>

              <Item
                label="Patient District"
                name="patientDistrict"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">District 1</Select.Option>
                  <Select.Option value="2">District 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Patient Taluka"
                name="patientTaluka"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Taluka 1</Select.Option>
                  <Select.Option value="2">Taluka 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Patient Constituency"
                name="patientConstituency"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Constituency 1</Select.Option>
                  <Select.Option value="2">Constituency 2</Select.Option>
                </Select>
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Medical Assistance Enquiry</h2>
            <div className="mb-4">
              <Item
                label="Type of Assistance"
                name="assistanceType"
                required
              >
                <Radio.Group>
                  <Radio value="diseases">Diseases</Radio>
                  <Radio value="accident">Accident</Radio>
                  <Radio value="equipment">Medical Equipment</Radio>
                </Radio.Group>
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Select Medical Service"
                name="medicalService"
                required
              >
                <Select placeholder="Select any one">
                  <Select.Option value="1">Service 1</Select.Option>
                  <Select.Option value="2">Service 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Hospital District"
                name="hospitalDistrict"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">District 1</Select.Option>
                  <Select.Option value="2">District 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Select Hospital"
                name="hospital"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Hospital 1</Select.Option>
                  <Select.Option value="2">Hospital 2</Select.Option>
                </Select>
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Hospital Address"
                name="hospitalAddress"
                required
              >
                <Input />
              </Item>

              <Item
                label="Estimated Expenses"
                name="estimatedExpenses"
                required
              >
                <Input />
              </Item>

              <Item
                label="Date of the Bill"
                name="billDate"
              >
                <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Duration of Treatment"
                name="treatmentDuration"
              >
                <Input addonAfter="days" />
              </Item>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Hospital Contact Number"
                name="hospitalContact"
                required
              >
                <Input />
              </Item>

              <Item
                label="Hospital Mail Id"
                name="hospitalEmail"
              >
                <Input />
              </Item>

              <Item
                label="Name of the Doctor"
                name="doctorName"
                required
              >
                <Input />
              </Item>

              <Item
                label="Admission Status"
                name="admissionStatus"
                required
              >
                <Radio.Group>
                  <Radio value="hospitalized">Hospitalized</Radio>
                  <Radio value="toBeAdmitted">To be Admitted</Radio>
                </Radio.Group>
              </Item>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-4">
              <Item
                label="Date of Admission"
                name="admissionDate"
              >
                <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Bed No"
                name="bedNo"
              >
                <Input />
              </Item>

              <Item
                label="Ward no"
                name="wardNo"
              >
                <Input />
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Document Details</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Select Beneficiary's Document Type"
                name="documentType"
                required
              >
                <Select placeholder="Income Certificate">
                  <Select.Option value="income">Income Certificate</Select.Option>
                  <Select.Option value="other">Other</Select.Option>
                </Select>
              </Item>

              <Item
                label="Income Certificate Number"
                name="incomeCertificateNumber"
              >
                <Input />
              </Item>

              <Item
                label="Select Document"
                name="document"
              >
                <Upload>
                  <Button>Choose file</Button>
                </Upload>
              </Item>

              <Item
                label="Health Insurance"
                name="healthInsurance"
                required
              >
                <Radio.Group>
                  <Radio value={true}>Yes</Radio>
                  <Radio value={false}>No</Radio>
                </Radio.Group>
              </Item>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-4">
              <Item
                label="Insurance Limit"
                name="insuranceLimit"
              >
                <Input />
              </Item>

              <Item
                label="Insurance Number"
                name="insuranceNumber"
              >
                <Input />
              </Item>

              <Item
                label="Insurance Name"
                name="insuranceName"
              >
                <Input />
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <Button type="primary" htmlType="submit">
              Add
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default MacApplication; 