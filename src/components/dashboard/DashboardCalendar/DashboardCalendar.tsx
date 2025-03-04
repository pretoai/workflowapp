import React from 'react';
import { Card, Calendar, Radio, Button } from 'antd';
import type { CalendarMode } from 'antd/es/calendar/generateCalendar';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const DashboardCalendar: React.FC = () => {
  const [mode, setMode] = React.useState<CalendarMode>('month');
  const [currentDate, setCurrentDate] = React.useState(dayjs());

  const handleModeChange = (e: any) => {
    setMode(e.target.value);
  };

  const handlePrevMonth = () => {
    setCurrentDate(currentDate.subtract(1, 'month'));
  };

  const handleNextMonth = () => {
    setCurrentDate(currentDate.add(1, 'month'));
  };

  const headerRender = ({ value }: any) => {
    return (
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center space-x-2">
          <Button icon={<LeftOutlined />} onClick={handlePrevMonth} />
          <Button icon={<RightOutlined />} onClick={handleNextMonth} />
          <Button>today</Button>
        </div>
        <div className="text-lg font-medium">
          {value.format('MMMM YYYY')}
        </div>
        <Radio.Group 
          value={mode} 
          onChange={handleModeChange}
          className="bg-gray-100 p-1 rounded"
        >
          <Radio.Button value="month">Month</Radio.Button>
          <Radio.Button value="week">Week</Radio.Button>
          <Radio.Button value="day">Day</Radio.Button>
        </Radio.Group>
      </div>
    );
  };

  return (
    <Card className="shadow-sm">
      <Calendar 
        mode={mode}
        headerRender={headerRender}
        value={currentDate}
        onSelect={(date) => setCurrentDate(date)}
        className="dashboard-calendar"
      />
    </Card>
  );
};

export default DashboardCalendar; 