import React from 'react';
import { Button, Input, Select, DatePicker } from 'antd';

const { Option } = Select;

const FilterComponent: React.FC = () => {
  return (
    <div className="mb-4 p-4 bg-teal-100 rounded">
      <div className="flex flex-wrap gap-4">
        <Select defaultValue="Select District" style={{ width: 200 }}>
          <Option value="district1">District 1</Option>
          <Option value="district2">District 2</Option>
        </Select>
        <Select defaultValue="Select Taluka" style={{ width: 200 }}>
          <Option value="taluka1">Taluka 1</Option>
          <Option value="taluka2">Taluka 2</Option>
        </Select>
        <Select defaultValue="Select Constituency" style={{ width: 200 }}>
          <Option value="constituency1">Constituency 1</Option>
          <Option value="constituency2">Constituency 2</Option>
        </Select>
        <Input placeholder="Enter Phone Number" style={{ width: 200 }} />
        <DatePicker placeholder="Start Date" style={{ width: 200 }} />
        <DatePicker placeholder="End Date" style={{ width: 200 }} />
        <Button type="primary">Get Records</Button>
      </div>
    </div>
  );
};

export default FilterComponent; 