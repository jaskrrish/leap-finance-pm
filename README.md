# IELTS Prep — Weekly Missions

> A lightweight, engagement-first IELTS preparation prototype built for Indian students on long preparation timelines.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=flat-square&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat-square&logo=typescript)

---

## 🎯 What This Is

This is a **working prototype** that demonstrates a mission-based engagement system for IELTS prep. Instead of daily streaks and pressure-filled timelines, it focuses on **weekly progress**, **confidence-building through mixed content**, and **motivational nudges** that reduce re-entry friction.

The core philosophy: **Progress over perfection**. Users can miss days without breaking streaks, and revision is woven naturally into each week's tasks without being explicitly labeled.

---

## ✨ Key Features

### 📅 **Weekly Mission System**
- Each week = 1 mission with 5–6 tasks
- Tasks intentionally mix **new content (60–70%)** and **reinforcement/revision (30–40%)**
- Progress tracked weekly, not daily — no streaks to break

### ✅ **Simple Task Completion**
- Checkbox-based completion with real-time progress updates
- Task types: Watch video, mini test, reading passage, speaking response, listening practice
- Complete tasks in **any order** — no linear constraints

### 🎨 **Warm, Editorial Design**
- **Fonts:** DM Serif Display (headlines) + DM Sans (body)
- **Palette:** Amber/terracotta tones — inviting and distinct from generic ed-tech blues
- **Mobile-first:** Optimized for 375–430px viewports
- **Animations:** Staggered reveals, check-pops, progress fills, confetti celebration

### 💬 **Contextual Motivation**
- Friendly, encouraging copy that adapts to progress:
  - 0%: _"A fresh week, a fresh start"_
  - 40%: _"You're already 40% through — let's finish strong!"_
  - 100%: _"Mission complete!"_
- No guilt, no shame — just positive reinforcement

### 🎉 **Completion Summary**
- **Strengths Retained:** Shows what stuck from previous weeks
- **Skills Practiced:** Highlights new ground covered
- **Next Week Teaser:** Builds anticipation for upcoming content

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ (recommended)
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repo
git clone https://github.com/jaskrrish/leap-finance-pm.git
cd leap-finance-pm

# Install dependencies
npm install

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 📂 Project Structure

```
src/
├── app/
│   ├── globals.css          # Theme, animations, CSS variables
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Entry point with MissionProvider
├── components/
│   ├── HomeScreen.tsx       # Dashboard with mission card, progress ring
│   ├── MissionScreen.tsx    # Task list with checkboxes, progress bar
│   ├── CompletionScreen.tsx # Summary with strengths, skills, next week nudge
│   └── ProgressRing.tsx     # Circular SVG progress indicator
└── lib/
    ├── data.ts              # Mock mission data, task types, motivational copy
    └── MissionContext.tsx   # React context for state management
```

---

## 🎨 Design Principles

1. **Progress over Perfection**
   No daily streaks. Miss a day? That's fine. Weekly tracking reduces anxiety.

2. **Revision Without Labels**
   30–40% of tasks reinforce past content, but we call them by their task type (quiz, speaking, etc.), not "revision."

3. **Motivational Friction Reduction**
   Contextual copy adapts to user progress, celebrating small wins and encouraging re-entry.

4. **Mobile-First, Touch-Friendly**
   Designed for Indian students on mobile devices, with generous tap targets and thumb-friendly layouts.

5. **Distinctive Aesthetics**
   Warm, editorial feel that avoids generic "AI slop" design. Every color, font, and animation is intentional.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4 with custom CSS variables
- **Fonts:** Google Fonts (DM Sans, DM Serif Display)
- **State Management:** React Context API
- **Language:** TypeScript
- **Data:** Mock data (no backend required)

---

## 🎯 What's Next?

This is a **prototype** focused on demonstrating the behavior loop and engagement logic. To make it production-ready, you'd need:

- [ ] Backend integration (user auth, progress persistence)
- [ ] Real IELTS content library
- [ ] Task submission flows (speaking recordings, writing essays)
- [ ] Analytics and progress tracking across weeks
- [ ] Push notifications for gentle nudges
- [ ] Multi-week mission architecture

---

## 📸 Screenshots

| Home Dashboard | Mission Tasks | Completion Summary |
|----------------|---------------|-------------------|
| Mission card with progress ring, motivational copy, and stats | Task list with checkboxes, type badges, and real-time progress | Strengths retained, skills practiced, next week teaser |

---

## 📄 License

This project is a prototype. Feel free to use, modify, and build upon it.

---

## 💡 Inspiration

Built for students who need **long-term preparation support** without the anxiety of daily streaks. Inspired by the idea that **showing up consistently beats showing up perfectly**.

---

**Built with ❤️ for IELTS learners**
