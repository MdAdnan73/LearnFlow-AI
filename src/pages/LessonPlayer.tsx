import { Link, useParams } from "react-router-dom";
import { Bookmark, ChevronLeft, ChevronRight, Download, Maximize2, StickyNote } from "lucide-react";
import { useMemo, useState } from "react";
import { courses } from "@/data/mock";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";
import { AIPanel } from "@/components/AIPanel";
import { useApp } from "@/context/AppContext";

export function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const course = courses.find((item) => item.id === courseId) ?? courses[0];
  const currentIndex = Math.max(0, course.lessons.findIndex((lesson) => lesson.id === lessonId));
  const lesson = course.lessons[currentIndex] ?? course.lessons[0];
  const [focusMode, setFocusMode] = useState(false);
  const { progress, setCourseProgress } = useApp();
  const next = course.lessons[currentIndex + 1];
  const previous = course.lessons[currentIndex - 1];
  const completion = useMemo(() => Math.max(progress[course.id] ?? 0, Math.round(((currentIndex + 1) / course.lessons.length) * 100)), [course.id, course.lessons.length, currentIndex, progress]);

  return (
    <div className={focusMode ? "mx-auto max-w-5xl space-y-6" : "space-y-6"}>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div><h1 className="text-3xl font-extrabold">{lesson.title}</h1><p className="muted">{course.title}</p></div>
        <Button variant="secondary" onClick={() => setFocusMode((value) => !value)}><Maximize2 className="h-4 w-4" /> Focus Mode</Button>
      </div>
      <div className={focusMode ? "grid gap-6" : "grid gap-6 xl:grid-cols-[1fr_360px]"}>
        <section className="space-y-6">
          <div className="overflow-hidden rounded-3xl bg-black shadow-soft">
            <iframe className="aspect-video w-full" src={`https://www.youtube.com/embed/${lesson.videoId}`} title={lesson.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          </div>
          <Card>
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1"><Progress value={completion} /></div>
              <Button onClick={() => setCourseProgress(course.id, completion)}>Save Progress</Button>
            </div>
            <div className="mt-5 flex justify-between">
              {previous ? <Button asChild variant="secondary"><Link to={`/learn/${course.id}/${previous.id}`}><ChevronLeft className="h-4 w-4" /> Previous</Link></Button> : <span />}
              {next ? <Button asChild><Link to={`/learn/${course.id}/${next.id}`}>Next Lesson <ChevronRight className="h-4 w-4" /></Link></Button> : <Button onClick={() => setCourseProgress(course.id, 100)}>Complete Course</Button>}
            </div>
          </Card>
          <AIPanel />
        </section>
        {!focusMode && (
          <aside className="space-y-5">
            <Card>
              <h2 className="text-xl font-bold">Course Curriculum</h2>
              <div className="mt-4 space-y-2">{course.lessons.map((item) => <Link key={item.id} to={`/learn/${course.id}/${item.id}`} className={`block rounded-xl border p-3 text-sm font-semibold ${item.id === lesson.id ? "border-primary bg-primary/10 text-primary" : ""}`}>{item.title}<span className="block text-xs muted">{item.duration}</span></Link>)}</div>
            </Card>
            <Card>
              <h2 className="text-xl font-bold">Transcript</h2>
              <p className="mt-3 text-sm leading-7 muted">{lesson.transcript}</p>
            </Card>
            <Card>
              <h2 className="text-xl font-bold">Resources</h2>
              <div className="mt-3 space-y-2">{lesson.resources.map((resource) => <Button key={resource} variant="secondary" className="w-full justify-start"><Download className="h-4 w-4" /> {resource}</Button>)}</div>
            </Card>
            <Card>
              <h2 className="flex items-center gap-2 text-xl font-bold"><StickyNote className="h-5 w-5 text-primary" /> Notes</h2>
              <textarea className="mt-3 min-h-28 w-full rounded-xl border bg-transparent p-3" placeholder="Capture your insight..." aria-label="Lesson notes" />
              <Button variant="secondary" className="mt-3"><Bookmark className="h-4 w-4" /> Bookmark Moment</Button>
            </Card>
          </aside>
        )}
      </div>
    </div>
  );
}
