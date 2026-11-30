import Image from "next/image";
import { ProjectVideoButton } from "@/components/ProjectVideoButton";
import { ProjectGallery } from "@/components/ProjectGallery";

const studies = [
  {
    id: "guppy",
    title: "Guppy",
    meta: "2021 · Animation · 2′23″",
    image: "/projects/gallery/guppy-01.webp",
    alt: "Guppy project presentation with a sculpted figure and animation stills",
    description: "An animated self-portrait, produced independently including sound. The project documentation brings together drawings and 3D imagery.",
    tools: "Blender · Premiere · Cakewalk",
    video: "https://www.youtube.com/watch?v=WX8hlXYBFEU",
    gallery: [1, 2, 3, 4].map((number) => ({
      src: `/projects/gallery/guppy-0${number}.webp`,
      alt: `Guppy original project documentation, image ${number} of 4`,
      caption: `Guppy · ${String(number).padStart(2, "0")}`,
    })),
  },
  {
    id: "bambi-in-the-forest",
    title: "Bambi in the Forest",
    meta: "2024 · Studio internship · Pre-release prototype",
    image: "/projects/gallery/bambi-in-the-forest.webp",
    alt: "A player character looking down into a forest environment in the Unity prototype Bambi in the Forest",
    description: "A 3D game project independently taken to the pre-release stage during my internship at BigSmallGame, a small studio in Osijek, Croatia. I worked across visual concepts, 3D assets, environments, in-engine implementation, and gameplay, incorporating team feedback. This is internship work, distinct from my two independently released Early Access games.",
    tools: "Unity · C# · 3D assets · Environment production · Gameplay",
    video: "https://www.youtube.com/watch?v=4ECRiAKBzeA",
    gallery: [],
  },
  {
    id: "fungi",
    title: "Fungi",
    meta: "2022 · Blender animation · 1′35″",
    image: "/projects/gallery/fungi.webp",
    alt: "A textured hybrid digital figure from the animation Fungi",
    description: "A solo animation, including sound, exploring interdependence and the instability of a fixed self. Human and nonhuman qualities meet within a hybrid digital body through surface, light, and composition.",
    tools: "Blender · Animation · Sound · Solo production",
    video: "",
    gallery: [],
  },
];

export function SelectedStudies() {
  return (
    <section className="selected-studies" id="animation-studies" aria-labelledby="studies-title">
      <p className="eyebrow">Further work / {String(studies.length).padStart(2, "0")}</p>
      <h2 id="studies-title">Animation, Games &amp; Process</h2>
      <div className="selected-studies-grid">
        {studies.map((study) => (
          <article className="study-card" id={study.id} key={study.id}>
            <div className="study-image">
              <Image src={study.image} alt={study.alt} fill sizes="(max-width: 900px) 92vw, 44vw" loading="lazy" unoptimized />
              {study.video && <ProjectVideoButton title={study.title} videoUrl={study.video} imageOverlay />}
            </div>
            <div className="study-content">
              <p className="eyebrow">{study.meta}</p>
              <h3>{study.title}</h3>
              <div className="project-links">
                {study.video && <ProjectVideoButton title={study.title} videoUrl={study.video} label="Watch project" />}
              </div>
              <p>{study.description}</p>
              <small>{study.tools}</small>
            </div>
            {study.gallery.length > 0 && <div className="study-gallery">
              <ProjectGallery
                projectTitle={study.title}
                projectSlug={study.id}
                interactive
                items={study.gallery}
              />
            </div>}
          </article>
        ))}
      </div>
    </section>
  );
}
