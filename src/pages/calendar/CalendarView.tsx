import React from 'react';
import Calendar, { CalendarEvent } from '../../components/calendar/Calendar';
import { message } from 'antd';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

const CalendarView: React.FC = () => {
  // Sample events data - in a real app, this would come from an API
  const sampleEvents: Record<string, CalendarEvent[]> = {
    [dayjs().format('YYYY-MM-DD')]: [
      {
        id: '1',
        title: 'Travel to Mumbai',
        time: '1:30a',
        type: 'General',
        category: 'Travel'
      },
      {
        id: '2',
        title: 'Meeting with Officials',
        time: '8:50a',
        type: 'High',
        category: 'Meeting'
      }
    ],
    [dayjs().add(1, 'day').format('YYYY-MM-DD')]: [
      {
        id: '3',
        title: 'Program at Mantralaya',
        time: '9:00a',
        type: 'VIP',
        category: 'Program'
      },
      {
        id: '4',
        title: 'Review Meeting',
        time: '2:00p',
        type: 'Low',
        category: 'Meeting'
      }
    ]
  };

  const handleDateSelect = (date: Dayjs) => {
    message.info(`Selected date: ${date.format('YYYY-MM-DD')}`);
  };

  const handleEventClick = (event: CalendarEvent) => {
    message.info(`Clicked event: ${event.title}`);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <Calendar
        events={sampleEvents}
        onDateSelect={handleDateSelect}
        onEventClick={handleEventClick}
      />
    </div>
  );
};

export default CalendarView; 