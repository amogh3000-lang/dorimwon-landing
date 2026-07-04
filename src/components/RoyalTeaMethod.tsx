import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function RoyalTeaMethod() {
  return (
    <section id="royal-tea-method" className="bg-ivory">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title="황궁다법과 한중차문화 연구" />
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-4 text-base leading-relaxed text-ink-soft md:order-2 md:text-lg">
            <p>도림원은 한국과 중국의 차문화를 함께 연구하는 공간입니다.</p>
            <p>
              황궁다법은 중국 황실 문화와 차의 예법이 결합된 귀한 다법으로, 단순한 시연이 아니라 역사와
              예법, 다구, 작법이 함께 어우러진 전통 차문화입니다.
            </p>
            <p>도림원은 차를 통해 한국과 중국의 문화 교류를 이어가며, 차의 이론과 실제를 함께 전합니다.</p>
          </div>
          <div className="md:order-1">
            <PhotoFrame src={media.royalTeaMethod.src} alt={media.royalTeaMethod.alt} aspect="4:3" />
          </div>
        </div>
      </div>
    </section>
  );
}
