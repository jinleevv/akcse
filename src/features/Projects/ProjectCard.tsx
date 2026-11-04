import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProjectCardProps {
  image: string;
  title: string;
  category: string;
  contributors: string;
  description: string;
  purpose: string;
  achievements: string;
  link: string;
}

export function ProjectCard({ image, title, category, contributors, description, purpose, achievements, link }: ProjectCardProps) {
  return (
    <Dialog>
      <article className="project-row">
        <DialogTrigger asChild>
          <button type="button" className="project-image" aria-label={`Read about ${title}`}>
            <img src={image} alt={`${title} logo`} loading="lazy" />
          </button>
        </DialogTrigger>
        <div className="project-copy">
          <p className="project-category">{category}</p>
          <h3>{title}</h3>
          <p className="project-description">{description}</p>
          <dl className="project-team">
            <dt>Built by</dt>
            <dd>{contributors}</dd>
          </dl>
          <div className="project-links">
            <DialogTrigger asChild>
              <button type="button" aria-label={`Read about ${title}`}>About the project</button>
            </DialogTrigger>
            <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub (opens in a new tab)`}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
      <DialogContent className="project-detail">
        <DialogHeader className="gap-2 pr-5 text-left">
          <p className="project-category">{category}</p>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-7 text-neutral-600">{description}</DialogDescription>
        </DialogHeader>
        <img src={image} alt={`${title} logo`} className="project-detail-image" loading="lazy" />
        <section>
          <h3>The idea</h3>
          <p>{purpose}</p>
        </section>
        <section>
          <h3>What we built</h3>
          <p>{achievements}</p>
        </section>
        <section>
          <h3>Contributors</h3>
          <p>{contributors}</p>
        </section>
        <a href={link} target="_blank" rel="noopener noreferrer" className="project-detail-link">
          View on GitHub <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </DialogContent>
    </Dialog>
  );
}
