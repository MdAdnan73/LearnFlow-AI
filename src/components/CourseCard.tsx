import { Heart, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Course } from "@/types";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import { useApp } from "@/context/AppContext";

export function CourseCard({ course }: { course: Course }) {
  const { progress, wishlist, toggleWishlist } = useApp();
  const value = progress[course.id] ?? 0;
  const wished = wishlist.includes(course.id);

  return (
    <motion.article whileHover={{ y: -4 }} className="panel overflow-hidden">
      <img src={course.image} alt="" className="h-44 w-full object-cover" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary dark:bg-primary/20">{course.category}</span>
          <Button variant="ghost" size="icon" aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWishlist(course.id)}>
            <Heart className={wished ? "h-5 w-5 fill-danger text-danger" : "h-5 w-5"} />
          </Button>
        </div>
        <h3 className="mt-3 text-lg font-bold">{course.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm muted">{course.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm muted">
          <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" /> {course.rating}</span>
          <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {course.students.toLocaleString()}</span>
          <span>{course.level}</span>
        </div>
        <div className="mt-4"><Progress value={value} /></div>
        <Button asChild className="mt-5 w-full"><Link to={`/courses/${course.id}`}>View Course</Link></Button>
      </div>
    </motion.article>
  );
}
