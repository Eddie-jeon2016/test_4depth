import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import type { Project } from '@/types';

export const metadata = { title: '프로젝트 | 포뎁스' };

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/projects`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error();
    return res.json();
  } catch {
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <h1 className="text-4xl font-bold">프로젝트</h1>
      <Separator className="my-6" />

      {projects.length === 0 ? (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {['전자등기 고도화', 'ITSM 구축', '포털 시스템 개발'].map((title, i) => (
            <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <Badge variant="outline" className="w-fit">IT 솔루션</Badge>
                <CardTitle className="mt-2">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">프로젝트 상세 내용은 문의를 통해 확인하세요.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <Badge variant="outline" className="w-fit">{project.category}</Badge>
                <CardTitle className="mt-2">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{project.description}</p>
                <Link href={`/projects/${project.id}`} className="mt-4 inline-block text-sm text-primary hover:underline">
                  상세보기 →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
