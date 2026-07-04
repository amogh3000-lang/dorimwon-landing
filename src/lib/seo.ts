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

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL/VERCEL_URL at build time; falls back to localhost for local dev.
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export function buildMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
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
