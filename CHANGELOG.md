# Changelog

이 프로젝트의 주요 변경 사항을 버전별로 기록합니다.
형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.0.0/)를, 버전 관리는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

## [1.0.0] - 2026-07-04

첫 정식 릴리스. 부산 대연동 도림원의 고수차·보이차 전문 랜딩페이지를 처음부터 구축하고 Production 배포까지 완료했습니다.

### Added

- **전체 페이지 구성 (12개 섹션)**: Hero, 도림원 소개, 원장 프로필, 핵심 가치, 고수차·보이차 소개, Gallery, 수업 안내, 황궁다법, 방문 안내, 문의 CTA, Footer, 모바일 고정 CTA 바
- **실제 사진 8장 반영**: 원장 사진, 매장·다구 진열, 방채 고수차, 고수차 병차 피라미드, 원시림 등 — AI 생성 이미지 없이 전부 실제 촬영 사진 사용
- **브랜드 색상 토큰 시스템**: 먹색·짙은 녹색·다갈색·금색·아이보리 5개 계열, Tailwind CSS v4 `@theme` 기반
- **SEO**: 메타 제목/설명/키워드 13개, Open Graph, LocalBusiness JSON-LD 구조화 데이터, 동적 생성 OG 이미지
- **접근성**: 스킵 투 콘텐츠 링크, `<main>` 랜드마크, 시맨틱 heading 순서, 모든 이미지에 실제 alt 텍스트, 키보드 포커스 링
- **스크롤 페이드인 애니메이션**: `IntersectionObserver` 기반, Hero를 제외한 모든 섹션에 적용
- **테스트**: Vitest + React Testing Library 기반 컴포넌트 테스트 20개 파일 45개 (100% 통과)
- **이미지 최적화 파이프라인**: `scripts/optimize-images.mjs` — 원본 사진을 WebP(긴 변 1920px 이하, 품질 84)로 자동 변환하는 재사용 가능한 유지보수 스크립트
- **Vercel Production 배포**: https://dorimwon-landing.vercel.app
- **문서화**: README.md(프로젝트 구조, 유지보수 가이드, 이미지/텍스트 수정법, 재배포 방법, 향후 개발 패턴), 설계 문서 및 구현 계획(`docs/superpowers/`)

### Fixed

- `gold-deep` 텍스트 색상이 먹색 배경에서 WCAG AA 명암비(4.5:1) 미달 → 해당 버튼을 `gold`로 교체
- `gold-deep` 색상 조정 과정에서 아이보리-다크 배경 명암비도 미달 발견 → 토큰 값을 `#7d6029`로 재조정(아이보리 5.3:1, 아이보리-다크 4.81:1)
- 위 조정이 먹색 배경의 키보드 포커스 링 명암비(3:1)를 저하시킴 → 먹색 배경 전용 포커스 링 색상 오버라이드 추가
- `metadataBase` 미설정으로 인한 Open Graph 이미지 URL 해석 경고 해결
- `next/image`의 `priority` prop만으로는 `fetchPriority="high"`가 자동 적용되지 않는 문제 발견 → Hero 이미지에 명시적으로 추가

### Performance

- Lighthouse (Production 배포 기준): Performance 93 · Accessibility 100 · SEO 100 · Best Practices 100
- 사진 최적화로 전체 이미지 용량 약 20MB → 2.5MB로 축소

### Known Limitations

- `src/data/site.ts`의 `kakaoUrl`, `mapUrl`이 아직 placeholder(`"#"`) — 실제 카카오톡 채널/지도 링크 확정 필요
- `src/lib/seo.ts`의 `naver-site-verification`이 비어 있음 — 네이버 서치어드바이저 등록 후 코드 반영 필요
