import { PageSubHeader } from '@/components/layout/PageSubHeader';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = { title: '인재채용 | 포뎁스' };

const aboutTabs = [
  { label: '기업정보', href: '/about' },
  { label: '주요연혁', href: '/about/history' },
  { label: '주요고객', href: '/about/clients' },
  { label: '인재채용', href: '/about/careers' },
];

const careers = [
  { id: 1, title: '풀스택 개발자',            department: '개발팀',   type: '정규직', deadline: '2026-05-31' },
  { id: 2, title: 'UI/UX 디자이너',           department: '디자인팀', type: '정규직', deadline: '2026-05-31' },
  { id: 3, title: '백엔드 개발자 (Java/Spring)', department: '개발팀',   type: '정규직', deadline: '2026-06-15' },
];

export default function CareersPage() {
  return (
    <>
      <PageSubHeader title="COMPANY" tabs={aboutTabs} />

      <section className="w-full bg-white">
        <div className="mx-auto" style={{ maxWidth: 1600, padding: '100px 160px' }}>
          <h2 className="font-black text-[#090e34]" style={{ fontSize: 40, letterSpacing: '-0.02em', marginBottom: 60 }}>
            인재채용
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {careers.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge variant="outline">{job.department}</Badge>
                    <Badge>{job.type}</Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">~{job.deadline}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
