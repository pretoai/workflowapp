import React from 'react';
import DataTable from '../../components/common/DataTable/DataTable';
import type { ColumnsType } from 'antd/es/table';

interface MeetingData {
  ID: string;
  SUBJECT: string;
  DETAILS: string;
  REFERENCE: string;
  DEPARTMENT: string;
}

const MeetingApproval: React.FC = () => {
  const columns: ColumnsType<MeetingData> = [
    {
      title: 'ID',
      dataIndex: 'ID',
      key: 'ID',
      sorter: true,
      width: 200,
    },
    {
      title: 'SUBJECT',
      dataIndex: 'SUBJECT',
      key: 'SUBJECT',
      sorter: true,
    },
    {
      title: 'DETAILS',
      dataIndex: 'DETAILS',
      key: 'DETAILS',
      sorter: true,
    },
    {
      title: 'REFERENCE',
      dataIndex: 'REFERENCE',
      key: 'REFERENCE',
      sorter: true,
    },
    {
      title: 'DEPARTMENT',
      dataIndex: 'DEPARTMENT',
      key: 'DEPARTMENT',
      sorter: true,
    },
  ];

  const data: MeetingData[] = [
    {
      ID: '4CAB53F13EE0',
      SUBJECT: 'Test Subject123',
      DETAILS: 'Test details',
      REFERENCE: 'Hon. Ajit Pawar',
      DEPARTMENT: 'Agriculture, Animal Husbandry, Dairy Develop',
    },
    {
      ID: '71637AB5DD89',
      SUBJECT: 'Test Subject',
      DETAILS: 'Test Details',
      REFERENCE: 'Hon. Aditi Tatkare',
      DEPARTMENT: 'Housing Department',
    },
    {
      ID: '8B6898BE9072',
      SUBJECT: 'Opening of new Office',
      DETAILS: 'Inauguration',
      REFERENCE: 'Hon. Shekhar Nikam',
      DEPARTMENT: 'Housing Department',
    },
    {
      ID: 'A53E0E0F0EEF',
      SUBJECT: 'Invitation for Birthday',
      DETAILS: 'Invite',
      REFERENCE: '',
      DEPARTMENT: '',
    },
    {
      ID: 'ABC942AEE84B',
      SUBJECT: 'Infrastructure',
      DETAILS: 'to build road',
      REFERENCE: 'Hon. Ajit Pawar',
      DEPARTMENT: 'Finance Department',
    },
  ];

  const handleSearch = (value: string) => {
    console.log('Searching:', value);
  };

  const handleExportCSV = () => {
    console.log('Exporting CSV');
  };

  const handleExportExcel = () => {
    console.log('Exporting Excel');
  };

  const handlePrint = () => {
    console.log('Printing');
  };

  return (
    <div className="p-6">
      <DataTable<MeetingData>
        title="Meeting Approval"
        columns={columns}
        dataSource={data}
        showExport={true}
        showEntries={true}
        defaultPageSize={10}
        pageSizeOptions={['10', '25', '50', '100']}
        searchPlaceholder="Search..."
        onSearch={handleSearch}
        onExportCSV={handleExportCSV}
        onExportExcel={handleExportExcel}
        onPrint={handlePrint}
      />
    </div>
  );
};

export default MeetingApproval; 