"use client";

import { MissionProvider } from "@/lib/MissionContext";
import { HomeScreen } from "@/components/HomeScreen";

export default function Home() {
  return (
    <MissionProvider>
      <HomeScreen />
    </MissionProvider>
  );
}
