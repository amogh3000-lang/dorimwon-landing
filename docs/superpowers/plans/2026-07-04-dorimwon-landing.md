# 도림원 랜딩페이지 Implementation Plan (v2 — 실제 사진 + Gallery + 배포)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Tasks are grouped into 8 checkpoints (Hero → About → Program → Gallery → Location → Contact → SEO → QA); pause for user approval after each checkpoint's final task.

**Goal:** Build the Dorimwon (도림원) single-page Next.js landing site using the user's exact Korean copy, real shop/product/director photographs (no AI-generated or placeholder imagery), a 5+1-color brand token system, WCAG-conscious accessibility, and a production deploy to Vercel.

**Architecture:** Next.js App Router + TypeScript, Tailwind CSS v4 (CSS-first `@theme` tokens). Content lives in typed `data/*.ts` modules; a `data/media.ts` module centralizes every real photo's path + alt text. `next/image` (via the shared `PhotoFrame` component) provides responsive cropping, lazy loading, and automatic WebP/AVIF negotiation — no separate image-conversion pipeline is needed. Vitest + React Testing Library cover component logic; `next build` + a Lighthouse/manual pass cover what jsdom cannot (fonts, image optimization, real performance).

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS v4, Vitest, @testing-library/react, next/font/google (Noto Serif KR, Noto Sans KR), next/image, next/og, Vercel CLI.

## Global Constraints

- Color tokens only: `ink`, `ink-soft`, `forest`, `forest-dark`, `umber`, `umber-dark`, `gold` (decorative/borders only), `gold-deep` (text — meets WCAG AA contrast on `ivory`), `ivory`, `ivory-dark`. No ad-hoc hex in components.
- Headings use a serif ("명조 계열") font; body uses a gothic ("고딕 계열") font.
- **Real photography only.** Every image slot in Hero, DirectorProfile, RoyalTeaMethod, TeaProducts, and Gallery uses one of the real photographs selected below. **No AI-generated images** (the user's own reference photo `Gemini_Generated_Image_3x6rto3x6rto3x6r.png` was confirmed AI-generated via its Gemini watermark and is explicitly excluded).
- Selected real photos (source → destination, both under the user's own `C:\Users\SAMSUNG\Desktop\도림원\` folder, confirmed by the user to have no legal/rights issue):
  - `KakaoTalk_20260618_101041575_02.jpg` → `public/images/director-hero.jpg` (Hero, `priority`)
  - `KakaoTalk_20260618_101041575_01.jpg` → `public/images/director-portrait.jpg` (DirectorProfile)
  - `KakaoTalk_20260618_101041575_03.jpg` → `public/images/royal-tea-method.jpg` (RoyalTeaMethod)
  - `KakaoTalk_20260618_003317324_01.jpg` → `public/images/tea-products-shelf.jpg` (TeaProducts)
  - `KakaoTalk_20260618_003317324_02.jpg` → `public/images/bangwei-guyi-tea.jpg` (Gallery)
  - `KakaoTalk_20260618_003317324_09.jpg` → `public/images/gallery-teapots.jpg` (Gallery)
  - `KakaoTalk_20260618_003317324_17.jpg` → `public/images/gallery-tea-cakes.jpg` (Gallery)
  - `KakaoTalk_20260618_003317324_04.jpg` → `public/images/gallery-ancient-tree.jpg` (Gallery)
- Mobile-first responsive; profile career-highlight cards render single-column on mobile.
- No auto-sliding carousels; only a subtle scroll fade-in (`FadeIn`/`useInView`), unchanged in feel but should read as smooth/premium, not abrupt.
- All body copy is the user's exact provided Korean text — no invented health claims, no unverified career facts. The one new section (`Gallery`) gets restrained, factual copy only ("도림원의 공간과 차"), no marketing embellishment.
- Phone number `010-5195-8858` is a `tel:` link. Kakao channel link and map link remain centralized placeholders in `data/site.ts` (`kakaoUrl: '#'`, `mapUrl: '#'`).
- No unnecessary dependencies — only what's listed in Tech Stack. Every non-trivial component/function gets one short comment explaining *why*, not *what*.
- Performance target: Lighthouse Performance ≥ 90. Accessibility: WCAG-conscious (contrast, focus states, landmarks, alt text, heading order).
- Final deploy: `vercel --prod` (user has confirmed the Vercel CLI/account is already connected on this machine).

---

## Checkpoint 1: Hero

### Task 1: Project scaffold, brand tokens, fonts, accessibility base styles

**Files:**
- Create: entire Next.js project via `create-next-app` (App Router, TypeScript, Tailwind, ESLint, `src/` dir, `@/*` alias)
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx` (fonts only — metadata/JSON-LD/skip-link land in Task 17)

**Interfaces:**
- Produces: Tailwind utilities `bg-ink`, `text-ink-soft`, `bg-forest`, `bg-forest-dark`, `bg-umber`, `bg-umber-dark`, `border-gold`, `text-gold-deep`, `bg-ivory`, `bg-ivory-dark`, plus `font-serif-kr`/`font-sans-kr`. A global `:focus-visible` ring on interactive elements, relied on by every later component without further setup.

- [ ] **Step 1: Scaffold the Next.js project**

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```
Accept defaults for any prompt not covered by flags. The directory is already a git repo, so the CLI skips `git init`.

- [ ] **Step 2: Replace `src/app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-ink: #1c1c1a;
  --color-ink-soft: #3a3a36;
  --color-forest: #1f3d2c;
  --color-forest-dark: #14291d;
  --color-umber: #6b4a30;
  --color-umber-dark: #52381f;
  --color-gold: #c8a15b;
  /* darker than --color-gold: meets WCAG AA (4.5:1) for text on ivory; --color-gold stays for borders/backgrounds only */
  --color-gold-deep: #8a6a2e;
  --color-ivory: #f7f3ea;
  --color-ivory-dark: #efe8d8;

  --font-serif-kr: var(--font-noto-serif-kr);
  --font-sans-kr: var(--font-noto-sans-kr);
}

body {
  background-color: var(--color-ivory);
  color: var(--color-ink);
}

/* visible keyboard-focus ring on every interactive element, site-wide */
a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-gold-deep);
  outline-offset: 2px;
}
```

- [ ] **Step 3: Wire the Korean fonts in `src/app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-serif-kr",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSerifKr.variable} ${notoSansKr.variable} font-sans-kr antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Verify the scaffold builds and lints**

Run: `npm run lint` — expect no errors.
Run: `npm run build` — expect success.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "Scaffold Next.js project with brand tokens, fonts, and focus-visible base styles"
```

---

### Task 2: Testing harness (Vitest + React Testing Library)

**Files:**
- Create: `vitest.config.ts`, `src/test/setup.ts`, `src/test/sanity.test.ts`
- Modify: `package.json` (`test`, `test:watch` scripts)

**Interfaces:**
- Produces: `npm test` (CI mode) / `npm run test:watch`. Every later test file relies on jsdom + `@/*` alias resolution + jest-dom matchers + global `describe/it/expect`.

- [ ] **Step 1: Install dependencies**

```bash
npm install -D vitest @vitejs/plugin-react vite-tsconfig-paths jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 2: `vitest.config.ts`**

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    globals: true,
  },
});
```

- [ ] **Step 3: `src/test/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 4: `src/test/sanity.test.ts`**

```ts
import { describe, expect, it } from "vitest";

describe("vitest harness", () => {
  it("runs a basic assertion", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 5: Add scripts to `package.json`**

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 6: Run it**

Run: `npm test` — expect 1 passed test file.

- [ ] **Step 7: Commit**

```bash
git add vitest.config.ts src/test package.json package-lock.json
git commit -m "Add Vitest + React Testing Library harness"
```

---

### Task 3: Real image assets

**Files:**
- Create: `public/images/director-hero.jpg`, `public/images/director-portrait.jpg`, `public/images/royal-tea-method.jpg`, `public/images/tea-products-shelf.jpg`, `public/images/bangwei-guyi-tea.jpg`, `public/images/gallery-teapots.jpg`, `public/images/gallery-tea-cakes.jpg`, `public/images/gallery-ancient-tree.jpg`
- Create: `src/data/media.ts`

**Interfaces:**
- Produces: `media: { heroDirector, directorPortrait, royalTeaMethod, teaProductsShelf, gallery: Array<{src, alt}> }` from `@/data/media` — every image-bearing component in later tasks imports from here (no component hardcodes an image path directly).

- [ ] **Step 1: Copy the selected source photos into `public/images`**

```bash
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_101041575_02.jpg" "public/images/director-hero.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_101041575_01.jpg" "public/images/director-portrait.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_101041575_03.jpg" "public/images/royal-tea-method.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_003317324_01.jpg" "public/images/tea-products-shelf.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_003317324_02.jpg" "public/images/bangwei-guyi-tea.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_003317324_09.jpg" "public/images/gallery-teapots.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_003317324_17.jpg" "public/images/gallery-tea-cakes.jpg"
cp "C:\Users\SAMSUNG\Desktop\도림원\KakaoTalk_20260618_003317324_04.jpg" "public/images/gallery-ancient-tree.jpg"
```
(If invoked from Bash/git-bash, Windows paths with backslashes still work when quoted as above; if invoked from PowerShell, use `Copy-Item` with the same paths instead.)

- [ ] **Step 2: Write `src/data/media.ts`**

```ts
// Centralizes every real photo's path + alt text so no component hardcodes an image path directly.
export const media = {
  heroDirector: {
    src: "/images/director-hero.jpg",
    alt: "다구 앞에서 차를 우리는 도림원 원장 이근주",
  },
  directorPortrait: {
    src: "/images/director-portrait.jpg",
    alt: "찻자리에 앉아 있는 도림원 원장 이근주",
  },
  royalTeaMethod: {
    src: "/images/royal-tea-method.jpg",
    alt: "전통 다법 자리에 앉은 도림원 원장 이근주",
  },
  teaProductsShelf: {
    src: "/images/tea-products-shelf.jpg",
    alt: "도림원 명차 가격 안내판과 진열된 고수차",
  },
  gallery: [
    { src: "/images/bangwei-guyi-tea.jpg", alt: "대나무통에 보관된 방채 고수차" },
    { src: "/images/gallery-teapots.jpg", alt: "도림원에 진열된 자사호 다구들" },
    { src: "/images/gallery-tea-cakes.jpg", alt: "색색의 종이로 포장된 고수차 병차 진열" },
    { src: "/images/gallery-ancient-tree.jpg", alt: "원시림 고차수를 올려다본 사진" },
  ],
} as const;
```

- [ ] **Step 3: Verify the files exist**

Run: `ls public/images` — expect all 8 files listed.

- [ ] **Step 4: Commit**

```bash
git add public/images src/data/media.ts
git commit -m "Add real photography assets and centralized media data"
```

---

### Task 4: UI primitives — PhotoFrame, SectionHeading, site data

**Files:**
- Create: `src/data/site.ts`
- Create: `src/components/ui/PhotoFrame.tsx`, `src/components/ui/PhotoFrame.test.tsx`
- Create: `src/components/ui/SectionHeading.tsx`, `src/components/ui/SectionHeading.test.tsx`

**Interfaces:**
- Produces: `siteInfo: { name, phone, phoneHref, address, kakaoUrl, mapUrl }` from `@/data/site`.
- Produces: `<PhotoFrame src, alt, aspect?: '1:1'|'4:3'|'16:9'|'3:4', priority?: boolean, className?: string>` from `@/components/ui/PhotoFrame` — the one place `next/image` is used, so every real photo gets consistent rounding/shadow/crop/lazy-loading behavior.
- Produces: `<SectionHeading eyebrow?: string, title: string, className?: string>` from `@/components/ui/SectionHeading`.

- [ ] **Step 1: `src/data/site.ts`**

```ts
export const siteInfo = {
  name: "도림원",
  phone: "010-5195-8858",
  phoneHref: "tel:01051958858",
  address: "부산광역시 남구 천제등로 11, 대연동",
  // TODO: 실제 카카오톡 채널 URL이 확정되면 아래 값을 교체하세요.
  kakaoUrl: "#",
  // TODO: 실제 네이버지도 또는 카카오맵 링크가 확정되면 아래 값을 교체하세요.
  mapUrl: "#",
} as const;
```

- [ ] **Step 2: Write the failing test — `src/components/ui/PhotoFrame.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PhotoFrame } from "./PhotoFrame";

describe("PhotoFrame", () => {
  it("renders the image with the given alt text", () => {
    render(<PhotoFrame src="/images/director-hero.jpg" alt="원장 이근주" />);
    expect(screen.getByAltText("원장 이근주")).toBeInTheDocument();
  });

  it("applies the requested aspect-ratio class to the wrapper", () => {
    const { container } = render(<PhotoFrame src="/images/x.jpg" alt="찻잔" aspect="1:1" />);
    expect(container.firstChild).toHaveClass("aspect-square");
  });

  it("defaults to the 4:3 aspect class", () => {
    const { container } = render(<PhotoFrame src="/images/x.jpg" alt="차실" />);
    expect(container.firstChild).toHaveClass("aspect-[4/3]");
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- PhotoFrame` — expect FAIL, module not found.

- [ ] **Step 4: Implement `src/components/ui/PhotoFrame.tsx`**

```tsx
import Image from "next/image";

type Aspect = "1:1" | "4:3" | "16:9" | "3:4";

const aspectClassMap: Record<Aspect, string> = {
  "1:1": "aspect-square",
  "4:3": "aspect-[4/3]",
  "16:9": "aspect-video",
  "3:4": "aspect-[3/4]",
};

type PhotoFrameProps = {
  src: string;
  alt: string;
  aspect?: Aspect;
  /** true only for the single largest-contentful-paint image (Hero) — skips lazy-loading so it's not delayed */
  priority?: boolean;
  className?: string;
};

export function PhotoFrame({ src, alt, aspect = "4:3", priority = false, className = "" }: PhotoFrameProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl shadow-lg ${aspectClassMap[aspect]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 480px, 100vw"
        className="object-cover"
      />
    </div>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- PhotoFrame` — expect PASS (3 tests).

- [ ] **Step 6: Write the failing test — `src/components/ui/SectionHeading.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the title as a level-2 heading", () => {
    render(<SectionHeading title="도림원 소개" />);
    expect(screen.getByRole("heading", { level: 2, name: "도림원 소개" })).toBeInTheDocument();
  });

  it("renders the eyebrow when provided", () => {
    render(<SectionHeading eyebrow="ABOUT" title="도림원 소개" />);
    expect(screen.getByText("ABOUT")).toBeInTheDocument();
  });
});
```

- [ ] **Step 7: Run test to verify it fails**

Run: `npm test -- SectionHeading` — expect FAIL, module not found.

- [ ] **Step 8: Implement `src/components/ui/SectionHeading.tsx`**

```tsx
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium tracking-widest text-gold-deep">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif-kr text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
    </div>
  );
}
```

- [ ] **Step 9: Run test to verify it passes**

Run: `npm test -- SectionHeading` — expect PASS (2 tests).

- [ ] **Step 10: Commit**

```bash
git add src/data/site.ts src/components/ui/PhotoFrame.tsx src/components/ui/PhotoFrame.test.tsx src/components/ui/SectionHeading.tsx src/components/ui/SectionHeading.test.tsx
git commit -m "Add site data, PhotoFrame (next/image wrapper), and SectionHeading primitives"
```

---

### Task 5: Hero section

**Files:**
- Create: `src/components/Hero.tsx`, `src/components/Hero.test.tsx`

**Interfaces:**
- Consumes: `PhotoFrame` from `@/components/ui/PhotoFrame`, `media.heroDirector` from `@/data/media`.
- Produces: `<Hero />` (no props) from `@/components/Hero` — used by `page.tsx` in Task 16. Renders an `<h1>` and two CTA `<a>` links pointing to `#contact`.

- [ ] **Step 1: Write the failing test — `src/components/Hero.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("renders the main headline", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { level: 1, name: "부산 대연동 고수차·보이차 전문 공간, 도림원" })
    ).toBeInTheDocument();
  });

  it("renders both CTA links pointing to the contact section", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "수업 문의하기" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: "고수차 상담하기" })).toHaveAttribute("href", "#contact");
  });

  it("renders the real director photo, not a placeholder", () => {
    render(<Hero />);
    expect(screen.getByAltText(media.heroDirector.alt)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Hero` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/Hero.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Hero` — expect PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx src/components/Hero.test.tsx
git commit -m "Add Hero section with real director photo"
```

- [ ] **Step 6: Checkpoint — show the user**

Start the dev server (`preview_start`) and screenshot the Hero section at desktop and mobile widths. Report back and wait for approval before starting Checkpoint 2.

---

## Checkpoint 2: About

### Task 6: 도림원 소개 (AboutDorimwon)

**Files:**
- Create: `src/components/AboutDorimwon.tsx`, `src/components/AboutDorimwon.test.tsx`

**Interfaces:**
- Consumes: `SectionHeading`.
- Produces: `<AboutDorimwon />` from `@/components/AboutDorimwon`, section `id="about"`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutDorimwon } from "./AboutDorimwon";

describe("AboutDorimwon", () => {
  it("renders the section title", () => {
    render(<AboutDorimwon />);
    expect(
      screen.getByRole("heading", { name: "차를 마시는 공간을 넘어, 차문화를 연구하고 전하는 곳" })
    ).toBeInTheDocument();
  });

  it("renders all three body paragraphs", () => {
    render(<AboutDorimwon />);
    expect(screen.getByText(/2003년 부산에서 시작되어/)).toBeInTheDocument();
    expect(screen.getByText(/중국 6대 차의 제다와 품평/)).toBeInTheDocument();
    expect(screen.getByText(/차를 단순한 음료로 보지 않습니다/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- AboutDorimwon` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/AboutDorimwon.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- AboutDorimwon` — expect PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/AboutDorimwon.tsx src/components/AboutDorimwon.test.tsx
git commit -m "Add AboutDorimwon section"
```

---

### Task 7: 원장 프로필 데이터 + DirectorProfile

**Files:**
- Create: `src/data/profile.ts`
- Create: `src/components/DirectorProfile.tsx`, `src/components/DirectorProfile.test.tsx`

**Interfaces:**
- Produces: `directorProfile: { name, bio: readonly string[], careerHighlights: readonly string[] }` from `@/data/profile`.
- Consumes: `PhotoFrame`, `SectionHeading`, `media.directorPortrait`.
- Produces: `<DirectorProfile />` from `@/components/DirectorProfile`, section `id="profile"`.

- [ ] **Step 1: `src/data/profile.ts`**

```ts
export const directorProfile = {
  name: "이근주",
  bio: [
    "이근주 원장은 1977년 대학 불교연합회 활동을 통해 차를 접한 뒤, 금당 최규용 선생과 허주 보원 스님에게 차를 배우며 한국과 중국의 차문화를 연구해 왔습니다.",
    "1991년 한중차문화연구회를 설립했고, 2003년 도림원을 열어 보이차와 중국차 교육, 품평, 차문화 보급에 힘써 왔습니다.",
    "2001년부터는 중국 윈난성 원시림을 방문해 현지에서 직접 채엽과 제다를 경험하며 고수차와 보이차의 본질을 연구했습니다.",
    "그는 『이근주의 보이차 이야기』를 출간하며 보이차를 일반인도 이해할 수 있도록 정리했고, 부산일보 칼럼을 통해 한중일 차문화와 보이차의 세계를 소개해 왔습니다.",
  ],
  careerHighlights: [
    "한중차문화연구회 회장",
    "도림원 원장",
    "『이근주의 보이차 이야기』 저자",
    "중국 윈난성 고수차 현장 제다 경험",
    "중국 6대 차 교육 및 품평",
    "황궁다법 전승자",
    "검도 9단",
    "대한검도연합회 연수원장",
  ],
} as const;
```

- [ ] **Step 2: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { directorProfile } from "@/data/profile";
import { media } from "@/data/media";
import { DirectorProfile } from "./DirectorProfile";

describe("DirectorProfile", () => {
  it("renders the director name in the heading", () => {
    render(<DirectorProfile />);
    expect(screen.getByRole("heading", { name: "도림원 원장 이근주" })).toBeInTheDocument();
  });

  it("renders the real director portrait photo", () => {
    render(<DirectorProfile />);
    expect(screen.getByAltText(media.directorPortrait.alt)).toBeInTheDocument();
  });

  it("renders all 8 career highlight cards in a single mobile column", () => {
    render(<DirectorProfile />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(directorProfile.careerHighlights.length);
    expect(items[0].parentElement).toHaveClass("grid-cols-1");
    expect(screen.getByText("황궁다법 전승자")).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- DirectorProfile` — expect FAIL, module not found.

- [ ] **Step 4: Implement `src/components/DirectorProfile.tsx`**

```tsx
import { directorProfile } from "@/data/profile";
import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DirectorProfile() {
  return (
    <section id="profile" className="bg-ivory">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title={`도림원 원장 ${directorProfile.name}`} />
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-start">
          <PhotoFrame src={media.directorPortrait.src} alt={media.directorPortrait.alt} aspect="3:4" />
          <div className="space-y-4 text-base leading-relaxed text-ink-soft md:text-lg">
            {directorProfile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {directorProfile.careerHighlights.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-gold/40 bg-ivory-dark px-4 py-4 text-center text-sm font-medium text-ink shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- DirectorProfile` — expect PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add src/data/profile.ts src/components/DirectorProfile.tsx src/components/DirectorProfile.test.tsx
git commit -m "Add director profile data and section with real portrait photo"
```

---

### Task 8: 핵심 가치 (CoreValues)

**Files:**
- Create: `src/components/CoreValues.tsx`, `src/components/CoreValues.test.tsx`

**Interfaces:**
- Consumes: `SectionHeading`.
- Produces: `<CoreValues />` from `@/components/CoreValues`, section `id="values"`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CoreValues } from "./CoreValues";

describe("CoreValues", () => {
  it("renders the section title", () => {
    render(<CoreValues />);
    expect(screen.getByRole("heading", { level: 2, name: "도림원이 지키는 세 가지 기준" })).toBeInTheDocument();
  });

  it("renders all three value cards with their titles", () => {
    render(<CoreValues />);
    expect(screen.getByRole("heading", { name: "산지를 아는 차" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "마시는 법을 아는 차" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "생활 속에 머무는 차" })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- CoreValues` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/CoreValues.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- CoreValues` — expect PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/CoreValues.tsx src/components/CoreValues.test.tsx
git commit -m "Add core values section"
```

- [ ] **Step 6: Checkpoint — show the user**

Screenshot About + DirectorProfile + CoreValues in the preview tool (desktop and mobile — confirm career cards are single-column on mobile). Report back and wait for approval before Checkpoint 3.

---

## Checkpoint 3: Program

### Task 9: 수업 데이터 + CourseSection

**Files:**
- Create: `src/data/courses.ts`
- Create: `src/components/CourseSection.tsx`, `src/components/CourseSection.test.tsx`

**Interfaces:**
- Produces: `courses: ReadonlyArray<{ name: string; description: string }>` (5 items) from `@/data/courses`.
- Consumes: `SectionHeading`.
- Produces: `<CourseSection />` from `@/components/CourseSection`, section `id="course"`.

- [ ] **Step 1: `src/data/courses.ts`**

```ts
export const courses = [
  { name: "입문반", description: "차의 기본, 다구 사용, 보이차 우림법" },
  { name: "품평반", description: "향, 맛, 탕색, 엽저, 여운 분석" },
  { name: "보이차반", description: "산지, 생차와 숙차, 보관, 숙성 이해" },
  { name: "중국 6대 차 과정", description: "녹차, 청차, 홍차, 백차, 황차, 흑차" },
  { name: "사범 과정", description: "차문화 지도, 품평, 전통 다법" },
] as const;
```

- [ ] **Step 2: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { courses } from "@/data/courses";
import { CourseSection } from "./CourseSection";

describe("CourseSection", () => {
  it("renders the section title", () => {
    render(<CourseSection />);
    expect(screen.getByRole("heading", { name: "차를 제대로 배우는 도림원 수업" })).toBeInTheDocument();
  });

  it("renders every course name and description", () => {
    render(<CourseSection />);
    for (const course of courses) {
      expect(screen.getByRole("heading", { name: course.name })).toBeInTheDocument();
      expect(screen.getByText(course.description)).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- CourseSection` — expect FAIL, module not found.

- [ ] **Step 4: Implement `src/components/CourseSection.tsx`**

```tsx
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
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- CourseSection` — expect PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add src/data/courses.ts src/components/CourseSection.tsx src/components/CourseSection.test.tsx
git commit -m "Add course data and section"
```

---

### Task 10: 황궁다법 (RoyalTeaMethod)

**Files:**
- Create: `src/components/RoyalTeaMethod.tsx`, `src/components/RoyalTeaMethod.test.tsx`

**Interfaces:**
- Consumes: `PhotoFrame`, `SectionHeading`, `media.royalTeaMethod`.
- Produces: `<RoyalTeaMethod />` from `@/components/RoyalTeaMethod`, section `id="royal-tea-method"`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { RoyalTeaMethod } from "./RoyalTeaMethod";

describe("RoyalTeaMethod", () => {
  it("renders the section title", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByRole("heading", { name: "황궁다법과 한중차문화 연구" })).toBeInTheDocument();
  });

  it("renders the body paragraphs", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByText("도림원은 한국과 중국의 차문화를 함께 연구하는 공간입니다.")).toBeInTheDocument();
    expect(screen.getByText(/황궁다법은 중국 황실 문화와/)).toBeInTheDocument();
  });

  it("renders the real royal-tea-method photo", () => {
    render(<RoyalTeaMethod />);
    expect(screen.getByAltText(media.royalTeaMethod.alt)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- RoyalTeaMethod` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/RoyalTeaMethod.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- RoyalTeaMethod` — expect PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/RoyalTeaMethod.tsx src/components/RoyalTeaMethod.test.tsx
git commit -m "Add royal tea method section with real photo"
```

- [ ] **Step 6: Checkpoint — show the user**

Screenshot CourseSection + RoyalTeaMethod. Report back and wait for approval before Checkpoint 4.

---

## Checkpoint 4: Gallery

### Task 11: 상품 데이터 + TeaProducts

**Files:**
- Create: `src/data/products.ts`
- Create: `src/components/TeaProducts.tsx`, `src/components/TeaProducts.test.tsx`

**Interfaces:**
- Produces: `teaProductCategories: readonly string[]` (8 items) from `@/data/products`.
- Consumes: `PhotoFrame`, `SectionHeading`, `media.teaProductsShelf`.
- Produces: `<TeaProducts />` from `@/components/TeaProducts`, section `id="tea"`.

- [ ] **Step 1: `src/data/products.ts`**

```ts
export const teaProductCategories = [
  "고수차",
  "교목고수차",
  "황금보이",
  "빙도",
  "노반장",
  "무이암차",
  "선물용 차 세트",
  "차 입문 세트",
] as const;
```

- [ ] **Step 2: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { teaProductCategories } from "@/data/products";
import { media } from "@/data/media";
import { TeaProducts } from "./TeaProducts";

describe("TeaProducts", () => {
  it("renders the section title", () => {
    render(<TeaProducts />);
    expect(
      screen.getByRole("heading", { name: "고수차와 보이차, 오래된 나무가 전하는 깊이" })
    ).toBeInTheDocument();
  });

  it("renders every product category", () => {
    render(<TeaProducts />);
    for (const category of teaProductCategories) {
      expect(screen.getByText(category)).toBeInTheDocument();
    }
  });

  it("renders the real tea-shelf photo", () => {
    render(<TeaProducts />);
    expect(screen.getByAltText(media.teaProductsShelf.alt)).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- TeaProducts` — expect FAIL, module not found.

- [ ] **Step 4: Implement `src/components/TeaProducts.tsx`**

```tsx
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
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- TeaProducts` — expect PASS (3 tests).

- [ ] **Step 6: Commit**

```bash
git add src/data/products.ts src/components/TeaProducts.tsx src/components/TeaProducts.test.tsx
git commit -m "Add tea products data and section with real shelf photo"
```

---

### Task 12: Gallery (신규 섹션)

**Files:**
- Create: `src/components/Gallery.tsx`, `src/components/Gallery.test.tsx`

**Interfaces:**
- Consumes: `PhotoFrame`, `SectionHeading`, `media.gallery`.
- Produces: `<Gallery />` from `@/components/Gallery`, section `id="gallery"`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { media } from "@/data/media";
import { Gallery } from "./Gallery";

describe("Gallery", () => {
  it("renders the section title", () => {
    render(<Gallery />);
    expect(screen.getByRole("heading", { name: "도림원의 공간과 차" })).toBeInTheDocument();
  });

  it("renders every gallery photo with its own alt text", () => {
    render(<Gallery />);
    for (const photo of media.gallery) {
      expect(screen.getByAltText(photo.alt)).toBeInTheDocument();
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Gallery` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/Gallery.tsx`**

```tsx
import { media } from "@/data/media";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  return (
    <section id="gallery" className="bg-ivory-dark">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading eyebrow="GALLERY" title="도림원의 공간과 차" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {media.gallery.map((photo) => (
            <PhotoFrame key={photo.src} src={photo.src} alt={photo.alt} aspect="1:1" />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Gallery` — expect PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/Gallery.tsx src/components/Gallery.test.tsx
git commit -m "Add Gallery section showcasing real shop and product photos"
```

- [ ] **Step 6: Checkpoint — show the user**

Screenshot TeaProducts + Gallery. Report back and wait for approval before Checkpoint 5.

---

## Checkpoint 5: Location

### Task 13: VisitInfo (방문 및 상담 안내)

**Files:**
- Create: `src/components/VisitInfo.tsx`, `src/components/VisitInfo.test.tsx`

**Interfaces:**
- Consumes: `siteInfo` from `@/data/site`, `SectionHeading`.
- Produces: `<VisitInfo />` from `@/components/VisitInfo`, section `id="visit"`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { VisitInfo } from "./VisitInfo";

describe("VisitInfo", () => {
  it("renders the section title", () => {
    render(<VisitInfo />);
    expect(screen.getByRole("heading", { name: "도림원 방문 및 상담 안내" })).toBeInTheDocument();
  });

  it("renders the address and phone number", () => {
    render(<VisitInfo />);
    expect(screen.getByText(siteInfo.address)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.phone)).toBeInTheDocument();
  });

  it("links the map button to the configured map URL", () => {
    render(<VisitInfo />);
    expect(screen.getByRole("link", { name: "오시는 길 보기" })).toHaveAttribute("href", siteInfo.mapUrl);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- VisitInfo` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/VisitInfo.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- VisitInfo` — expect PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/VisitInfo.tsx src/components/VisitInfo.test.tsx
git commit -m "Add visit info section"
```

- [ ] **Step 6: Checkpoint — show the user**

Screenshot VisitInfo. Report back and wait for approval before Checkpoint 6.

---

## Checkpoint 6: Contact

### Task 14: FinalCTA (문의 CTA)

**Files:**
- Create: `src/components/FinalCTA.tsx`, `src/components/FinalCTA.test.tsx`

**Interfaces:**
- Consumes: `siteInfo` from `@/data/site`.
- Produces: `<FinalCTA />` from `@/components/FinalCTA`, section `id="contact"` — the anchor target used by `Hero`'s CTAs and (Task 15) `StickyCTA`'s "수업 문의" link.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { FinalCTA } from "./FinalCTA";

describe("FinalCTA", () => {
  it("renders the CTA copy", () => {
    render(<FinalCTA />);
    expect(screen.getByText("깊이 있는 차 한 잔을 찾고 계신가요?")).toBeInTheDocument();
  });

  it("links the phone CTA buttons to the tel: href", () => {
    render(<FinalCTA />);
    expect(screen.getByRole("link", { name: "전화 문의하기" })).toHaveAttribute("href", siteInfo.phoneHref);
    expect(screen.getByRole("link", { name: "수업 상담하기" })).toHaveAttribute("href", siteInfo.phoneHref);
  });

  it("links the kakao button to the configured kakao URL", () => {
    render(<FinalCTA />);
    expect(screen.getByRole("link", { name: "카카오톡 문의하기" })).toHaveAttribute("href", siteInfo.kakaoUrl);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- FinalCTA` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/FinalCTA.tsx`**

```tsx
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
```
Note: the ghost-button text uses `text-gold-deep` (not `text-gold`) against the dark `bg-ink` background too — `gold-deep` still reads clearly on `ink` since `ink` is very dark; only the light `ivory` background required the darker variant. Keep this class as-is.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- FinalCTA` — expect PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/FinalCTA.tsx src/components/FinalCTA.test.tsx
git commit -m "Add final CTA section"
```

---

### Task 15: StickyCTA (모바일 고정바) + Footer

**Files:**
- Create: `src/components/ui/StickyCTA.tsx`, `src/components/ui/StickyCTA.test.tsx`
- Create: `src/components/Footer.tsx`, `src/components/Footer.test.tsx`

**Interfaces:**
- Consumes: `siteInfo`.
- Produces: `<StickyCTA />` and `<Footer />` (no props), used by `page.tsx` in Task 16.

- [ ] **Step 1: Write the failing test — `src/components/ui/StickyCTA.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { StickyCTA } from "./StickyCTA";

describe("StickyCTA", () => {
  it("renders a call link and a class-inquiry link", () => {
    render(<StickyCTA />);
    expect(screen.getByRole("link", { name: "전화 문의" })).toHaveAttribute("href", siteInfo.phoneHref);
    expect(screen.getByRole("link", { name: "수업 문의" })).toHaveAttribute("href", "#contact");
  });

  it("is hidden above the mobile breakpoint", () => {
    const { container } = render(<StickyCTA />);
    expect(container.firstChild).toHaveClass("md:hidden");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- StickyCTA` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/components/ui/StickyCTA.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- StickyCTA` — expect PASS (2 tests).

- [ ] **Step 5: Write the failing test — `src/components/Footer.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders the site name, address, and phone number", () => {
    render(<Footer />);
    expect(screen.getByText(siteInfo.name)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.address)).toBeInTheDocument();
    expect(screen.getByText(siteInfo.phone)).toBeInTheDocument();
  });

  it("reserves bottom padding on mobile for the sticky CTA bar", () => {
    const { container } = render(<Footer />);
    expect(container.firstChild).toHaveClass("pb-20");
  });
});
```

- [ ] **Step 6: Run test to verify it fails**

Run: `npm test -- Footer` — expect FAIL, module not found.

- [ ] **Step 7: Implement `src/components/Footer.tsx`**

```tsx
import { siteInfo } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink pb-20 pt-10 text-center text-sm text-ivory/70 md:pb-10">
      <p>{siteInfo.name}</p>
      <p className="mt-1">{siteInfo.address}</p>
      <p className="mt-1">{siteInfo.phone}</p>
    </footer>
  );
}
```

- [ ] **Step 8: Run test to verify it passes**

Run: `npm test -- Footer` — expect PASS (2 tests).

- [ ] **Step 9: Commit**

```bash
git add src/components/ui/StickyCTA.tsx src/components/ui/StickyCTA.test.tsx src/components/Footer.tsx src/components/Footer.test.tsx
git commit -m "Add mobile sticky CTA bar and footer"
```

---

### Task 16: Page assembly + scroll fade-in

**Files:**
- Create: `src/hooks/useInView.ts`, `src/hooks/useInView.test.tsx`
- Create: `src/components/ui/FadeIn.tsx`, `src/components/ui/FadeIn.test.tsx`
- Modify: `src/app/page.tsx`
- Create: `src/app/page.test.tsx`

**Interfaces:**
- Produces: `useInView<T extends HTMLElement>(options?): { ref, isInView }` from `@/hooks/useInView`.
- Produces: `<FadeIn className?>{children}</FadeIn>` from `@/components/ui/FadeIn`.
- Consumes: every component from Tasks 5–15.
- Produces: `export default function Home()` from `src/app/page.tsx`, rendering all sections in order: Hero, About, DirectorProfile, CoreValues, TeaProducts, Gallery, CourseSection, RoyalTeaMethod, VisitInfo, FinalCTA, Footer, StickyCTA.

- [ ] **Step 1: Write the failing test — `src/hooks/useInView.test.tsx`**

```tsx
import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useInView } from "./useInView";

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observedCallback: ObserverCallback | null = null;
const disconnect = vi.fn();

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observedCallback = callback;
  }
  observe = vi.fn();
  disconnect = disconnect;
}

function TestComponent() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-testid="target">
      {isInView ? "visible" : "hidden"}
    </div>
  );
}

describe("useInView", () => {
  beforeEach(() => {
    observedCallback = null;
    disconnect.mockClear();
    // @ts-expect-error - test double for a browser API jsdom does not implement
    global.IntersectionObserver = FakeIntersectionObserver;
  });

  afterEach(() => {
    // @ts-expect-error - remove the test double
    delete global.IntersectionObserver;
  });

  it("flips isInView to true once the element intersects", () => {
    const { getByTestId } = render(<TestComponent />);
    expect(getByTestId("target")).toHaveTextContent("hidden");
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(getByTestId("target")).toHaveTextContent("visible");
  });

  it("disconnects the observer after becoming visible", () => {
    render(<TestComponent />);
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- useInView` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/hooks/useInView.ts`**

```ts
"use client";

import { useEffect, useRef, useState } from "react";

// fires once, then disconnects — a fade-in only needs to trigger the first time a section enters view
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return { ref, isInView };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- useInView` — expect PASS (2 tests).

- [ ] **Step 5: Write the failing test — `src/components/ui/FadeIn.test.tsx`**

```tsx
import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FadeIn } from "./FadeIn";

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let observedCallback: ObserverCallback | null = null;

class FakeIntersectionObserver {
  constructor(callback: ObserverCallback) {
    observedCallback = callback;
  }
  observe = vi.fn();
  disconnect = vi.fn();
}

describe("FadeIn", () => {
  beforeEach(() => {
    observedCallback = null;
    // @ts-expect-error - test double for a browser API jsdom does not implement
    global.IntersectionObserver = FakeIntersectionObserver;
  });

  afterEach(() => {
    // @ts-expect-error - remove the test double
    delete global.IntersectionObserver;
  });

  it("starts translated/transparent, then becomes visible on intersection", () => {
    render(
      <FadeIn>
        <p>내용</p>
      </FadeIn>
    );
    const wrapper = screen.getByText("내용").parentElement as HTMLElement;
    expect(wrapper).toHaveClass("opacity-0");
    act(() => {
      observedCallback?.([{ isIntersecting: true }]);
    });
    expect(wrapper).toHaveClass("opacity-100");
  });
});
```

- [ ] **Step 6: Run test to verify it fails**

Run: `npm test -- FadeIn` — expect FAIL, module not found.

- [ ] **Step 7: Implement `src/components/ui/FadeIn.tsx`**

```tsx
"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type FadeInProps = {
  children: ReactNode;
  className?: string;
};

export function FadeIn({ children, className = "" }: FadeInProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 8: Run test to verify it passes**

Run: `npm test -- FadeIn` — expect PASS (1 test).

- [ ] **Step 9: Write the failing test — `src/app/page.test.tsx`**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("renders every section heading in spec order, including the new Gallery section", () => {
    render(<Home />);
    const headingTexts = screen
      .getAllByRole("heading", { level: 1 })
      .concat(screen.getAllByRole("heading", { level: 2 }))
      .map((heading) => heading.textContent);

    expect(headingTexts).toEqual([
      "부산 대연동 고수차·보이차 전문 공간, 도림원",
      "차를 마시는 공간을 넘어, 차문화를 연구하고 전하는 곳",
      "도림원 원장 이근주",
      "도림원이 지키는 세 가지 기준",
      "고수차와 보이차, 오래된 나무가 전하는 깊이",
      "도림원의 공간과 차",
      "차를 제대로 배우는 도림원 수업",
      "황궁다법과 한중차문화 연구",
      "도림원 방문 및 상담 안내",
    ]);
  });

  it("renders the mobile sticky CTA bar", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "전화 문의" })).toBeInTheDocument();
  });
});
```

- [ ] **Step 10: Run test to verify it fails**

Run: `npm test -- page.test` — expect FAIL (default scaffolded page doesn't contain these headings).

- [ ] **Step 11: Replace `src/app/page.tsx`**

```tsx
import { AboutDorimwon } from "@/components/AboutDorimwon";
import { CoreValues } from "@/components/CoreValues";
import { CourseSection } from "@/components/CourseSection";
import { DirectorProfile } from "@/components/DirectorProfile";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { RoyalTeaMethod } from "@/components/RoyalTeaMethod";
import { FadeIn } from "@/components/ui/FadeIn";
import { StickyCTA } from "@/components/ui/StickyCTA";
import { TeaProducts } from "@/components/TeaProducts";
import { VisitInfo } from "@/components/VisitInfo";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <FadeIn>
          <AboutDorimwon />
        </FadeIn>
        <FadeIn>
          <DirectorProfile />
        </FadeIn>
        <FadeIn>
          <CoreValues />
        </FadeIn>
        <FadeIn>
          <TeaProducts />
        </FadeIn>
        <FadeIn>
          <Gallery />
        </FadeIn>
        <FadeIn>
          <CourseSection />
        </FadeIn>
        <FadeIn>
          <RoyalTeaMethod />
        </FadeIn>
        <FadeIn>
          <VisitInfo />
        </FadeIn>
        <FadeIn>
          <FinalCTA />
        </FadeIn>
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
```

- [ ] **Step 12: Run test to verify it passes**

Run: `npm test -- page.test` — expect PASS (2 tests).

- [ ] **Step 13: Run the full test suite**

Run: `npm test` — expect every test file from Tasks 2–16 to pass.

- [ ] **Step 14: Commit**

```bash
git add src/hooks/useInView.ts src/hooks/useInView.test.tsx src/components/ui/FadeIn.tsx src/components/ui/FadeIn.test.tsx src/app/page.tsx src/app/page.test.tsx
git commit -m "Assemble full landing page with fade-in transitions"
```

- [ ] **Step 15: Checkpoint — show the user**

Screenshot the full assembled page at desktop and mobile widths, scroll through to confirm fade-ins feel smooth (not abrupt), and confirm the sticky CTA bar overlays correctly at the bottom on mobile. Report back and wait for approval before Checkpoint 7.

---

## Checkpoint 7: SEO

### Task 17: SEO metadata, JSON-LD, OG image, skip-link

**Files:**
- Create: `src/lib/seo.ts`, `src/lib/seo.test.ts`
- Modify: `src/app/layout.tsx`
- Create: `src/app/opengraph-image.tsx`, `src/app/opengraph-image.test.ts`

**Interfaces:**
- Produces: `buildMetadata(): Metadata` and `getLocalBusinessJsonLd(): Record<string, unknown>` from `@/lib/seo`.
- Produces: `alt`, `size`, `contentType`, default export from `@/app/opengraph-image`.
- Note: `layout.tsx` itself is not unit-tested here (rendering `<html>`/`<body>` with `next/font/google` in jsdom is unreliable) — Task 20's `npm run build` is the integration check.

- [ ] **Step 1: Write the failing test — `src/lib/seo.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { siteInfo } from "@/data/site";
import { buildMetadata, getLocalBusinessJsonLd } from "./seo";

describe("buildMetadata", () => {
  it("includes the required SEO keywords", () => {
    const metadata = buildMetadata();
    expect(metadata.keywords).toContain("부산 보이차");
    expect(metadata.keywords).toContain("도림원");
    expect(metadata.keywords).toContain("황궁다법");
  });

  it("sets the Open Graph locale to Korean", () => {
    const metadata = buildMetadata();
    expect(metadata.openGraph?.locale).toBe("ko_KR");
  });
});

describe("getLocalBusinessJsonLd", () => {
  it("reflects the site phone number and address", () => {
    const jsonLd = getLocalBusinessJsonLd();
    expect(jsonLd.telephone).toBe(siteInfo.phone);
    expect(jsonLd.address.streetAddress).toBe(siteInfo.address);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- seo` — expect FAIL, module not found.

- [ ] **Step 3: Implement `src/lib/seo.ts`**

```ts
import type { Metadata } from "next";
import { siteInfo } from "@/data/site";

const SEO_KEYWORDS = [
  "부산 보이차",
  "부산 고수차",
  "대연동 보이차",
  "부산 차문화 수업",
  "도림원",
  "이근주 원장",
  "한중차문화연구회",
  "황궁다법",
  "교목고수차",
  "황금보이",
  "보이차 수업",
  "부산 차 전문점",
  "부산 다도 수업",
];

const SITE_TITLE = "부산 대연동 고수차·보이차 전문 공간, 도림원";
const SITE_DESCRIPTION =
  "도림원은 한중차문화 연구와 고수차 교육을 바탕으로 보이차의 본질을 전하는 부산 대연동의 차문화 공간입니다.";

export function buildMetadata(): Metadata {
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    keywords: SEO_KEYWORDS,
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      locale: "ko_KR",
      type: "website",
    },
    other: {
      // TODO: 네이버 서치어드바이저에서 발급받은 인증 코드로 교체하세요.
      "naver-site-verification": "",
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteInfo.name,
    telephone: siteInfo.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteInfo.address,
      addressCountry: "KR",
    },
  };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- seo` — expect PASS (3 tests).

- [ ] **Step 5: Update `src/app/layout.tsx`** — add real metadata, JSON-LD, and a skip-to-content link for keyboard users

```tsx
import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { buildMetadata, getLocalBusinessJsonLd } from "@/lib/seo";
import "./globals.css";

const notoSerifKr = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-serif-kr",
});

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessJsonLd();

  return (
    <html lang="ko">
      <body className={`${notoSerifKr.variable} ${notoSansKr.variable} font-sans-kr antialiased`}>
        {/* visually hidden until focused — lets keyboard/screen-reader users jump past the Hero */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
        >
          본문 바로가기
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Write the failing test — `src/app/opengraph-image.test.ts`**

```ts
import { describe, expect, it } from "vitest";
import { alt, contentType, size } from "./opengraph-image";

describe("opengraph-image metadata", () => {
  it("exposes the expected OG image dimensions and type", () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
    expect(alt).toContain("도림원");
  });
});
```

- [ ] **Step 7: Run test to verify it fails**

Run: `npm test -- opengraph-image` — expect FAIL, module not found.

- [ ] **Step 8: Implement `src/app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from "next/og";

export const alt = "도림원 - 부산 대연동 고수차·보이차 전문 공간";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1c1c1a",
          color: "#f7f3ea",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>도림원</div>
        <div style={{ marginTop: 24, fontSize: 32, color: "#c8a15b" }}>
          부산 대연동 고수차·보이차 전문 공간
        </div>
      </div>
    ),
    { ...size }
  );
}
```

- [ ] **Step 9: Run test to verify it passes**

Run: `npm test -- opengraph-image` — expect PASS (1 test).

- [ ] **Step 10: Commit**

```bash
git add src/lib/seo.ts src/lib/seo.test.ts src/app/layout.tsx src/app/opengraph-image.tsx src/app/opengraph-image.test.ts
git commit -m "Add SEO metadata, LocalBusiness JSON-LD, OG image, and skip-to-content link"
```

---

### Task 18: Accessibility audit pass

**Files:** none created — this task audits existing markup and fixes what it finds inline in the files listed.

**Interfaces:** none (audit/fix task; no new exports).

- [ ] **Step 1: Contrast check**

Manually verify (e.g. via the browser inspector's contrast checker, or WebAIM's contrast formula) that `--color-gold-deep` (`#8a6a2e`) on `--color-ivory` (`#f7f3ea`) and on `--color-ink` (`#1c1c1a`) both meet 4.5:1 for normal text. If either fails, darken/lighten `gold-deep` in `src/app/globals.css` (Task 1) until both pass, then re-run `npm test` to confirm no test asserted the old hex value (none do — all tests reference the `text-gold-deep` class, not a literal color).

- [ ] **Step 2: Heading order check**

Run `npm test -- page.test` and re-read the asserted heading array (Task 16, Step 9) — confirm it's exactly one `<h1>` (Hero) followed by `<h2>`s in document order with no skipped levels. This already passes if Task 16 is complete; this step is a deliberate re-confirmation before shipping.

- [ ] **Step 3: Alt text audit**

Grep every `<PhotoFrame` usage across `src/components/**/*.tsx` and confirm each `alt` prop is a real Korean sentence describing the photo's content (not a filename or empty string) — cross-check against `src/data/media.ts` (Task 3). All 4 `media.*` alt strings and the 4 `media.gallery[].alt` strings already satisfy this; this step is a confirmation, not new code.

- [ ] **Step 4: Landmark and keyboard check**

Confirm in `src/app/page.tsx` (Task 16) that page content is wrapped in `<main id="main">` and that `src/app/layout.tsx` (Task 17) has the skip-link as the first focusable element in `<body>`. Using the preview tool, press Tab once on page load and confirm the skip-link becomes visible before any other element receives focus.

- [ ] **Step 5: Report**

Summarize pass/fail for each of the 4 checks above. If any failed and required a fix, re-run `npm test` and `npm run build` to confirm nothing broke, then commit:

```bash
git add -A
git commit -m "Fix accessibility issues found in audit pass"
```
(Skip the commit if the audit found no issues to fix.)

- [ ] **Step 6: Checkpoint — show the user**

Report the audit results (contrast ratios, heading order, alt text, skip-link behavior) and wait for approval before Checkpoint 8.

---

## Checkpoint 8: QA

### Task 19: Performance pass

**Files:** none created — this task verifies existing choices and documents results; any fix goes into the file it concerns.

**Interfaces:** none.

- [ ] **Step 1: Confirm the LCP image is not lazy-loaded**

Re-check `src/components/Hero.tsx` (Task 5) — confirm `priority` is passed to the Hero's `PhotoFrame` and that no other `PhotoFrame` usage on the page passes `priority` (only one image should skip lazy-loading).

- [ ] **Step 2: Confirm no layout-shift-prone images**

Confirm every `PhotoFrame` usage (Tasks 5, 7, 10, 11, 12) renders inside a fixed-`aspect-*` wrapper (this is guaranteed by `PhotoFrame`'s own implementation from Task 4 — this step is a grep-confirmation, not new code).

- [ ] **Step 3: Run a Lighthouse pass**

Run: `npm run build && npm run start` (or use the preview tool's dev server) and run:
```bash
npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo,best-practices --output=json --output-path=./lighthouse-report.json --chrome-flags="--headless"
```
Read the resulting Performance score. If it is below 90, the most likely causes are: (a) an oversized/uncompressed source photo — if so, note which file for a future manual crop/compress pass (do not add an image pipeline dependency to fix this now — flag it in Task 22's checklist instead), or (b) a render-blocking font — confirm `next/font` is used everywhere (it is, from Task 1) since it self-hosts and inlines font-display: swap automatically.

- [ ] **Step 4: Report**

State the Lighthouse Performance/Accessibility/SEO/Best-Practices scores. If Performance is still below 90 after Step 3's checks, do not attempt further optimization here — record it as a known follow-up in Task 22's checklist rather than adding new dependencies or infrastructure.

---

### Task 20: Final build, lint, test, and responsive QA

**Files:** none created.

**Interfaces:** none.

- [ ] **Step 1: Run the full automated check suite**

Run: `npm run lint` — expect no errors.
Run: `npm test` — expect every test file from Tasks 2–19 to pass.
Run: `npm run build` — expect success (this is the integration check for fonts/metadata/JSON-LD/OG image that jsdom cannot exercise directly).

- [ ] **Step 2: Desktop visual check**

`preview_start` → `preview_screenshot` at the default (desktop) size. Verify: Hero is a left-text/right-photo two-column layout, all sections appear in order (including Gallery), only the 5-color brand palette is visible, no placeholder boxes remain anywhere.

- [ ] **Step 3: Mobile visual check**

`preview_resize` with `preset: "mobile"` → `preview_screenshot`. Verify: Hero stacks photo-above-text, `DirectorProfile` career cards are single-column, `StickyCTA` is fixed to the bottom, and page content isn't obscured behind it (Footer's `pb-20` reserves the space, from Task 15).

- [ ] **Step 4: Tablet visual check**

`preview_resize` with `preset: "tablet"` → `preview_screenshot`. Verify no broken layout at the intermediate breakpoint (Gallery's `sm:grid-cols-2` and DirectorProfile's `sm:grid-cols-2` should both be active here).

- [ ] **Step 5: Interactive-element check**

`preview_snapshot` and confirm: all three phone-link instances (`전화 문의하기`, `전화 문의`, `수업 상담하기`) expose `href="tel:01051958858"`; Hero's two CTAs and the sticky bar's "수업 문의" link all point to `#contact`; `오시는 길 보기` points to the configured `mapUrl`.

- [ ] **Step 6: Report and fix loop**

Summarize pass/fail for lint, test, build, and the three visual checks. If anything fails, treat it as a bug: fix it in the relevant task's files, re-run this task's steps from Step 1, and only proceed once everything passes.

---

### Task 21: Vercel production deployment

**Files:** none created.

**Interfaces:** none.

- [ ] **Step 1: Confirm the Vercel CLI is available and already authenticated**

Run: `vercel whoami` — expect it to print a logged-in account name (the user confirmed this is already set up on this machine). If it fails, stop and report back — do not attempt to log in or configure credentials.

- [ ] **Step 2: Deploy to production**

Run: `vercel --prod`
This both links the project (first run) and deploys. Accept the CLI's default answers for project name/scope unless the user has stated a preference.

- [ ] **Step 3: Report the deployed URL**

Capture the production URL printed by the CLI and report it back to the user.

---

### Task 22: Final checklist deliverable

**Files:** none created — this task produces a report, not code.

**Interfaces:** none.

- [ ] **Step 1: Compile the outstanding-items checklist**

Report a checklist covering at minimum:
- [ ] `data/site.ts`'s `kakaoUrl` is still a `#` placeholder — needs the real Kakao channel URL.
- [ ] `data/site.ts`'s `mapUrl` is still a `#` placeholder — needs the real Naver Map/Kakao Map link.
- [ ] `lib/seo.ts`'s `naver-site-verification` value is empty — needs the real code once issued by Naver Search Advisor.
- [ ] Any Lighthouse Performance finding from Task 19 that scored below 90 and was deferred rather than fixed (state which, if any).
- [ ] Any accessibility finding from Task 18 that was noted but not auto-fixable within this scope (state which, if any).
- [ ] Confirm whether the user wants additional/replacement photos beyond the 8 selected in Task 3 (e.g., a dedicated exterior/signage shot, which wasn't available among the reviewed photos).

- [ ] **Step 2: Deliver**

Present this checklist to the user alongside the Task 21 deployment URL as the final summary of the engagement.
