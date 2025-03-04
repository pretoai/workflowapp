import React from 'react';
import { Table, Input } from 'antd';
import type { TableProps } from 'antd';

interface DataTableProps extends Omit<TableProps<any>, 'expandable'> {
  searchPlaceholder?: string;
  isExpandable?: boolean;
  expandedComponent?: React.FC<{ record: any }>;
}

const DataTable: React.FC<DataTableProps> = ({
  searchPlaceholder = 'Search...',
  isExpandable = false,
  expandedComponent: ExpandedComponent,
  ...props
}) => {
  const expandableConfig = isExpandable && ExpandedComponent ? {
    expandedRowRender: (record: any) => <ExpandedComponent record={record} />,
    expandRowByClick: true,
  } : undefined;

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <div className="flex-1 max-w-xs">
          <Input.Search
            placeholder={searchPlaceholder}
            allowClear
            className="w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <span>Show</span>
          <select className="border rounded p-1">
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
          <span>entries</span>
        </div>
      </div>

      <Table
        {...props}
        expandable={expandableConfig}
        className="shadow-sm"
        style={{ width: '100%' }}
      />
    </div>
  );
};

export default DataTable; 