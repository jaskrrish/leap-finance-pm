"use client";

import { completionData } from "@/lib/data";
import { useMission } from "@/lib/MissionContext";

interface CompletionScreenProps {
  onBack: () => void;
}

export function CompletionScreen({ onBack }: CompletionScreenProps) {
  const { mission, resetMission } = useMission();

  return (
    <div className="flex min-h-dvh flex-col px-5 pb-8 pt-14">
      {/* Confetti dots */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 6 + Math.random() * 8,
              height: 6 + Math.random() * 8,
              left: `${Math.random() * 100}%`,
              top: -10,
              background: [
                "#F97316", "#FB923C", "#16A34A", "#7C3AED",
                "#2563EB", "#DB2777", "#D97706", "#059669",
              ][i % 8],
              opacity: 0.6,
              animation: `confetti-fall ${2 + Math.random() * 3}s ease-in ${Math.random() * 2}s forwards`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Trophy / celebration */}
        <div className="animate-scale-in text-center">
          <div
            className="animate-float mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl"
            style={{
              background: "linear-gradient(135deg, #FFF0E1, #FFECD6)",
              boxShadow: "0 4px 20px rgba(249, 115, 22, 0.15)",
            }}
          >
            ✦
          </div>
          <h1
            className="mt-6 text-[30px] leading-tight"
            style={{ fontFamily: "var(--font-dm-serif)", color: "var(--text-primary)" }}
          >
            Mission Complete!
          </h1>
          <p className="mt-2 text-[15px]" style={{ color: "var(--text-secondary)" }}>
            Week {mission.week} — {mission.title}
          </p>
        </div>

        {/* Strengths Retained */}
        <div
          className="animate-fade-up mt-8 rounded-[18px] p-5"
          style={{
            animationDelay: "0.2s",
            background: "var(--bg-card)",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[13px]"
              style={{ background: "var(--bg-success-soft)", color: "var(--text-success)" }}
            >
              ★
            </span>
            <h2 className="text-[16px] font-bold" style={{ color: "var(--text-primary)" }}>
              Strengths Retained
            </h2>
          </div>
          <p className="mt-1 text-[12px]" style={{ color: "var(--text-tertiary)" }}>
            Previous learning that&apos;s still going strong
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {completionData.strengthsRetained.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[10px]"
                  style={{ background: "var(--bg-success)", color: "white" }}
                >
                  ✓
                </span>
                <div>
                  <p className="text-[14px] font-semibold" style={{ color: "var(--text-primary)" }}>
                    {item.skill}
                  </p>
                  <p className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Practiced */}
        <div
          className="animate-fade-up mt-4 rounded-[18px] p-5"
          style={{
            animationDelay: "0.35s",
            background: "var(--bg-card)",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[13px]"
              style={{ background: "var(--bg-accent-soft)", color: "var(--text-accent)" }}
            >
              ◎
            </span>
            <h2 className="text-[16px] font-bold" style={{ color: "var(--text-primary)" }}>
              Skills Practiced
            </h2>
          </div>
          <p className="mt-1 text-[12px]" style={{ color: "var(--text-tertiary)" }}>
            New ground covered this week
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {completionData.skillsPracticed.map((item, i) => (
              <div
                key={i}
                className="rounded-[12px] px-3 py-2"
                style={{ background: "var(--bg-accent-soft)", border: "1px solid var(--bg-accent-muted)" }}
              >
                <p className="text-[13px] font-semibold" style={{ color: "var(--text-accent)" }}>
                  {item.skill}
                </p>
                <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Week Nudge */}
        <div
          className="animate-fade-up mt-4 rounded-[18px] p-5"
          style={{
            animationDelay: "0.5s",
            background: "linear-gradient(135deg, #FFF8F0, #FFF0E1)",
            border: "1px solid var(--bg-accent-muted)",
          }}
        >
          <p
            className="text-xs font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-accent)", letterSpacing: "0.06em" }}
          >
            Coming Up
          </p>
          <p className="mt-2 text-[15px] font-semibold" style={{ color: "var(--text-primary)" }}>
            {completionData.nextWeekFocus}
          </p>
          <p className="mt-1 text-[13px]" style={{ color: "var(--text-secondary)" }}>
            {completionData.nextWeekTeaser}
          </p>
        </div>

        {/* Actions */}
        <div className="animate-fade-up mt-8 flex flex-col gap-3" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => {
              resetMission();
              onBack();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-[14px] py-3.5 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              color: "var(--text-on-accent)",
              boxShadow: "0 2px 12px rgba(249, 115, 22, 0.3)",
            }}
          >
            Start Next Mission
            <span style={{ fontSize: 18 }}>→</span>
          </button>
          <button
            onClick={onBack}
            className="w-full rounded-[14px] py-3 text-[14px] font-medium transition-all active:scale-[0.98]"
            style={{
              color: "var(--text-secondary)",
              background: "var(--bg-surface)",
              border: "1px solid var(--border-light)",
            }}
          >
            Back to Dashboard
          </button>
        </div>

        {/* Closing message */}
        <div className="mt-8 text-center">
          <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
            Consistency beats intensity. You showed up this week
            <br />
            and that&apos;s what matters most.
          </p>
        </div>
      </div>
    </div>
  );
}
