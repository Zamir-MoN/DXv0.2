import type { Metadata } from "next";
import FaqView from "@/components/agency/FaqView";

export const metadata: Metadata = {
  title: "FAQ: How Projects with Delta X Run",
  description:
    "Answers to what new clients ask most: how projects run, what they cost and where Delta X fits best. Still stuck? Ask us directly.",
};

export default function FaqPage() {
  return <FaqView />;
}
