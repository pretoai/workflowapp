import React from 'react';
import { Button, Tag } from 'antd';
import DataTable from '../../components/common/DataTable';
import ExpandedApprovalView from '../../components/common/ExpandedApprovalView';

const MacApproval: React.FC = () => {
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
          <Button type="primary" size="small">Approve</Button>
          <Button type="default" size="small">Reject</Button>
        </div>
      ),
    },
  ];

  const data = [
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
    // Add more data as needed
  ];

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-6">MAC Approval Data</h1>
        
        <div className="table-container">
          <DataTable
            columns={columns}
            dataSource={data}
            isExpandable={true}
            expandedComponent={ExpandedApprovalView}
            rowKey="id"
          />
        </div>
      </div>
    </div>
  );
};

export default MacApproval; 