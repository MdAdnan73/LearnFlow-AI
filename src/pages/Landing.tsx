import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Clock, ShieldCheck, TrendingUp } from "lucide-react";
import { courses } from "@/data/mock";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CourseCard } from "@/components/CourseCard";
import { Footer } from "@/components/Footer";

export function Landing() {
  return (
    <div>
      <section className="grid items-center gap-10 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Learn Smarter with AI</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">LearnFlow AI</h1>
          <p className="mt-5 max-w-2xl text-lg muted">A premium learning management system with adaptive course paths, mock AI tutoring, accessible lesson tools, and progress insights built for modern teams.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link to="/dashboard">Open Dashboard <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="secondary"><Link to="/courses">Browse Courses</Link></Button>
          </div>
        </motion.div>
        <div className="panel overflow-hidden p-3">
          <img className="h-[360px] w-full rounded-xl object-cover" src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" alt="Learners collaborating around a laptop" />
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["AI guided paths", BrainCircuit],
          ["Accessible by default", ShieldCheck],
          ["Real progress analytics", TrendingUp],
          ["Focused lessons", Clock],
        ].map(([label, Icon]) => (
          <Card key={String(label)}><Icon className="h-6 w-6 text-primary" /><h2 className="mt-4 font-bold">{String(label)}</h2><p className="mt-2 text-sm muted">Thoughtful workflows that help learners keep momentum.</p></Card>
        ))}
      </section>
      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <div><h2 className="text-2xl font-extrabold">Popular Courses</h2><p className="muted">Original courses for product, engineering, and analytics skills.</p></div>
          <Button asChild variant="ghost"><Link to="/courses">View all</Link></Button>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">{courses.map((course) => <CourseCard key={course.id} course={course} />)}</div>
      </section>
      <section className="mt-12 grid gap-5 lg:grid-cols-3">
        <Card><p className="text-4xl font-extrabold">42k</p><p className="muted">active learners</p></Card>
        <Card><p className="text-4xl font-extrabold">91%</p><p className="muted">weekly goal completion</p></Card>
        <Card><p className="text-4xl font-extrabold">4.8</p><p className="muted">average course rating</p></Card>
      </section>
      <section className="mt-12 grid gap-5 md:grid-cols-2">
        {["The AI tutor makes difficult concepts feel approachable without replacing the instructor.", "The accessibility panel is exactly the kind of inclusive design I expect from a modern LMS."].map((quote, index) => (
          <Card key={quote}><p className="text-lg font-semibold">"{quote}"</p><p className="mt-4 text-sm muted">Beta learner {index + 1}</p></Card>
        ))}
      </section>
      <div className="mt-12 rounded-3xl bg-slate-950 p-8 text-white dark:bg-white dark:text-slate-950">
        <h2 className="text-3xl font-extrabold">Ready to continue your flow?</h2>
        <p className="mt-2 opacity-75">Start with a personalized dashboard and AI-assisted study tools.</p>
        <Button asChild className="mt-6" variant="accent"><Link to="/dashboard">Start Learning</Link></Button>
      </div>
      <Footer />
    </div>
  );
}
