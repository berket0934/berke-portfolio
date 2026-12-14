import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "../../components/CaseStudy";
import { caseStudies, getCaseStudy } from "../../data/caseStudies";
import { sharedOpenGraph } from "../../data/siteMetadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return {};
  }

  const { seo } = study;
  const path = `/projects/${study.slug}`;
  const image = seo.ogImage
    ? { url: seo.ogImage, width: 1200, height: 630, alt: seo.ogTitle }
    : study.image
      ? { url: study.image.src, width: 1672, height: 941, alt: study.image.alt }
      : undefined;
  const images = image ? [image] : undefined;

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      url: path,
      title: seo.ogTitle,
      description: seo.ogDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.ogTitle,
      description: seo.ogDescription,
      images,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return <CaseStudy study={study} />;
}
