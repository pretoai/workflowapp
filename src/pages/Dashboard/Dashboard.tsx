import React from 'react';
import { Select } from 'antd';
import DashboardLayout from '../../components/layout/DashboardLayout/DashboardLayout';
import MedicalAssistanceCard from '../../components/dashboard/MedicalAssistanceCard/MedicalAssistanceCard';
import MeetingManagementCard from '../../components/dashboard/MeetingManagementCard/MeetingManagementCard';
import LegalCaseManagementCard from '../../components/dashboard/LegalCaseManagementCard/LegalCaseManagementCard';
import InwardOutwardCard from '../../components/dashboard/InwardOutwardCard/InwardOutwardCard';
import DashboardCalendar from '../../components/dashboard/DashboardCalendar/DashboardCalendar';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Time Filter */}
        <div className="flex justify-end">
          <Select
            defaultValue="daily"
            style={{ width: 120 }}
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
              { value: 'monthly', label: 'Monthly' },
            ]}
          />
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MedicalAssistanceCard />
          <MeetingManagementCard />
          <LegalCaseManagementCard />
          <InwardOutwardCard />
        </div>

        {/* Calendar Section */}
        <div className="mt-6">
          <DashboardCalendar />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard; 