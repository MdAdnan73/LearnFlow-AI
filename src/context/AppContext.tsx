import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Accessibility = {
  highContrast: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  dyslexia: boolean;
};

type AppContextValue = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  accessibility: Accessibility;
  setAccessibility: (next: Accessibility) => void;
  progress: Record<string, number>;
  setCourseProgress: (courseId: string, value: number) => void;
  wishlist: string[];
  toggleWishlist: (courseId: string) => void;
};

const defaultAccessibility: Accessibility = {
  highContrast: false,
  largeText: false,
  reduceMotion: false,
  dyslexia: false,
};

const AppContext = createContext<AppContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => readStorage("lf-theme", "light"));
  const [accessibility, setAccessibility] = useState(() => readStorage("lf-accessibility", defaultAccessibility));
  const [progress, setProgress] = useState<Record<string, number>>(() => readStorage("lf-progress", { "ai-product-design": 62, "react-systems": 34 }));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage("lf-wishlist", ["data-storytelling"]));

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("high-contrast", accessibility.highContrast);
    root.classList.toggle("large-text", accessibility.largeText);
    root.classList.toggle("reduce-motion", accessibility.reduceMotion);
    root.classList.toggle("dyslexia", accessibility.dyslexia);
    localStorage.setItem("lf-theme", JSON.stringify(theme));
    localStorage.setItem("lf-accessibility", JSON.stringify(accessibility));
  }, [theme, accessibility]);

  useEffect(() => localStorage.setItem("lf-progress", JSON.stringify(progress)), [progress]);
  useEffect(() => localStorage.setItem("lf-wishlist", JSON.stringify(wishlist)), [wishlist]);

  const value = useMemo<AppContextValue>(() => ({
    theme,
    setTheme,
    accessibility,
    setAccessibility,
    progress,
    setCourseProgress: (courseId, next) => setProgress((current) => ({ ...current, [courseId]: Math.max(0, Math.min(100, next)) })),
    wishlist,
    toggleWishlist: (courseId) => setWishlist((current) => current.includes(courseId) ? current.filter((id) => id !== courseId) : [...current, courseId]),
  }), [accessibility, progress, theme, wishlist]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
