import { siteInfo } from "@/data/site";

export function FinalCTA() {
  return (
    <section id="contact" className="bg-ink">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-ivory">
        <p className="font-serif-kr text-xl font-semibold md:text-2xl">깊이 있는 차 한 잔을 찾고 계신가요?</p>
        <p className="mt-2 text-ivory/80">도림원에서 고수차와 보이차의 세계를 직접 만나보세요.</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <a
            href={siteInfo.phoneHref}
            className="rounded-full bg-forest px-6 py-3 font-medium text-ivory shadow-md transition-colors hover:bg-forest-dark"
          >
            전화 문의하기
          </a>
          <a
            href={siteInfo.kakaoUrl}
            className="rounded-full bg-umber px-6 py-3 font-medium text-ivory shadow-md transition-colors hover:bg-umber-dark"
          >
            카카오톡 문의하기
          </a>
          <a
            href={siteInfo.phoneHref}
            className="rounded-full border border-gold px-6 py-3 font-medium text-gold-deep transition-colors hover:bg-gold/10"
          >
            수업 상담하기
          </a>
        </div>
      </div>
    </section>
  );
}
