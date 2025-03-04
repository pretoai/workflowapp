import React from 'react';
import { Descriptions } from 'antd';

interface ExpandedApprovalViewProps {
  record: any;
}

const ExpandedApprovalView: React.FC<ExpandedApprovalViewProps> = ({ record }) => {
  return (
    <div className="p-4 bg-gray-50">
      <Descriptions bordered size="small" column={2}>
        <Descriptions.Item label="Taluka">{record.taluka || '-'}</Descriptions.Item>
        <Descriptions.Item label="Constituency">{record.constituency || '-'}</Descriptions.Item>
        <Descriptions.Item label="WhatsApp">{record.whatsapp || '-'}</Descriptions.Item>
        <Descriptions.Item label="Email">{record.email || '-'}</Descriptions.Item>
        <Descriptions.Item label="Reference">{record.reference || '-'}</Descriptions.Item>
        <Descriptions.Item label="Hospital">{record.hospital || '-'}</Descriptions.Item>
        <Descriptions.Item label="Scheme">{record.scheme || '-'}</Descriptions.Item>
        <Descriptions.Item label="Funding Type">{record.fundingType || '-'}</Descriptions.Item>
        <Descriptions.Item label="Amount">{record.amount || '-'}</Descriptions.Item>
        <Descriptions.Item label="Insurance">{record.insurance ? 'Yes' : 'No'}</Descriptions.Item>
        <Descriptions.Item label="Authority">{record.authority || '-'}</Descriptions.Item>
      </Descriptions>
    </div>
  );
};

export default ExpandedApprovalView; 