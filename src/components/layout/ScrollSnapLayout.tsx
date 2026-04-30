'use client';

import { useState, useEffect, useCallback } from 'react';

const HEADER_H = 70;

export function ScrollSnapLayout({ children }: { children: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const count = children.length;

  const getSectionTop = (el: HTMLElement) =>
    el.getBoundingClientRect().top + window.scrollY;

  const handleScroll = useCallback(() => {
    const mid = window.scrollY + window.innerHeight / 2;
    const sections = document.querySelectorAll<HTMLElement>('[data-section-idx]');
    let idx = 0;
    sections.forEach((sec) => {
      if (mid >= getSectionTop(sec)) idx = Number(sec.dataset.sectionIdx);
    });
    setActive(idx);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = useCallback((idx: number) => {
    const target = document.querySelector<HTMLElement>(`[data-section-idx="${idx}"]`);
    if (!target) return;
    const top = getSectionTop(target) - HEADER_H;
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  return (
    <>
      {children.map((child, i) => (
        <div
          key={i}
          data-section-idx={i}
          style={{ minHeight: `calc(100vh - ${HEADER_H}px)` }}
        >
          {child}
        </div>
      ))}

      {/* 우측 고정 페이지 인디케이터 */}
      <div className="pointer-events-none fixed right-5 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-[6.7px]">
        <div className="pointer-events-auto flex flex-col items-center gap-[10px]">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: 4,
                height: 4,
                backgroundColor: active === i ? '#65caff' : '#333',
                transform: active === i ? 'scale(1.5)' : 'scale(1)',
              }}
            />
          ))}
        </div>
        <div style={{ width: 1, height: 33, backgroundColor: '#333' }} />
        <div style={{ width: 20, height: 30, borderRadius: 12, border: '1px solid #333' }} />
      </div>
    </>
  );
}
