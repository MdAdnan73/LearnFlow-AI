import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Landing } from "@/pages/Landing";
import { Dashboard } from "@/pages/Dashboard";
import { Courses } from "@/pages/Courses";
import { CourseDetails } from "@/pages/CourseDetails";
import { LessonPlayer } from "@/pages/LessonPlayer";
import { Profile } from "@/pages/Profile";
import { Settings } from "@/pages/Settings";

function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
      {children}
    </motion.div>
  );
}

export function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route index element={<Page><Landing /></Page>} />
          <Route path="dashboard" element={<Page><Dashboard /></Page>} />
          <Route path="courses" element={<Page><Courses /></Page>} />
          <Route path="courses/:courseId" element={<Page><CourseDetails /></Page>} />
          <Route path="learn/:courseId/:lessonId" element={<Page><LessonPlayer /></Page>} />
          <Route path="profile" element={<Page><Profile /></Page>} />
          <Route path="settings" element={<Page><Settings /></Page>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
