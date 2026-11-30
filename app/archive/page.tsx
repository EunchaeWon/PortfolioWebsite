import type { Metadata } from "next";
import Link from "next/link";
import { CatCursor } from "@/components/CatCursor";
import { Header } from "@/components/Header";
import { ProjectGallery } from "@/components/ProjectGallery";
import { drawingArchive, exhibitionArchive } from "@/data/artArchive";

export const metadata: Metadata = {
  title: "Drawing, Painting & Photography Archive",
  description: "Drawings, paintings, and photographic documentation of exhibitions and production by Eunchae Won, preserved from her original artist website.",
};

export default function ArchivePage() {
  return (
    <>
      <CatCursor />
      <div className="top-navigation-track">
        <Header githubUrl="https://github.com/EunchaeWon" />
      </div>
      <main className="art-archive-page">
        <section className="projects-section" id="archive">
          <div className="section-intro">
            <p className="eyebrow">Archive / Drawing · Painting · Photography</p>
            <div className="section-heading-row">
              <h2>Before &amp; Beyond<br />the Screen</h2>
              <p>
                Drawings, paintings, and photographic documentation explore bodies,
                transformation, and the relationship between an individual and
                their surroundings. These works connect my fine-art practice to
                the characters and worlds I build in animation and games.
              </p>
            </div>
          </div>
          <a className="studies-jump" href="#exhibition-photos">Exhibition &amp; process photographs ↓</a>
          <section className="selected-studies" aria-labelledby="drawing-archive-title">
            <p className="eyebrow">Original artwork / 12 archive sheets</p>
            <h2 id="drawing-archive-title">Drawing, Painting &amp; Photo Work</h2>
            <p>
              Original presentation sheets retain their captions and written
              context. Open each image to view the work and its details at a larger size.
            </p>
            <ProjectGallery projectTitle="Drawing, Painting & Photo Documentation" projectSlug="drawing-archive" items={drawingArchive} interactive />
            <p className="eyebrow"><a href="https://artiwon821.wixsite.com/nj-eunchae-won/painting-drawing" target="_blank" rel="noreferrer">Original artist archive ↗</a></p>
          </section>
          <section className="selected-studies" id="exhibition-photos" aria-labelledby="exhibition-archive-title">
            <p className="eyebrow">From studio to audience / 19 records</p>
            <h2 id="exhibition-archive-title">Exhibition &amp; Process</h2>
            <p>
              Photographs and workspace captures document the exhibition,
              physical play, and fabrication of the cocoon controller for
              Hopeless Butterfly. They show how digital work moves into a space
              and becomes something an audience can handle and experience.
            </p>
            <ProjectGallery projectTitle="Exhibition & Process" projectSlug="exhibition-archive" items={exhibitionArchive} interactive />
            <p className="eyebrow"><a href="https://artiwon821.wixsite.com/nj-eunchae-won/exhibition" target="_blank" rel="noreferrer">Original exhibition documentation ↗</a></p>
          </section>
        </section>
      </main>
      <footer className="projects-footer">
        <span>© 2026 Eunchae Won</span>
        <Link href="/projects">Games &amp; animation ↗</Link>
        <Link href="/#top">Back to home ↑</Link>
      </footer>
    </>
  );
}
