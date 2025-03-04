import React from 'react';
import { Select } from 'antd';
import MedicalAssistanceCard from '../../components/dashboard/MedicalAssistanceCard/MedicalAssistanceCard';
import MeetingManagementCard from '../../components/dashboard/MeetingManagementCard/MeetingManagementCard';
import LegalCaseManagementCard from '../../components/dashboard/LegalCaseManagementCard/LegalCaseManagementCard';
import InwardOutwardCard from '../../components/dashboard/InwardOutwardCard/InwardOutwardCard';
import DashboardCalendar from '../../components/dashboard/DashboardCalendar/DashboardCalendar';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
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
        <InwardOutwardCard 
          title="Inward Applications" 
          count={10} 
          description="Total inward applications received" 
        />
      </div>

      {/* Calendar Section */}
      <div className="mt-6">
        <DashboardCalendar />
      </div>
    </div>
  );
};

export default Dashboard; 