import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { MemberInfo } from "./members";

interface MemberModalProps {
  name: string;
  roleLabel: string;
  images: string[];
  photoRotations?: MemberInfo["photoRotations"];
}

export function MemberModal({ name, roleLabel, images, photoRotations }: MemberModalProps) {
  return (
    <DialogContent className="executive-detail">
      <DialogHeader className="gap-2 pr-6 text-left">
        <p className="collection-kicker">AKCSE McGill · Executives</p>
        <DialogTitle>{name}</DialogTitle>
        <DialogDescription className="text-sm text-neutral-600">{roleLabel}</DialogDescription>
      </DialogHeader>
      <MemberPhotoGallery name={name} images={images} photoRotations={photoRotations} />
    </DialogContent>
  );
}

function MemberPhotoGallery({ name, images, photoRotations }: Pick<MemberModalProps, "name" | "images" | "photoRotations">) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const rotation = photoRotations?.[selectedIndex] ?? 0;
  const quarterTurn = rotation === 90 || rotation === 270;

  if (images.length === 0) {
    return <p className="executive-gallery-empty">No photos available yet.</p>;
  }

  return (
    <div className="executive-gallery">
      <div className="executive-gallery-heading">
        <p aria-live="polite" aria-atomic="true">Photo {selectedIndex + 1} of {images.length}</p>
        {images.length > 1 && <div className="executive-gallery-controls">
          <button type="button" aria-label="Previous photo" onClick={() => setSelectedIndex((index) => (index - 1 + images.length) % images.length)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => setSelectedIndex((index) => (index + 1) % images.length)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>}
      </div>
      <div className={quarterTurn ? "executive-gallery-frame executive-gallery-frame-rotated" : "executive-gallery-frame"}>
        <img
          src={images[selectedIndex]}
          alt={`${name} — photo ${selectedIndex + 1} of ${images.length}`}
          className="executive-gallery-image"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
      </div>
      {images.length > 1 && <div className="executive-gallery-thumbnails" role="group" aria-label={`Choose a photo of ${name}`}>
        {images.map((image, index) => (
          <button type="button" key={image} aria-label={`Show photo ${index + 1} of ${name}`} aria-pressed={selectedIndex === index} onClick={() => setSelectedIndex(index)}>
            <img src={image} alt="" loading="lazy" style={{ transform: `rotate(${photoRotations?.[index] ?? 0}deg)` }} />
          </button>
        ))}
      </div>}
    </div>
  );
}
