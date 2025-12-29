import { render, screen } from "@testing-library/react";
import Calendar from "./Calendar";

describe("Calendar component", () => {
  test("renders correct month and year from date prop", () => {
    render(<Calendar date={new Date("2022-10-03")} />);

    expect(screen.getByText("October 2022")).toBeInTheDocument();
  });

  test("renders all days of the week", () => {
    render(<Calendar date={new Date("2022-10-03")} />);

    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

    weekdays.forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  test("highlights the selected date", () => {
    render(<Calendar date={new Date("2022-10-03")} />);

    const selectedCell = screen.getByText("3");
    expect(selectedCell).toHaveClass("selected");
  });

  test("renders correct number of days for the month", () => {
    render(<Calendar date={new Date("2022-10-03")} />);

    const days = screen.getAllByText(
      (_, element) => element.textContent >= 1 && element.textContent <= 31
    );

    expect(days.length).toBeGreaterThanOrEqual(31);
  });
});
