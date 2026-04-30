'use client';

import { useState } from 'react';
import Image from 'next/image';

const bizTabs = [
  {
    tabLabel: '전자등기',
    tabSub: '모바일 우편통지 서비스',
    badge: '모바일 우편통지 서비스[전자등기]',
    titleEn: 'MobiPost',
    descBold1: '국내 최초',
    desc1: ' 법적기반 ',
    descBold2: '모바일 우편통지 서비스',
    desc2: ' 솔루션 개발',
    desc3: '중계사업자를 통해 DM발송 시 대량, 순차발송, 스케줄관리 제공 서비스',
    img: '/img/모바일 우편 통지서비스.png',
  },
  {
    tabLabel: '원본증명',
    tabSub: '디지털 원본증명 서비스',
    badge: '디지털 원본증명서비스',
    titleEn: 'Digital\nProof of content Service',
    descBold1: '',
    desc1: "우체국 '내용증명 서비스' 대체 ",
    descBold2: '모바일 기반 디지털 원본증명 서비스',
    desc2: '',
    desc3: '비용은 낮추고 속도는 빠르게! 위·변조 걱정 없는 안전한 증명!',
    img: '/img/image 31.png',
  },
  {
    tabLabel: '전자문서',
    tabSub: '전자문서 유통 플랫폼',
    badge: '전자문서 유통 플랫폼',
    titleEn: 'Electronic\nDocument Platform',
    descBold1: '공인전자문서중계자',
    desc1: ' 기반의 ',
    descBold2: '전자문서 유통 플랫폼',
    desc2: '',
    desc3: '안전하고 신뢰할 수 있는 전자문서 발송·수신 서비스',
    img: '/img/image 42.png',
  },
  {
    tabLabel: 'ITSM',
    tabSub: '구축&운영 통합 서비스',
    badge: '구축&운영 통합 서비스',
    titleEn: 'IT Service\nManagement',
    descBold1: 'IT 시스템 구축 및',
    desc1: ' ',
    descBold2: '운영 통합 서비스',
    desc2: '',
    desc3: '전문 인력을 통한 안정적인 운영과 지속적인 개선',
    img: '/img/image.png',
  },
];

export function BusinessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const tab = bizTabs[activeIdx];

  return (
    <section className="relative w-full overflow-hidden bg-[#eefaff]">
      <div
        className="relative mx-auto flex flex-col"
        style={{ width: 1920, padding: '100px 160px 60px' }}
      >
        {/* 타이틀 */}
        <h2 className="mb-[20px] font-black text-[#090e34]" style={{ fontSize: 30, lineHeight: 1 }}>
          BUSINESS
        </h2>

        {/* 콘텐츠 영역 */}
        <div className="flex items-start justify-between" style={{ gap: 60 }}>
          {/* 좌측 텍스트 */}
          <div className="flex flex-1 flex-col gap-[20px]" style={{ minWidth: 0 }}>
            {/* 배지 */}
            <span
              className="inline-flex items-center justify-center rounded-[40px] bg-[#08acfe] px-[30px] font-black text-white"
              style={{ height: 50, fontSize: 22, width: 'fit-content' }}
            >
              {tab.badge}
            </span>

            {/* 영문 제목 — 탭 전환 시 페이드 */}
            <p
              key={tab.titleEn}
              className="font-black text-[#090e34]"
              style={{
                fontSize: 80,
                letterSpacing: '-0.02em',
                lineHeight: '130%',
                whiteSpace: 'pre-line',
                animation: 'fadeIn 0.35s ease',
              }}
            >
              {tab.titleEn}
            </p>

            {/* 설명 */}
            <p style={{ fontSize: 35, lineHeight: '140%', color: '#090e34' }}>
              {tab.descBold1 && <b>{tab.descBold1}</b>}
              {tab.desc1}
              {tab.descBold2 && <b>{tab.descBold2}</b>}
              {tab.desc2}
              <br />
              {tab.desc3}
            </p>
          </div>

          {/* 우측 이미지 */}
          <div
            key={tab.img}
            className="relative shrink-0 overflow-hidden rounded-full bg-[#090e34]"
            style={{
              width: 400,
              height: 400,
              animation: 'fadeIn 0.35s ease',
            }}
          >
            <Image src={tab.img} alt={tab.badge} fill className="object-contain" style={{ inset: '30px' }} />
          </div>
        </div>

        {/* 탭 */}
        <div className="mt-[40px] flex border-t border-[#b9d7e5]">
          {bizTabs.map((t, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={t.tabLabel}
                onClick={() => setActiveIdx(i)}
                className="flex flex-col gap-[5px] pt-[30px] text-left transition-colors"
                style={{
                  width: 300,
                  borderTop: `3px solid ${isActive ? '#003d6c' : 'transparent'}`,
                  marginTop: -1,
                  color: isActive ? '#003d6c' : '#888',
                }}
              >
                <span className="font-bold" style={{ fontSize: 25 }}>{t.tabLabel}</span>
                <span style={{ fontSize: 28, fontWeight: isActive ? 800 : 600 }}>{t.tabSub}</span>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
