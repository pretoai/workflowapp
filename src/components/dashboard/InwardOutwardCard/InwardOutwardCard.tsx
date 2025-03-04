import React from 'react';
import { Card, Button } from 'antd';
import { RightOutlined } from '@ant-design/icons';

interface InwardOutwardCardProps {
  title: string;
  count: number;
  description: string;
}

const InwardOutwardCard: React.FC<InwardOutwardCardProps> = ({
  title,
  count,
  description,
}) => {
  return (
    <Card className="h-full">
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <p className="mt-2 text-3xl font-semibold text-gray-900">{count}</p>
          <p className="mt-2 text-sm text-gray-500">{description}</p>
        </div>
        <div className="mt-4">
          <Button type="link" className="p-0 flex items-center">
            View Details <RightOutlined className="ml-1" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default InwardOutwardCard;