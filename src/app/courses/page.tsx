import type { Metadata } from "next";
import { CoursesHubClient } from "@/components/sections/CoursesHubClient";

export const metadata: Metadata = {
  title: "Course Platform Hub | Practical Grade 10+ Training Modules",
  description:
    "Explore practical business, agriculture (Old S Green), logistics (HOP n Drop), cleaning operations (GCWR), and IT Basics modules with supervised workplace exposure in Cape Town.",
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  return <CoursesHubClient />;
}
