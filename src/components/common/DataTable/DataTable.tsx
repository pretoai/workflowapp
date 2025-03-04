import React from 'react';
import { Table, Button, Input, Space, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import './DataTable.css';

interface DataTableProps<T> {
  title?: string;
  columns: ColumnsType<T>;
  dataSource: T[];
  showExport?: boolean;
  showEntries?: boolean;
  defaultPageSize?: number;
  pageSizeOptions?: string[];
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  onExportCSV?: () => void;
  onExportExcel?: () => void;
  onPrint?: () => void;
}

const DataTable = <T extends object>({
  title,
  columns,
  dataSource,
  showExport = true,
  showEntries = true,
  defaultPageSize = 10,
  pageSizeOptions = ['10', '25', '50', '100'],
  searchPlaceholder = 'Search',
  onSearch,
  onExportCSV,
  onExportExcel,
  onPrint,
}: DataTableProps<T>) => {
  return (
    <div className="data-table-wrapper">
      {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}
      
      <div className="table-controls mb-4">
        <div className="flex items-center gap-4">
          {showExport && (
            <Space size="small">
              <Button onClick={onExportCSV}>CSV</Button>
              <Button onClick={onExportExcel}>Excel</Button>
              <Button onClick={onPrint}>Print</Button>
            </Space>
          )}
          {showEntries && (
            <div className="flex items-center">
              <span>Show</span>
              <Select
                defaultValue={defaultPageSize.toString()}
                className="mx-2"
                style={{ width: 70 }}
                options={pageSizeOptions.map(size => ({
                  value: size,
                  label: size
                }))}
              />
              <span>entries</span>
            </div>
          )}
        </div>
        
        <Input.Search
          placeholder={searchPlaceholder}
          onSearch={onSearch}
          style={{ width: 250 }}
        />
      </div>

      <Table<T>
        columns={columns}
        dataSource={dataSource}
        pagination={{
          defaultPageSize,
          showSizeChanger: true,
          pageSizeOptions,
          showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
        }}
        className="custom-table"
        size="middle"
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default DataTable; 