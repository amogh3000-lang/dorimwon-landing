import { teaProductCategories } from "@/data/products";
import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TeaProducts() {
  return (
    <section id="tea" className="bg-ivory">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title="고수차와 보이차, 오래된 나무가 전하는 깊이" />
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <PhotoFrame src={media.teaProductsShelf.src} alt={media.teaProductsShelf.alt} aspect="4:3" />
          <div className="space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
            <p>
              고수차는 오랜 세월 땅속 깊이 뿌리내린 차나무에서 얻은 잎으로 만든 차입니다. 특히 교목 고차수는
              수령, 산지, 채엽 시기, 제다 방식에 따라 향과 맛, 기운이 크게 달라집니다.
            </p>
            <p>
              보이차는 시간이 지나며 변화를 품는 차입니다. 좋은 보이차는 처음의 향뿐 아니라 뒤로 갈수록
              이어지는 깊은 여운, 안정감, 균형감이 중요합니다.
            </p>
          </div>
        </div>
        <ul className="mt-10 flex flex-wrap gap-3">
          {teaProductCategories.map((category) => (
            <li
              key={category}
              className="rounded-full border border-gold/50 bg-ivory-dark px-4 py-2 text-sm font-medium text-ink"
            >
              {category}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
