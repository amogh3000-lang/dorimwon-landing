import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  return (
    <section id="gallery" className="bg-ivory-dark">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading eyebrow="GALLERY" title="도림원의 공간과 차" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {media.gallery.map((photo) => (
            <PhotoFrame key={photo.src} src={photo.src} alt={photo.alt} aspect="1:1" />
          ))}
        </div>
      </div>
    </section>
  );
}
