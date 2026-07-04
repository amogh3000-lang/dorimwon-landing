# 도림원 랜딩페이지

부산 대연동 고수차·보이차 전문 공간 도림원의 랜딩페이지. Next.js (App Router) + TypeScript + Tailwind CSS로 구현.

- **버전:** v1.0.0 ([CHANGELOG.md](./CHANGELOG.md) 참고)
- **배포 URL:** https://dorimwon-landing.vercel.app
- **Vercel 프로젝트:** `mudra1/dorimwon-landing`

## 품질 지표

Lighthouse (Production 배포 기준): **Performance 93** · Accessibility 100 · SEO 100 · Best Practices 100
테스트: Vitest 20개 파일 45개 전부 통과

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인. 파일을 수정하면 자동으로 반영됩니다(Fast Refresh).

```bash
npm run lint    # ESLint
npm test        # Vitest (전체 테스트)
npm run build   # 프로덕션 빌드
```

## 프로젝트 구조

```
src/
  app/
    layout.tsx              # 폰트, SEO 메타데이터, JSON-LD, 스킵 링크
    page.tsx                # 전체 섹션 조립 (여기서 섹션 순서를 바꿈)
    globals.css              # 브랜드 색상 토큰 (@theme), 포커스 링 스타일
    opengraph-image.tsx      # 카카오톡/SNS 공유 시 보이는 OG 이미지
  components/
    Hero.tsx                 # 첫 화면
    AboutDorimwon.tsx        # 도림원 소개
    DirectorProfile.tsx      # 원장 프로필
    CoreValues.tsx           # 핵심 가치 3가지
    TeaProducts.tsx          # 고수차·보이차 소개
    Gallery.tsx               # 매장/차 사진 갤러리
    CourseSection.tsx        # 수업 안내
    RoyalTeaMethod.tsx       # 황궁다법
    VisitInfo.tsx            # 방문 안내 (주소/지도)
    FinalCTA.tsx             # 문의 CTA (전화/카카오톡)
    Footer.tsx
    ui/
      PhotoFrame.tsx         # 모든 실제 사진이 거치는 유일한 통로 (next/image 래퍼)
      SectionHeading.tsx     # 섹션 제목 공통 컴포넌트
      StickyCTA.tsx          # 모바일 하단 고정 문의 바
      FadeIn.tsx             # 스크롤 진입 시 페이드인 애니메이션
  data/                      # 모든 텍스트/콘텐츠 데이터 (컴포넌트에 하드코딩 없음)
    site.ts                  # 전화번호, 주소, 카카오톡/지도 링크
    profile.ts               # 원장 프로필 텍스트, 이력 카드 8개
    products.ts               # 상품 카테고리 8개
    courses.ts                # 수업 구성 5개
    media.ts                  # 모든 사진의 경로 + alt 텍스트
  hooks/
    useInView.ts             # IntersectionObserver 기반 스크롤 감지 훅
  lib/
    seo.ts                    # SEO 메타데이터, LocalBusiness JSON-LD 생성 함수
public/
  images/                    # 실제 사진 (전부 WebP, 아래 "이미지 교체 방법" 참고)
scripts/
  optimize-images.mjs        # 사진을 웹 최적화 규격으로 변환하는 스크립트
docs/superpowers/
  specs/                     # 설계 문서
  plans/                     # 구현 계획 (22개 태스크, 8개 체크포인트)
```

각 컴포넌트는 `data/*.ts`의 상수를 그대로 렌더링만 합니다. **텍스트를 바꾸고 싶으면 컴포넌트가 아니라 `data/` 파일을 수정하세요.**

## 색상 시스템

`src/app/globals.css`의 `@theme` 블록에 정의된 토큰만 사용합니다. 임의의 hex 값을 컴포넌트에 직접 쓰지 않습니다.

| 토큰 | 용도 |
|---|---|
| `ink` / `ink-soft` | 먹색 — 본문 텍스트, 헤더 배경 |
| `forest` / `forest-dark` | 짙은 녹색 — 버튼 |
| `umber` / `umber-dark` | 다갈색 — 보조 버튼 |
| `gold` | 금색 — **장식용만**(테두리, 어두운 배경 위 텍스트). 밝은 배경 위 텍스트에는 명암비 미달이라 쓰지 않습니다. |
| `gold-deep` | 금색(짙게) — 밝은 배경(`ivory`, `ivory-dark`) 위 텍스트용. WCAG AA 통과 값으로 조정되어 있습니다. |
| `ivory` / `ivory-dark` | 아이보리 배경 |

새 색을 추가하기 전에, 먹색 배경/아이보리 배경 양쪽에서 텍스트 명암비(4.5:1)와 포커스 링 명암비(3:1)를 반드시 확인하세요 — 이 프로젝트에서 실제로 이 문제로 3번 수정한 이력이 있습니다(`globals.css`의 주석 참고).

## 이미지 교체 방법

1. 새 사진 원본(JPG/PNG, 어떤 해상도든 무관)을 `public/images/`에 넣습니다.
2. 최적화 스크립트를 실행합니다:
   ```bash
   node scripts/optimize-images.mjs
   ```
   자동으로 처리하는 것:
   - 긴 변이 1920px보다 크면 1920px로 축소 (작으면 그대로)
   - WebP로 변환 (품질 84)
   - EXIF 방향 정보를 반영해 자동 회전 후 정리
   - 원본 JPG/PNG는 삭제 (Windows에서 파일이 잠겨 있으면 스크립트 종료 후 안내된 경로를 수동으로 삭제)
3. `src/data/media.ts`에서 해당 이미지를 쓰는 항목의 `src` 경로를 새 `.webp` 파일명으로, `alt`를 실제 사진 내용에 맞는 한국어 문장으로 수정합니다.
4. 어느 컴포넌트도 이미지 경로를 직접 쓰지 않고 전부 `media.ts`를 통해서만 참조합니다 — 새 이미지 슬롯을 추가할 때도 `media.ts`에 항목을 추가하고 컴포넌트에서 `<PhotoFrame src={media.xxx.src} alt={media.xxx.alt} />`로 씁니다.
5. `npm test`로 관련 컴포넌트 테스트가 여전히 통과하는지 확인 후 커밋합니다.

**주의:** AI 생성 이미지나 실제와 다른 인물 사진은 사용하지 않습니다 (이 프로젝트 시작 시 실수로 AI 생성 원장님 사진이 섞여 있어 걸러낸 이력이 있습니다).

## 텍스트 수정 방법

| 수정하고 싶은 내용 | 파일 |
|---|---|
| 전화번호, 주소, 카카오톡/지도 링크 | `src/data/site.ts` |
| 원장님 소개, 이력 카드 | `src/data/profile.ts` |
| 고수차·보이차 상품 카테고리 | `src/data/products.ts` |
| 수업 구성 | `src/data/courses.ts` |
| 그 외 섹션 제목/본문(소개, 핵심가치, 황궁다법, CTA 문구 등) | 해당 컴포넌트 파일 안의 문자열을 직접 수정 (예: `src/components/AboutDorimwon.tsx`) |
| SEO 제목/설명/키워드 | `src/lib/seo.ts` |

`site.ts`의 `kakaoUrl`, `mapUrl`은 아직 `"#"` placeholder입니다. 실제 카카오톡 채널 URL과 네이버지도/카카오맵 링크가 정해지면 이 파일의 두 값만 바꾸면 관련된 모든 버튼(Hero, VisitInfo, FinalCTA, StickyCTA)에 자동 반영됩니다.

## Vercel 재배포 방법

이미 Vercel 프로젝트(`mudra1/dorimwon-landing`)에 연결되어 있습니다.

```bash
git add -A
git commit -m "변경 내용"
npx vercel --prod --yes
```

배포가 끝나면 출력된 `Production` URL이 `https://dorimwon-landing.vercel.app`로 자동 별칭(alias) 연결됩니다.

Vercel CLI가 로그인 안 되어 있다면 `npx vercel login`으로 먼저 로그인하세요 (브라우저에서 기기 인증 코드 입력).

> Windows에서 컴퓨터 이름에 한글이 포함되어 있으면 `vercel login`이 인코딩 오류로 실패합니다. 컴퓨터 이름을 영문으로 바꾸고 재부팅하면 해결됩니다.

## 향후 기능 개발 방법

이 프로젝트는 각 섹션이 독립된 컴포넌트 + 데이터 파일 + 테스트로 구성되어 있습니다. 새 섹션을 추가할 때 패턴:

1. **데이터 정의** (필요하다면): `src/data/새이름.ts`에 콘텐츠 상수를 `as const`로 export.
2. **컴포넌트 작성**: `src/components/새섹션.tsx`. 공통 컴포넌트(`SectionHeading`, `PhotoFrame`)를 재사용하고, 새 색상은 만들지 말고 기존 브랜드 토큰만 사용.
3. **테스트 작성**: `src/components/새섹션.test.tsx`. 이 프로젝트의 모든 컴포넌트가 이 패턴을 따릅니다 — 제목이 정확한 heading으로 렌더링되는지, 실제 사진이라면 alt 텍스트가 있는지, 링크가 있다면 정확한 href를 갖는지를 검증합니다.
4. **`src/app/page.tsx`에 조립**: 원하는 위치에 import해서 넣습니다. 스크롤 페이드인 효과를 주려면 `<FadeIn><새섹션 /></FadeIn>`로 감쌉니다(Hero처럼 화면 첫 진입 시 바로 보여야 하는 섹션은 감싸지 않습니다).
5. **확인**: `npm test && npm run build` 통과 확인 후 커밋.

새 이미지가 필요하면 위 "이미지 교체 방법"을 따라 `public/images/`에 추가하고 `media.ts`에 등록합니다.

큰 기능(새 페이지, 예약 시스템 연동 등)을 추가할 때는 `docs/superpowers/specs/`와 `docs/superpowers/plans/`에 있는 기존 설계 문서·구현 계획의 형식을 참고하면 좋습니다 — 이 프로젝트 전체가 그 방식으로 설계·구현되었습니다.

## 알려진 미완료 항목

- `src/data/site.ts`의 `kakaoUrl`, `mapUrl`이 아직 placeholder(`"#"`)입니다.
- `src/lib/seo.ts`의 `naver-site-verification`이 비어 있습니다. 네이버 서치어드바이저에서 사이트 등록 후 발급받은 코드로 채워야 합니다.
