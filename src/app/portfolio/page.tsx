import { pageMetadata } from "@/lib/page-metadata";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { ProjectExplorer } from "@/components/project-explorer";

export const metadata = pageMetadata({
  title: "Work | Slash Logic",
  description: "Live websites and web portals built by Slash Logic for businesses across India.",
  canonical: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main className="bg-background text-foreground">
      <PageIntro
        eyebrow="Our work / Live projects"
        title="Websites and portals you can open right now."
        description="A selection of live websites and web portals built for businesses across India."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        sideNote={{ label: "What you're seeing", text: "Every project below links to its live site. Descriptions follow the public content of that site." }}
        image={{ src: "/blue-glass-atmosphere.jpg", alt: "" }}
        imageLayout="background"
      />
      <section className="py-10 sm:py-16 lg:py-20 2xl:py-24">
        <Container>
          <ProjectExplorer />
        </Container>
      </section>
    </main>
  );
}
