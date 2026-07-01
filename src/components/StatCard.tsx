import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function StatCard({ label, value, icon: Icon, tone = "primary" }: { label: string; value: string; icon: LucideIcon; tone?: "primary" | "accent" | "success" | "warning" }) {
  const toneClass = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
  }[tone];
  return (
    <Card>
      <div className="flex items-center gap-4">
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${toneClass}`}><Icon className="h-6 w-6" /></span>
        <div>
          <p className="text-sm muted">{label}</p>
          <p className="text-2xl font-extrabold">{value}</p>
        </div>
      </div>
    </Card>
  );
}
