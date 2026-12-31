import type { Metadata } from "next";
import ReviewsView from "@/components/work/ReviewsView";

export const metadata: Metadata = {
  title: "Client reviews and the projects behind them — Delta X",
  description:
    "What clients say about working with Delta X. Every review comes with the project behind it: what we did and what we delivered.",
};

export default function ReviewsPage() {
  return <ReviewsView />;
}
