import React from 'react';
import { Button, Tag } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import DataTable from '../../components/common/DataTable';
import ExpandedApplicationView from '../../components/common/ExpandedApplicationView';

const MacScrutiny: React.FC = () => {
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: true,
    },
    {
      title: 'PATIENT NAME',
      dataIndex: 'patientName',
      key: 'patientName',
      sorter: true,
    },
    {
      title: 'DOB',
      dataIndex: 'dob',
      key: 'dob',
      sorter: true,
    },
    {
      title: 'GENDER',
      dataIndex: 'gender',
      key: 'gender',
      sorter: true,
    },
    {
      title: 'ADDRESS',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'DISTRICT',
      dataIndex: 'district',
      key: 'district',
      sorter: true,
    },
    {
      title: 'PHONE',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={
          status === 'Approved' ? 'success' :
          status === 'Pending Review' ? 'warning' :
          status === 'Forward for approval' ? 'processing' :
          'default'
        }>
          {status}
        </Tag>
      ),
    },
    {
      title: 'ACTION',
      key: 'action',
      render: (_: any, record: any) => (
        <div className="flex gap-2">
          <Button
            type="primary"
            icon={<EyeOutlined />}
            size="small"
            className="flex items-center"
          />
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            className="flex items-center"
          />
        </div>
      ),
    },
  ];

  const data = [
    {
      id: '28',
      patientName: 'Yash Gaddmwar',
      dob: '1996-10-06',
      gender: 'Male',
      address: '',
      district: 'Jalgaon',
      phone: '8999575096',
      status: 'Pending Review',
    },
    {
      id: '16',
      patientName: 'Sangeeta Patil',
      dob: '1989-01-11',
      gender: 'Female',
      address: 'Ichalkaranji',
      district: 'Mumbai Suburban',
      phone: '9632589638',
      status: 'Forward for approval',
    },
    {
      id: '24',
      patientName: 'Bhavik Shah',
      dob: '',
      gender: '',
      address: '',
      district: 'Pune',
      phone: '7972325116',
      status: 'Pending Review',
    },
    {
      id: '8',
      patientName: 'Test Name OL',
      dob: '2025-02-05',
      gender: 'Male',
      address: 'Test address',
      district: 'Nandurbar',
      phone: '1234567890',
      status: 'Approved',
    },
  ];

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-6">DCM Application Data</h1>
        
        <div className="table-container">
          <DataTable
            columns={columns}
            dataSource={data}
            isExpandable={true}
            expandedComponent={ExpandedApplicationView}
            rowKey="id"
          />
        </div>
      </div>
    </div>
  );
};

export default MacScrutiny; 