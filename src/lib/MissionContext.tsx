"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { currentMission, type MissionTask, type WeeklyMission } from "./data";

interface MissionContextType {
  mission: WeeklyMission;
  tasks: MissionTask[];
  completedCount: number;
  totalCount: number;
  progress: number;
  isComplete: boolean;
  toggleTask: (taskId: string) => void;
  resetMission: () => void;
}

const MissionContext = createContext<MissionContextType | null>(null);

export function MissionProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<MissionTask[]>(currentMission.tasks);

  const toggleTask = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const resetMission = useCallback(() => {
    setTasks(currentMission.tasks.map((t) => ({ ...t, completed: false })));
  }, []);

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const progress = (completedCount / totalCount) * 100;
  const isComplete = completedCount === totalCount;

  return (
    <MissionContext.Provider
      value={{
        mission: { ...currentMission, tasks },
        tasks,
        completedCount,
        totalCount,
        progress,
        isComplete,
        toggleTask,
        resetMission,
      }}
    >
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  const ctx = useContext(MissionContext);
  if (!ctx) throw new Error("useMission must be used within MissionProvider");
  return ctx;
}
