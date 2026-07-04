import { siteInfo } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink pb-20 pt-10 text-center text-sm text-ivory/70 md:pb-10">
      <p>{siteInfo.name}</p>
      <p className="mt-1">{siteInfo.address}</p>
      <p className="mt-1">{siteInfo.phone}</p>
    </footer>
  );
}
