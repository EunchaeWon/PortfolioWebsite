import Image from "next/image";
import { MonitorStatic } from "@/components/MonitorStatic";
import { DelayedPrismScan } from "@/components/DelayedPrismScan";
import { CatCursor } from "@/components/CatCursor";
import { CassetteLibrary } from "@/components/CassetteLibrary";
import { AboutDecorations } from "@/components/AboutDecorations";
import { Header } from "@/components/Header";
import { MonitorGlitchTitle } from "@/components/MonitorGlitchTitle";
import { Reveal } from "@/components/Reveal";
import { HomeCrtNoise } from "@/components/HomeCrtNoise";
import { TopToCassetteScroll } from "@/components/TopToCassetteScroll";
import { projects } from "@/data/projects";

const links = {
  github: "https://github.com/EunchaeWon",
  itch: "https://eunchaewon.itch.io",
  email: "mailto:artiwon821@gmail.com",
  linkedin: "https://www.linkedin.com/in/eunchae-won-03b713256/",
};

const skills = [
  "Unreal Engine 5",
  "Unity",
  "C++ (supplementary project use)",
  "Blueprints / Animation Blueprints",
  "C# (Unity projects)",
  "Blender",
  "ZBrush",
  "Substance 3D Painter",
  "MetaHuman",
  "Motion Capture",
  "IK / Control Rig",
  "Shader Graph / Unreal Materials",
];

export default function Home() {
  return (
    <>
      <CatCursor />
      <TopToCassetteScroll />
      <AboutDecorations />
      <div className="top-navigation-track home-navigation-track">
        <Header githubUrl={links.github} showWorldGuide worldGuideUp />
      </div>

      <main>
        <section className="hero" id="top">
          <span className="home-edge-fade" aria-hidden="true" />
          <HomeCrtNoise />
          <DelayedPrismScan />
          <div className="hero-device-stage" aria-label="Portfolio preview inside a retro computer monitor">
            <div className="monitor-device-zoom">
              <Image
                className="monitor-shell"
                src="/frames/beige-monitor.png"
                alt="Digitally recolored retro computer displaying Eunchae Won's portfolio"
                width={640}
                height={640}
                priority
                sizes="(max-width: 900px) 88vw, 92vw"
              />
              <div className="monitor-screen monitor-portfolio">
                <MonitorStatic />
                <div className="monitor-perspective-content">
                  <p
                    className="monitor-kicker monitor-kicker-glitch"
                    aria-label="Real-Time Digital Artist · Creative Developer"
                  >
                    <span aria-hidden="true">Real-Time Digital Artist ·</span>
                    <span aria-hidden="true">Creative Developer</span>
                  </p>
                  <MonitorGlitchTitle />
                  <p className="monitor-intro">
                    I am building strange worlds for strange beings.
                  </p>
                  <div className="monitor-actions">
                    <span className="monitor-button monitor-button-primary">
                      <span className="monitor-button-label">View&nbsp;Projects&nbsp;↗</span>
                    </span>
                  </div>
                  <span className="monitor-glare" aria-hidden="true" />
                </div>
                <a className="monitor-world-link" href="/projects" aria-label="View selected projects" />
              </div>
              <span className="monitor-click-cursor" aria-hidden="true">
                <span>↖</span>
                <small>Click</small>
              </span>
            </div>
            <div className="cat-status">
              <span className="cat-bob" aria-hidden="true">🐈‍⬛</span>
              <span>status: making tiny worlds</span>
            </div>
          </div>

          <a className="monitor-click-cursor home-scroll-guide" href="#play" aria-label="Scroll to cassette library">
            <small>SCROLL</small>
            <span aria-hidden="true">↓</span>
          </a>
          <span className="sprinkle sprinkle-a" aria-hidden="true" />
          <span className="sprinkle sprinkle-b" aria-hidden="true" />
          <span className="sprinkle sprinkle-c" aria-hidden="true" />
          <span className="sprinkle sprinkle-d" aria-hidden="true" />
        </section>

        <div className="hero-play-buffer" aria-hidden="true">
          <span className="home-edge-fade" />
          <HomeCrtNoise />
        </div>

        <Reveal>
          <section className="play-section" id="play">
            <span className="home-edge-fade" aria-hidden="true" />
            <HomeCrtNoise />
            <span className="cassette-flicker-underlay" aria-hidden="true" />
            <div className="cassette-index-heading">
              <p className="eyebrow">Portfolio archive / Tape library</p>
              <div className="cassette-player-original">
                <span className="cassette-neon-shard cassette-neon-shard-a" aria-hidden="true" />
                <span className="cassette-neon-shard cassette-neon-shard-b" aria-hidden="true" />
                <Image
                  className="cassette-device-image"
                  src="/frames/cassette-device-v6.png"
                  alt="Original silver cassette recorder"
                  width={964}
                  height={600}
                  sizes="(max-width: 680px) 92vw, 520px"
                />
                <span className="cassette-neon-shard cassette-neon-shard-c" aria-hidden="true" />
              </div>
            </div>
            <CassetteLibrary projects={projects} />
          </section>
        </Reveal>

        <div className="play-about-buffer" aria-hidden="true">
          <span className="home-edge-fade" />
          <HomeCrtNoise />
        </div>

        <section className="about-section" id="about">
          <Reveal className="about-heading">
            <p className="eyebrow">About / Player 01</p>
            <h2>About<br />Eunchae Won</h2>
            <div className="about-contact-side-title">
              <p className="eyebrow">Contact / Continue?</p>
              <h3>Contact</h3>
            </div>
          </Reveal>
          <Reveal className="about-copy">
            <p className="about-lead">
              I&apos;m Eunchae Won, a Berlin-based independent game developer and digital artist making
              playable works about choice, transformation, memory, and the body.
            </p>
            <p className="about-practice">
              Since 2021, I have combined gameplay programming with original 3D
              characters, animation, and physical interfaces. Working in Unity and
              Unreal Engine, I take projects from concept and prototype to playable
              experiences, connecting artistic ideas with technical implementation.
            </p>
            <p className="about-practice">
              I have independently released two games in Early Access: Swan in Lake,
              followed by Nowhere, Now Here. My practice spans original character and
              creature art, sculpting, texturing, rigging, animation, environments,
              and interactive systems. I am based in Berlin and open to relocation.
            </p>

            <section className="education-block" aria-labelledby="experience-title">
              <div className="education-heading">
                <p className="eyebrow" id="experience-title">Experience / Practice</p>
                <span aria-hidden="true">03 records</span>
              </div>
              <div className="education-list">
                <article>
                  <span className="education-index">01</span>
                  <div>
                    <h3>Independent Game Developer &amp; 3D Artist</h3>
                    <p>Original games, animation, and interactive media</p>
                    <small>2021-present · Unity/C# and Unreal Engine Blueprints with supplementary C++ · Two Early Access releases</small>
                  </div>
                </article>
                <article>
                  <span className="education-index">02</span>
                  <div>
                    <h3>3D Design &amp; Game Development Intern</h3>
                    <p>BigSmallGame · Osijek, Croatia</p>
                    <small>Sep-Dec 2024 · Independently took responsibility for a 3D game project in a small studio, developing it to the pre-release stage and incorporating team feedback.</small>
                  </div>
                </article>
                <article>
                  <span className="education-index">03</span>
                  <div>
                    <h3>Art Teaching</h3>
                    <p>Atelier SongGok / Art Academy C&amp;C · Seoul</p>
                    <small>2016-2020 · Drawing, painting, visual communication, and individual feedback</small>
                  </div>
                </article>
              </div>
            </section>

            <section className="education-block" aria-labelledby="award-title">
              <div className="education-heading">
                <p className="eyebrow" id="award-title">Recognition / Animation</p>
                <span aria-hidden="true">2025</span>
              </div>
              <div className="education-list">
                <article>
                  <span className="education-index">01</span>
                  <div>
                    <h3>Best Animation Award</h3>
                    <p>Kraken International Film Festival · Autumn 2025</p>
                    <small>Faces within the Wheel · Diplom film assembled from recorded gameplay of my own game · <a href="https://www.krakenfilmfest.com/autumn-2025-winners" target="_blank" rel="noreferrer">Official festival listing ↗</a></small>
                  </div>
                </article>
              </div>
            </section>

            <section className="education-block" aria-labelledby="education-title">
              <div className="education-heading">
                <p className="eyebrow" id="education-title">Education / Degrees</p>
                <span aria-hidden="true">02 records</span>
              </div>
              <div className="education-list">
                <article>
                  <span className="education-index">01</span>
                  <div>
                    <h3>Diplom in Media Art</h3>
                    <p>Staatliche Hochschule für Gestaltung Karlsruhe (HfG Karlsruhe)</p>
                    <small>Karlsruhe, Germany · Nov 2021-Sep 2025 · Final result: sehr gut (very good), average 1.5</small>
                  </div>
                </article>
                <article>
                  <span className="education-index">02</span>
                  <div>
                    <h3>Bachelor of Fine Art</h3>
                    <p>Kookmin University</p>
                    <small>Seoul, South Korea · Mar 2014-Feb 2019</small>
                  </div>
                </article>
              </div>
            </section>

            <section className="education-block" aria-labelledby="languages-title">
              <div className="education-heading">
                <p className="eyebrow" id="languages-title">Languages / Communication</p>
              </div>
              <p>Korean (native) · English (advanced) · Deutsch (TestDaF-Zertifikat, B2)</p>
            </section>

            <section className="about-contact-card" id="contact" aria-labelledby="about-contact-title">
              <div className="about-contact-heading">
                <p className="eyebrow">Contact / Continue?</p>
                <h3 id="about-contact-title">Get in touch</h3>
              </div>
              <div className="about-contact-links">
                <a href={links.email}>
                  <span>Email</span><strong>artiwon821@gmail.com</strong><i aria-hidden="true">↗</i>
                </a>
                <a href={links.github} target="_blank" rel="noreferrer">
                  <span>GitHub</span><strong>@EunchaeWon</strong><i aria-hidden="true">↗</i>
                </a>
                <a href={links.itch} target="_blank" rel="noreferrer">
                  <span>itch.io</span><strong>eunchaewon.itch.io</strong><i aria-hidden="true">↗</i>
                </a>
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  <span>LinkedIn</span><strong>Eunchae Won</strong><i aria-hidden="true">↗</i>
                </a>
                <a href="https://eunchaewonarts.com/nowhere-now-here/privacy.html">
                  <span>Privacy</span><strong>Privacy &amp; Data Policy</strong><i aria-hidden="true">↗</i>
                </a>
              </div>
            </section>
          </Reveal>

          <Reveal className="skills-block">
            <div className="skills-radio-frame">
              <Image
                src="/frames/silver-radio.png"
                alt="Silver radio cassette recorder framing the technology list"
                width={620}
                height={620}
                sizes="(max-width: 900px) 280px, 19vw"
              />
              <div className="radio-portfolio-display" aria-hidden="true">
                <span>TOOLS</span>
                <strong>UE5 · UNITY · 3D</strong>
              </div>
            </div>
            <p className="eyebrow">Main technologies</p>
            <ul className="skills-list">
              {skills.map((skill, index) => (
                <li key={skill}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

      </main>


      <footer>
        <span>© 2026 Eunchae Won</span>
        <span>Designed for play · Website developed with AI assistance</span>
        <a href="/nowhere-now-here/privacy.html">Game privacy policy</a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
