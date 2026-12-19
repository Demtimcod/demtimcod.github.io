import { useEffect, useState } from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  Layers,
  Palette,
  Rocket,
  Sparkles,
  Star,
  Terminal,
  Users,
} from "lucide-react";

import styles from "./index.module.css";

const LEARNING_TRACKS = [
  {
    title: "HTML",
    level: "Dasar → Mahir",
    description:
      "Struktur dokumen web modern, form, tabel, Semantic HTML5, aksesibilitas (A11y), SEO, dan optimasi media.",
    to: "/pemrograman/html/intro",
    color: "linear-gradient(135deg, #ea580c, #f97316)",
    Icon: Code2,
  },
  {
    title: "CSS",
    level: "Dasar → Mahir",
    description:
      "Box model, selector, specificity, Flexbox, CSS Grid, desain responsif mobile-first, animasi, dan arsitektur modern.",
    to: "/pemrograman/css/intro",
    color: "linear-gradient(135deg, #2563eb, #3b82f6)",
    Icon: Palette,
  },
  {
    title: "Python",
    level: "Dasar → Expert",
    description:
      "Sintaks dasar, koleksi, fungsi, OOP, decorator & generator, pytest, asyncio, hingga pengantar Data Science.",
    to: "/pemrograman/python/intro",
    color: "linear-gradient(135deg, #0d9488, #14b8a6)",
    Icon: Terminal,
  },
  {
    title: "Rust",
    level: "Dasar → Expert",
    description:
      "Ownership, borrowing, lifetimes, concurrency, Tokio async, typestate, macro, unsafe & FFI, hingga profiling performa.",
    to: "/pemrograman/rust/intro",
    color: "linear-gradient(135deg, #7c3aed, #9333ea)",
    Icon: Cpu,
  },
];

const HIGHLIGHTS = [
  {
    title: "Kurikulum Progresif",
    description:
      "Setiap bahasa disusun bertahap dengan peta jalan jelas agar kamu paham fondasinya sebelum naik ke topik lanjutan.",
    Icon: Layers,
  },
  {
    title: "Langsung Praktis & Rapi",
    description:
      "Dilengkapi contoh kode benar vs salah, tabel ringkasan/cheatsheet, serta latihan mini di setiap akhir modul.",
    Icon: BookOpen,
  },
  {
    title: "Terbuka untuk Komunitas",
    description:
      "Dikelola bersama komunitas DemtimCod sebagai ruang belajar terbuka yang terus diperbarui dan mudah diakses.",
    Icon: Users,
  },
];

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  Svelte: "#ff3e00",
  Shell: "#89e051",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

const FALLBACK_DESCRIPTIONS = {
  "html-css-js": "Latihan dan referensi dasar HTML, CSS, dan JavaScript.",
  "data-science-task": "Kumpulan tugas dan eksplorasi Data Science komunitas.",
  "belajar-library-python": "Eksperimen dan catatan belajar berbagai library Python.",
  "pengumpulan-shell-code": "Kumpulan skrip dan catatan belajar Shell scripting.",
  ".github": "Profil organisasi dan README utama komunitas Demtimcod.",
  "bot-TIinformatika22": "Repositori bot komunitas Teknik Informatika 22.",
};

const INITIAL_DEMTIMCOD_REPOS = [
  {
    name: "html-css-js",
    description: null,
    html_url: "https://github.com/Demtimcod/html-css-js",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "data-science-task",
    description: null,
    html_url: "https://github.com/Demtimcod/data-science-task",
    language: "Jupyter Notebook",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "lynx-learn-demtimcod",
    description: "belajar lynx framework bersama demtimcod",
    html_url: "https://github.com/Demtimcod/lynx-learn-demtimcod",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "belajar-library-python",
    description: null,
    html_url: "https://github.com/Demtimcod/belajar-library-python",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "demtimcod.github.io",
    description: "my-doc for komunitas",
    html_url: "https://github.com/Demtimcod/demtimcod.github.io",
    language: "JavaScript",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    name: "pengumpulan-shell-code",
    description: null,
    html_url: "https://github.com/Demtimcod/pengumpulan-shell-code",
    language: "Shell",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "belajar-nodejs-bersama-demtimcod",
    description: "nodejs dasar",
    html_url: "https://github.com/Demtimcod/belajar-nodejs-bersama-demtimcod",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "belajar-scrape-website-bersama-demtimcode",
    description: "belajar scrape website bersama demtimcode",
    html_url:
      "https://github.com/Demtimcod/belajar-scrape-website-bersama-demtimcode",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "belajar-svelte-bersama-demtimcod",
    description: "belajar svelte bersama demtimcod",
    html_url: "https://github.com/Demtimcod/belajar-svelte-bersama-demtimcod",
    language: "Svelte",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: ".github",
    description: null,
    html_url: "https://github.com/Demtimcod/.github",
    language: null,
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "tanya-tanya-demtimcod",
    description: 'repo untuk saling sharing or tanya" by issue',
    html_url: "https://github.com/Demtimcod/tanya-tanya-demtimcod",
    language: null,
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "bot-TIinformatika22",
    description: null,
    html_url: "https://github.com/Demtimcod/bot-TIinformatika22",
    language: "JavaScript",
    stargazers_count: 3,
    forks_count: 3,
  },
];

function HomepageHeader({ repoCount }) {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroInner}>
        <span className={styles.badge}>
          <Sparkles size={14} />
          Dokumentasi Terstruktur · Bahasa Indonesia
        </span>

        <Heading as="h1" className={styles.heroTitle}>
          Belajar Pemrograman Lebih Terarah bersama {siteConfig.title}
        </Heading>

        <p className={styles.heroSubtitle}>
          Kumpulan artikel dan kurikulum pemrograman dari dasar hingga expert —
          dibuat ringkas, jelas, dan siap langsung dipraktikkan bersama komunitas.
        </p>

        <div className={styles.buttons}>
          <Link className={styles.btnPrimary} to="/docs/intro">
            <Rocket size={18} />
            Mulai Belajar
          </Link>
          <Link className={styles.btnSecondary} to="/#repositori">
            <FolderGit2 size={17} />
            Lihat Repositori
          </Link>
          <Link
            className={styles.btnSecondary}
            href="https://github.com/AbrorilHuda"
          >
            <Github size={17} />
            AbrorilHuda
          </Link>
        </div>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>4 Jalur</span>
            <span className={styles.statLabel}>HTML · CSS · Python · Rust</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{repoCount} Repo</span>
            <span className={styles.statLabel}>Komunitas Demtimcod</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>Dasar → Expert</span>
            <span className={styles.statLabel}>Lengkap dengan latihan</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>100% Gratis</span>
            <span className={styles.statLabel}>Open for community</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function LearningTracks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Pilih Jalur Belajarmu
          </Heading>
          <p className={styles.sectionSubtitle}>
            Mulai dari fondasi web hingga pemrograman sistem modern dengan alur
            materi yang dirancang sistematis.
          </p>
        </div>

        <div className={styles.trackGrid}>
          {LEARNING_TRACKS.map(
            ({ title, level, description, to, color, Icon }) => (
              <Link key={title} to={to} className={styles.trackCard}>
                <div className={styles.trackTop}>
                  <span
                    className={styles.trackIcon}
                    style={{ background: color }}
                  >
                    <Icon size={22} />
                  </span>
                  <span className={styles.trackLevel}>{level}</span>
                </div>
                <Heading as="h3" className={styles.trackTitle}>
                  {title}
                </Heading>
                <p className={styles.trackDesc}>{description}</p>
                <span className={styles.trackCta}>
                  Buka Materi <ArrowRight size={15} />
                </span>
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}

function RepositoriesSection({ repos }) {
  return (
    <section id="repositori" className={styles.sectionAlt}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Repositori Komunitas Demtimcod
          </Heading>
          <p className={styles.sectionSubtitle}>
            Seluruh repositori publik dari{" "}
            <Link href="https://github.com/Demtimcod">
              github.com/Demtimcod
            </Link>{" "}
            ({repos.length} repositori) — otomatis tersinkronisasi saat online.
          </p>
        </div>

        <div className={styles.repoGrid}>
          {repos.map((repo) => {
            const desc =
              repo.description ||
              FALLBACK_DESCRIPTIONS[repo.name] ||
              "Repositori belajar dan kolaborasi komunitas Demtimcod.";
            const dotColor = LANGUAGE_COLORS[repo.language] || "#94a3b8";

            return (
              <Link
                key={repo.name}
                href={repo.html_url}
                className={styles.repoCard}
              >
                <div className={styles.repoHeader}>
                  <div className={styles.repoNameWrap}>
                    <FolderGit2 size={17} className={styles.repoIcon} />
                    <span className={styles.repoName} title={repo.name}>
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink size={14} className={styles.repoExternal} />
                </div>

                <p className={styles.repoDesc}>{desc}</p>

                <div className={styles.repoMeta}>
                  <span className={styles.repoLang}>
                    <span
                      className={styles.langDot}
                      style={{ backgroundColor: dotColor }}
                    />
                    {repo.language || "Docs / Lainnya"}
                  </span>
                  <span className={styles.repoCounts}>
                    <span className={styles.repoCountItem}>
                      <Star size={13} />
                      {repo.stargazers_count ?? 0}
                    </span>
                    <span className={styles.repoCountItem}>
                      <GitFork size={13} />
                      {repo.forks_count ?? 0}
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.repoFooterBar}>
          <Link
            className={styles.btnCommunityOutline}
            href="https://github.com/orgs/Demtimcod/repositories"
          >
            <Github size={16} />
            Buka Semua di GitHub
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            Kenapa Belajar di DemtimCod Docs?
          </Heading>
          <p className={styles.sectionSubtitle}>
            Bukan sekadar catatan acak — setiap halaman didesain agar mudah
            dipahami dan nyaman dijadikan referensi jangka panjang.
          </p>
        </div>

        <div className={styles.featureGrid}>
          {HIGHLIGHTS.map(({ title, description, Icon }) => (
            <div key={title} className={styles.featureCard}>
              <div className={styles.featureIconWrap}>
                <Icon size={21} />
              </div>
              <Heading as="h3" className={styles.featureTitle}>
                {title}
              </Heading>
              <p className={styles.featureDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunitySection() {
  return (
    <section className={styles.sectionAlt}>
      <div className={styles.container}>
        <div className={styles.communityBox}>
          <div className={styles.communityText}>
            <Heading as="h2" className={styles.communityTitle}>
              Dibangun Bersama Komunitas DemtimCod
            </Heading>
            <p className={styles.communityDesc}>
              Dikelola oleh{" "}
              <strong>
                <Link href="https://github.com/AbrorilHuda">
                  Abroril Huda (@AbrorilHuda)
                </Link>
              </strong>
              . Temukan kode sumber, beri masukan, atau ikut berkontribusi
              menulis artikel baru melalui GitHub.
            </p>
          </div>
          <div className={styles.communityActions}>
            <Link
              className={styles.btnCommunityPrimary}
              href="https://github.com/AbrorilHuda"
            >
              <Github size={17} />
              Profil AbrorilHuda
            </Link>
            <Link
              className={styles.btnCommunityOutline}
              href="https://github.com/Demtimcod"
            >
              GitHub Demtimcod
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const [repos, setRepos] = useState(INITIAL_DEMTIMCOD_REPOS);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/Demtimcod/repos?per_page=100&sort=updated")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setRepos(data);
        }
      })
      .catch(() => {
        // Tetap gunakan data snapshot fallback jika offline atau terkena rate limit.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Layout
      title={siteConfig.title}
      description="Pusat dokumentasi dan kurikulum belajar HTML, CSS, Python, dan Rust berbahasa Indonesia dari DemtimCod."
    >
      <HomepageHeader repoCount={repos.length} />
      <main>
        <LearningTracks />
        <RepositoriesSection repos={repos} />
        <HighlightsSection />
        <CommunitySection />
      </main>
    </Layout>
  );
}
