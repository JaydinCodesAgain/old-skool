import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUBSIDIARIES } from "@/data/subsidiaries";
import { SERVICE_SLUGS, ServiceDetailView } from "@/components/sections/ServiceDetailView";

export function generateStaticParams() {
  return Object.keys(SERVICE_SLUGS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = SERVICE_SLUGS[slug];
  if (!config) return {};

  const subsidiary = SUBSIDIARIES.find((s) => s.id === config.id);
  if (!subsidiary) return {};

  return {
    title: `${subsidiary.name} | Cape Town Services`,
    description: subsidiary.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${subsidiary.name} | Old School Business Development`,
      description: subsidiary.description,
      images: [{ url: subsidiary.image, alt: subsidiary.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = SERVICE_SLUGS[slug];
  if (!config) notFound();

  const subsidiary = SUBSIDIARIES.find((s) => s.id === config.id);
  if (!subsidiary) notFound();

  return <ServiceDetailView subsidiary={subsidiary} config={config} />;
}
