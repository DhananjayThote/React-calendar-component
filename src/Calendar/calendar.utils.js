export function buildCalendar(year, month, selectedDay) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const weeks = [];
  let week = [];

  // start empty cells
  for (let i = 0; i < firstDay; i++) {
    week.push({ day: null, isSelected: false });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    week.push({
      day,
      isSelected: day === selectedDay,
    });

    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  // end empty cells
  while (week.length > 0 && week.length < 7) {
    week.push({ day: null, isSelected: false });
  }

  if (week.length) {
    weeks.push(week);
  }

  return weeks;
}
