# 도림원 고수차·보이차 전문 랜딩페이지 — 설계 문서

## 1. 프로젝트 개요

부산 대연동 도림원(차문화 교육 + 고수차/보이차 전문 공간)의 브랜드 신뢰도를 높이고, 고수차 구매 문의와 차문화 수업 문의를 유도하는 1페이지 랜딩페이지를 제작한다.

핵심 메시지: "좋은 차는 설명보다 깊이로 남습니다." 상품 판매보다 전통·전문성·원장 이근주의 경력·고수차의 품격을 먼저 전달한다.

## 2. 기술 스택

- Next.js (App Router) + TypeScript
- Tailwind CSS
- 정적 콘텐츠(별도 백엔드/CMS 없음), 이미지 최적화는 `next/image` 사용 준비(실사진 도입 전까지는 플레이스홀더)
- 배포/호스팅은 이번 스코프에서 다루지 않음(로컬 개발 + 빌드 가능한 상태까지)

## 3. 정보 구조 (섹션 순서)

1. Hero — 원장/찻잔 이미지 + 헤드라인 + CTA 2개
2. 도림원 소개
3. 원장 이근주 프로필 (+ 핵심 이력 카드)
4. 도림원의 핵심 가치 (3가지)
5. 고수차·보이차 소개 (+ 상품 카테고리)
6. 차문화 수업 안내 (+ 수업 구성 5종)
7. 황궁다법과 한중차문화연구
8. 방문 및 상담 안내 (주소/전화/지도 자리)
9. 문의 CTA (전화/카카오/수업상담/오시는길)
10. Footer

## 4. 파일/컴포넌트 구조

```
src/
  app/
    layout.tsx          # 메타데이터, 폰트, 전역 레이아웃, JSON-LD(LocalBusiness)
    page.tsx            # 섹션 조립
    globals.css         # 색상 CSS 변수, 전역 스타일
  components/
    Hero.tsx
    AboutDorimwon.tsx
    DirectorProfile.tsx
    CoreValues.tsx
    TeaProducts.tsx
    CourseSection.tsx
    RoyalTeaMethod.tsx
    ContactSection.tsx
    Footer.tsx
    ui/
      PlaceholderImage.tsx   # 라벨 붙은 그라데이션 박스 (실사진 없을 때 사용)
      StickyCTA.tsx          # 모바일 하단 고정 문의 바
      SectionHeading.tsx     # 섹션 제목 공통 스타일
  data/
    profile.ts            # 원장 프로필/이력 카드 텍스트
    courses.ts            # 수업 구성 데이터
    products.ts           # 상품 카테고리 데이터
    site.ts               # 전화번호, 카카오 링크(placeholder), 주소, 지도 링크(placeholder)
public/
  images/                 # 실제 사진 도입 자리 (현재는 미사용, 컴포넌트는 PlaceholderImage 사용)
```

각 컴포넌트는 `data/*.ts`의 상수를 props 없이 직접 import하여 렌더링하는 단순 구조로 하고(전역 상태 없음), 텍스트 콘텐츠 변경 시 `data/` 파일만 수정하면 되도록 한다.

## 5. 이미지 전략

실제 사진(원장 사진, 차실, 병차, 찻잔, 수업 현장 등)이 없으므로, `PlaceholderImage` 컴포넌트로 통일한다.

- Props: `label`(예: "원장 이근주"), `aspect`(예: "1:1", "4:3", "16:9")
- 렌더링: 먹색~다갈색 그라데이션 배경 + 옅은 텍스처 + 중앙에 라벨 텍스트, 둥근 모서리 + 은은한 그림자 적용(디자인 지침 준수)
- AI 생성 이미지는 사용하지 않는다(요청사항의 금지사항 준수)
- 추후 실제 사진이 `/public/images/`에 추가되면, 해당 위치의 `PlaceholderImage` 호출을 `next/image`로 1:1 교체할 수 있도록 각 사용처에 파일명 주석을 남긴다(예: `director-main.jpg`)

## 6. 색상 시스템

`tailwind.config.ts`에 브랜드 토큰을 CSS 변수 기반으로 정의한다(`globals.css`에서 값 지정):

| 토큰 | 용도 |
|---|---|
| `ink` | 짙은 텍스트, 헤더 배경 |
| `forest` | 짙은 녹색 — 버튼/포인트 |
| `umber` | 다갈색 — 보조 버튼/배경 |
| `gold` | 금색 — 라인/강조 텍스트 |
| `ivory` | 배경(카드/섹션) |

컴포넌트에서 임의 hex 값을 직접 쓰지 않고 토큰 클래스(`bg-forest-700` 등)만 사용한다. 색상 수는 위 5개 계열로 제한(요청사항 "과도한 색상 사용 금지" 준수).

## 7. 타이포그래피

- 제목: 명조 계열 폰트 (`next/font`로 로컬 또는 Google Fonts 명조 계열 로드)
- 본문: 가독성 좋은 고딕 계열 (`next/font`로 로드)

## 8. 반응형 규칙

- Hero: 모바일 1단(이미지 위/텍스트 아래), PC(`lg:` 이상) 좌우 2단
- 프로필 이력 카드: 모바일 1열, PC 2~4열 그리드
- 전체 레이아웃: 모바일 우선(base 스타일 = 모바일), `md`/`lg` 브레이크포인트에서 확장

## 9. CTA 배치

- 데스크톱: 각 주요 섹션 하단에 CTA 버튼 반복 배치
- 모바일: 화면 하단 고정 바(`StickyCTA`) — 전화 아이콘 + "수업 문의" 버튼 상시 노출
- 전화번호는 `tel:` 링크로 즉시 통화 연결
- 카카오톡 문의 버튼은 `data/site.ts`의 placeholder 링크(`#`)를 사용, 실제 카카오 채널 URL이 확정되면 해당 파일만 수정
- "오시는 길" 버튼은 네이버지도/카카오맵 링크를 `data/site.ts`에서 주입받는 구조로 두되, 현재는 placeholder 링크 사용

## 10. SEO / 메타데이터

- `app/layout.tsx`의 Next.js `metadata` API로 title, description, keywords(요청된 키워드 목록 반영), Open Graph 태그 구성
- OG 이미지는 정적 플레이스홀더 이미지(브랜드 색상 기반) 1장을 `/public/`에 생성해 사용, 추후 교체 가능하도록 경로 고정
- 네이버 서치어드바이저 대응을 위한 `naver-site-verification` 메타 태그 자리를 layout에 마련(값은 빈 자리/주석으로 표시, 실제 값은 사용자가 발급 후 채움)
- `LocalBusiness` JSON-LD 스키마를 layout에 삽입하여 주소/전화/업체명 구조화 데이터 제공

## 11. 애니메이션

과도한 애니메이션 금지 요청에 따라, 스크롤 진입 시 옅은 fade-in 정도만 적용(Tailwind CSS 트랜지션 또는 `IntersectionObserver` 기반 최소 구현). 자동 슬라이드/캐러셀은 사용하지 않는다.

## 12. 콘텐츠 소스

Hero, 소개, 프로필, 핵심 가치, 상품, 수업, 황궁다법, 방문 안내, CTA, SEO 키워드 등 모든 텍스트는 사용자가 제공한 원문을 그대로 사용한다(요청사항의 "검증되지 않은 경력 추가 금지", "과장된 건강 효능/의학적 효과 표현 금지" 준수 — 제공된 문구 외 임의 추가 문구를 넣지 않는다).

## 13. 스코프 외 사항

- 실제 사진/이미지 자산 제작
- 실제 카카오톡 채널 연동, 실제 네이버/카카오맵 임베드(링크 자리만 마련)
- 배포/호스팅 설정
- 네이버 서치어드바이저 실제 등록(메타 태그 자리만 마련)
