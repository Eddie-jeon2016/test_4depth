'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    badge: '모비포스트[금융기관]',
    title: '신한은행 모바일 전자통지\n서비스 구축',
    desc: '각종 서식에 대한 모바일 통지 구현',
    img: '/img/image 40.png',
    imgH: 413,
    href: '/projects',
  },
  {
    badge: '모비포스트[금융기관]',
    title: '우리은행 모바일 전자고지 & 디지털\n우편발송 & 부동산시스템 구축',
    desc: '전자화를 통한 업무 편의성 향상 및 예산 절약',
    img: '/img/1.-우리은행---디지털-우편발송-시스템-구축 2.png',
    imgH: 390,
    href: '/projects',
  },
  {
    badge: '모비포스트[금융기관]',
    title: '신한카드 공인전자문서중계 &\n전자증명서 시스템 구축',
    desc: '전자문서중계자 기반의 플랫폼 경쟁력 확보',
    img: '/img/image 44.png',
    imgH: 387,
    href: '/projects',
  },
  /* ── 테스트용 가상 카드 ── */
  {
    badge: '전자문서[공공기관]',
    title: '국민건강보험 전자문서\n유통 플랫폼 구축',
    desc: '공공기관 전자문서 발송 자동화 및 비용 절감',
    img: '/img/image 40.png',
    imgH: 413,
    href: '/projects',
  },
  {
    badge: 'ITSM[금융기관]',
    title: '하나카드 IT 서비스 관리\n통합 운영 시스템 구축',
    desc: '운영 효율화를 통한 서비스 안정성 강화',
    img: '/img/image 44.png',
    imgH: 387,
    href: '/projects',
  },
];

const CARD_W = 500;
const GAP = 50;
const STEP = CARD_W + GAP;
const VISIBLE = 3;

export function ProjectCarousel() {
  const [current, setCurrent] = useState(0);
  const maxIndex = Math.max(0, projects.length - VISIBLE);

  return (
    <section className="relative w-full overflow-hidden bg-white" style={{ minHeight: 770 }}>
      <div className="relative mx-auto flex flex-col" style={{ width: 1920, padding: '100px 160px 60px' }}>

        {/* 타이틀 + 화살표 */}
        <div className="mb-[40px] flex items-center justify-between">
          <h2 className="font-black text-[#090e34]" style={{ fontSize: 30, lineHeight: 1 }}>
            PROJECT
          </h2>
          <div className="flex items-center gap-[10px]">
            <button
              onClick={() => setCurrent(c => Math.max(0, c - 1))}
              disabled={current === 0}
              className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#ddd] bg-white transition-opacity disabled:opacity-40"
            >
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                <path d="M7 1L1 7L7 13" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => setCurrent(c => Math.min(maxIndex, c + 1))}
              disabled={current >= maxIndex}
              className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-[#65caff] transition-opacity disabled:opacity-40"
            >
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                <path d="M1 1L7 7L1 13" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* 슬라이더 뷰포트 */}
        <div
          className="overflow-hidden"
          style={{ width: CARD_W * VISIBLE + GAP * (VISIBLE - 1) }}
        >
          <div
            className="flex"
            style={{
              gap: GAP,
              transform: `translateX(-${current * STEP}px)`,
              transition: 'transform 0.5s ease-in-out',
            }}
          >
            {projects.map((proj, i) => {
              const isActive = i === current;
              const cardStyle = {
                width: CARD_W,
                minHeight: 660,
                gap: 16,
                ...(isActive
                  ? {
                      background:
                        '#fff padding-box, linear-gradient(110.15deg, #017dce, #00e7b9) border-box',
                      border: '2px solid transparent',
                      boxShadow: '0px 0px 30px rgba(0,0,0,0.2)',
                    }
                  : { background: '#fff', border: '2px solid #ddd' }),
              };
              const cardClass = 'flex shrink-0 flex-col rounded-[30px] p-[30px]';
              return isActive ? (
                <Link
                  key={i}
                  href={proj.href}
                  className={cardClass}
                  style={cardStyle}
                >
                  {/* 텍스트 영역 */}
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#10a7e6]" style={{ fontSize: 25 }}>
                        {proj.badge}
                      </span>
                      <div
                        className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: '#10a7e6' }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M1 11L11 1M11 1H4M11 1V8"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                    <p
                      className="font-black text-[#090e34]"
                      style={{
                        fontSize: 30,
                        letterSpacing: '-0.02em',
                        lineHeight: '120%',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {proj.title}
                    </p>
                    <p style={{ fontSize: 22, letterSpacing: '-0.02em', lineHeight: '140%', color: '#333' }}>
                      {proj.desc}
                    </p>
                  </div>

                  {/* 이미지 영역 - 고정 높이로 텍스트와 겹침 방지 */}
                  <div className="relative overflow-hidden" style={{ height: 380 }}>
                    {/* 배경 원 */}
                    <div
                      className="absolute rounded-full bg-[#eefaff]"
                      style={{
                        width: 340,
                        height: 340,
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                      }}
                    />
                    {/* 폰 목업 */}
                    <div
                      className="absolute overflow-hidden rounded-[14px] border-2 border-black bg-white"
                      style={{
                        width: 200,
                        maxHeight: 360,
                        bottom: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 1,
                      }}
                    >
                      <Image
                        src={proj.img}
                        alt={proj.badge}
                        width={200}
                        height={proj.imgH}
                        className="w-full object-cover"
                      />
                    </div>
                  </div>
                </Link>
              ) : (
                <div key={i} className={cardClass} style={cardStyle}>
                  {/* 텍스트 영역 */}
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#10a7e6]" style={{ fontSize: 25 }}>
                        {proj.badge}
                      </span>
                      <div
                        className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: '#090e34' }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M1 11L11 1M11 1H4M11 1V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                    <p className="font-black text-[#090e34]" style={{ fontSize: 30, letterSpacing: '-0.02em', lineHeight: '120%', whiteSpace: 'pre-line' }}>
                      {proj.title}
                    </p>
                    <p style={{ fontSize: 22, letterSpacing: '-0.02em', lineHeight: '140%', color: '#333' }}>
                      {proj.desc}
                    </p>
                  </div>
                  <div className="relative overflow-hidden" style={{ height: 380 }}>
                    <div className="absolute rounded-full bg-[#eefaff]" style={{ width: 340, height: 340, bottom: 0, left: '50%', transform: 'translateX(-50%)' }} />
                    <div className="absolute overflow-hidden rounded-[14px] border-2 border-black bg-white" style={{ width: 200, maxHeight: 360, bottom: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 1 }}>
                      <Image src={proj.img} alt={proj.badge} width={200} height={proj.imgH} className="w-full object-cover" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
