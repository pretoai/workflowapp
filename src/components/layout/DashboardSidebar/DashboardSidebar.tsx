import React from 'react';
import { Menu } from 'antd';
import {
  DashboardOutlined,
  CalendarOutlined,
  CompassOutlined,
  TeamOutlined,
  FileTextOutlined,
  MailOutlined,
  BankOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined
} from '@ant-design/icons';

interface DashboardSidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ collapsed, onCollapse }) => {
  return (
    <aside className={`bg-white border-r border-gray-200 flex flex-col h-screen fixed z-50 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Brand/Logo */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between h-16">
        {!collapsed && (
          <h1 className="text-2xl font-devanagari font-bold text-[#FF69B4]">अजित पर्व</h1>
        )}
        <button
          onClick={() => onCollapse(!collapsed)}
          className="text-gray-500 hover:text-primary p-1 rounded transition-colors"
        >
          {collapsed ? <MenuUnfoldOutlined className="text-lg" /> : <MenuFoldOutlined className="text-lg" />}
        </button>
      </div>

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto">
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
          className="h-full border-r-0"
          inlineCollapsed={collapsed}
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
      {!collapsed && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center">
            <img
              src="/footer-lead.png"
              alt="Minister"
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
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
      )}
    </aside>
  );
};

export default DashboardSidebar; 