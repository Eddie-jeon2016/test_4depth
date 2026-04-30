import { PageSubHeader } from '@/components/layout/PageSubHeader';

export const metadata = { title: '주요연혁 | 포뎁스' };

const aboutTabs = [
  { label: '기업정보', href: '/about' },
  { label: '주요연혁', href: '/about/history' },
  { label: '주요고객', href: '/about/clients' },
  { label: '인재채용', href: '/about/careers' },
];

const history = [
  { year: '2024', events: ['전자등기 서비스 고도화', 'ITSM 솔루션 v2.0 출시'] },
  { year: '2022', events: ['기업부설연구소 설립', '매출 100억 달성'] },
  { year: '2020', events: ['전자등기 서비스 출시'] },
  { year: '2018', events: ['포뎁스 법인 설립'] },
];

export default function HistoryPage() {
  return (
    <>
      <PageSubHeader title="COMPANY" tabs={aboutTabs} />

      <section className="w-full bg-white">
        <div className="mx-auto" style={{ maxWidth: 1600, padding: '100px 160px' }}>
          <h2 className="font-black text-[#090e34]" style={{ fontSize: 40, letterSpacing: '-0.02em', marginBottom: 60 }}>
            주요연혁
          </h2>
          <ol className="space-y-10">
            {history.map((item) => (
              <li key={item.year} className="flex gap-[60px]">
                <span
                  className="shrink-0 font-black text-[#10a7e6]"
                  style={{ fontSize: 30, minWidth: 80 }}
                >
                  {item.year}
                </span>
                <ul className="space-y-3 border-l border-[#eee] pl-[40px]">
                  {item.events.map((event) => (
                    <li key={event} className="text-[#333]" style={{ fontSize: 20 }}>
                      {event}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
