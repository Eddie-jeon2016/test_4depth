import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = { title: '전자등기 | 포뎁스' };

export default function ElectronicRegistrationPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <h1 className="text-4xl font-bold">전자등기</h1>
      <p className="mt-3 text-muted-foreground">편리하고 안전한 포뎁스 전자등기 서비스</p>
      <Separator className="my-6" />

      <Tabs defaultValue="intro">
        <TabsList>
          <TabsTrigger value="intro">서비스 소개</TabsTrigger>
          <TabsTrigger value="features">주요 기능</TabsTrigger>
          <TabsTrigger value="process">이용 절차</TabsTrigger>
        </TabsList>
        <TabsContent value="intro" className="mt-6 space-y-4">
          <h2 className="text-2xl font-semibold">서비스 소개</h2>
          <p className="text-muted-foreground leading-relaxed">
            포뎁스 전자등기 서비스는 복잡한 등기 절차를 온라인으로 간편하게 처리할 수 있는 서비스입니다.
            전문 인력 없이도 빠르고 정확하게 등기 업무를 완료할 수 있습니다.
          </p>
        </TabsContent>
        <TabsContent value="features" className="mt-6">
          <ul className="space-y-3">
            {['24시간 온라인 신청', '자동 서류 검토', '실시간 진행 상황 확인', '전자 서명 지원'].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="process" className="mt-6">
          <ol className="space-y-4">
            {['신청서 작성', '서류 업로드', '전자 서명', '제출 및 확인'].map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
                <span className="self-center">{step}</span>
              </li>
            ))}
          </ol>
        </TabsContent>
      </Tabs>

      <div className="mt-12">
        <Button size="lg" render={<Link href="/inquiry" />}>
          서비스 문의하기
        </Button>
      </div>
    </div>
  );
}
