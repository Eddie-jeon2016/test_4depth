import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-[#333]" style={{ height: 208, fontFamily: "'SUIT', sans-serif" }}>
      <div className="relative mx-auto flex h-full max-w-[1600px] items-center">
        <div className="flex items-start gap-[50px]">
          {/* 로고 (반투명) */}
          <Image
            src="/icons/Layer_1.png"
            alt="포뎁스 로고"
            width={200}
            height={60}
            className="object-contain opacity-50 brightness-0 invert"
          />
          {/* 회사 정보 */}
          <div className="flex flex-col gap-[20px]">
            <p className="text-white" style={{ fontSize: 20, lineHeight: '150%' }}>
              ㈜포뎁스 | 대표 : 강재식 | TEL : 02.562.0027 | FAX : 02.501.5729<br />
              (우)06253 서울시 강남구 도곡로 1길 14 삼일프라자빌딩 16층 1602호
            </p>
            <p className="text-white" style={{ fontSize: 18, lineHeight: '100%' }}>
              COPYRIGHT© 4DEPTH ALL RIGHT RESERVED
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
