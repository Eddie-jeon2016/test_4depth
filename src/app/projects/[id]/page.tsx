import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Project } from '@/types';

interface Props {
  params: Promise<{ id: string }>;
}

async function getProject(id: string): Promise<Project | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/projects/${id}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error();
    return res.json();
  } catch {
    return null;
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return (
      <div className="mx-auto max-w-screen-xl px-4 py-16 text-center">
        <p className="text-muted-foreground">프로젝트를 찾을 수 없습니다.</p>
        <Button className="mt-4" render={<Link href="/projects" />}>목록으로</Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16">
      <Badge variant="outline">{project.category}</Badge>
      <h1 className="mt-3 text-4xl font-bold">{project.title}</h1>
      <Separator className="my-6" />
      <p className="text-muted-foreground leading-relaxed">{project.description}</p>
      <Button variant="outline" className="mt-8" render={<Link href="/projects" />}>
        ← 목록으로
      </Button>
    </div>
  );
}
