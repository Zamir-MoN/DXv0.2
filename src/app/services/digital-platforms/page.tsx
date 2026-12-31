import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { SERVICE_PAGES } from "@/lib/servicePages";

const data = SERVICE_PAGES["digital-platforms"];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  openGraph: {
    title: data.metaTitle,
    description: data.metaDescription,
    type: "website",
  },
};

export default function DigitalPlatformsPage() {
  return <ServicePageTemplate data={data} />;
}
