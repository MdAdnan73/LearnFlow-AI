import { Award, BadgeCheck, BookOpen, Flame } from "lucide-react";
import { achievements, courses, user } from "@/data/mock";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { useApp } from "@/context/AppContext";

export function Profile() {
  const { progress } = useApp();
  return (
    <div className="space-y-6">
      <Card className="flex flex-col gap-5 md:flex-row md:items-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary text-3xl font-extrabold text-white">AK</div>
        <div><h1 className="text-3xl font-extrabold">{user.name}</h1><p className="muted">{user.role}</p></div>
      </Card>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Completed Courses" value={`${user.completedCourses}`} icon={BookOpen} />
        <StatCard label="Certificates" value={`${user.certificates.length}`} icon={BadgeCheck} tone="success" />
        <StatCard label="Achievements" value={`${achievements.length}`} icon={Award} tone="accent" />
        <StatCard label="Streak" value={`${user.streak} days`} icon={Flame} tone="warning" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card><h2 className="text-xl font-bold">Completed Courses</h2><div className="mt-4 space-y-3">{courses.map((course) => <div key={course.id}><div className="mb-2 flex justify-between text-sm"><span>{course.title}</span><span>{progress[course.id] ?? 0}%</span></div><Progress value={progress[course.id] ?? 0} /></div>)}</div></Card>
        <Card><h2 className="text-xl font-bold">Certificates</h2><div className="mt-4 space-y-3">{user.certificates.map((certificate) => <div key={certificate} className="rounded-xl border p-4 font-semibold">{certificate}</div>)}</div></Card>
      </div>
      <Card><h2 className="text-xl font-bold">Achievements</h2><div className="mt-4 grid gap-3 md:grid-cols-3">{achievements.map((item) => <div key={item.id} className="rounded-xl border p-4"><p className="font-bold">{item.title}</p><p className="mt-1 text-sm muted">{item.description}</p></div>)}</div></Card>
    </div>
  );
}
