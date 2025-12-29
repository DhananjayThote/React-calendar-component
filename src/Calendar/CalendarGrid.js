export default function CalendarGrid({ weeks }) {
  return (
    <>
      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="calendar-row">
          {week.map((cell, cellIndex) => (
            <div
              key={cellIndex}
              className={`calendar-cell ${
                cell.isSelected ? "selected" : ""
              }`}
            >
              {cell.day}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
