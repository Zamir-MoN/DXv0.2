import type { Metadata } from "next";
import WorkArchiveView from "@/components/work/WorkArchiveView";

export const metadata: Metadata = {
  title: "Our work: case studies and launched products — Delta X",
  description:
    "Case studies across energy, gaming, healthcare, media, automotive and real estate: 39 products for 31 companies.",
};

export default function WorkPage() {
  return <WorkArchiveView />;
}
