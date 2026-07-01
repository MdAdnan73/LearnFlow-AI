export type Lesson = {
  id: string;
  title: string;
  duration: string;
  videoId: string;
  transcript: string;
  resources: string[];
};

export type Course = {
  id: string;
  title: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  rating: number;
  students: number;
  instructor: string;
  image: string;
  description: string;
  lessons: Lesson[];
  skills: string[];
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
};
