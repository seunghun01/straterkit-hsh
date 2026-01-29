import { Activity, CreditCard, DollarSign, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "총 수익",
    value: "₩45,231,890",
    change: "+20.1%",
    icon: DollarSign,
  },
  {
    title: "구독자",
    value: "2,350",
    change: "+180",
    icon: Users,
  },
  {
    title: "판매량",
    value: "12,234",
    change: "+19%",
    icon: CreditCard,
  },
  {
    title: "활성 사용자",
    value: "573",
    change: "+201",
    icon: Activity,
  },
];

const recentActivities = [
  { id: 1, user: "김철수", action: "새 계정 생성", time: "방금 전" },
  { id: 2, user: "이영희", action: "주문 완료", time: "5분 전" },
  { id: 3, user: "박민수", action: "결제 완료", time: "10분 전" },
  { id: 4, user: "최지연", action: "상품 리뷰 작성", time: "30분 전" },
  { id: 5, user: "정우성", action: "구독 갱신", time: "1시간 전" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          비즈니스 현황을 한눈에 확인하세요.
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                지난 달 대비 {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 최근 활동 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>최근 사용자 활동 내역입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">
                        {activity.user[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{activity.user}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.action}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>빠른 시작</CardTitle>
            <CardDescription>프로젝트 설정을 완료하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "프로필 설정", completed: true },
                { title: "팀원 초대", completed: true },
                { title: "결제 수단 등록", completed: false },
                { title: "첫 번째 프로젝트 생성", completed: false },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                      item.completed
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    }`}
                  >
                    {item.completed && (
                      <svg
                        className="h-3 w-3 text-primary-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span
                    className={
                      item.completed ? "text-muted-foreground line-through" : ""
                    }
                  >
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
