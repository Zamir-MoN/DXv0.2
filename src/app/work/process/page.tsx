import type { Metadata } from "next";
import ProcessView from "@/components/work/ProcessView";

export const metadata: Metadata = {
  title: "How we work: a process built around the challenge — Delta X",
  description:
    "No two businesses face the same problem. How Delta X shapes thinking, people and skills around yours, with AI in every stage and senior judgement on top.",
};

export default function ProcessPage() {
  return <ProcessView />;
}
