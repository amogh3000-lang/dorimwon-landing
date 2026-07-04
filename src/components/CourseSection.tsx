import { courses } from "@/data/courses";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CourseSection() {
  return (
    <section id="course" className="bg-ivory-dark">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title="차를 제대로 배우는 도림원 수업" />
        <p className="max-w-3xl text-base leading-relaxed text-ink-soft md:text-lg">
          도림원의 수업은 차를 단순히 마시는 데서 끝나지 않습니다. 중국 6대 차의 이해, 제다법, 품평, 보관,
          산지 구별, 다구 사용법, 보이차 우림법을 단계적으로 배웁니다. 입문자는 차의 기본을 익히고, 깊이
          배우고 싶은 분은 장기 과정과 사범 과정으로 이어갈 수 있습니다.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <li key={course.name} className="rounded-2xl border border-gold/40 bg-ivory p-6 shadow-sm">
              <h3 className="font-serif-kr text-lg font-semibold text-forest">{course.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{course.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
