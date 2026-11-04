import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ComingSoon from "@/components/ComingSoon";
import EventCard from "@/features/Events/EventCard";
import { eventsByYear } from "@/features/Events/events-data";
import { groupEvents, montrealToday } from "@/features/Events/event-schedule";
import "./Collections.css";
import "./Events.css";

const years = (Object.keys(eventsByYear) as (keyof typeof eventsByYear)[]).sort().reverse();

export default function Events() {
  const today = montrealToday();

  return (
    <div className="collection-page events-page">
      <header className="collection-heading">
        <p className="collection-kicker">AKCSE McGill</p>
        <h1>Events</h1>
        <p>Workshops, talks, and time together. See what’s coming up and look back at past events.</p>
      </header>
      <Tabs defaultValue={years[0]}>
        <div className="collection-year-heading">
          <p>Academic year</p>
          <TabsList className="collection-year-tabs" aria-label="Academic year">
            {years.map((year) => (
              <TabsTrigger key={year} value={year}>{year.replace("-", "–")}</TabsTrigger>
            ))}
          </TabsList>
        </div>
        {years.map((year) => {
          const { upcoming, past } = groupEvents(eventsByYear[year], year, today);
          return (
            <TabsContent key={year} value={year}>
              {upcoming.length > 0 && (
                <section className="events-section" aria-labelledby={`upcoming-${year}`}>
                  <div className="events-section-heading">
                    <h2 id={`upcoming-${year}`}>Coming up</h2>
                    <p>Dates and details as they’re announced.</p>
                  </div>
                  <div className="events-schedule">
                    {upcoming.map(([key, event]) => <EventCard key={key} event={event} title={key} upcoming />)}
                  </div>
                </section>
              )}
              {past.length > 0 && (
                <section className="events-section" aria-labelledby={`past-${year}`}>
                  <div className="events-section-heading">
                    <h2 id={`past-${year}`}>Past events</h2>
                    <p>{past.length} events · {year.replace("-", "–")}</p>
                  </div>
                  <div className="events-grid">
                    {past.map(([key, event]) => <EventCard key={key} event={event} title={key} />)}
                  </div>
                </section>
              )}
              {upcoming.length === 0 && past.length === 0 && (
                <ComingSoon title={`${year.replace("-", "–")} events`} description="Our event lineup will be announced here. Check back for updates." />
              )}
            </TabsContent>
          );
        })}
      </Tabs>
      <aside className="collection-footer">
        <p>Event announcements and registration updates.</p>
        <a href="https://www.instagram.com/akcse_mcgill/" target="_blank" rel="noopener noreferrer">
          Follow @akcse_mcgill <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </aside>
    </div>
  );
}
