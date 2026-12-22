import type { Metadata } from "next";
import Home from "@/app/page";
import { projects } from "@/content/projects";

type BreakdownPageProps = {
  params: Promise<{ slug: string }>;
};

// One static page per project, so /work/<slug> links can be shared. It is the
// home page; the breakdown modal opens on top because the URL matches.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: BreakdownPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.title} — Technical breakdown` : undefined,
    description: project?.summary,
  };
}

function BreakdownPage() {
  return <Home />;
}

export default BreakdownPage;
