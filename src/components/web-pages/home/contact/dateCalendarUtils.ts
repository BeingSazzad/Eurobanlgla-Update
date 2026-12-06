export const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export interface CalendarCell {
  iso: string;
  day: number;
}

export function toIso(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

export function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: CalendarCell[] = Array.from({ length: startOffset }, () => ({
    iso: "",
    day: 0,
  }));

  const mm = String(month + 1).padStart(2, "0");
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      iso: `${year}-${mm}-${String(d).padStart(2, "0")}`,
      day: d,
    });
  }
  return cells;
}

export function formatReadableDate(iso: string | null): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  return `${d} ${MONTH_NAMES[m - 1]?.slice(0, 3)} ${y}`;
}
