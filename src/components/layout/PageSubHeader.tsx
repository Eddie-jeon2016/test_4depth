'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Tab = { label: string; href: string };

export function PageSubHeader({ title, tabs }: { title: string; tabs: Tab[] }) {
  const pathname = usePathname();

  return (
    <div className="w-full bg-[#eefaff]">
      <div
        className="relative mx-auto flex items-center justify-between"
        style={{ width: 1920, padding: '60px 160px' }}
      >
        <h1
          className="font-black text-[#090e34]"
          style={{ fontSize: 60, letterSpacing: '-0.02em', lineHeight: 1 }}
        >
          {title}
        </h1>

        <div className="flex overflow-hidden rounded-[10px] border border-[#10a7e6]">
          {tabs.map((tab, i) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex items-center justify-center font-bold transition-colors"
                style={{
                  height: 52,
                  padding: '0 28px',
                  fontSize: 20,
                  backgroundColor: isActive ? '#10a7e6' : 'transparent',
                  color: isActive ? '#fff' : '#090e34',
                  borderRight: i < tabs.length - 1 ? '1px solid #10a7e6' : 'none',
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
