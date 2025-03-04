import React from 'react';
import { Menu } from 'antd';
import {
  DashboardOutlined,
  CalendarOutlined,
  CompassOutlined,
  TeamOutlined,
  FileTextOutlined,
  MailOutlined,
  BankOutlined
} from '@ant-design/icons';

const DashboardSidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Brand/Logo */}
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-2xl font-devanagari font-bold text-primary">अजित पर्व</h1>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto">
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
          className="border-0"
          items={[
            {
              key: 'dashboard',
              icon: <DashboardOutlined />,
              label: 'Dashboard',
            },
            {
              key: 'calendar',
              icon: <CalendarOutlined />,
              label: 'Calendar',
            },
            {
              key: 'visit',
              icon: <CompassOutlined />,
              label: 'Visit',
            },
            {
              key: 'meetings',
              icon: <TeamOutlined />,
              label: 'Meetings',
            },
            {
              key: 'program',
              icon: <CalendarOutlined />,
              label: 'Program',
            },
            {
              key: 'mac',
              icon: <FileTextOutlined />,
              label: 'MAC',
            },
            {
              key: 'inward-outward',
              icon: <MailOutlined />,
              label: 'Inward/Outward',
            },
            {
              key: 'legal',
              icon: <BankOutlined />,
              label: 'Legal',
            },
          ]}
        />
      </div>

      {/* Minister Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <img
            src="/minister-profile.png"
            alt="Minister"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-gray-900">
              Hon. Deputy Chief
            </h3>
            <p className="text-xs text-gray-500">
              Minister Office
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar; 