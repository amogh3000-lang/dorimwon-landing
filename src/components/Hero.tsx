import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

export function Hero() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
        <div className="flex-1 lg:order-2">
          {/* priority: this is the page's LCP element, must not be lazy-loaded */}
          <PhotoFrame src={media.heroDirector.src} alt={media.heroDirector.alt} aspect="4:3" priority />
        </div>
        <div className="flex-1 lg:order-1">
          <h1 className="font-serif-kr text-3xl font-bold leading-snug text-ink md:text-4xl lg:text-5xl">
            부산 대연동 고수차·보이차 전문 공간, 도림원
          </h1>
          <p className="mt-6 text-base leading-relaxed text-ink-soft md:text-lg">
            한 잔의 차에 담긴 시간, 산지, 제다, 품평의 깊이를 전합니다.
            <br />
            도림원은 한중차문화 연구와 고수차 교육을 바탕으로 보이차의 본질을 알기 쉽게 전하는 차문화
            공간입니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-forest px-6 py-3 text-center font-medium text-ivory shadow-md transition-colors hover:bg-forest-dark"
            >
              수업 문의하기
            </a>
            <a
              href="#contact"
              className="rounded-full border border-gold bg-umber px-6 py-3 text-center font-medium text-ivory shadow-md transition-colors hover:bg-umber-dark"
            >
              고수차 상담하기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
