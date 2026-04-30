'use client';

import { useRef, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { submitInquiry } from '@/app/inquiry/actions';

export default function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [resultMsg, setResultMsg] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await submitInquiry(formData);
      setResultMsg(result.message);
      setDialogOpen(true);
      if (result.success) formRef.current?.reset();
    });
  }

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">이름 *</label>
            <Input name="name" required placeholder="홍길동" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">회사명</label>
            <Input name="company" placeholder="(주)포뎁스" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">연락처 *</label>
            <Input name="phone" required type="tel" placeholder="010-0000-0000" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">이메일 *</label>
            <Input name="email" required type="email" placeholder="example@company.com" />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">문의내용 *</label>
          <Textarea name="content" required rows={6} placeholder="문의하실 내용을 입력해 주세요." />
        </div>
        <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
          {isPending ? '전송 중...' : '문의 보내기'}
        </Button>
      </form>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>문의 접수 안내</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">{resultMsg}</p>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  );
}
