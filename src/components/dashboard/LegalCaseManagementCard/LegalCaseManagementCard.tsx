import React from 'react';
import { BankOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../common/StatCard/StatCard';
import { Badge, Space } from 'antd';

const data = [
  { month: 'Jan', totalCases: 45, scheduledCases: 15 },
  { month: 'Feb', totalCases: 58, scheduledCases: 12 },
  { month: 'Mar', totalCases: 52, scheduledCases: 18 },
  { month: 'Apr', totalCases: 42, scheduledCases: 15 },
  { month: 'May', totalCases: 68, scheduledCases: 20 },
  { month: 'Jun', totalCases: 62, scheduledCases: 16 },
];

const LegalCaseManagementCard: React.FC = () => {
  return (
    <StatCard 
      title="Legal Case Management"
      icon={<BankOutlined />}
    >
      <div className="space-y-4">
        <Space size="large">
          <div>
            <span className="text-gray-600">Total Number of Cases:</span>
            <Badge count={56} style={{ backgroundColor: '#1B2B65' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Cases Scheduled this month:</span>
            <Badge count={20} style={{ backgroundColor: '#FF69B4' }} className="ml-2" />
          </div>
        </Space>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalCases" fill="#1B2B65" name="Total Cases" />
              <Bar dataKey="scheduledCases" fill="#FF69B4" name="Scheduled Cases" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </StatCard>
  );
};

export default LegalCaseManagementCard; 