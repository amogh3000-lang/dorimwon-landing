// Centralizes every real photo's path + alt text so no component hardcodes an image path directly.
// Source photos are optimized WebP (long edge <=1920px, quality 84) via scripts/optimize-images.mjs.
export const media = {
  heroDirector: {
    src: "/images/director-hero.webp",
    alt: "다구 앞에서 차를 우리는 도림원 원장 이근주",
  },
  directorPortrait: {
    src: "/images/director-portrait.webp",
    alt: "찻자리에 앉아 있는 도림원 원장 이근주",
  },
  royalTeaMethod: {
    src: "/images/royal-tea-method.webp",
    alt: "전통 다법 자리에 앉은 도림원 원장 이근주",
  },
  teaProductsShelf: {
    src: "/images/tea-products-shelf.webp",
    alt: "도림원 명차 가격 안내판과 진열된 고수차",
  },
  gallery: [
    { src: "/images/bangwei-guyi-tea.webp", alt: "대나무통에 보관된 방채 고수차" },
    { src: "/images/gallery-teapots.webp", alt: "도림원에 진열된 자사호 다구들" },
    { src: "/images/gallery-tea-cakes.webp", alt: "색색의 종이로 포장된 고수차 병차 진열" },
    { src: "/images/gallery-ancient-tree.webp", alt: "원시림 고차수를 올려다본 사진" },
  ],
} as const;
