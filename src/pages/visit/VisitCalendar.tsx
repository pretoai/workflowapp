import React from 'react';
import CalendarView from '../calendar/CalendarView';

const VisitCalendar: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Visit Calendar</h1>
      <CalendarView />
    </div>
  );
};

export default VisitCalendar; 