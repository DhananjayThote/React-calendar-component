import CalendarHeader from "./CalendarHeader";
import CalendarWeekdays from "./CalendarWeekdays";
import CalendarGrid from "./CalendarGrid";
import { buildCalendar } from "./calendar.utils";
import "./Calendar.css";

export default function Calendar({ date }) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();
  const monthName = date.toLocaleString("default", { month: "long" });

  const weeks = buildCalendar(year, month, selectedDay);

  return (
    <div className="calendar">
      <CalendarHeader monthName={monthName} year={year} />
      <CalendarWeekdays />
      <CalendarGrid weeks={weeks} />
    </div>
  );
}
