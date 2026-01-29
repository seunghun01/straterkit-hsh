import Link from "next/link";
import { ArrowRight, Code, Palette, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description: "Next.js v15와 Turbopack으로 빠른 개발 환경을 제공합니다.",
  },
  {
    icon: Palette,
    title: "모던 스타일링",
    description: "TailwindCSS v4와 shadcn/ui로 아름다운 UI를 쉽게 구현합니다.",
  },
  {
    icon: Code,
    title: "타입 안전성",
    description: "TypeScript strict 모드로 안정적인 코드를 작성합니다.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* 히어로 섹션 */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Next.js v15
            <span className="text-muted-foreground"> Starter Kit</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Next.js v15, TailwindCSS v4, shadcn/ui를 사용한 모던 웹 개발 스타터
            킷입니다. 빠르게 프로젝트를 시작하세요.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/dashboard">
                대시보드 보기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* 기능 섹션 */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">주요 기능</h2>
          <p className="mt-4 text-muted-foreground">
            이 스타터 킷에 포함된 기술 스택과 기능들입니다.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="h-10 w-10 text-primary" />
                <CardTitle className="mt-4">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>

      {/* 기술 스택 섹션 */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-lg border bg-card p-8">
          <h2 className="text-2xl font-bold mb-6">기술 스택</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Next.js v15", desc: "App Router, Turbopack" },
              { name: "React v19", desc: "Server Components" },
              { name: "TypeScript v5", desc: "Strict 모드" },
              { name: "TailwindCSS v4", desc: "CSS 기반 설정" },
              { name: "shadcn/ui", desc: "New York 스타일" },
              { name: "next-themes", desc: "다크모드 지원" },
            ].map((tech) => (
              <div key={tech.name} className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <div>
                  <p className="font-medium">{tech.name}</p>
                  <p className="text-sm text-muted-foreground">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
