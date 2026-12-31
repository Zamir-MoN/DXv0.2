import type { Metadata } from "next";
import InsightsView from "@/components/agency/InsightsView";

export const metadata: Metadata = {
  title: "Insights on Design, AI and Digital Products — Delta X",
  description:
    "Where Delta X thinks out loud: articles, talks and agency news on design, AI and building digital products people come back to.",
};

export default function InsightsPage() {
  return <InsightsView />;
}
