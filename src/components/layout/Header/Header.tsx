import React, { useState } from 'react';
import { Menu, Select, Button, Drawer } from 'antd';
import { MenuOutlined, DownOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

const menuItems: MenuProps['items'] = [
  { key: 'visitor', label: 'Visitor Management' },
  { key: 'meeting', label: 'Meeting Management' },
  { key: 'medical', label: 'Medical Assistance Cell' },
  { key: 'helpdesk', label: 'Helpdesk' },
];

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white border-b">
      {/* Top Header with Logo */}
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center gap-3">
          <img 
            src="/emblem.svg" 
            alt="Government Emblem" 
            className="h-14 w-auto"
          />
          <div>
            <h1 className="text-lg font-heading font-semibold text-gray-900">
              Hon. Deputy Chief Minister Office
            </h1>
            <p className="text-sm text-gray-600">Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-[#FF69B4]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Desktop Menu */}
            <div className="hidden lg:flex flex-1">
              <Menu
                mode="horizontal"
                items={menuItems}
                className="bg-transparent border-none flex-1"
                style={{ 
                  color: 'white',
                  fontSize: '15px',
                  fontWeight: '400',
                  lineHeight: '40px'
                }}
                selectedKeys={[]}
              />
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6 py-1.5">
              <Select
                defaultValue="English"
                suffixIcon={<DownOutlined className="text-white text-xs" />}
                className="w-24"
                dropdownStyle={{ minWidth: '120px' }}
                style={{ 
                  color: 'white',
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontSize: '15px'
                }}
                options={[
                  { value: 'English', label: 'English' },
                  { value: 'Marathi', label: 'मराठी' },
                ]}
              />
              <Button 
                className="bg-white hover:bg-gray-50 text-[#FF69B4] font-normal px-6 h-8"
                size="middle"
              >
                Login
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              icon={<MenuOutlined />}
              className="lg:hidden text-white"
              type="text"
              onClick={() => setMobileMenuOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        className="lg:hidden"
      >
        <Menu
          mode="vertical"
          items={menuItems}
          className="border-none"
        />
        <div className="mt-4 space-y-4">
          <Select
            defaultValue="English"
            className="w-full"
            options={[
              { value: 'English', label: 'English' },
              { value: 'Marathi', label: 'मराठी' },
            ]}
          />
          <Button type="primary" block>
            Login
          </Button>
        </div>
      </Drawer>
    </div>
  );
};

export default Header; 