const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function CalendarWeekdays() {
  return (
    <div className="calendar-row calendar-days">
      {DAYS.map((day) => (
        <div key={day} className="calendar-cell calendar-day">
          {day}
        </div>
      ))}
    </div>
  );
}
