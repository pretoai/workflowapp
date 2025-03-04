import React from 'react';
import { Calendar as AntCalendar } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import type { CalendarMode } from 'antd/es/calendar/generateCalendar';
import './VisitApprovedCalendar.css';

interface Event {
  id: string;
  title: string;
  start: string;
  end: string;
  status: string;
  type: string;
}

const VisitApprovedCalendar: React.FC = () => {
  // Mock data - replace with actual API call
  const events: Event[] = [
    {
      id: '1',
      title: 'Approved Visit to Mumbai',
      start: '2024-03-20 10:00',
      end: '2024-03-20 12:00',
      status: 'approved',
      type: 'visit'
    },
    // Add more events as needed
  ];

  const dateCellRender = (value: Dayjs) => {
    const listData = events.filter(
      event => 
        dayjs(event.start).format('YYYY-MM-DD') === value.format('YYYY-MM-DD') &&
        event.status === 'approved'
    );

    return (
      <ul className="events">
        {listData.map(item => (
          <li key={item.id}>
            <span className="event-item approved">{item.title}</span>
          </li>
        ))}
      </ul>
    );
  };

  const handlePanelChange = (value: Dayjs, mode: CalendarMode) => {
    console.log(value.format('YYYY-MM-DD'), mode);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Approved Visit Calendar</h1>
      <div className="bg-white rounded-lg shadow">
        <AntCalendar 
          className="custom-calendar"
          dateCellRender={dateCellRender}
          onPanelChange={handlePanelChange}
        />
      </div>
    </div>
  );
};

export default VisitApprovedCalendar; 