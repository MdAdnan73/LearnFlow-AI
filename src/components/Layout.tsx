import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Bell, BookOpen, GraduationCap, Home, LayoutDashboard, Menu, Moon, Search, Settings, ShieldCheck, Sun, UserRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AccessibilityPanel } from "@/components/accessibility/AccessibilityPanel";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const { theme, setTheme } = useApp();
  const location = useLocation();
  const crumbs = location.pathname.split("/").filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-40 border-b bg-white/85 backdrop-blur-xl dark:bg-slate-950/85">
        <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4" aria-label="Primary navigation">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setSidebarOpen((value) => !value)}>
            <Menu className="h-5 w-5" />
          </Button>
          <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white"><GraduationCap className="h-5 w-5" /></span>
            LearnFlow AI
          </Link>
          <div className="hidden flex-1 items-center justify-center md:flex">
            <label className="flex w-full max-w-md items-center gap-2 rounded-xl border bg-slate-50 px-3 py-2 text-sm dark:bg-slate-900">
              <Search className="h-4 w-4 muted" />
              <span className="sr-only">Search courses</span>
              <input className="w-full bg-transparent outline-none" placeholder="Search lessons, skills, certificates..." />
            </label>
          </div>
          <Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="h-5 w-5" /></Button>
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setAccessibilityOpen(true)}>
            <ShieldCheck className="h-4 w-4" /> Accessibility
          </Button>
        </nav>
      </header>
      <div className="mx-auto flex max-w-7xl">
        <aside className={cn("fixed inset-y-16 left-0 z-30 w-72 border-r bg-white p-4 transition lg:sticky lg:block lg:h-[calc(100vh-4rem)] dark:bg-slate-950", sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
          <div className="space-y-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setSidebarOpen(false)} className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", isActive ? "bg-primary text-white" : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900")}>
                <item.icon className="h-4 w-4" /> {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border bg-slate-50 p-4 dark:bg-slate-900">
            <p className="text-sm font-bold">AI Tutor</p>
            <p className="mt-1 text-sm muted">Ask for summaries, quizzes, flashcards, or a custom learning path.</p>
          </div>
        </aside>
        <main className="min-w-0 flex-1 px-4 py-6 lg:px-8">
          <div className="mb-5 text-sm muted" aria-label="Breadcrumbs">
            <Link to="/">LearnFlow</Link>{crumbs.map((crumb) => <span key={crumb}> / <span className="capitalize">{crumb.replaceAll("-", " ")}</span></span>)}
          </div>
          <Outlet />
        </main>
      </div>
      <AccessibilityPanel open={accessibilityOpen} onClose={() => setAccessibilityOpen(false)} />
    </div>
  );
}
