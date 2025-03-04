import React from 'react';
import { MedicineBoxOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../common/StatCard/StatCard';
import { Badge, Space } from 'antd';

const data = [
  { name: '07/03', totalCases: 35, resolvedCases: 28 },
  { name: '08/03', totalCases: 29, resolvedCases: 21 },
  { name: '09/03', totalCases: 28, resolvedCases: 25 },
  { name: '10/03', totalCases: 31, resolvedCases: 19 },
  { name: '11/03', totalCases: 28, resolvedCases: 20 },
  { name: '12/03', totalCases: 30, resolvedCases: 24 },
];

const MedicalAssistanceCard: React.FC = () => {
  return (
    <StatCard 
      title="Medical Assistance Cell"
      icon={<MedicineBoxOutlined />}
    >
      <div className="space-y-4">
        <Space size="large">
          <div>
            <span className="text-gray-600">Total Number of Cases:</span>
            <Badge count={26} style={{ backgroundColor: '#FF69B4' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Total Number of Cases Resolved:</span>
            <Badge count={24} style={{ backgroundColor: '#1B2B65' }} className="ml-2" />
          </div>
        </Space>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalCases" fill="#FF69B4" name="Total Cases" />
              <Bar dataKey="resolvedCases" fill="#1B2B65" name="Cases Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </StatCard>
  );
};

export default MedicalAssistanceCard; 