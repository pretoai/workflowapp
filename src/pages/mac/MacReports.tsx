import React from 'react';
import { Button, Table } from 'antd';
import FilterComponent from '../../components/common/FilterComponent';

const MacReports: React.FC = () => {
  const columns = [
    {
      title: 'PATIENT NAME',
      dataIndex: 'patientName',
      key: 'patientName',
    },
    {
      title: 'CONSTITUENCY',
      dataIndex: 'constituency',
      key: 'constituency',
    },
    {
      title: 'DISTRICT',
      dataIndex: 'district',
      key: 'district',
    },
    {
      title: 'PHONE NUMBER',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
    },
    {
      title: 'DOCUMENT',
      dataIndex: 'document',
      key: 'document',
      render: () => <Button type="link">View</Button>,
    },
    {
      title: 'TREATMENT DURATION',
      dataIndex: 'treatmentDuration',
      key: 'treatmentDuration',
    },
    {
      title: 'SCHEME NAME',
      dataIndex: 'schemeName',
      key: 'schemeName',
    },
    {
      title: 'DATE CREATED',
      dataIndex: 'dateCreated',
      key: 'dateCreated',
    },
  ];

  const data = [
    {
      key: '1',
      patientName: 'Yash Gaddamwar',
      constituency: 'Pachora',
      district: 'Jalgaon',
      phoneNumber: '8999575096',
      document: 'Document 1',
      treatmentDuration: '7',
      schemeName: 'Scheme A',
      dateCreated: '2025-02-27',
    },
    // Add more data as needed
  ];

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-6">DCM Application Data</h1>
        
        <FilterComponent />

        <Table
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 10 }}
          rowKey="key"
        />
      </div>
    </div>
  );
};

export default MacReports; 