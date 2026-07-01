import { Bot, Layers, Lightbulb, MessageCircle, Route, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const aiTools = [
  { title: "AI Tutor", icon: Bot, text: "Ask targeted questions and get clear, step-by-step explanations." },
  { title: "Lesson Summary", icon: Sparkles, text: "Key ideas, formulas, examples, and action items in seconds." },
  { title: "Quiz Generator", icon: MessageCircle, text: "Adaptive checks for recall, understanding, and application." },
  { title: "Flashcards", icon: Layers, text: "Spaced repetition cards generated from your current lesson." },
  { title: "Learning Path", icon: Route, text: "A personalized sequence based on your goals and weak areas." },
  { title: "Explain Concept", icon: Lightbulb, text: "Simplify any topic with analogies and practical examples." },
];

export function AIPanel() {
  return (
    <Card>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">AI Learning Studio</h2>
          <p className="text-sm muted">Mock AI features with production-ready interaction patterns.</p>
        </div>
        <Button variant="accent"><Sparkles className="h-4 w-4" /> Generate Study Plan</Button>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {aiTools.map((tool) => (
          <div key={tool.title} className="rounded-2xl border bg-slate-50 p-4 dark:bg-slate-900">
            <tool.icon className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-bold">{tool.title}</h3>
            <p className="mt-1 text-sm muted">{tool.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
