import React from 'react';
import CalendarView from '../calendar/CalendarView';

const ProgramCalendar: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Program Calendar</h1>
      <CalendarView />
    </div>
  );
};

export default ProgramCalendar; 