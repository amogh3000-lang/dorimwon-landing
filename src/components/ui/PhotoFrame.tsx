import Image from "next/image";

type Aspect = "1:1" | "4:3" | "16:9" | "3:4";

const aspectClassMap: Record<Aspect, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
  "3:4": "aspect-[3/4]",
};

type PhotoFrameProps = {
  src: string;
  alt: string;
  aspect?: Aspect;
  /** true only for the single largest-contentful-paint image (Hero) — skips lazy-loading so it's not delayed */
  priority?: boolean;
  className?: string;
};

export function PhotoFrame({ src, alt, aspect = "4:3", priority = false, className = "" }: PhotoFrameProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-lg ${aspectClassMap[aspect]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        // next/image doesn't set this automatically from `priority` — without it the LCP
        // image doesn't get browser fetch priority, delaying LCP under real network conditions.
        fetchPriority={priority ? "high" : "auto"}
        sizes="(min-width: 1024px) 480px, 100vw"
        className="object-cover"
      />
    </div>
  );
}
