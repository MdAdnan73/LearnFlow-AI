import { Link } from "react-router-dom";
import { Award, BarChart3, Flame, Target, Timer } from "lucide-react";
import { achievements, courses, user } from "@/data/mock";
import { CourseCard } from "@/components/CourseCard";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { AIPanel } from "@/components/AIPanel";
import { useApp } from "@/context/AppContext";

export function Dashboard() {
  const { progress } = useApp();
  const continueCourse = courses[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="muted">Your learning plan is tuned for steady, focused progress.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Daily Goal" value={`${user.dailyGoal}m`} icon={Target} />
        <StatCard label="Learning Streak" value={`${user.streak} days`} icon={Flame} tone="warning" />
        <StatCard label="Completed" value={`${user.completedCourses}`} icon={Award} tone="success" />
        <StatCard label="This Week" value="5.8h" icon={Timer} tone="accent" />
      </div>
      <Card className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <div>
          <p className="text-sm font-bold text-primary">Continue Learning</p>
          <h2 className="mt-2 text-2xl font-extrabold">{continueCourse.title}</h2>
          <p className="mt-2 muted">{continueCourse.description}</p>
          <div className="mt-5"><Progress value={progress[continueCourse.id] ?? 0} /></div>
          <Button asChild className="mt-5"><Link to={`/learn/${continueCourse.id}/${continueCourse.lessons[0].id}`}>Resume Lesson</Link></Button>
        </div>
        <img src={continueCourse.image} alt="" className="h-56 w-full rounded-2xl object-cover" />
      </Card>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card>
          <div className="flex items-center gap-2"><BarChart3 className="h-5 w-5 text-primary" /><h2 className="text-xl font-bold">Weekly Progress</h2></div>
          <div className="mt-6 flex h-56 items-end gap-3">
            {user.weeklyMinutes.map((minutes, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-xl bg-gradient-to-t from-primary to-accent" style={{ height: `${minutes * 2}px` }} />
                <span className="text-xs muted">{["M", "T", "W", "T", "F", "S", "S"][index]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Achievements</h2>
          <div className="mt-4 space-y-3">{achievements.map((item) => <div key={item.id} className="rounded-xl border p-3"><p className="font-bold">{item.title}</p><p className="text-sm muted">{item.description}</p></div>)}</div>
        </Card>
      </div>
      <AIPanel />
      <section>
        <h2 className="mb-4 text-2xl font-extrabold">Recommended Courses</h2>
        <div className="grid gap-5 lg:grid-cols-3">{courses.map((course) => <CourseCard key={course.id} course={course} />)}</div>
      </section>
      <Card>
        <h2 className="text-xl font-bold">Recent Activity</h2>
        <ul className="mt-4 space-y-3 text-sm muted">
          <li>Completed "Mapping AI User Journeys"</li>
          <li>Generated flashcards for React Systems Architecture</li>
          <li>Earned the Seven Day Streak achievement</li>
        </ul>
      </Card>
    </div>
  );
}
