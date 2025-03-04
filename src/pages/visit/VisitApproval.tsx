import React from 'react';
import DataTable from '../../components/common/DataTable/DataTable';
import type { ColumnsType } from 'antd/es/table';

interface VisitData {
  ID: string;
  TYPE_OF_WORK: string;
  PURPOSE_OF_WORK: string;
  DEPARTMENT: string;
}

const VisitApproval: React.FC = () => {
  const columns: ColumnsType<VisitData> = [
    {
      title: 'ID',
      dataIndex: 'ID',
      key: 'ID',
      sorter: true,
      width: 200,
    },
    {
      title: 'TYPE OF WORK',
      dataIndex: 'TYPE_OF_WORK',
      key: 'TYPE_OF_WORK',
      sorter: true,
    },
    {
      title: 'PURPOSE OF WORK',
      dataIndex: 'PURPOSE_OF_WORK',
      key: 'PURPOSE_OF_WORK',
      sorter: true,
    },
    {
      title: 'DEPARTMENT',
      dataIndex: 'DEPARTMENT',
      key: 'DEPARTMENT',
      sorter: true,
    },
  ];

  const data: VisitData[] = [
    {
      ID: '0572E41F4496',
      TYPE_OF_WORK: 'test',
      PURPOSE_OF_WORK: 'test',
      DEPARTMENT: 'Agriculture',
    },
    {
      ID: '08B6C92A30B0',
      TYPE_OF_WORK: 'पत्र वितरण प्रारंभ',
      PURPOSE_OF_WORK: 'जलसंधारण अधिकारी पद-ब (अराजपत्रित) विभुक्ती पत्र वितरण प्रारंभ',
      DEPARTMENT: 'Water Resources',
    },
    {
      ID: '64E4F571DFDD',
      TYPE_OF_WORK: 'follow up deforestation file',
      PURPOSE_OF_WORK: 'deforestation pending file',
      DEPARTMENT: 'Forest Department',
    },
    // Add more data as per screenshot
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
      <DataTable<VisitData>
        title="Visit Approval"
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

export default VisitApproval; 