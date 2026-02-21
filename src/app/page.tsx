import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { RecentWritings } from "@/components/home/RecentWritings";
import { FeaturedPrompts } from "@/components/home/FeaturedPrompts";
import { XLinksSection } from "@/components/home/XLinksSection";
import { getFeaturedProjects, getAllWritings, getFeaturedPrompts } from "@/lib/content";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(6);
  const recentWritings = getAllWritings().slice(0, 3);
  const featuredPrompts = getFeaturedPrompts(3);
  const xThreads = getFeaturedProjects(6)
    .filter((p) => p.xThreadUrl)
    .slice(0, 3)
    .map((p) => ({ label: p.title, description: p.description, url: p.xThreadUrl! }));

  return (
    <>
      <Hero />
      <FeaturedProjects projects={featuredProjects} />
      <RecentWritings writings={recentWritings} />
      <FeaturedPrompts prompts={featuredPrompts} />
      <XLinksSection threads={xThreads} />
    </>
  );
}
