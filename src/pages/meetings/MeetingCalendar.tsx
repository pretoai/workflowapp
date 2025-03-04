import React from 'react';
import CalendarView from '../calendar/CalendarView';

const MeetingCalendar: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Meeting Calendar</h1>
      <CalendarView />
    </div>
  );
};

export default MeetingCalendar; 