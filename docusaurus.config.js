// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";
import math from "remark-math";
import katex from "rehype-katex";

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "DemtimCod Docs",
  tagline: "Belajar bersama komunitas",
  favicon: "img/favicon.ico",

  // Set the production url of your site here
  url: "https://demtimcod.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "demtimcod", // Usually your GitHub org/user name.
  projectName: "demtimcod.github.io", // Usually your repo name.
  deploymentBranch: "main",

  onBrokenLinks: "warn", // throw
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.js",
          editUrl: "/",
          remarkPlugins: [[math, { singleDollarTextMath: true }]],
          rehypePlugins: [katex],
        },
        blog: {
          showReadingTime: true,
          feedOptions: { type: ["rss", "atom"], xslt: true },
          editUrl: "/",
          remarkPlugins: [[math, { singleDollarTextMath: true }]],
          rehypePlugins: [katex],
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: { customCss: "./src/css/custom.css" },
      },
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "intro-html",
        path: "articles/pemrograman/html",
        routeBasePath: "pemrograman/html",
        sidebarPath: require.resolve("./sidebars.js"),
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "intro-python",
        path: "articles/pemrograman/python",
        routeBasePath: "pemrograman/python",
        sidebarPath: require.resolve("./sidebars.js"),

        remarkPlugins: [[math, { singleDollarTextMath: true }]],
        rehypePlugins: [katex],
        include: ["**/*.{md,mdx}"],
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "intro-css",
        path: "articles/pemrograman/css",
        routeBasePath: "pemrograman/css",
        sidebarPath: require.resolve("./sidebars.js"),
      },
    ],
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "intro-rust",
        path: "articles/pemrograman/rust",
        routeBasePath: "pemrograman/rust",
        sidebarPath: require.resolve("./sidebars.js"),
        remarkPlugins: [[math, { singleDollarTextMath: true }]],
        rehypePlugins: [katex],
        include: ["**/*.{md,mdx}"],
      },
    ],
    "./src/plugins/tailwind-config.js",
  ],

  stylesheets: [
    {
      href: "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css",
      type: "text/css",
      crossorigin: "anonymous",
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/dc-logo.jpg",
      navbar: {
        title: "DemtimCod Docs",
        logo: {
          alt: "DemtimCod Logo",
          src: "img/dc-logo.jpg",
        },
        hideOnScroll: false,
        items: [
          {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "Docs",
          },
          {
            position: "left",
            label: "Pemrograman",
            items: [
              {
                to: "/pemrograman/html/intro",
                label: "HTML",
              },
              {
                to: "/pemrograman/css/intro",
                label: "CSS",
              },
              {
                to: "/pemrograman/python/intro",
                label: "Python",
              },
              {
                to: "/pemrograman/rust/intro",
                label: "Rust",
              },
            ],
          },
          { to: "/blog", label: "Blog", position: "left" },
          {
            href: "https://github.com/AbrorilHuda",
            label: "AbrorilHuda",
            position: "right",
          },
          {
            href: "https://github.com/Demtimcod",
            label: "GitHub",
            position: "right",
          },
        ],
      },

      footer: {
        style: "dark",
        links: [
          {
            title: "Jalur Belajar",
            items: [
              {
                label: "HTML",
                to: "/pemrograman/html/intro",
              },
              {
                label: "CSS",
                to: "/pemrograman/css/intro",
              },
              {
                label: "Python",
                to: "/pemrograman/python/intro",
              },
              {
                label: "Rust",
                to: "/pemrograman/rust/intro",
              },
            ],
          },
          {
            title: "Dokumentasi",
            items: [
              {
                label: "Pengantar Docs",
                to: "/docs/intro",
              },
              {
                label: "Blog & Update",
                to: "/blog",
              },
              {
                label: "Repositori Komunitas",
                to: "/#repositori",
              },
            ],
          },
          {
            title: "Komunitas",
            items: [
              {
                label: "GitHub Demtimcod",
                href: "https://github.com/Demtimcod",
              },
              {
                label: "Maintainer · AbrorilHuda",
                href: "https://github.com/AbrorilHuda",
              },
              {
                label: "Tanya & Diskusi (Issues)",
                href: "https://github.com/Demtimcod/tanya-tanya-demtimcod",
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} DemtimCod · Maintained by AbrorilHuda`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["rust", "toml"],
      },
    }),
};

export default config;
