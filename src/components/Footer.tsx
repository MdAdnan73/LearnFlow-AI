import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-12 border-t py-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-2 font-extrabold"><GraduationCap className="h-5 w-5 text-primary" /> LearnFlow AI</div>
        <p className="text-sm muted">Learn Smarter with AI. Built for accessible, adaptive growth.</p>
      </div>
    </footer>
  );
}
