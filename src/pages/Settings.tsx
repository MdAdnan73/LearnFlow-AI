import { Bell, Moon, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useApp } from "@/context/AppContext";

const settingsSchema = z.object({
  email: z.boolean(),
  weeklyDigest: z.boolean(),
  productUpdates: z.boolean(),
});

type SettingsForm = z.infer<typeof settingsSchema>;

export function Settings() {
  const { theme, setTheme, accessibility, setAccessibility } = useApp();
  const { register, handleSubmit, formState: { isSubmitSuccessful } } = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { email: true, weeklyDigest: true, productUpdates: false },
  });

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-extrabold">Settings</h1><p className="muted">Manage theme, accessibility, and notifications.</p></div>
      <Card>
        <h2 className="flex items-center gap-2 text-xl font-bold"><Moon className="h-5 w-5 text-primary" /> Theme</h2>
        <div className="mt-4 flex gap-2">
          <Button variant={theme === "light" ? "primary" : "secondary"} onClick={() => setTheme("light")}>Light</Button>
          <Button variant={theme === "dark" ? "primary" : "secondary"} onClick={() => setTheme("dark")}>Dark</Button>
        </div>
      </Card>
      <Card>
        <h2 className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="h-5 w-5 text-primary" /> Accessibility</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {(Object.keys(accessibility) as Array<keyof typeof accessibility>).map((key) => (
            <label key={key} className="flex items-center justify-between rounded-xl border p-4 capitalize">
              {key.replace(/([A-Z])/g, " $1")}
              <input type="checkbox" className="h-5 w-5 accent-primary" checked={accessibility[key]} onChange={() => setAccessibility({ ...accessibility, [key]: !accessibility[key] })} />
            </label>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="flex items-center gap-2 text-xl font-bold"><Bell className="h-5 w-5 text-primary" /> Notifications</h2>
        <form className="mt-4 space-y-3" onSubmit={handleSubmit(() => undefined)}>
          {[
            ["email", "Lesson reminders"],
            ["weeklyDigest", "Weekly progress digest"],
            ["productUpdates", "Product updates"],
          ].map(([id, label]) => (
            <label key={id} className="flex items-center justify-between rounded-xl border p-4">
              <span className="font-semibold">{label}</span>
              <input type="checkbox" className="h-5 w-5 accent-primary" {...register(id as keyof SettingsForm)} />
            </label>
          ))}
          <Button type="submit">Save Settings</Button>
          {isSubmitSuccessful && <p className="text-sm font-semibold text-success" role="status">Settings saved locally.</p>}
        </form>
      </Card>
    </div>
  );
}
