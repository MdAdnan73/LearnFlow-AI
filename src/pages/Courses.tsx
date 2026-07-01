import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { courses } from "@/data/mock";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/Button";

export function Courses() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(courses.map((course) => course.category)))];
  const filtered = useMemo(() => courses.filter((course) => (category === "All" || course.category === category) && course.title.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div><h1 className="text-3xl font-extrabold">Courses</h1><p className="muted">Search, filter, wishlist, and continue learning.</p></div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex items-center gap-2 rounded-xl border bg-white px-3 py-2 dark:bg-slate-900">
            <Search className="h-4 w-4 muted" /><span className="sr-only">Search courses</span>
            <input className="bg-transparent outline-none" placeholder="Search courses" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <Button variant="secondary"><SlidersHorizontal className="h-4 w-4" /> Filters</Button>
        </div>
      </div>
      <div className="my-5 flex flex-wrap gap-2">{categories.map((item) => <Button key={item} variant={category === item ? "primary" : "secondary"} size="sm" onClick={() => setCategory(item)}>{item}</Button>)}</div>
      <div className="grid gap-5 lg:grid-cols-3">{filtered.map((course) => <CourseCard key={course.id} course={course} />)}</div>
    </div>
  );
}
