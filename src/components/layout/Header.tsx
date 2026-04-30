'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useCallback } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

/* ─── 타입 ─── */
type NavChild  = { label: string; href: string };
type NavColumn = { label: string; href: string; children?: NavChild[] };
type NavItem   = { label: string; href: string; columns?: NavColumn[] };

/* ─── 네비게이션 데이터 ─── */
const navItems: NavItem[] = [
  {
    label: '기업소개',
    href: '/about',
    columns: [
      { label: '기업정보',  href: '/about' },
      { label: '주요연혁',  href: '/about/history' },
      { label: '주요고객',  href: '/about/clients' },
      { label: '인재채용',  href: '/about/careers' },
    ],
  },
  {
    label: '비즈니스',
    href: '/business/electronic-registration',
    columns: [
      {
        label: '전자등기',
        href: '/business/electronic-registration',
        children: [
          { label: '사용자', href: '/business/electronic-registration' },
          { label: '관리자', href: '/business/electronic-registration' },
        ],
      },
      { label: '원본증명', href: '/business/original-proof' },
      {
        label: '전자문서',
        href: '/business/electronic-document',
        children: [
          { label: '공인전자문서함',    href: '/business/electronic-document' },
          { label: '공인전자문서중계자', href: '/business/electronic-document' },
          { label: '공인전자문서센터',  href: '/business/electronic-document' },
        ],
      },
      {
        label: 'ITSM',
        href: '/projects/itsm',
        children: [
          { label: 'SI',   href: '/projects/itsm' },
          { label: 'SM',   href: '/projects/itsm' },
          { label: '컨설팅', href: '/projects/itsm' },
        ],
      },
    ],
  },
  {
    label: '프로젝트',
    href: '/projects',
    columns: [
      { label: '전체',   href: '/projects' },
      { label: '전자등기', href: '/projects?category=electronic-registration' },
      { label: '원본증명', href: '/projects?category=original-proof' },
      { label: '전자문서', href: '/projects?category=electronic-document' },
      {
        label: 'ITSM',
        href: '/projects/itsm',
        children: [
          { label: 'SI', href: '/projects/itsm' },
          { label: 'SM', href: '/projects/itsm' },
        ],
      },
    ],
  },
  { label: '언론보도', href: '/press' },
  { label: '제품문의', href: '/inquiry' },
];

/* ─── 드롭다운 패널 ─── */
function DropdownPanel({
  columns,
  onClose,
}: {
  columns: NavColumn[];
  onClose: () => void;
}) {
  return (
    <div className="flex items-start" style={{ gap: 60 }}>
      {columns.map((col) => (
        <div key={col.label} className="flex flex-col" style={{ gap: 10, minWidth: 80 }}>
          {/* 컬럼 헤더 */}
          <div className="group relative inline-flex flex-col items-start pb-[4px]">
            <Link
              href={col.href}
              onClick={onClose}
              className="font-bold text-[#090e34] transition-colors group-hover:text-[#10a7e6]"
              style={{ fontSize: 18 }}
            >
              {col.label}
            </Link>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#10a7e6] transition-[width] duration-200 group-hover:w-full" />
          </div>
          {/* 하위 메뉴 */}
          {col.children?.map((child) => (
            <div key={child.label} className="group relative inline-flex flex-col items-start pb-[3px]">
              <Link
                href={child.href}
                onClick={onClose}
                className="text-[#666] transition-colors group-hover:text-[#10a7e6]"
                style={{ fontSize: 15 }}
              >
                {child.label}
              </Link>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#10a7e6] transition-[width] duration-200 group-hover:w-full" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ─── 헤더 ─── */
export default function Header() {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [openMenu, setOpenMenu]       = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null);
      setHoveredItem(null);
    }, 150);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const handleNavEnter = useCallback(
    (item: NavItem) => {
      cancelClose();
      setHoveredItem(item.label);
      setOpenMenu(item.columns ? item.label : null);
    },
    [cancelClose],
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-white"
      style={{ borderBottom: openMenu ? 'none' : '1px solid #f5f5f5' }}
    >
      {/* ── 메인 바 ── */}
      <div
        className="mx-auto flex items-center justify-between"
        style={{ width: 1600, height: 70 }}
      >
        {/* 로고 + GNB */}
        <div className="flex items-center gap-[50px]">
          <Link href="/">
            <Image
              src="/icons/Layer_1-1.png"
              alt="4DEPTH"
              width={140}
              height={40}
              className="object-contain"
            />
          </Link>

          <nav className="flex items-center gap-[40px]">
            {navItems.map((item) => {
              const isActive = hoveredItem === item.label || openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative flex flex-col items-center pb-[6px]"
                  onMouseEnter={() => handleNavEnter(item)}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    href={item.href}
                    className="font-bold transition-colors"
                    style={{ fontSize: 20, color: isActive ? '#10a7e6' : '#333' }}
                  >
                    {item.label}
                  </Link>
                  {/* 호버 밑줄 인디케이터 */}
                  <span
                    className="absolute bottom-0 left-0 h-[2px] rounded-full bg-[#10a7e6]"
                    style={{
                      width: isActive ? '100%' : '0%',
                      transition: 'width 0.2s ease',
                    }}
                  />
                </div>
              );
            })}
          </nav>
        </div>

        {/* 우측: 나라장터 배지 + 햄버거 */}
        <div className="flex items-center gap-[20px]" style={{ fontSize: 18, color: '#090e34' }}>
          <span className="font-bold">나라장터 전자등기[MobiPost]</span>
          <Link
            href="/business/electronic-registration"
            className="flex items-center gap-[6px] rounded-[30px] bg-[#090e34] px-[12px] py-[8px] font-bold text-white"
            style={{ fontSize: 16 }}
          >
            바로가기
            <svg width="5" height="10" viewBox="0 0 5 10" fill="none">
              <path d="M1 1L4 5L1 9" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={<button className="flex flex-col gap-[5px] p-1" />}>
              <span className="block h-[2px] w-[20px] bg-[#090e34]" />
              <span className="block h-[2px] w-[20px] bg-[#090e34]" />
              <span className="block h-[2px] w-[20px] bg-[#090e34]" />
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="mt-8 flex flex-col gap-5 p-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg font-bold text-[#333]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* ── 드롭다운 패널 ── */}
      {openMenu && (() => {
        const active = navItems.find((n) => n.label === openMenu);
        if (!active?.columns) return null;
        return (
          <div
            className="absolute left-0 right-0 border-b border-[#f5f5f5] bg-white"
            style={{ boxShadow: '0 6px 16px rgba(0,0,0,0.08)' }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div
              className="mx-auto"
              style={{ width: 1600, paddingTop: 20, paddingBottom: 24 }}
            >
              <DropdownPanel
                columns={active.columns}
                onClose={() => setOpenMenu(null)}
              />
            </div>
          </div>
        );
      })()}
    </header>
  );
}
