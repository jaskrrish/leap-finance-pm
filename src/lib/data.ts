export type TaskType = "video" | "quiz" | "reading" | "speaking" | "listening" | "writing";

export interface MissionTask {
  id: string;
  title: string;
  subtitle: string;
  type: TaskType;
  duration: string;
  isNew: boolean; // true = new syllabus content, false = revision/reinforcement
  completed: boolean;
  skill: "Reading" | "Writing" | "Listening" | "Speaking" | "Vocabulary" | "Grammar";
}

export interface WeeklyMission {
  id: string;
  week: number;
  title: string;
  goal: string;
  tasks: MissionTask[];
}

export const taskTypeIcons: Record<TaskType, string> = {
  video: "▶",
  quiz: "✦",
  reading: "◉",
  speaking: "◎",
  listening: "♫",
  writing: "✎",
};

export const taskTypeLabels: Record<TaskType, string> = {
  video: "Watch",
  quiz: "Mini Test",
  reading: "Read",
  speaking: "Speak",
  listening: "Listen",
  writing: "Write",
};

export const taskTypeColors: Record<TaskType, { bg: string; text: string; border: string }> = {
  video: { bg: "#FFF0E1", text: "#EA580C", border: "#FDBA74" },
  quiz: { bg: "#EDE9FE", text: "#7C3AED", border: "#C4B5FD" },
  reading: { bg: "#DBEAFE", text: "#2563EB", border: "#93C5FD" },
  speaking: { bg: "#FCE7F3", text: "#DB2777", border: "#F9A8D4" },
  listening: { bg: "#D1FAE5", text: "#059669", border: "#6EE7B7" },
  writing: { bg: "#FEF3C7", text: "#D97706", border: "#FCD34D" },
};

export const currentMission: WeeklyMission = {
  id: "week-3",
  week: 3,
  title: "Master the Art of Skimming",
  goal: "Build speed-reading confidence and sharpen your listening ear",
  tasks: [
    {
      id: "t1",
      title: "Speed Reading Techniques",
      subtitle: "Learn skimming & scanning strategies for IELTS passages",
      type: "video",
      duration: "8 min",
      isNew: true,
      completed: false,
      skill: "Reading",
    },
    {
      id: "t2",
      title: "Passage: Urban Planning",
      subtitle: "Practice skimming on an academic passage about smart cities",
      type: "reading",
      duration: "12 min",
      isNew: true,
      completed: false,
      skill: "Reading",
    },
    {
      id: "t3",
      title: "Vocabulary Checkpoint",
      subtitle: "Quick review of words from Weeks 1–2 plus new academic terms",
      type: "quiz",
      duration: "5 min",
      isNew: false,
      completed: false,
      skill: "Vocabulary",
    },
    {
      id: "t4",
      title: "Listening: Map Labelling",
      subtitle: "Practice a common IELTS listening question type",
      type: "listening",
      duration: "10 min",
      isNew: true,
      completed: false,
      skill: "Listening",
    },
    {
      id: "t5",
      title: "Describe a Place You Love",
      subtitle: "Record a 1-minute speaking response about a favourite place",
      type: "speaking",
      duration: "5 min",
      isNew: false,
      completed: false,
      skill: "Speaking",
    },
    {
      id: "t6",
      title: "Reading Comprehension Check",
      subtitle: "Answer questions on a passage you read in Week 2 — let's see what stuck!",
      type: "quiz",
      duration: "7 min",
      isNew: false,
      completed: false,
      skill: "Reading",
    },
  ],
};

export const completionData = {
  strengthsRetained: [
    { skill: "Vocabulary", detail: "92% accuracy on review words" },
    { skill: "Speaking", detail: "Fluency improved from Week 1" },
    { skill: "Reading", detail: "Week 2 concepts still sharp" },
  ],
  skillsPracticed: [
    { skill: "Reading", detail: "Skimming & scanning techniques" },
    { skill: "Listening", detail: "Map labelling question type" },
    { skill: "Vocabulary", detail: "15 new academic words" },
    { skill: "Speaking", detail: "Part 2 cue card practice" },
  ],
  nextWeekFocus: "Next week: Writing Task 1 — describing charts and graphs",
  nextWeekTeaser: "You'll learn to turn data into clear, structured paragraphs.",
};

export function getMotivationalCopy(progress: number): string {
  if (progress === 0) {
    return "A fresh week, a fresh start. Let's get one task done today!";
  }
  if (progress < 30) {
    return "Great start! Every task you complete builds real momentum.";
  }
  if (progress < 50) {
    return `You're ${Math.round(progress)}% through this week — keep that energy going!`;
  }
  if (progress < 70) {
    return `You're already ${Math.round(progress)}% through this week — let's finish strong!`;
  }
  if (progress < 100) {
    return "Almost there! Just a couple more tasks to complete this mission.";
  }
  return "Mission complete! You've crushed it this week.";
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
