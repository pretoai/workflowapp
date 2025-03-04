import React from 'react';
import { Select, Avatar, Dropdown } from 'antd';
import type { MenuProps } from 'antd';
import { UserOutlined, DownOutlined } from '@ant-design/icons';

const DashboardHeader: React.FC = () => {
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: 'Profile',
    },
    {
      key: 'settings',
      label: 'Settings',
    },
    {
      key: 'logout',
      label: 'Logout',
    },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-2">
      <div className="flex items-center justify-between">
        <div className="text-gray-600">
          Logged in as: <span className="font-medium">Ujjwal</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Avatar 
              src="/dcm-small.png"
              size="small"
              className="mr-2"
            />
            <span className="text-gray-800 font-medium">
              Hon. Deputy Chief Minister Office
            </span>
          </div>

          <Select
            defaultValue="english"
            style={{ width: 100 }}
            options={[
              { value: 'english', label: 'English' },
              { value: 'marathi', label: 'मराठी' },
            ]}
            bordered={false}
          />

          <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
            <div className="flex items-center cursor-pointer">
              <Avatar icon={<UserOutlined />} />
              <DownOutlined className="ml-2 text-gray-400" />
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader; 