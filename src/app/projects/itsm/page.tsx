import { Separator } from '@/components/ui/separator';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = { title: 'ITSM | 포뎁스' };

const faqs = [
  { value: 'faq-0', q: 'ITSM이란 무엇인가요?', a: 'IT 서비스 관리(ITSM)는 고객에게 IT 서비스를 설계, 제공, 관리 및 개선하는 방법입니다.' },
  { value: 'faq-1', q: '도입 기간은 얼마나 걸리나요?', a: '기업 규모에 따라 다르지만 일반적으로 2~6개월이 소요됩니다.' },
  { value: 'faq-2', q: '커스터마이징이 가능한가요?', a: '네, 고객사의 업무 프로세스에 맞게 완전한 커스터마이징이 가능합니다.' },
];

export default function ItsmPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <h1 className="text-4xl font-bold">ITSM 솔루션</h1>
      <p className="mt-3 text-muted-foreground">IT 서비스 관리의 새로운 기준</p>
      <Separator className="my-6" />

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">솔루션 특징</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {['인시던트 관리', '변경 관리', '문제 관리', '서비스 카탈로그'].map((feature) => (
            <div key={feature} className="rounded-lg border p-4">
              <p className="font-semibold">{feature}</p>
              <p className="mt-1 text-sm text-muted-foreground">효율적인 {feature} 프로세스를 제공합니다.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold">자주 묻는 질문</h2>
        <Accordion multiple={false} className="mt-4">
          {faqs.map((faq) => (
            <AccordionItem key={faq.value} value={faq.value}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <div className="mt-12">
        <Button size="lg" render={<Link href="/inquiry" />}>
          도입 문의하기
        </Button>
      </div>
    </div>
  );
}
