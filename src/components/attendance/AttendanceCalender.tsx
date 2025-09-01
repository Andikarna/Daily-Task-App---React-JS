import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";

export function AttendanceCalendar() {
  const [date, setDate] = useState<Date>(new Date());

  return (
    <div className="rounded-lg border p-3 bg-white shadow-sm">
      <Calendar value={date} onChange={(value) => setDate(value as Date)} />
      <p className="mt-2 text-sm text-gray-500 text-center">
        Selected Date: {date.toDateString()}
      </p>
    </div>
  );
}
