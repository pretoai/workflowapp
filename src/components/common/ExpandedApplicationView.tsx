import React from 'react';
import { Descriptions } from 'antd';

interface ExpandedApplicationViewProps {
  record: any;
}

const ExpandedApplicationView: React.FC<ExpandedApplicationViewProps> = ({ record }) => {
  return (
    <div className="p-4 bg-gray-50">
      <Descriptions bordered size="small" column={2}>
        <Descriptions.Item label="Taluka">
          {record.taluka || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="Constituency">
          {record.constituency || 'Pachora'}
        </Descriptions.Item>
        <Descriptions.Item label="WhatsApp">
          {record.whatsapp || '9028272451'}
        </Descriptions.Item>
        <Descriptions.Item label="Email">
          {record.email || 'waghchetan544@gmail.com'}
        </Descriptions.Item>
        <Descriptions.Item label="Reference">
          {record.reference || 'Hon. Kashinath Date'}
        </Descriptions.Item>
        <Descriptions.Item label="Hospital">
          {record.hospital || 'Vithai Hospital & Research Centre'}
        </Descriptions.Item>
        <Descriptions.Item label="Scheme">
          {record.scheme || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="Funding Type">
          {record.fundingType || '-'}
        </Descriptions.Item>
        <Descriptions.Item label="Amount">
          {record.amount || '40000'}
        </Descriptions.Item>
        <Descriptions.Item label="Insurance">
          {record.insurance ? 'Yes' : 'No'}
        </Descriptions.Item>
        <Descriptions.Item label="Authority">
          {record.authority || '-'}
        </Descriptions.Item>
      </Descriptions>
    </div>
  );
};

export default ExpandedApplicationView; 