import React, { useState } from 'react';
import DashboardHeader from '../DashboardHeader/DashboardHeader';
import DashboardSidebar from '../DashboardSidebar/DashboardSidebar';
import Footer from '../Footer/Footer';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar collapsed={collapsed} onCollapse={setCollapsed} />
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        <DashboardHeader collapsed={collapsed} />
        <main className="flex-1 p-6 mt-16">
          {children}
        </main>
        <div className="relative z-0">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout; 