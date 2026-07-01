import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Clock, PlayCircle, Star, UserRound } from "lucide-react";
import { courses } from "@/data/mock";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function CourseDetails() {
  const course = courses.find((item) => item.id === useParams().courseId) ?? courses[0];

  return (
    <div className="space-y-6">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-bold text-accent">{course.category}</span>
          <h1 className="mt-4 text-4xl font-extrabold">{course.title}</h1>
          <p className="mt-4 text-lg muted">{course.description}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm muted">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" /> {course.rating} rating</span>
            <span className="flex items-center gap-1"><UserRound className="h-4 w-4" /> {course.instructor}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {course.duration}</span>
          </div>
          <Button asChild className="mt-7"><Link to={`/learn/${course.id}/${course.lessons[0].id}`}>Continue Learning</Link></Button>
        </div>
        <img src={course.image} alt="" className="h-80 w-full rounded-3xl object-cover shadow-soft" />
      </section>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card>
          <h2 className="text-xl font-bold">Course Overview</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">{course.skills.map((skill) => <div key={skill} className="rounded-xl border p-3"><CheckCircle2 className="h-5 w-5 text-success" /><p className="mt-2 font-semibold">{skill}</p></div>)}</div>
          <h2 className="mt-7 text-xl font-bold">Curriculum</h2>
          <div className="mt-4 space-y-3">{course.lessons.map((lesson) => <Link to={`/learn/${course.id}/${lesson.id}`} key={lesson.id} className="flex items-center justify-between rounded-xl border p-4 hover:bg-slate-50 dark:hover:bg-slate-900"><span className="flex items-center gap-3"><PlayCircle className="h-5 w-5 text-primary" /> {lesson.title}</span><span className="text-sm muted">{lesson.duration}</span></Link>)}</div>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Instructor</h2>
          <p className="mt-3 font-semibold">{course.instructor}</p>
          <p className="mt-2 text-sm muted">Senior practitioner with a practical, project-led teaching style.</p>
          <h2 className="mt-7 text-xl font-bold">Reviews</h2>
          <p className="mt-3 text-sm muted">"Crisp lessons, excellent examples, and thoughtful AI study aids."</p>
        </Card>
      </div>
    </div>
  );
}
