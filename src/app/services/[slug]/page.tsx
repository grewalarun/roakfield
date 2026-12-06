import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceBySlug, services } from "@/content/site";
import ServiceHero from "@/components/service/ServiceHero";
import ServiceStory from "@/components/service/ServiceStory";
import ServiceVideo from "@/components/service/ServiceVideo";
import ServiceDeliverables from "@/components/service/ServiceDeliverables";
import ServiceExtras from "@/components/service/ServiceExtras";
import ServiceNav from "@/components/service/ServiceNav";
import CTABand from "@/components/sections/CTABand";
import Contact from "@/components/sections/Contact";

// The 11 services are prebuilt; any other slug hits notFound() below.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  const title = `${s.title} — Roakfield Business Consultants`;
  return {
    title,
    description: s.headline,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title, description: s.headline, type: "website", images: [s.explainer?.poster ?? s.video.poster] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  return (
    <main>
      <ServiceHero service={service} total={services.length} />
      <ServiceStory service={service} />
      <ServiceVideo service={service} />
      <ServiceDeliverables service={service} />
      <ServiceExtras />
      <ServiceNav service={service} />
      <CTABand />
      <Contact defaultService={service.title} />
    </main>
  );
}
