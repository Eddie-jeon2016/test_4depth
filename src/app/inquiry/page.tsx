import { Separator } from '@/components/ui/separator';
import InquiryForm from '@/components/sections/inquiry/InquiryForm';

export const metadata = { title: '제품문의 | 포뎁스' };

export default function InquiryPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <h1 className="text-4xl font-bold">제품문의</h1>
      <p className="mt-3 text-muted-foreground">궁금한 점이 있으시면 언제든지 문의해 주세요.</p>
      <Separator className="my-6" />
      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <InquiryForm />
        </div>
        <aside className="space-y-4">
          <h2 className="text-lg font-semibold">연락처 안내</h2>
          <div className="text-sm text-muted-foreground space-y-2">
            <p>📧 contact@fordeps.com</p>
            <p>📞 02-000-0000</p>
            <p>🕒 평일 09:00 ~ 18:00</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
