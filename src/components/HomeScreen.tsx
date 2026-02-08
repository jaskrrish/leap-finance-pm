"use client";

import { useState } from "react";
import { useMission } from "@/lib/MissionContext";
import { getGreeting, getMotivationalCopy } from "@/lib/data";
import { MissionScreen } from "./MissionScreen";
import { CompletionScreen } from "./CompletionScreen";
import { ProgressRing } from "./ProgressRing";

export function HomeScreen() {
  const { mission, progress, completedCount, totalCount, isComplete } = useMission();
  const [view, setView] = useState<"home" | "mission" | "completion">("home");

  if (view === "mission") {
    return <MissionScreen onBack={() => setView("home")} onComplete={() => setView("completion")} />;
  }

  if (view === "completion") {
    return <CompletionScreen onBack={() => setView("home")} />;
  }

  const greeting = getGreeting();
  const motivationalCopy = getMotivationalCopy(progress);

  return (
    <div className="flex min-h-dvh flex-col px-5 pb-8 pt-14">
      {/* Header */}
      <div className="animate-fade-up">
        <p
          className="text-sm font-medium tracking-wide uppercase"
          style={{ color: "var(--text-tertiary)", letterSpacing: "0.08em" }}
        >
          Week {mission.week} of 12
        </p>
        <h1
          className="mt-1 text-[28px] leading-tight font-normal"
          style={{ fontFamily: "var(--font-dm-serif)", color: "var(--text-primary)" }}
        >
          {greeting}, Priya
        </h1>
      </div>

      {/* Mission Card */}
      <div
        className="animate-fade-up mt-8 rounded-[20px] p-6"
        style={{
          animationDelay: "0.1s",
          background: "var(--bg-card)",
          boxShadow: "var(--shadow-elevated)",
          border: "1px solid var(--border-light)",
        }}
      >
        {/* Progress Ring + Stats */}
        <div className="flex items-center gap-5">
          <ProgressRing progress={progress} size={72} strokeWidth={6} />
          <div className="flex-1">
            <p
              className="text-xs font-semibold tracking-wide uppercase"
              style={{ color: "var(--text-accent)", letterSpacing: "0.06em" }}
            >
              Current Mission
            </p>
            <h2
              className="mt-1 text-[20px] leading-snug font-normal"
              style={{ fontFamily: "var(--font-dm-serif)", color: "var(--text-primary)" }}
            >
              {mission.title}
            </h2>
            <p className="mt-1 text-[13px]" style={{ color: "var(--text-secondary)" }}>
              {completedCount} of {totalCount} tasks done
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ background: "var(--bg-accent-muted)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                background: progress === 100
                  ? "var(--bg-success)"
                  : "linear-gradient(90deg, #F97316, #FB923C)",
              }}
            />
          </div>
        </div>

        {/* Motivational copy */}
        <p
          className="mt-4 text-[14px] leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {motivationalCopy}
        </p>

        {/* CTA Button */}
        <button
          onClick={() => setView(isComplete ? "completion" : "mission")}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-[14px] py-3.5 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98]"
          style={{
            background: isComplete
              ? "var(--bg-success)"
              : "linear-gradient(135deg, #F97316, #EA580C)",
            color: "var(--text-on-accent)",
            boxShadow: isComplete
              ? "0 2px 12px rgba(22, 163, 74, 0.3)"
              : "0 2px 12px rgba(249, 115, 22, 0.3)",
          }}
        >
          {isComplete ? (
            <>
              <span>View Summary</span>
              <span style={{ fontSize: 18 }}>→</span>
            </>
          ) : (
            <>
              <span>{completedCount === 0 ? "Start Mission" : "Continue Mission"}</span>
              <span style={{ fontSize: 18 }}>→</span>
            </>
          )}
        </button>
      </div>

      {/* Mission Goal */}
      <div
        className="animate-fade-up mt-6 rounded-[16px] p-5"
        style={{
          animationDelay: "0.2s",
          background: "var(--bg-warm)",
          border: "1px solid var(--border-light)",
        }}
      >
        <p
          className="text-xs font-semibold tracking-wide uppercase"
          style={{ color: "var(--text-tertiary)", letterSpacing: "0.06em" }}
        >
          This Week&apos;s Goal
        </p>
        <p
          className="mt-2 text-[15px] leading-relaxed"
          style={{ color: "var(--text-primary)" }}
        >
          {mission.goal}
        </p>
      </div>

      {/* Weekly streak / stats */}
      <div
        className="animate-fade-up mt-6 grid grid-cols-3 gap-3"
        style={{ animationDelay: "0.3s" }}
      >
        {[
          { label: "Week", value: `${mission.week}/12`, icon: "◆" },
          { label: "Tasks Done", value: `${completedCount}`, icon: "✓" },
          { label: "On Track", value: "Yes", icon: "★" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center rounded-[14px] py-4"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-light)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <span
              className="text-lg"
              style={{ color: "var(--text-accent)" }}
            >
              {stat.icon}
            </span>
            <span
              className="mt-1 text-[17px] font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {stat.value}
            </span>
            <span
              className="mt-0.5 text-[11px] font-medium"
              style={{ color: "var(--text-tertiary)" }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom encouragement */}
      <div
        className="animate-fade-up mt-auto pt-8 text-center"
        style={{ animationDelay: "0.4s" }}
      >
        <p className="text-[13px]" style={{ color: "var(--text-tertiary)" }}>
          No daily streaks to break — progress at your pace.
          <br />
          Every task counts, no matter when you do it.
        </p>
      </div>
    </div>
  );
}
