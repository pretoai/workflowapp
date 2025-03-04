import React from 'react';
import { Card } from 'antd';

interface StatCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, icon, children }) => {
  return (
    <Card 
      className="h-full shadow-sm hover:shadow-md transition-shadow"
      title={
        <div className="flex items-center space-x-2">
          <span className="text-primary">{icon}</span>
          <span className="font-medium">{title}</span>
        </div>
      }
    >
      {children}
    </Card>
  );
};

export default StatCard; 