import React from 'react';
import { Menu } from 'antd';
import type { MenuProps } from 'antd';
import {
  BoxPlotOutlined,
  CalendarOutlined,
  CompassOutlined,
  TeamOutlined,
  FileTextOutlined,
  MailOutlined,
  BankOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FormOutlined,
  CheckCircleOutlined,
  SettingOutlined,
  UserOutlined,
  ApartmentOutlined,
  CrownOutlined,
  TeamOutlined as TeamOutlined2,
  HomeOutlined,
  EnvironmentOutlined,
  BookOutlined,
  ShopOutlined,
  FileProtectOutlined,
  MedicineBoxOutlined,
  AppstoreOutlined,
  GlobalOutlined,
  UserSwitchOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

interface DashboardSidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

type MenuItem = Required<MenuProps>['items'][number];

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ collapsed, onCollapse }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getMenuItem = (
    label: string,
    key: string,
    icon?: React.ReactNode,
    children?: MenuItem[],
    type?: 'group'
  ): MenuItem => ({
    label,
    key,
    icon,
    children,
    type,
  } as MenuItem);

  const items: MenuProps['items'] = [
    getMenuItem('Dashboard', 'dashboard', <BoxPlotOutlined />),
    
    // Calendar Section
    {
      type: 'group',
      label: !collapsed && 'CALENDAR',
      key: 'calendar-group',
      children: [
        getMenuItem('Calendar', 'calendar-main', <CalendarOutlined />, [
          getMenuItem('Registration Form', 'calendar-registration', <FormOutlined />),
          getMenuItem('Approved Calendar', 'calendar-approved', <CheckCircleOutlined />),
        ]),
      ],
    },

    // Visit Section
    {
      type: 'group',
      label: !collapsed && 'VISIT',
      key: 'visit-group',
      children: [
        getMenuItem('Visit', 'visit-main', <CompassOutlined />, [
          getMenuItem('Approval', 'visit-approval', <CheckCircleOutlined />),
          getMenuItem('Calendar', 'visit-calendar', <CalendarOutlined />),
          getMenuItem('Approved Calendar', 'visit-approved', <CheckCircleOutlined />),
        ]),
      ],
    },

    // Meetings Section
    {
      type: 'group',
      label: !collapsed && 'MEETINGS',
      key: 'meetings-group',
      children: [
        getMenuItem('Meetings', 'meetings-main', <TeamOutlined />, [
          getMenuItem('Approval', 'meetings-approval', <CheckCircleOutlined />),
          getMenuItem('Calendar', 'meetings-calendar', <CalendarOutlined />),
          getMenuItem('Approved Calendar', 'meetings-approved', <CheckCircleOutlined />),
        ]),
      ],
    },

    // Program Section
    {
      type: 'group',
      label: !collapsed && 'PROGRAM',
      key: 'program-group',
      children: [
        getMenuItem('Program', 'program-main', <CalendarOutlined />, [
          getMenuItem('Approval', 'program-approval', <CheckCircleOutlined />),
          getMenuItem('Calendar', 'program-calendar', <CalendarOutlined />),
          getMenuItem('Approved Calendar', 'program-approved', <CheckCircleOutlined />),
        ]),
      ],
    },

    // Medical Assistance Cell Section
    {
      type: 'group',
      label: !collapsed && 'MEDICAL ASSISTANCE CELL',
      key: 'mac-group',
      children: [
        getMenuItem('MAC', 'mac-main', <FileTextOutlined />, [
          getMenuItem('Application', 'mac-application', <FormOutlined />),
          getMenuItem('Scrutiny', 'mac-scrutiny', <FileTextOutlined />),
          getMenuItem('Approval', 'mac-approval', <CheckCircleOutlined />),
          getMenuItem('Reports', 'mac-reports', <FileTextOutlined />),
          getMenuItem('Disburse Calendar', 'mac-disburse', <CalendarOutlined />),
        ]),
      ],
    },

    // E-TAPAL Section
    {
      type: 'group',
      label: !collapsed && 'E-TAPAL',
      key: 'tapal-group',
      children: [
        getMenuItem('Inward/Outward', 'inward-outward', <MailOutlined />, [
          getMenuItem('Inward/Outward Lists', 'inward-outward-lists', <FileTextOutlined />),
        ]),
      ],
    },

    // Legal Section
    {
      type: 'group',
      label: !collapsed && 'LEGAL',
      key: 'legal-group',
      children: [
        getMenuItem('Legal', 'legal-main', <BankOutlined />, [
          getMenuItem('Legal List', 'legal-list', <FileTextOutlined />),
        ]),
      ],
    },

    // Masters Section
    {
      type: 'group',
      label: !collapsed && 'MASTERS',
      key: 'masters-group',
      children: [
        getMenuItem('Masters', 'masters-main', <SettingOutlined />, [
          getMenuItem('Department Master', 'department-master', <ApartmentOutlined />),
          getMenuItem('Designation Master', 'designation-master', <CrownOutlined />),
          getMenuItem('Priority Master', 'priority-master', <FileProtectOutlined />),
          getMenuItem('Officer Master', 'officer-master', <UserOutlined />),
          getMenuItem('Officer Groups', 'officer-groups', <TeamOutlined2 />),
          getMenuItem('Village Master', 'village-master', <HomeOutlined />),
          getMenuItem('Constituency Master', 'constituency-master', <EnvironmentOutlined />),
          getMenuItem('Reference Master', 'reference-master', <BookOutlined />),
          getMenuItem('Industries Master', 'industries-master', <ShopOutlined />),
          getMenuItem('Document Type Master', 'document-type-master', <FileTextOutlined />),
          getMenuItem('Hospital Master', 'hospital-master', <MedicineBoxOutlined />),
          getMenuItem('Scheme Master', 'scheme-master', <AppstoreOutlined />),
          getMenuItem('District Master', 'district-master', <GlobalOutlined />),
          getMenuItem('Role Master', 'role-master', <UserSwitchOutlined />),
        ]),
      ],
    },
  ];

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    switch (e.key) {
      case 'dashboard':
        navigate('/');
        break;
      case 'calendar-registration':
        navigate('/calendar/registration');
        break;
      case 'calendar-approved':
        navigate('/calendar/approved');
        break;
      // Add other routes as needed
    }
  };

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
      <div className="flex-1 overflow-y-auto py-4">
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
          defaultOpenKeys={['calendar-main']}
          selectedKeys={[location.pathname.split('/').pop() || 'dashboard']}
          className="border-r-0"
          inlineCollapsed={collapsed}
          items={items}
          onClick={handleMenuClick}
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