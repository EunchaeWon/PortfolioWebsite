import type { Metadata } from "next";
import Link from "next/link";
import { CatCursor } from "@/components/CatCursor";
import { FloatingCharacters } from "@/components/FloatingCharacters";
import { MouseCatSprinkles } from "@/components/MouseCatSprinkles";
import { NeonCatSprinkles } from "@/components/NeonCatSprinkles";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SelectedStudies } from "@/components/SelectedStudies";
import { SamsaraProject } from "@/components/SamsaraProject";
import { projects } from "@/data/projects";

const githubUrl = "https://github.com/EunchaeWon";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected games and digital works by Eunchae Won.",
};

export default function ProjectsPage() {
  return (
    <>
      <CatCursor />
      <FloatingCharacters behindProjectCards />
      <MouseCatSprinkles behindProjectCards />
      <NeonCatSprinkles behindProjectCards />

      <div className="top-navigation-track">
        <Header githubUrl={githubUrl} showWorldGuide worldGuideUp />
      </div>

      <main>
        <section className="projects-section" id="projects">
          <Reveal className="section-intro">
            <p className="eyebrow">Featured work / {String(projects.length).padStart(2, "0")} · Full archive / 10 projects</p>
            <div className="section-heading-row">
              <h2>Selected Projects</h2>
              <p>
                Independent games, collaborative performance, and digital works.
                Original 3D art, animation, gameplay, and presentation, with my
                contribution and each project&apos;s current stage identified.
              </p>
            </div>
          </Reveal>

          <a className="studies-jump" href="#animation-studies">Animation &amp; process ↓</a>
          <Link className="studies-jump" href="/archive">Drawing, painting &amp; photography archive ↗</Link>

          <div className="projects-list">
            {projects.map((project, index) => (
              <Reveal key={project.slug}>
                <ProjectCard project={project} index={index} interactiveGallery />
              </Reveal>
            ))}
          </div>
          <SelectedStudies />
          <SamsaraProject />
        </section>
      </main>


      <footer className="projects-footer">
        <span>© 2026 Eunchae Won</span>
        <span>Designed for play · Website developed with AI assistance</span>
        <Link href="/#top">Back to home ↑</Link>
      </footer>
    </>
  );
}
