'use server';

export interface InquiryResult {
  success: boolean;
  message: string;
}

export async function submitInquiry(formData: FormData): Promise<InquiryResult> {
  const payload = {
    name: formData.get('name'),
    company: formData.get('company'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    content: formData.get('content'),
  };

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error();
    return { success: true, message: '문의가 성공적으로 접수되었습니다.' };
  } catch {
    return { success: false, message: '문의 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' };
  }
}
