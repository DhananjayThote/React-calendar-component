export default function CalendarHeader({ monthName, year }) {
  return (
    <div className="calendar-header">
      {monthName} {year}
    </div>
  );
}
