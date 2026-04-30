import Image from 'next/image';
import { PageSubHeader } from '@/components/layout/PageSubHeader';
import { TechCarousel } from '@/components/sections/about/TechCarousel';

export const metadata = { title: '기업소개 | 포뎁스' };

const aboutTabs = [
  { label: '기업정보', href: '/about' },
  { label: '주요연혁', href: '/about/history' },
  { label: '주요고객', href: '/about/clients' },
  { label: '인재채용', href: '/about/careers' },
];

/* ── 기업 가치 데이터 ── */
const values = [
  {
    num: '01',
    title: '고객으로부터\n인정받는 기업',
    sub: '사업성공 100%',
    icon: '/icons/Group 18-1.png',
    desc1: '책임감과 투철한 프로의식',
    desc2: '신뢰 & 고객 중심형 가치',
  },
  {
    num: '02',
    title: '탁월한\n기술 보유 기업',
    sub: '전자문서 유통 기술 선도 기업',
    icon: '/icons/Group 18-2.png',
    desc1: '끊임 없는 연구개발',
    desc2: '전문성 기술역량 보유',
  },
  {
    num: '03',
    title: '검증된\n전문 인력 기업',
    sub: '최고의 인재, 최고의 전문성',
    icon: '/icons/Group 18-3.png',
    desc1: '분야별 전문 인력 구성',
    desc2: '성실하고 도전적인 인력',
  },
  {
    num: '04',
    title: '미래를 여는\n기업',
    sub: '미래를 향한 기술 혁신의 파트너',
    icon: '/icons/Group 18-4.png',
    desc1: '기술을 향한 끊없는 도전',
    desc2: '지속적인 연구 및 신기술 습득',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── 공통 서브헤더 ── */}
      <PageSubHeader title="COMPANY" tabs={aboutTabs} />

      {/* ── A. ABOUT US 히어로 ── */}
      <section className="w-full bg-white">
        <div
          className="mx-auto flex flex-col items-center text-center"
          style={{ maxWidth: 1600, padding: '100px 160px 80px' }}
        >
          <p className="font-bold text-[#10a7e6]" style={{ fontSize: 22, marginBottom: 16 }}>
            ABOUT US
          </p>
          <p style={{ fontSize: 30, fontWeight: 300, color: '#090e34', letterSpacing: '-0.02em' }}>
            신뢰로 연결하고, 기술로 완성하는
          </p>
          <p
            className="font-black text-[#090e34]"
            style={{ fontSize: 90, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 40 }}
          >
            (주)포뎁스
          </p>
          <p
            className="text-[#555]"
            style={{ fontSize: 20, lineHeight: '180%', maxWidth: 900 }}
          >
            ㈜포뎁스는 공공·금융 분야에서 시스템 통합·구축·컨설팅·운영(Java 어플리케이션·웹 기반 기술·표준화 컨설팅) 등
            다양한 기술 분야에서 탁월한 기술력과 꾸준한 사업성과를 입증하고 있습니다.<br />
            기술융합과 혁신을 통해 고객의 비즈니스 가치를 극대화 하여 지속가능한 성장을 함께 만들어 가겠습니다.
          </p>
        </div>
      </section>

      {/* ── B. 기업 가치 (4원 + 센터 로고) ── */}
      <section className="w-full overflow-hidden bg-white">
        <div className="mx-auto" style={{ maxWidth: 1600, padding: '0 160px 80px' }}>

          {/* 원형 레이아웃 */}
          <div className="relative mx-auto" style={{ width: 1280, height: 560 }}>

            {/* SVG 점선 타원 */}
            <svg
              className="pointer-events-none absolute inset-0"
              viewBox="0 0 1280 560"
              style={{ width: '100%', height: '100%' }}
            >
              <ellipse
                cx="640" cy="280" rx="420" ry="208"
                fill="none" stroke="#d0dce8" strokeWidth="2" strokeDasharray="8 8"
              />
            </svg>

            {/* 센터 원 – 4DEPTH 로고 */}
            <div
              className="absolute flex items-center justify-center overflow-hidden rounded-full bg-[#090e34]"
              style={{ width: 220, height: 220, top: 170, left: 510 }}
            >
              <Image
                src="/icons/Layer_1-1.png"
                alt="4DEPTH"
                width={140}
                height={40}
                className="object-contain brightness-0 invert"
              />
            </div>

            {/* 가치 원 01 — 좌상 */}
            <ValueCircle value={values[0]} style={{ top: 28, left: 325 }} />
            {/* 가치 원 02 — 좌하 */}
            <ValueCircle value={values[1]} style={{ top: 342, left: 325 }} />
            {/* 가치 원 03 — 우상 */}
            <ValueCircle value={values[2]} style={{ top: 28, left: 765 }} />
            {/* 가치 원 04 — 우하 */}
            <ValueCircle value={values[3]} style={{ top: 342, left: 765 }} />
          </div>

          {/* 하단 텍스트 영역 4열 */}
          <div className="mx-auto mt-[40px] flex justify-between" style={{ width: 1280 }}>
            {values.map((v) => (
              <div key={v.num} className="flex flex-col items-center gap-[10px]" style={{ width: 240 }}>
                <Image
                  src={v.icon}
                  alt={v.num}
                  width={48}
                  height={48}
                  className="object-contain"
                />
                <p className="text-center text-[#555]" style={{ fontSize: 16, lineHeight: '160%' }}>
                  {v.desc1}<br />{v.desc2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── C. 기업 정보 테이블 ── */}
      <section className="w-full bg-white">
        <div className="mx-auto" style={{ maxWidth: 1600, padding: '0 160px 80px' }}>
          <div
            className="overflow-hidden rounded-[12px] border border-[#eee]"
            style={{ fontSize: 18 }}
          >
            {/* 행 1 */}
            <div className="grid grid-cols-3">
              <InfoCell label="법인명" value="(주)포뎁스" />
              <InfoCell label="대표이사" value="강재식" bordered />
              <InfoCell label="홈페이지" value="https://www.4depth.com/" bordered />
            </div>
            {/* 행 2 */}
            <div className="grid grid-cols-3 border-t border-[#eee]">
              <InfoCell label="연락처" value="Tel. (02)562-0027 / Fax. (02)501-5729" />
              <InfoCell label="설립일자" value="2001년 9월 1일 ~ 현재 (동종업종 25년)" bordered />
              <div />
            </div>
          </div>
        </div>
      </section>

      {/* ── D. TECHNOLOGY ── */}
      <section className="w-full bg-white">
        <div
          className="mx-auto flex items-center"
          style={{ maxWidth: 1600, padding: '80px 160px', gap: 60 }}
        >
          {/* 좌측 설명 */}
          <div className="shrink-0" style={{ width: 330 }}>
            <h2 className="font-black text-[#090e34]" style={{ fontSize: 50, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 24 }}>
              TECHNOLOGY
            </h2>
            <p className="text-[#555]" style={{ fontSize: 18, lineHeight: '170%' }}>
              ㈜포뎁스는 전자문서 생성·유통·보관·증명에
              이르기까지 전 과정에 걸쳐 통합된 서비스를 제공합니다.
              또한 기업과 기관의 업무 효율을 높이고
              완성도 높은 최적의 디지털 솔루션을 제공합니다.
            </p>
          </div>

          {/* 우측 캐러셀 */}
          <TechCarousel />
        </div>
      </section>

      {/* ── E. COMPANY INFORMATION + 지도 ── */}
      <section className="w-full bg-white">
        <div
          className="mx-auto flex items-start"
          style={{ maxWidth: 1600, padding: '80px 160px 100px', gap: 80 }}
        >
          {/* 좌측 연락처 */}
          <div className="shrink-0" style={{ width: 400 }}>
            <h2
              className="font-black text-[#090e34]"
              style={{ fontSize: 50, letterSpacing: '-0.02em', lineHeight: 1.2, whiteSpace: 'pre-line', marginBottom: 40 }}
            >
              {'COMPANY\nINFORMATION'}
            </h2>
            <div className="flex flex-col" style={{ gap: 30 }}>
              <ContactItem label="주소" value="서울시 강남구 도곡로 1길 14 삼일프라자 1602호" />
              <ContactItem label="연락처" value="(02)562-0027 / Fax.(02)501-5729" />
              <ContactItem label="이메일" value="info@4depth.com" />
            </div>
          </div>

          {/* 우측 지도 */}
          <div
            className="flex-1 overflow-hidden rounded-[12px] bg-[#e5e7eb]"
            style={{ minHeight: 400 }}
          >
            {/* /img/map.png 파일을 추가하면 아래 div를 Image 컴포넌트로 교체 */}
            <div className="flex h-full min-h-[400px] items-center justify-center text-[#aaa]" style={{ fontSize: 18 }}>
              지도 이미지 준비 중 (public/img/map.png)
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── 서브 컴포넌트 ── */

function ValueCircle({
  value,
  style,
}: {
  value: (typeof values)[number];
  style: React.CSSProperties;
}) {
  return (
    <div
      className="absolute flex flex-col items-center justify-center rounded-full border-2 border-[#d0dce8] bg-white p-[15px] text-center"
      style={{ width: 190, height: 190, ...style }}
    >
      <span className="font-bold text-[#10a7e6]" style={{ fontSize: 16, marginBottom: 4 }}>
        {value.num}
      </span>
      <p
        className="font-black text-[#090e34]"
        style={{ fontSize: 17, letterSpacing: '-0.02em', lineHeight: '130%', whiteSpace: 'pre-line', marginBottom: 6 }}
      >
        {value.title}
      </p>
      <span className="font-bold text-[#10a7e6]" style={{ fontSize: 11, lineHeight: '130%' }}>
        {value.sub}
      </span>
    </div>
  );
}

function InfoCell({
  label,
  value,
  bordered,
}: {
  label: string;
  value: string;
  bordered?: boolean;
}) {
  return (
    <div
      className="flex items-center gap-[20px] bg-white px-[30px] py-[22px]"
      style={{ borderLeft: bordered ? '1px solid #eee' : 'none' }}
    >
      <span className="shrink-0 text-[#888]" style={{ fontSize: 16, minWidth: 70 }}>
        {label}
      </span>
      <span className="font-semibold text-[#090e34]" style={{ fontSize: 18 }}>
        {value}
      </span>
    </div>
  );
}

function ContactItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-[6px]">
      <span className="font-bold text-[#090e34]" style={{ fontSize: 18 }}>
        {label}
      </span>
      <span className="text-[#555]" style={{ fontSize: 18, lineHeight: '150%' }}>
        {value}
      </span>
    </div>
  );
}
