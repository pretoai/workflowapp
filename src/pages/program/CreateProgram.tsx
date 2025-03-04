import React from 'react';
import { Form, Input, DatePicker, TimePicker, Select, Checkbox, Upload, Button, Space, Radio } from 'antd';
import { Editor } from '@tinymce/tinymce-react';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import { UploadOutlined } from '@ant-design/icons';

const { Item } = Form;

const CreateProgram: React.FC = () => {
  const [form] = Form.useForm();

  const handleEditorChange = (content: string, editor: any) => {
    form.setFieldsValue({ description: content });
  };

  const onFinish = (values: any) => {
    console.log('Form values:', values);
  };

  const handleTravelEntryChange = (e: CheckboxChangeEvent) => {
    console.log('Create Travel Entry Only:', e.target.checked);
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-6">Create New Program</h1>
        
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            uniqueId: '48185AE8604F',
            lastUpdatedOn: '2025-03-04 04:52:58'
          }}
        >
          <div className="mb-6">
            <Checkbox onChange={handleTravelEntryChange}>
              Create Travel Entry Only
            </Checkbox>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <Item
              label="Unique ID"
              name="uniqueId"
            >
              <Input disabled />
            </Item>

            <Item
              label="Last Updated On"
              name="lastUpdatedOn"
            >
              <Input disabled />
            </Item>

            <Item
              label="Program Conveyed By"
              name="programConveyedBy"
              required
            >
              <Select placeholder="Select one">
                <Select.Option value="1">Option 1</Select.Option>
                <Select.Option value="2">Option 2</Select.Option>
              </Select>
            </Item>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Purpose</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Request Start Date"
                name="requestStartDate"
                required
              >
                <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Request Start Time"
                name="requestStartTime"
                required
              >
                <TimePicker format="HH:mm" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Request End Date"
                name="requestEndDate"
                required
              >
                <DatePicker format="DD/MM/YYYY" placeholder="dd/mm/yyyy" style={{ width: '100%' }} />
              </Item>

              <Item
                label="Request End Time"
                name="requestEndTime"
                required
              >
                <TimePicker format="HH:mm" style={{ width: '100%' }} />
              </Item>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-4">
              <Item
                label="First Name"
                name="firstName"
                required
              >
                <Input />
              </Item>

              <Item
                label="Middle Name"
                name="middleName"
              >
                <Input />
              </Item>

              <Item
                label="Last Name"
                name="lastName"
                required
              >
                <Input />
              </Item>
            </div>

            <Item
              label="Name of Event"
              name="eventName"
              required
            >
              <Input />
            </Item>

            <Item
              label="Event Details"
              name="eventDetails"
            >
              <Editor
                apiKey="your-tinymce-api-key" // Replace with your actual TinyMCE API key
                init={{
                  height: 400,
                  menubar: true,
                  plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'code', 'help', 'wordcount'
                  ],
                  toolbar: 'undo redo | formatselect | ' +
                    'bold italic backcolor | alignleft aligncenter ' +
                    'alignright alignjustify | bullist numlist outdent indent | ' +
                    'removeformat | help',
                  content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
                }}
                onEditorChange={handleEditorChange}
              />
            </Item>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Address of Event</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="District"
                name="district"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">District 1</Select.Option>
                  <Select.Option value="2">District 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Taluka"
                name="taluka"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Taluka 1</Select.Option>
                  <Select.Option value="2">Taluka 2</Select.Option>
                </Select>
              </Item>

              <Item
                label="Village"
                name="village"
              >
                <Input />
              </Item>

              <Item
                label="Constituency"
                name="constituency"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="1">Constituency 1</Select.Option>
                  <Select.Option value="2">Constituency 2</Select.Option>
                </Select>
              </Item>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-4">
              <Item
                label="Pincode"
                name="pincode"
                required
              >
                <Input />
              </Item>

              <Item
                label="Google Location"
                name="googleLocation"
              >
                <Input placeholder="Enter a location" />
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-medium mb-4">Contact Information</h2>
            <div className="grid grid-cols-4 gap-6">
              <Item
                label="Mobile No"
                name="mobileNo"
                required
              >
                <Input />
              </Item>

              <Item
                label="Email ID"
                name="emailId"
                required
              >
                <Input />
              </Item>

              <Item
                label="Upload Documents"
                name="documents"
              >
                <Upload>
                  <Button icon={<UploadOutlined />}>Choose files</Button>
                </Upload>
              </Item>

              <Item
                label="Reference"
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

            <div className="grid grid-cols-4 gap-6 mt-4">
              <Item
                label="Priority"
                name="priority"
                required
              >
                <Select placeholder="Select one">
                  <Select.Option value="high">High</Select.Option>
                  <Select.Option value="medium">Medium</Select.Option>
                  <Select.Option value="low">Low</Select.Option>
                </Select>
              </Item>
            </div>

            <div className="mt-4">
              <Item
                label="Travel Required?"
                name="travelRequired"
              >
                <Radio.Group>
                  <Radio value={true}>Yes</Radio>
                  <Radio value={false}>No</Radio>
                </Radio.Group>
              </Item>
            </div>
          </div>

          <div className="mt-6">
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default CreateProgram; 