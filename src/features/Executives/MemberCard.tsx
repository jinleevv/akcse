import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { MemberModal } from "./MemberModal";
import type { MemberInfo } from "./members";

interface MemberCardProps {
  name: string;
  roleLabel: string;
  info: MemberInfo;
  images: string[];
}

export function MemberCard({ name, roleLabel, info, images }: MemberCardProps) {
  const portrait = images[0];
  const socialLinks = [
    { label: "Instagram", url: info.instagram },
    { label: "LinkedIn", url: info.linkedin },
    { label: "GitHub", url: info.github },
  ].filter((link) => link.url);

  return (
    <Dialog>
      <article className="executive-member">
        {portrait ? (
          <DialogTrigger asChild>
            <button type="button" className="executive-portrait" aria-label={`View photos of ${name}`}>
              <img
                src={portrait}
                alt={name}
                loading="lazy"
                style={{
                  objectPosition: info.avatar?.position ?? "50% 50%",
                  transform: `rotate(${info.photoRotations?.[0] ?? 0}deg) scale(${info.avatar?.scale ?? 1})`,
                  transformOrigin: info.avatar?.position ?? "50% 50%",
                }}
              />
            </button>
          </DialogTrigger>
        ) : (
          <div className="executive-portrait executive-portrait-placeholder" aria-label={`No portrait available for ${name}`}>
            <span aria-hidden="true">{name.split(" ").map((part) => part[0]).join("")}</span>
          </div>
        )}
        <div className="executive-member-copy">
          <p className="executive-role">{roleLabel}</p>
          <h3>{name}</h3>
          <dl className="executive-facts">
            <div><dt>Major</dt><dd>{info.major}</dd></div>
            {info.mbti && <div><dt>MBTI</dt><dd>{info.mbti}</dd></div>}
          </dl>
          <p className="executive-intro">{info.intro}</p>
        </div>
        <div className="executive-member-links">
          {images.length > 0 && (
            <DialogTrigger asChild>
              <button type="button" aria-label={`View ${images.length} ${images.length === 1 ? "photo" : "photos"} of ${name}`}>
                {images.length} {images.length === 1 ? "photo" : "photos"} <span aria-hidden="true">↗</span>
              </button>
            </DialogTrigger>
          )}
          {socialLinks.map(({ label, url }) => (
            <a
              key={label}
              href={url?.startsWith("www.") ? `https://${url}` : url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on ${label} (opens in a new tab)`}
            >
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </article>
      <MemberModal name={name} roleLabel={roleLabel} images={images} photoRotations={info.photoRotations} />
    </Dialog>
  );
}
