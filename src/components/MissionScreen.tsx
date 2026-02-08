"use client";

import { useEffect, useRef } from "react";
import { useMission } from "@/lib/MissionContext";
import { getMotivationalCopy, taskTypeIcons, taskTypeLabels, taskTypeColors, type MissionTask } from "@/lib/data";

interface MissionScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export function MissionScreen({ onBack, onComplete }: MissionScreenProps) {
  const { mission, tasks, progress, completedCount, totalCount, isComplete, toggleTask } = useMission();
  const prevComplete = useRef(isComplete);

  useEffect(() => {
    if (isComplete && !prevComplete.current) {
      // Small delay before showing completion
      const timer = setTimeout(() => onComplete(), 800);
      return () => clearTimeout(timer);
    }
    prevComplete.current = isComplete;
  }, [isComplete, onComplete]);

  const motivationalCopy = getMotivationalCopy(progress);

  return (
    <div className="flex min-h-dvh flex-col pb-8">
      {/* Sticky header */}
      <div
        className="sticky top-0 z-20 px-5 pb-4 pt-12"
        style={{
          background: "linear-gradient(to bottom, var(--bg-primary) 80%, transparent)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-light)" }}
          >
            <span className="text-[15px]" style={{ color: "var(--text-secondary)" }}>←</span>
          </button>
          <div className="flex-1">
            <p
              className="text-xs font-semibold tracking-wide uppercase"
              style={{ color: "var(--text-accent)", letterSpacing: "0.06em" }}
            >
              Week {mission.week} Mission
            </p>
          </div>
          <span
            className="text-[13px] font-semibold"
            style={{ color: "var(--text-secondary)" }}
          >
            {completedCount}/{totalCount}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <div
            className="h-2.5 w-full overflow-hidden rounded-full"
            style={{ background: "var(--bg-accent-muted)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                background: isComplete
                  ? "var(--bg-success)"
                  : "linear-gradient(90deg, #F97316, #FB923C)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5">
        {/* Mission title */}
        <div className="animate-fade-up">
          <h1
            className="text-[26px] leading-tight"
            style={{ fontFamily: "var(--font-dm-serif)", color: "var(--text-primary)" }}
          >
            {mission.title}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {motivationalCopy}
          </p>
        </div>

        {/* Task list */}
        <div className="stagger-children mt-7 flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
          ))}
        </div>
      </div>

      {/* Bottom safe area nudge */}
      <div className="mt-8 px-5 text-center">
        <p className="text-[12px]" style={{ color: "var(--text-tertiary)" }}>
          Complete tasks in any order — no pressure, just progress.
        </p>
      </div>
    </div>
  );
}

function TaskCard({ task, onToggle }: { task: MissionTask; onToggle: () => void }) {
  const colors = taskTypeColors[task.type];
  const icon = taskTypeIcons[task.type];
  const label = taskTypeLabels[task.type];

  return (
    <button
      onClick={onToggle}
      className="flex w-full items-start gap-4 rounded-[16px] p-4 text-left transition-all duration-300 active:scale-[0.98]"
      style={{
        background: task.completed ? "var(--bg-success-soft)" : "var(--bg-card)",
        border: `1px solid ${task.completed ? "#BBF7D0" : "var(--border-light)"}`,
        boxShadow: task.completed ? "none" : "var(--shadow-card)",
        opacity: task.completed ? 0.85 : 1,
      }}
    >
      {/* Checkbox */}
      <div className="mt-0.5 flex-shrink-0">
        <div
          className="flex h-[22px] w-[22px] items-center justify-center rounded-full transition-all duration-300"
          style={{
            background: task.completed ? "var(--bg-success)" : "transparent",
            border: task.completed ? "none" : "2px solid var(--border-medium)",
          }}
        >
          {task.completed && (
            <span className="animate-check-pop text-[12px] text-white">✓</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {/* Type badge */}
          <span
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{
              background: colors.bg,
              color: colors.text,
            }}
          >
            <span style={{ fontSize: 9 }}>{icon}</span>
            {label}
          </span>
          <span className="text-[11px]" style={{ color: "var(--text-tertiary)" }}>
            {task.duration}
          </span>
        </div>
        <h3
          className="mt-1.5 text-[15px] font-semibold leading-snug"
          style={{
            color: task.completed ? "var(--text-success)" : "var(--text-primary)",
            textDecoration: task.completed ? "line-through" : "none",
            textDecorationColor: "#BBF7D0",
          }}
        >
          {task.title}
        </h3>
        <p
          className="mt-0.5 text-[13px] leading-snug"
          style={{ color: "var(--text-secondary)" }}
        >
          {task.subtitle}
        </p>
        {/* Skill tag */}
        <span
          className="mt-2 inline-block rounded-md px-2 py-0.5 text-[10px] font-medium"
          style={{
            background: "var(--bg-surface)",
            color: "var(--text-tertiary)",
          }}
        >
          {task.skill}
        </span>
      </div>
    </button>
  );
}
