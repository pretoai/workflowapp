import React from 'react';
import { MailOutlined } from '@ant-design/icons';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import StatCard from '../../common/StatCard/StatCard';
import { Badge, Space } from 'antd';
import { useNavigate } from 'react-router-dom';

const data = [
  { name: 'Outward', value: 20 },
  { name: 'Inward Completed', value: 15 },
  { name: 'Pending', value: 11 },
];

const COLORS = ['#1B2B65', '#4CAF50', '#FF69B4'];

const InwardOutwardCard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <StatCard 
      title="Inward/Outward"
      icon={<MailOutlined />}
    >
      <div className="space-y-4">
        <Space direction="vertical" size="small">
          <div>
            <span className="text-gray-600">Inward:</span>
            <Badge count={20} style={{ backgroundColor: '#1B2B65' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Completed:</span>
            <Badge count={15} style={{ backgroundColor: '#4CAF50' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Pending:</span>
            <Badge count={11} style={{ backgroundColor: '#FF69B4' }} className="ml-2" />
          </div>
        </Space>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </StatCard>
  );
};

export default InwardOutwardCard;