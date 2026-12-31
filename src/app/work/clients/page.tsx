import type { Metadata } from "next";
import ClientsView from "@/components/work/ClientsView";

export const metadata: Metadata = {
  title: "Clients and the industries we know best — Delta X",
  description:
    "39 products for 31 companies in energy, AI, healthcare, media, SaaS, iGaming, real estate and ecommerce.",
};

export default function ClientsPage() {
  return <ClientsView />;
}
