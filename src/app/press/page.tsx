import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { PressArticle } from '@/types';

export const metadata = { title: '언론보도 | 포뎁스' };

async function getPressArticles(): Promise<PressArticle[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/press`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error();
    return res.json();
  } catch {
    return [];
  }
}

export default async function PressPage() {
  const articles = await getPressArticles();

  const placeholders = [
    { id: 1, title: '포뎁스, 전자등기 서비스 누적 이용자 10만 돌파', source: '디지털타임스', url: '#', publishedAt: '2026-03-15' },
    { id: 2, title: '포뎁스 ITSM 솔루션, 공공기관 도입 확대', source: 'IT조선', url: '#', publishedAt: '2026-02-20' },
    { id: 3, title: '포뎁스, 2026 IT 혁신 기업 선정', source: '전자신문', url: '#', publishedAt: '2026-01-10' },
  ];

  const displayArticles = articles.length > 0 ? articles : placeholders;

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <h1 className="text-4xl font-bold">언론보도</h1>
      <Separator className="my-6" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {displayArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <p className="text-xs text-muted-foreground">{article.source} · {article.publishedAt}</p>
              <CardTitle className="mt-1 text-base leading-snug">
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {article.title}
                </a>
              </CardTitle>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </div>
    </div>
  );
}
