import { siteInfo } from "@/data/site";

export function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-gold/40 bg-ink md:hidden">
      <a href={siteInfo.phoneHref} className="flex flex-1 items-center justify-center py-3 text-sm font-medium text-ivory">
        전화 문의
      </a>
      <a
        href="#contact"
        className="flex flex-1 items-center justify-center border-l border-gold/40 bg-forest py-3 text-sm font-medium text-ivory"
      >
        수업 문의
      </a>
    </div>
  );
}
