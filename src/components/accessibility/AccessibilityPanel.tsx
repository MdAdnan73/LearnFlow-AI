import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";

export function AccessibilityPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { accessibility, setAccessibility } = useApp();
  const update = (key: keyof typeof accessibility) => setAccessibility({ ...accessibility, [key]: !accessibility[key] });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40 p-4" role="dialog" aria-modal="true" aria-labelledby="accessibility-title">
      <div className="ml-auto h-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-950">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="accessibility-title" className="text-xl font-bold">Accessibility</h2>
            <p className="text-sm muted">Personalize the learning interface.</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close accessibility panel"><X className="h-5 w-5" /></Button>
        </div>
        <div className="mt-6 space-y-3">
          {[
            ["highContrast", "High Contrast Mode"],
            ["largeText", "Large Text"],
            ["reduceMotion", "Reduce Motion"],
            ["dyslexia", "Dyslexia Friendly Mode"],
          ].map(([key, label]) => (
            <label key={key} className="flex items-center justify-between rounded-xl border p-4">
              <span className="font-semibold">{label}</span>
              <input type="checkbox" className="h-5 w-5 accent-primary" checked={accessibility[key as keyof typeof accessibility]} onChange={() => update(key as keyof typeof accessibility)} />
            </label>
          ))}
        </div>
        <section className="mt-6 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
          <h3 className="font-bold">Keyboard Shortcut Guide</h3>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-3 text-sm">
            <dt className="rounded bg-white px-2 py-1 font-mono dark:bg-slate-800">Tab</dt><dd>Move through controls</dd>
            <dt className="rounded bg-white px-2 py-1 font-mono dark:bg-slate-800">Enter</dt><dd>Activate focused action</dd>
            <dt className="rounded bg-white px-2 py-1 font-mono dark:bg-slate-800">Space</dt><dd>Toggle checkboxes and buttons</dd>
            <dt className="rounded bg-white px-2 py-1 font-mono dark:bg-slate-800">Esc</dt><dd>Leave modal panels</dd>
          </dl>
        </section>
      </div>
    </div>
  );
}
