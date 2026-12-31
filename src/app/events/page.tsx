import type { Metadata } from "next";
import EventsView from "@/components/agency/EventsView";

export const metadata: Metadata = {
  title: "Events and Talks — Delta X",
  description:
    "From executive workshops to talks and debates on global stages. See upcoming Delta X events, past editions and how to get involved.",
};

export default function EventsPage() {
  return <EventsView />;
}
