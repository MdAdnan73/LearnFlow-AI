import type { Achievement, Course } from "@/types";

export const courses: Course[] = [
  {
    id: "ai-product-design",
    title: "AI Product Design Sprint",
    category: "Design",
    level: "Intermediate",
    duration: "7h 20m",
    rating: 4.9,
    students: 18420,
    instructor: "Maya Chen",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    description: "Design AI-native workflows, prototype intelligent interfaces, and validate product ideas with research-backed methods.",
    skills: ["Prompt strategy", "UX research", "AI prototyping"],
    lessons: [
      { id: "l1", title: "Mapping AI User Journeys", duration: "14m", videoId: "aircAruvnKk", transcript: "AI product design begins by deciding where intelligence reduces effort without removing user control.", resources: ["Journey map template", "Prompt canvas"] },
      { id: "l2", title: "Prompt Patterns for Product Teams", duration: "22m", videoId: "jPhJbKBuNnA", transcript: "Reusable prompt patterns help teams standardize quality and evaluate model behavior.", resources: ["Prompt pattern library", "Evaluation checklist"] },
      { id: "l3", title: "Testing Trust and Explainability", duration: "18m", videoId: "hJP5GqnTrNo", transcript: "Trust is designed through previews, citations, confirmations, and graceful recovery.", resources: ["Trust heuristics", "Interview guide"] },
    ],
  },
  {
    id: "react-systems",
    title: "React Systems Architecture",
    category: "Engineering",
    level: "Advanced",
    duration: "9h 45m",
    rating: 4.8,
    students: 23110,
    instructor: "Iris Morgan",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    description: "Build resilient frontend systems with routing, component contracts, accessibility, testing strategy, and state boundaries.",
    skills: ["TypeScript", "Design systems", "Accessibility"],
    lessons: [
      { id: "l1", title: "Frontend Architecture Principles", duration: "20m", videoId: "SqcY0GlETPk", transcript: "Strong React architecture clarifies ownership between views, shared components, server state, and local state.", resources: ["Architecture worksheet", "Component checklist"] },
      { id: "l2", title: "Accessible Component APIs", duration: "17m", videoId: "z8xUCzToff8", transcript: "Accessible APIs make the correct behavior the default for every product engineer.", resources: ["ARIA decision tree", "Focus states guide"] },
      { id: "l3", title: "Performance Budgets", duration: "16m", videoId: "0fYi8SGA20k", transcript: "Budgets turn performance into a product constraint that can be measured before release.", resources: ["Budget calculator", "Review template"] },
    ],
  },
  {
    id: "data-storytelling",
    title: "Data Storytelling with AI",
    category: "Analytics",
    level: "Beginner",
    duration: "5h 10m",
    rating: 4.7,
    students: 12980,
    instructor: "Noah Patel",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description: "Turn raw metrics into executive-ready stories using AI-assisted analysis, visualization, and narrative frameworks.",
    skills: ["Dashboards", "Narrative", "Analysis"],
    lessons: [
      { id: "l1", title: "Finding the Signal", duration: "13m", videoId: "5MgBikgcWnY", transcript: "Effective data stories begin with a decision, not a chart.", resources: ["Metric brief", "Question bank"] },
      { id: "l2", title: "Chart Choices", duration: "19m", videoId: "AdSZJzb-aX8", transcript: "Each chart type emphasizes a relationship: comparison, distribution, trend, or composition.", resources: ["Chart picker", "Color checklist"] },
      { id: "l3", title: "Narrative Dashboards", duration: "21m", videoId: "V8eLdbKXGzk", transcript: "Narrative dashboards guide attention through context, evidence, and action.", resources: ["Dashboard wireframe", "Stakeholder script"] },
    ],
  },
];

export const achievements: Achievement[] = [
  { id: "a1", title: "Seven Day Streak", description: "Practiced consistently for a full week.", icon: "Flame" },
  { id: "a2", title: "Quiz Master", description: "Scored above 90% on three quizzes.", icon: "Trophy" },
  { id: "a3", title: "Deep Focus", description: "Completed a lesson in focus mode.", icon: "Sparkles" },
];

export const user = {
  name: "Adnan Khan",
  role: "Frontend Engineering Intern",
  weeklyMinutes: [35, 48, 25, 60, 75, 44, 58],
  completedCourses: 4,
  certificates: ["AI Product Foundations", "Accessible React"],
  dailyGoal: 45,
  streak: 12,
};
