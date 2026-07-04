import { siteInfo } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function VisitInfo() {
  return (
    <section id="visit" className="bg-ivory-dark">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <SectionHeading title="도림원 방문 및 상담 안내" />
        <dl className="space-y-3 text-base leading-relaxed text-ink-soft md:text-lg">
          <div className="flex gap-2">
            <dt className="font-medium text-forest">주소</dt>
            <dd>{siteInfo.address}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-forest">문의</dt>
            <dd>{siteInfo.phone}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-forest">상담</dt>
            <dd>고수차 구매, 수업 문의, 선물세트 문의, 차문화 교육 문의</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-forest">안내</dt>
            <dd>방문 전 예약 권장</dd>
          </div>
        </dl>
        <a
          href={siteInfo.mapUrl}
          className="mt-8 inline-block rounded-full border border-gold px-6 py-3 font-medium text-gold-deep transition-colors hover:bg-gold/10"
        >
          오시는 길 보기
        </a>
      </div>
    </section>
  );
}
