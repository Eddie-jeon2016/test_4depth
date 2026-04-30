'use client';

import { useState } from 'react';

const techCards = [
  {
    title: '시스템 통합·유지보수',
    tags: ['#System_Integration', '#Total_Maintenance'],
  },
  {
    title: 'S/W 개발공급',
    tags: ['#Custom_Development', '#SaaS_Solutions'],
  },
  {
    title: '모바일 솔루션',
    tags: ['#Mobile_App', '#Cross_Platform'],
  },
  {
    title: '전자문서 플랫폼',
    tags: ['#e-Document', '#Digital_Delivery'],
  },
  {
    title: '클라우드 인프라',
    tags: ['#Cloud', '#DevOps'],
  },
];

const CARD_W = 320;
const GAP = 30;
const STEP = CARD_W + GAP;
const VISIBLE = 3;

export function TechCarousel() {
  const [current, setCurrent] = useState(0);
  const maxIndex = Math.max(0, techCards.length - VISIBLE);

  return (
    <div className="flex flex-1 items-center" style={{ gap: 20 }}>
      {/* 이전 버튼 */}
      <button
        onClick={() => setCurrent(c => Math.max(0, c - 1))}
        disabled={current === 0}
        className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full border border-[#ddd] bg-white transition-opacity disabled:opacity-30"
      >
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
          <path d="M7 1L1 7L7 13" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* 카드 뷰포트 */}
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
          {techCards.map((card, i) => (
            <div
              key={i}
              className="shrink-0 rounded-[20px] border border-[#eee] bg-white p-[30px]"
              style={{ width: CARD_W, minHeight: 200 }}
            >
              <p className="font-bold text-[#090e34]" style={{ fontSize: 24, letterSpacing: '-0.02em', marginBottom: 20 }}>
                {card.title}
              </p>
              <div className="flex flex-wrap gap-[8px]">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-[14px] py-[6px] font-medium text-[#10a7e6]"
                    style={{ fontSize: 14, background: '#eefaff' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 다음 버튼 */}
      <button
        onClick={() => setCurrent(c => Math.min(maxIndex, c + 1))}
        disabled={current >= maxIndex}
        className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[#65caff] transition-opacity disabled:opacity-30"
      >
        <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
          <path d="M1 1L7 7L1 13" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
