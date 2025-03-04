import React from 'react';
import { TeamOutlined } from '@ant-design/icons';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import StatCard from '../../common/StatCard/StatCard';
import { Badge, Space } from 'antd';

const data = [
  { name: 'Total Meetings', value: 13 },
  { name: 'Pending', value: 4 },
  { name: 'Completed', value: 7 },
];

const COLORS = ['#1B2B65', '#4CAF50', '#FF69B4'];

const MeetingManagementCard: React.FC = () => {
  return (
    <StatCard 
      title="Meeting Management"
      icon={<TeamOutlined />}
    >
      <div className="space-y-4">
        <Space direction="vertical" size="small">
          <div>
            <span className="text-gray-600">Total Number of Meetings:</span>
            <Badge count={13} style={{ backgroundColor: '#1B2B65' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Pending:</span>
            <Badge count={4} style={{ backgroundColor: '#4CAF50' }} className="ml-2" />
          </div>
          <div>
            <span className="text-gray-600">Completed:</span>
            <Badge count={7} style={{ backgroundColor: '#FF69B4' }} className="ml-2" />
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

export default MeetingManagementCard; 