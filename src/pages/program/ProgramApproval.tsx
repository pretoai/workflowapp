import React, { useState } from 'react';
import DataTable from '../../components/common/DataTable/DataTable';
import type { ColumnsType } from 'antd/es/table';
import { Checkbox, Space } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';

interface ProgramData {
  ID: string;
  UNIQUE_ID: string;
  EVENT_NAME: string;
  REQUEST_DATE_TIME: string;
  OFFICER_NAME: string;
}

const ProgramApproval: React.FC = () => {
  const [filterType, setFilterType] = useState({
    travel: false,
    program: false
  });

  const columns: ColumnsType<ProgramData> = [
    {
      title: 'ID',
      dataIndex: 'ID',
      key: 'ID',
      sorter: true,
      width: 80,
    },
    {
      title: 'UNIQUE ID',
      dataIndex: 'UNIQUE_ID',
      key: 'UNIQUE_ID',
      sorter: true,
      width: 200,
    },
    {
      title: 'EVENT NAME',
      dataIndex: 'EVENT_NAME',
      key: 'EVENT_NAME',
      sorter: true,
    },
    {
      title: 'REQUEST DATE/TIME',
      dataIndex: 'REQUEST_DATE_TIME',
      key: 'REQUEST_DATE_TIME',
      sorter: true,
    },
    {
      title: 'OFFICER NAME',
      dataIndex: 'OFFICER_NAME',
      key: 'OFFICER_NAME',
      sorter: true,
    },
  ];

  const data: ProgramData[] = [
    {
      ID: '40',
      UNIQUE_ID: '6ACAM459B4A4',
      EVENT_NAME: '',
      REQUEST_DATE_TIME: '2025-03-01 23:54:31 to 2025-03-01 23:54:31',
      OFFICER_NAME: 'Ujjwal Maiti'
    },
    {
      ID: '41',
      UNIQUE_ID: 'A08DD0948609',
      EVENT_NAME: '',
      REQUEST_DATE_TIME: '2025-03-02 00:05:03 to 2025-03-02 00:05:03',
      OFFICER_NAME: 'Ujjwal Maiti'
    },
    {
      ID: '53',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/2197028092',
      EVENT_NAME: 'रात्रिस',
      REQUEST_DATE_TIME: '2025-03-03 14:00:00 to 2025-03-03 14:45:00',
      OFFICER_NAME: 'Amrutha Jadhav'
    },
    {
      ID: '50',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/2221838003',
      EVENT_NAME: 'Reschedule Program',
      REQUEST_DATE_TIME: '2025-03-03 13:40:00 to 2025-03-02 13:50:00',
      OFFICER_NAME: 'Amrutha Jadhav'
    },
    {
      ID: '48',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/310059467',
      EVENT_NAME: 'Chetan Wagh',
      REQUEST_DATE_TIME: '2025-03-03 13:25:00 to 2025-03-02 13:35:00',
      OFFICER_NAME: 'Sangeeta Patil'
    },
    {
      ID: '45',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/4308180888',
      EVENT_NAME: 'रात्रिस',
      REQUEST_DATE_TIME: '2025-03-03 10:30:00 to 2025-03-02 00:15:00',
      OFFICER_NAME: 'Shardha Malakar'
    },
    {
      ID: '46',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/585248Q231',
      EVENT_NAME: 'Meeting of Irrigation System',
      REQUEST_DATE_TIME: '2025-03-03 11:15:00 to 2025-03-02 13:15:00',
      OFFICER_NAME: 'Shardha Malakar'
    },
    {
      ID: '42',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/6081214014',
      EVENT_NAME: 'Mantralaya Visit',
      REQUEST_DATE_TIME: '2025-03-03 09:00:00 to 2025-03-03 09:30:00',
      OFFICER_NAME: 'Arun Patil'
    },
    {
      ID: '43',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/6081214014-T',
      EVENT_NAME: '',
      REQUEST_DATE_TIME: '2025-03-02 12:43:55 to 2025-03-02 12:43:55',
      OFFICER_NAME: 'Arun Patil'
    },
    {
      ID: '49',
      UNIQUE_ID: 'DCM/MUMBAICITY/02032025/7514771036',
      EVENT_NAME: 'General Meeting',
      REQUEST_DATE_TIME: '2025-03-03 13:35:00 to 2025-03-02 13:45:00',
      OFFICER_NAME: 'Sangeeta Patil'
    }
  ];

  const handleFilterChange = (type: 'travel' | 'program') => (e: CheckboxChangeEvent) => {
    setFilterType(prev => ({
      ...prev,
      [type]: e.target.checked
    }));
  };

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
      <div className="mb-4">
        <Space size="large">
          <span className="text-gray-600">Filter by Type:</span>
          <Checkbox
            checked={filterType.travel}
            onChange={handleFilterChange('travel')}
          >
            Travel
          </Checkbox>
          <Checkbox
            checked={filterType.program}
            onChange={handleFilterChange('program')}
          >
            Program
          </Checkbox>
        </Space>
      </div>
      
      <DataTable<ProgramData>
        title="Program Approval"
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

export default ProgramApproval; 