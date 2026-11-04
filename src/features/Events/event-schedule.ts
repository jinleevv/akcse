import type { EventsDetails } from "./TimelineYear";

export function montrealToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Montreal",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function groupEvents(events: Record<string, EventsDetails>, academicYear: string, today: string) {
  // Undated events stay in the schedule until their academic year has ended.
  // Month-only dates remain current throughout the announced month.
  const endOf = (event: EventsDetails) => event.endsOn
    ? event.endsOn.length === 7 ? `${event.endsOn}-31` : event.endsOn
    : `${academicYear.split("-")[1]}-08-31`;
  const entries = Object.entries(events);
  return {
    upcoming: entries.filter(([, event]) => endOf(event) >= today)
      .sort((a, b) => endOf(a[1]).localeCompare(endOf(b[1]))),
    past: entries.filter(([, event]) => endOf(event) < today)
      .sort((a, b) => endOf(b[1]).localeCompare(endOf(a[1]))),
  };
}
