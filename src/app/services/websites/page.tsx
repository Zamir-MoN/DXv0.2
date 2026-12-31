import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SERVICE_PAGES } from "@/lib/servicePages";

const data = SERVICE_PAGES["websites"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    type: "website",
  },
};

export default function WebsitesPage() {
  return <ServicePageTemplate data={data} />;
}
