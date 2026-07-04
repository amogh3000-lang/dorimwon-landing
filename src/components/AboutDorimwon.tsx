import { SectionHeading } from "@/components/ui/SectionHeading";

const paragraphs = [
  "도림원은 2003년 부산에서 시작되어 현재 부산 남구 대연동에서 운영되고 있는 고수차·보이차 전문 공간입니다.",
  "중국 6대 차의 제다와 품평, 보이차의 산지와 보관, 차를 마시는 법과 차문화의 정신을 함께 배울 수 있는 곳입니다.",
  "도림원은 차를 단순한 음료로 보지 않습니다. 차밭과 산지, 제다 과정, 보관의 시간, 마시는 사람의 마음까지 함께 살피는 문화로 이해합니다.",
];

export function AboutDorimwon() {
  return (
    <section id="about" className="bg-ivory-dark">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <SectionHeading title="차를 마시는 공간을 넘어, 차문화를 연구하고 전하는 곳" />
        <div className="space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
