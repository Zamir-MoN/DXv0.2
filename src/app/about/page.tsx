import type { Metadata } from "next";
import AboutView from "@/components/agency/AboutView";

export const metadata: Metadata = {
  title: "About Delta X — The Senior Team Behind the Agency",
  description:
    "Meet Delta X: senior people across strategy, design and development, working across Europe and the Americas. The team you meet at the start ships the work.",
};

export default function AboutPage() {
  return <AboutView />;
}
