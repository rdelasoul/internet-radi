import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "radibaboe.com",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "umami",
      websiteId: "7dceb876-3b9b-4b97-a47f-aa328e146a32",
      host: "https://umami-one-gilt.vercel.app",
    },
    locale: "en-US",
    baseUrl: "radibaboe.com",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Source Serif 4",
        body: "Source Serif 4",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#fff7f4",
          lightgray: "#f0ebe8",
          gray: "#9a9a9a",
          darkgray: "#3d3d3d",
          dark: "#121212",
          secondary: "#363b8f",
          tertiary: "#073429",
          highlight: "rgba(54, 59, 143, 0.08)",
          textHighlight: "#f4d06f88",
        },
        darkMode: {
          light: "#1a1816",
          lightgray: "#2d2a28",
          gray: "#6b6560",
          darkgray: "#e8e4e0",
          dark: "#fff7f4",
          secondary: "#8b9fd9",
          tertiary: "#84a59d",
          highlight: "rgba(139, 159, 217, 0.12)",
          textHighlight: "#f4d06f44",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
      Plugin.CNAME(),
    ],
  },
}

export default config
