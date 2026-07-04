import { directorProfile } from "@/data/profile";
import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DirectorProfile() {
  return (
    <section id="profile" className="bg-ivory">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title={`도림원 원장 ${directorProfile.name}`} />
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-start">
          <PhotoFrame src={media.directorPortrait.src} alt={media.directorPortrait.alt} aspect="3:4" />
          <div className="space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
            {directorProfile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {directorProfile.careerHighlights.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-gold/40 bg-ivory-dark px-4 py-4 text-center text-sm font-medium text-ink shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
