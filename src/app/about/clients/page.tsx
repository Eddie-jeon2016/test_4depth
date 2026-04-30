import Image from 'next/image';
import { PageSubHeader } from '@/components/layout/PageSubHeader';

export const metadata = { title: '주요고객 | 포뎁스' };

const aboutTabs = [
  { label: '기업정보', href: '/about' },
  { label: '주요연혁', href: '/about/history' },
  { label: '주요고객', href: '/about/clients' },
  { label: '인재채용', href: '/about/careers' },
];

const clients = [
  { src: '/img/국민건강보험 1.png',  alt: '국민건강보험',  w: 120 },
  { src: '/img/신한투자증권 1.png',  alt: '신한투자증권',  w: 130 },
  { src: '/img/신한카드 1.png',      alt: '신한카드',      w: 100 },
  { src: '/img/신한은행 1.png',      alt: '신한은행',      w: 130 },
  { src: '/img/하나카드 1.png',      alt: '하나카드',      w: 95  },
  { src: '/img/image 108.png',       alt: 'KT',            w: 60  },
  { src: '/img/image 109.png',       alt: 'IBK기업은행',   w: 105 },
  { src: '/img/image 110.png',       alt: 'KB국민은행',    w: 105 },
  { src: '/img/서울특별시 1.png',    alt: '서울특별시',    w: 105 },
  { src: '/img/우리은행 1.png',      alt: '우리은행',      w: 110 },
];

export default function ClientsPage() {
  return (
    <>
      <PageSubHeader title="COMPANY" tabs={aboutTabs} />

      <section className="w-full bg-white">
        <div className="mx-auto" style={{ maxWidth: 1600, padding: '100px 160px' }}>
          <h2 className="font-black text-[#090e34]" style={{ fontSize: 40, letterSpacing: '-0.02em', marginBottom: 60 }}>
            주요고객
          </h2>
          <div className="grid grid-cols-5 gap-[1px] overflow-hidden rounded-[12px] border border-[#eee]">
            {clients.map((c) => (
              <div
                key={c.alt}
                className="flex items-center justify-center border border-[#eee] bg-white"
                style={{ height: 140 }}
              >
                <Image src={c.src} alt={c.alt} width={c.w} height={40} className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
