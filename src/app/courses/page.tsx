import type { Metadata } from "next";
import { CoursesHubClient } from "@/components/sections/CoursesHubClient";

export const metadata: Metadata = {
  title: "Course Platform Hub | Practical Std 8 / Grade 10+ Training Modules",
  description:
    "Explore practical business, agriculture (Old S Green), logistics (Hop & Drop), cleaning operations (GCWR), and IT Basics modules with direct on-the-job placement.",
};

export default function CoursesPage() {
  return <CoursesHubClient />;
}
