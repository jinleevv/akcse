import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { EventsDetails } from "./TimelineYear";

type EventCardProps = { event: EventsDetails; title: string; upcoming?: boolean };

export default function EventCard({ event, title, upcoming = false }: EventCardProps) {
  const photos = [event.image1, event.image2, event.image3].filter((photo): photo is string => Boolean(photo));

  return (
    <Dialog>
      <article className={upcoming ? "event-schedule-item" : "event-card"}>
        <DialogTrigger asChild>
          <button type="button" className="event-card-trigger" aria-label={`View ${title}`}>
            {upcoming ? (
              <>
                <span className="event-schedule-date">{event.date === "TBA" ? "Date to be announced" : event.date}</span>
                <span className="event-schedule-title">{title}</span>
                <span className="event-schedule-action">Details <span aria-hidden="true">↗</span></span>
              </>
            ) : (
              <>
                {photos[0] && <div className="event-card-photo"><img src={photos[0]} alt={`${title} at AKCSE`} loading="lazy" /></div>}
                <div className="event-card-copy">
                  <p className="event-card-date">{event.date === "TBA" ? "Date not recorded" : event.date}</p>
                  <h3>{title}</h3>
                  <p className="event-card-description">{event.description}</p>
                  <span className="event-card-link">{photos.length > 0 ? `View event · ${photos.length} photos` : "View event"} <span aria-hidden="true">↗</span></span>
                </div>
              </>
            )}
          </button>
        </DialogTrigger>
      </article>
      <DialogContent className="event-detail">
        <div className="event-detail-heading">
          <p className="collection-kicker">AKCSE McGill · {upcoming ? "Coming up" : "Past events"}</p>
          <DialogTitle>{title}</DialogTitle>
          <p className="event-card-date">{event.date}</p>
        </div>
        <DialogDescription className="event-detail-description">{event.description}</DialogDescription>
        {upcoming && event.registrationForm && <div className="event-detail-registration">
          <a className="event-registration-link" href={event.registrationForm} target="_blank" rel="noopener noreferrer">Register <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          {event.deadline && <p>Registration deadline: {event.deadline}</p>}
        </div>}
        {photos.length > 0 && <div>
          {upcoming && <p className="event-gallery-caption">Photos from previous events</p>}
          <div className="event-detail-gallery">{photos.map((photo, index) => <img key={photo} src={photo} alt={`${title}${upcoming ? " — previous event" : ""} — photo ${index + 1}`} loading="lazy" />)}</div>
        </div>}
      </DialogContent>
    </Dialog>
  );
}
