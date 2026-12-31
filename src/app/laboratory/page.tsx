import type { Metadata } from "next";
import LaboratoryView from "@/components/work/LaboratoryView";

export const metadata: Metadata = {
  title: "Laboratory: experiments and side projects — Delta X",
  description:
    "Concepts, small projects, shaders, and experiments from Delta X, pinned to an endless notebook you can drag or browse as a list.",
};

export default function LaboratoryPage() {
  return <LaboratoryView />;
}
