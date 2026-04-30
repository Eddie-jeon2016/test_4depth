'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Tab = { label: string; href: string };

type Props = {
  sectionTitle: string;
  tabs: Tab[];
  badge?: string;
  subtitle?: string;
  pageTitle?: string;
  description?: React.ReactNode;
};

export function PageSubHeader({ sectionTitle, tabs, badge, subtitle, pageTitle, description }: Props) {
  const pathname = usePathname();

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #eef7ff 0%, #d0e8f8 100%)', minHeight: 280 }}
    >
      {/* 장식용 흰색 원들 */}
      <div
        className="pointer-events-none absolute rounded-full bg-white/20"
        style={{ width: 480, height: 480, top: -120, right: -80 }}
      />
      <div
        className="pointer-events-none absolute rounded-full bg-white/25"
        style={{ width: 280, height: 280, top: 40, right: 200 }}
      />
      <div
        className="pointer-events-none absolute rounded-full bg-white/15"
        style={{ width: 160, height: 160, bottom: -40, right: 420 }}
      />

      <div
        className="relative mx-auto flex items-center justify-between"
        style={{ maxWidth: 1920, padding: '60px 160px', minHeight: 280 }}
      >
        {/* 좌측: 섹션 타이틀 */}
        <h1
          className="shrink-0 font-black text-[#090e34]"
          style={{ fontSize: 60, letterSpacing: '-0.02em', lineHeight: 1, minWidth: 220 }}
        >
          {sectionTitle}
        </h1>

        {/* 중앙: 뱃지 + 서브타이틀 + 페이지 제목 + 설명 */}
        <div className="flex flex-1 flex-col items-center text-center" style={{ padding: '0 80px' }}>
          {badge && (
            <span
              className="font-bold text-[#10a7e6]"
              style={{ fontSize: 18, marginBottom: 10 }}
            >
              {badge}
            </span>
          )}
          {subtitle && (
            <p style={{ fontSize: 22, fontWeight: 300, color: '#090e34', marginBottom: 8 }}>
              {subtitle}
            </p>
          )}
          {pageTitle && (
            <p
              className="font-black text-[#090e34]"
              style={{ fontSize: 52, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: description ? 16 : 0 }}
            >
              {pageTitle}
            </p>
          )}
          {description && (
            <div className="text-[#555]" style={{ fontSize: 17, lineHeight: '170%', maxWidth: 700 }}>
              {description}
            </div>
          )}
        </div>

        {/* 우측: 탭 */}
        <div className="flex shrink-0 flex-col items-end" style={{ gap: 10, minWidth: 220 }}>
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="font-bold transition-colors"
                style={{
                  fontSize: 18,
                  padding: isActive ? '8px 24px' : '8px 24px',
                  borderRadius: 30,
                  backgroundColor: isActive ? '#10a7e6' : 'transparent',
                  color: isActive ? '#fff' : '#090e34',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
