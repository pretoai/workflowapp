import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Select, Avatar } from 'antd';
import DashboardSidebar from './components/layout/DashboardSidebar/DashboardSidebar';
import RegistrationPage from './pages/calendar/RegistrationPage';
import CalendarView from './pages/calendar/CalendarView';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard/Dashboard';
import VisitApproval from './pages/visit/VisitApproval';
import VisitCalendar from './pages/visit/VisitCalendar';
import VisitApprovedCalendar from './pages/visit/VisitApprovedCalendar';
import MeetingCalendar from './pages/meetings/MeetingCalendar';
import MeetingApproval from './pages/meetings/MeetingApproval';
import MeetingApprovedCalendar from './pages/meetings/MeetingApprovedCalendar';
import ProgramCalendar from './pages/program/ProgramCalendar';
import ProgramApproval from './pages/program/ProgramApproval';
import ProgramApprovedCalendar from './pages/program/ProgramApprovedCalendar';
import CreateProgram from './pages/program/CreateProgram';
import MacApplication from './pages/mac/MacApplication';
import MacScrutiny from './pages/mac/MacScrutiny';
import MacApproval from './pages/mac/MacApproval';
import MacReports from './pages/mac/MacReports';

const { Content, Sider, Header } = Layout;

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/calendar/registration" element={<RegistrationPage />} />
      <Route path="/calendar/view" element={<CalendarView />} />
      <Route path="/visit/approval" element={<VisitApproval />} />
      <Route path="/visit/calendar" element={<VisitCalendar />} />
      <Route path="/visit/approved" element={<VisitApprovedCalendar />} />
      <Route path="/meetings/approval" element={<MeetingApproval />} />
      <Route path="/meetings/calendar" element={<MeetingCalendar />} />
      <Route path="/meetings/approved" element={<MeetingApprovedCalendar />} />
      <Route path="/program/create" element={<CreateProgram />} />
      <Route path="/program/approval" element={<ProgramApproval />} />
      <Route path="/program/calendar" element={<ProgramCalendar />} />
      <Route path="/program/approved" element={<ProgramApprovedCalendar />} />
      <Route path="/mac/application" element={<MacApplication />} />
      <Route path="/mac/scrutiny" element={<MacScrutiny />} />
      <Route path="/mac/approval" element={<MacApproval />} />
      <Route path="/mac/reports" element={<MacReports />} />
    </Routes>
  );
};

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed ? 80 : 200;

  return (
    <Router>
      <Layout hasSider>
        <Sider 
          width={sidebarWidth} 
          theme="light" 
          className="fixed left-0 top-0 bottom-0 z-10"
          collapsed={collapsed}
          collapsible
          onCollapse={setCollapsed}
          trigger={null}
          style={{ 
            overflow: 'auto',
            height: '100vh',
            position: 'fixed',
            borderRight: '1px solid #e5e7eb',
            transition: 'all 0.2s'
          }}
        >
          <DashboardSidebar 
            collapsed={collapsed} 
            onCollapse={setCollapsed}
          />
        </Sider>
        <Layout style={{ 
          marginLeft: sidebarWidth,
          transition: 'margin-left 0.2s'
        }}>
          <Header 
            className="fixed top-0 right-0 z-10 bg-white px-4 flex justify-between items-center h-16 border-b border-gray-200"
            style={{ 
              left: sidebarWidth,
              transition: 'left 0.2s'
            }}
          >
            <div className="flex items-center">
              <span className="text-gray-600">Logged in as: Ujjwal</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span>Hon. Deputy Chief Minister Office</span>
                <Avatar src="/avatar.png" />
              </div>
              <Select
                defaultValue="English"
                style={{ width: 100 }}
                options={[
                  { value: 'English', label: 'English' },
                  { value: 'Marathi', label: 'मराठी' }
                ]}
              />
            </div>
          </Header>
          <Content style={{ marginTop: 64 }}>
            <AppRoutes />
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App; 