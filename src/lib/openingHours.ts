export const OPENS = 10;
export const CLOSES = 21;
export const OPEN_NOW = "Open now";
export const DAILY_HOURS = "Daily, 10 AM – 9 PM";
export const HOURS = `${DAILY_HOURS} (Paris time)`;

const parisHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Paris",
  hour: "2-digit",
  hourCycle: "h23",
});

export function officeStatus(now = new Date()) {
  const hour = Number(parisHour.format(now));
  if (hour < OPENS) return "Opens 10 AM";
  if (hour >= CLOSES) return "Opens tomorrow 10 AM";
  return OPEN_NOW;
}
