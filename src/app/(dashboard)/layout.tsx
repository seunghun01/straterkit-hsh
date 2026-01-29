"use client";

import { Menu } from "lucide-react";
import { Sidebar } from "@/components/layouts/sidebar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-[calc(100vh-4rem-4rem)] w-full">
      {/* 데스크톱 사이드바 */}
      <Sidebar />

      {/* 메인 컨텐츠 영역 */}
      <div className="flex flex-1 flex-col">
        {/* 모바일 헤더 */}
        <div className="flex h-14 items-center justify-between border-b px-4 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">메뉴 열기</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SheetTitle className="sr-only">사이드바 메뉴</SheetTitle>
              <MobileSidebar />
            </SheetContent>
          </Sheet>
          <ThemeToggle />
        </div>

        {/* 페이지 컨텐츠 */}
        <div className="flex-1 overflow-auto p-6">{children}</div>
      </div>
    </div>
  );
}

// 모바일용 사이드바 컴포넌트
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, Settings, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  { name: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { name: "사용자", href: "/dashboard/users", icon: Users },
  { name: "설정", href: "/dashboard/settings", icon: Settings },
];

function MobileSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-sidebar">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Home className="h-6 w-6" />
          <span className="text-lg font-bold">StarterKit</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
