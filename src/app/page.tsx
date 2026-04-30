import Image from 'next/image';
import Link from 'next/link';
import { ScrollSnapLayout } from '@/components/layout/ScrollSnapLayout';
import { BusinessSection } from '@/components/sections/BusinessSection';
import { ProjectCarousel } from '@/components/sections/ProjectCarousel';
import Footer from '@/components/layout/Footer';

/* ─── 파트너 로고 ─── */
const partnerLogos = [
  { src: '/img/국민건강보험 1.png',  alt: '국민건강보험',  w: 102 },
  { src: '/img/신한투자증권 1.png',  alt: '신한투자증권',  w: 111 },
  { src: '/img/신한카드 1.png',      alt: '신한카드',      w: 82  },
  { src: '/img/신한은행 1.png',      alt: '신한은행',      w: 113 },
  { src: '/img/하나카드 1.png',      alt: '하나카드',      w: 79  },
  { src: '/img/image 108.png',       alt: 'KT',            w: 50  },
  { src: '/img/image 109.png',       alt: 'IBK기업은행',   w: 88  },
  { src: '/img/image 110.png',       alt: 'KB국민은행',    w: 88  },
  { src: '/img/서울특별시 1.png',    alt: '서울특별시',    w: 88  },
  { src: '/img/우리은행 1.png',      alt: '우리은행',      w: 93  },
];

export default function HomePage() {
  return (
    <ScrollSnapLayout>

      {/* ── 1. HERO ── */}
      <section className="relative w-full overflow-hidden bg-white" style={{ minHeight: 900 }}>
        <div className="relative mx-auto" style={{ width: 1920, minHeight: 900 }}>

          {/* 워터마크 */}
          <span
            className="pointer-events-none absolute select-none font-black text-[#f0f0f0]"
            style={{ top: 189, left: 264, fontSize: 110, letterSpacing: '0.2em', lineHeight: 1 }}
          >
            4DEPTH
          </span>

          {/* 세로 장식 텍스트 */}
          <div
            className="absolute font-black text-[#ccc]"
            style={{
              top: 154, left: 39, fontSize: 28,
              letterSpacing: '-0.02em', lineHeight: '140%',
              transform: 'rotate(90deg)', transformOrigin: '0 0',
              whiteSpace: 'nowrap', opacity: 0.9,
            }}
          >
            <span className="font-black">신뢰로</span> 연결하고,
          </div>

          {/* 하단 가로 장식 텍스트 */}
          <p
            className="absolute font-black text-[#ccc]"
            style={{ top: 795, left: 264, fontSize: 28, letterSpacing: '-0.02em', lineHeight: '140%', opacity: 0.9 }}
          >
            <span className="font-black">기술로</span> 완성하다
          </p>

          {/* 메인 카피 */}
          <div className="absolute flex flex-col" style={{ top: 306, left: 264, gap: 30 }}>
            <p style={{ fontSize: 50, letterSpacing: '-0.02em', lineHeight: '140%' }}>
              <span style={{ fontWeight: 300, color: '#090e34' }}>디지털 혁신을 선도하는 </span><br />
              <span style={{ fontWeight: 800, color: '#10a7e6' }}>전자문서 유통 IT 전문 기업</span>
            </p>
            <p className="font-black text-[#090e34]" style={{ fontSize: 120, letterSpacing: '-0.02em', lineHeight: 1 }}>
              포뎁스
            </p>
          </div>

          {/* 우측 3D 일러스트 */}
          <div className="absolute" style={{ top: 81, left: 909, width: 900, height: 794 }}>
            <Image
              src="/img/main_icon 8.png"
              alt="포뎁스 IT 솔루션"
              fill
              className="object-contain object-top-left"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── 2. BUSINESS (탭 전환) ── */}
      <BusinessSection />

      {/* ── 3. PROJECT + CTA + 파트너 티커 + 푸터 ── */}
      <div>
        <ProjectCarousel />

        {/* CTA */}
        <section className="relative w-full overflow-hidden bg-[#f2f2f2]" style={{ height: 300 }}>
          <div className="absolute right-0 top-0 h-full" style={{ width: '55%' }}>
            <Image src="/img/cm080905283 2.png" alt="CTA 배경" fill className="object-cover object-left" />
          </div>
          <div
            className="absolute left-1/2 top-0 flex h-full -translate-x-1/2 items-center justify-between"
            style={{ width: 1600 }}
          >
            <div className="flex flex-col gap-[12px]">
              <p style={{ fontSize: 20, letterSpacing: '-0.02em', color: '#003d6c', fontWeight: 500 }}>
                신뢰로 연결하고 기술로 완성하는 ㈜포뎁스
              </p>
              <p style={{ fontSize: 50, letterSpacing: '-0.02em', lineHeight: '120%', color: '#090e34' }}>
                <span className="font-black">IT 전문가 상담,<br />포뎁스</span>
                <span>가 도와드리겠습니다.</span>
              </p>
            </div>
            <Link
              href="/inquiry"
              className="flex shrink-0 flex-col items-center justify-center gap-[5px] rounded-full bg-[#090e34] text-center text-white"
              style={{ width: 120, height: 120, fontSize: 18, fontWeight: 700 }}
            >
              제품문의
              <Image src="/icons/line-md_external-link.png" alt="" width={24} height={24} className="object-contain" />
            </Link>
          </div>
        </section>

        {/* 파트너 로고 티커 */}
        <section className="w-full overflow-hidden bg-[#090e34]" style={{ height: 60 }}>
          <div className="flex h-full animate-ticker items-center" style={{ gap: 20, width: 'max-content' }}>
            {[...partnerLogos, ...partnerLogos].map((logo, i) => (
              <div key={i} className="flex h-[22.5px] w-[135px] shrink-0 items-center justify-center">
                <Image
                  src={logo.src} alt={logo.alt}
                  width={logo.w} height={23}
                  className="max-h-[22px] w-auto object-contain brightness-0 invert opacity-80"
                />
              </div>
            ))}
          </div>
        </section>

        <Footer />
      </div>

    </ScrollSnapLayout>
  );
}
