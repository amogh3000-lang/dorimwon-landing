import { SectionHeading } from "@/components/ui/SectionHeading";

const values = [
  {
    title: "산지를 아는 차",
    body: "차는 이름보다 산지와 나무, 제다 과정이 중요합니다. 도림원은 고수차와 보이차를 산지, 수령, 제다 방식, 보관 상태까지 함께 살핍니다.",
  },
  {
    title: "마시는 법을 아는 차",
    body: "좋은 차도 잘못 우리면 깊이를 잃습니다. 도림원은 차를 고르는 법뿐 아니라 물, 온도, 시간, 다구, 품평법까지 함께 전합니다.",
  },
  {
    title: "생활 속에 머무는 차",
    body: "차는 특별한 날만 마시는 것이 아니라, 하루의 기운을 맑게 하고 마음을 가라앉히는 생활문화입니다. 도림원은 차를 일상 속 수련으로 전합니다.",
  },
];

export function CoreValues() {
  return (
    <section id="values" className="bg-ivory-dark">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title="도림원이 지키는 세 가지 기준" />
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-2xl border border-gold/40 bg-ivory p-6 shadow-sm">
              <h3 className="font-serif-kr text-lg font-semibold text-forest">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{value.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
