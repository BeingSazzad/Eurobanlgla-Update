/** The office's hours, Paris time: Monday to Saturday, 8 AM to 5 PM. */
const OPENS = 8;
const CLOSES = 17;

export const OPEN_NOW = "Open now";

/** "Open now", or when the office opens next, by Paris time wherever the visitor is. */
export function officeStatus(now = new Date()) {
  const part = (type: Intl.DateTimeFormatPartTypes, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", ...options })
      .formatToParts(now)
      .find((p) => p.type === type)?.value ?? "";
  const day = part("weekday", { weekday: "short" });
  const hour = Number(part("hour", { hour: "2-digit", hourCycle: "h23" }));

  if (day === "Sun" || (day === "Sat" && hour >= CLOSES)) return "Opens Monday 8 AM";
  if (hour < OPENS) return "Opens 8 AM";
  if (hour >= CLOSES) return "Opens tomorrow 8 AM";
  return OPEN_NOW;
}
