import AsciiBanner from "@/components/AsciiBanner";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <header className={styles.hero}>
        <p className={styles.tagline}>
          Using public data and AI tools to create cool projects.
        </p>

        <AsciiBanner />

        <div className={styles.bannerMeta}>
          <div className={styles.rule} />
          <span className={styles.since}>&#47;&#47; SINCE 2026 &#47;&#47;</span>
          <div className={styles.rule} />
        </div>

        <span className={styles.pixelRule}>[ PUBLIC DATA · AI TOOLS · OPEN SOURCE ]</span>
      </header>

      {/* ── PROJECTS ── */}
      <p className={styles.sectionLabel}>&#47;&#47; PROJECTS</p>

      <main>
        <ul className={styles.grid} role="list">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </main>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <span className={styles.footerSig}>BITSLOPPY.COM &#47;&#47; HANDCRAFTED WITH PUBLIC DATA</span>
        <span className={styles.footerSig}>MIT LICENSE</span>
        <small className={styles.footerCredit}>
          &#47;&#47; IMAGES: Mitchell Library, State Library of New South Wales and Courtesy SEARCH Foundation. CC BY 4.0
        </small>
      </footer>
    </>
  );
}
