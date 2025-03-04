import React, { useState } from 'react';
import { Button, Calendar as AntCalendar, Badge, Space, Radio } from 'antd';
import { LeftOutlined, RightOutlined, PrinterOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import './Calendar.css';

export type EventType = 'VIP' | 'High' | 'Low' | 'General';
export type ViewMode = 'month' | 'week' | 'day';

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  type: EventType;
  category: string;
}

interface CalendarProps {
  events: Record<string, CalendarEvent[]>;
  onDateSelect?: (date: Dayjs) => void;
  onEventClick?: (event: CalendarEvent) => void;
}

const Calendar: React.FC<CalendarProps> = ({ events, onDateSelect, onEventClick }) => {
  const [currentDate, setCurrentDate] = useState<Dayjs>(dayjs());
  const [viewMode, setViewMode] = useState<ViewMode>('week');

  const getEventCounts = () => {
    const counts = {
      VIP: 0,
      High: 0,
      Low: 0,
      General: 0
    };

    Object.values(events).flat().forEach(event => {
      counts[event.type]++;
    });

    return counts;
  };

  const eventCounts = getEventCounts();

  const getEventColors = (type: EventType) => {
    switch (type) {
      case 'VIP':
        return { dot: '#E11D48', bg: '#FEE2E2' };
      case 'High':
        return { dot: '#F59E0B', bg: '#FEF3C7' };
      case 'Low':
        return { dot: '#10B981', bg: '#D1FAE5' };
      case 'General':
        return { dot: '#3B82F6', bg: '#DBEAFE' };
      default:
        return { dot: '#000000', bg: '#F3F4F6' };
    }
  };

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
  };

  const formatHeaderDate = () => {
    if (viewMode === 'week') {
      const weekStart = currentDate.startOf('week');
      const weekEnd = currentDate.endOf('week');
      return `${weekStart.format('MMM D')} - ${weekEnd.format('D, YYYY')}`;
    } else if (viewMode === 'day') {
      return currentDate.format('MMMM D, YYYY');
    }
    return currentDate.format('MMMM YYYY');
  };

  const renderTimeColumn = () => {
    const hours = [];
    hours.push(<div key="all-day" className="time-cell all-day">all-day</div>);
    
    // Render all 24 hours for day view, or 6am-5pm for week view
    const startHour = viewMode === 'day' ? 0 : 6;
    const endHour = viewMode === 'day' ? 23 : 17;
    
    for (let hour = startHour; hour <= endHour; hour++) {
      const formattedHour = hour === 0 ? '12am' : 
                           hour < 12 ? `${hour}am` : 
                           hour === 12 ? '12pm' : 
                           `${hour - 12}pm`;
      hours.push(
        <div key={hour} className="time-cell">
          {formattedHour}
        </div>
      );
    }
    return hours;
  };

  const renderWeekGrid = () => {
    const days = [];
    const startOfWeek = currentDate.startOf('week');

    for (let i = 0; i < 7; i++) {
      const currentDay = startOfWeek.add(i, 'day');
      const dateStr = currentDay.format('YYYY-MM-DD');
      const dayEvents = events[dateStr] || [];
      const isToday = currentDay.isSame(dayjs(), 'day');

      days.push(
        <div 
          key={i} 
          className={`day-column ${isToday ? 'today' : ''}`}
        >
          <div className="day-header">
            {currentDay.format('ddd M/D')}
          </div>
          <div className="time-slots">
            <div className="all-day-slot">
              {dayEvents
                .filter(event => event.time === 'all-day')
                .map(event => renderEvent(event))}
            </div>
            {Array.from({ length: 12 }, (_, index) => {
              const hour = index + 6;
              const hourEvents = dayEvents.filter(event => {
                const eventHour = parseInt(event.time.split(':')[0]);
                return eventHour === hour;
              });
              
              return (
                <div key={hour} className="hour-slot">
                  {hourEvents.map(event => renderEvent(event))}
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return days;
  };

  const renderEvent = (event: CalendarEvent) => {
    const colors = getEventColors(event.type);
    return (
      <div 
        key={event.id} 
        className="event-item"
        style={{ backgroundColor: colors.bg }}
        onClick={() => onEventClick?.(event)}
      >
        <div className="event-time">{event.time}</div>
        <div className="event-content">
          {event.category && <span className="event-category">[{event.category}]</span>}
          <span className="event-title">{event.title}</span>
        </div>
      </div>
    );
  };

  const handlePrint = () => {
    window.print();
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    const unit = viewMode === 'month' ? 'month' : viewMode === 'week' ? 'week' : 'day';
    setCurrentDate(direction === 'prev' ? 
      currentDate.subtract(1, unit) : 
      currentDate.add(1, unit)
    );
  };

  const renderMonthView = () => {
    return (
      <AntCalendar
        value={currentDate}
        onChange={(newDate) => setCurrentDate(newDate)}
        cellRender={(date) => {
          const dateStr = date.format('YYYY-MM-DD');
          const dayEvents = events[dateStr] || [];
          return (
            <ul className="events p-0 m-0 list-none">
              {dayEvents.map((event) => (
                <li 
                  key={event.id}
                  className="event-item-month"
                  style={{ backgroundColor: getEventColors(event.type).bg }}
                  onClick={() => onEventClick?.(event)}
                >
                  <Badge
                    color={getEventColors(event.type).dot}
                    text={
                      <span className="text-xs">
                        {event.time} [{event.category}] {event.title}
                      </span>
                    }
                  />
                </li>
              ))}
            </ul>
          );
        }}
        mode="month"
        fullscreen={true}
      />
    );
  };

  const renderWeekView = () => {
    return (
      <div className="calendar-grid">
        <div className="time-column">
          {renderTimeColumn()}
        </div>
        <div className="days-grid">
          {renderWeekGrid()}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const dateStr = currentDate.format('YYYY-MM-DD');
    const dayEvents = events[dateStr] || [];
    
    const renderTimeSlots = () => {
      return Array.from({ length: 24 }, (_, index) => {
        const hour = index;
        const hourEvents = dayEvents.filter(event => {
          const eventHour = parseInt(event.time.split(':')[0]);
          return eventHour === hour;
        });
        
        return (
          <div key={hour} className="time-row">
            <div className="time-label">
              {hour === 0 ? '12am' : 
               hour < 12 ? `${hour}am` : 
               hour === 12 ? '12pm' : 
               `${hour - 12}pm`}
            </div>
            <div className="time-content">
              {hourEvents.map(event => renderEvent(event))}
            </div>
          </div>
        );
      });
    };

    return (
      <div className="day-view-container">
        <div className="day-header-row">
          <div className="time-column-header">all-day</div>
          <div className="day-header">{currentDate.format('dddd')}</div>
        </div>
        <div className="day-body">
          <div className="all-day-row">
            <div className="time-column-cell"></div>
            <div className="all-day-content">
              {dayEvents
                .filter(event => event.time === 'all-day')
                .map(event => renderEvent(event))}
            </div>
          </div>
          <div className="time-grid">
            {renderTimeSlots()}
          </div>
        </div>
      </div>
    );
  };

  const renderCalendarContent = () => {
    switch (viewMode) {
      case 'month':
        return renderMonthView();
      case 'week':
        return renderWeekView();
      case 'day':
        return renderDayView();
      default:
        return renderWeekView();
    }
  };

  return (
    <div className="calendar-container" data-view={viewMode}>
      <div className="calendar-header flex flex-col gap-4 p-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <Space size="middle">
            <Button 
              icon={<PrinterOutlined />} 
              onClick={handlePrint} 
              type="primary"
              className="print-button bg-blue-600 hover:bg-blue-700"
            >
              Print Any Calendar
            </Button>
            <Space size={4}>
              <Button 
                icon={<LeftOutlined />} 
                onClick={() => handleNavigate('prev')}
                className="nav-button"
              />
              <Button 
                onClick={() => setCurrentDate(dayjs())}
                className="today-button"
              >
                Today
              </Button>
              <Button 
                icon={<RightOutlined />} 
                onClick={() => handleNavigate('next')}
                className="nav-button"
              />
            </Space>
          </Space>

          <Radio.Group 
            value={viewMode} 
            onChange={(e) => handleViewModeChange(e.target.value)}
            buttonStyle="solid"
            className="view-mode-group"
          >
            <Radio.Button value="month">month</Radio.Button>
            <Radio.Button value="week">week</Radio.Button>
            <Radio.Button value="day">day</Radio.Button>
          </Radio.Group>
        </div>

        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-medium m-0">{formatHeaderDate()}</h2>
          <div className="event-types flex items-center gap-6">
            {['VIP', 'High', 'Low', 'General'].map((type) => {
              const colors = getEventColors(type as EventType);
              return (
                <div key={type} className="flex items-center">
                  <Badge 
                    color={colors.dot} 
                    text={<span className="text-sm">{type} ({eventCounts[type as EventType]})</span>} 
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {renderCalendarContent()}
    </div>
  );
};

export default Calendar; 