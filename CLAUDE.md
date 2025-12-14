# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Quartz v4 site - a static site generator for publishing digital gardens and notes as a website. Quartz transforms Markdown content into a fully-featured website with features like backlinks, graph view, full-text search, and more.

## Common Commands

```bash
# Build and serve locally with hot-reload (development)
npx quartz build --serve

# Build for production
npx quartz build

# Build the docs site specifically
npm run docs

# Type check and format check
npm run check

# Format code
npm run format

# Run tests
npm run test

# Sync content (if configured)
npx quartz sync
```

### Build Flags
- `-d` / `--directory`: content folder (default: `content`)
- `-o` / `--output`: output folder (default: `public`)
- `-v` / `--verbose`: extra logging
- `--port`: local server port (default: 8080)
- `--concurrency`: threads for parsing

## Architecture

### Processing Pipeline

Quartz processes content through a three-stage plugin pipeline:

1. **Transformers** - Map over content (parse frontmatter, generate descriptions, syntax highlighting)
2. **Filters** - Filter content (remove drafts, explicit publish)
3. **Emitters** - Reduce to output files (HTML pages, RSS, sitemap, assets)

### Key Files

- `quartz.config.ts` - Main configuration (site settings, plugin list)
- `quartz.layout.ts` - Page layout configuration
- `quartz/build.ts` - Build orchestration
- `quartz/bootstrap-cli.mjs` - CLI entry point

### Directory Structure

- `content/` - Markdown source files
- `public/` - Generated output (gitignored)
- `quartz/` - Core Quartz source code
  - `components/` - UI components (TSX)
  - `plugins/` - Transformer, filter, emitter plugins
  - `processors/` - Parse, filter, emit orchestration
  - `util/` - Shared utilities
  - `i18n/` - Internationalization

### Plugin System

Plugins are in `quartz/plugins/`:
- `transformers/` - Markdown/HTML transformations using remark/rehype
- `filters/` - Content filtering logic
- `emitters/` - File generation (pages, RSS, assets)

All plugins export from their respective `index.ts` and are used via `Plugin.PluginName()` in config.

### Components

Components in `quartz/components/`:
- TSX files returning JSX (Preact-based, not React)
- `.css` property for styles (vanilla CSS or imported SCSS)
- `.beforeDOMLoaded` / `.afterDOMLoaded` for client scripts
- Client scripts use `.inline.ts` files for bundled browser code
- Listen for `"nav"` event for SPA-aware interactivity

### Path System

Quartz has a complex slug/path system - see `quartz/util/path.ts`. Content slugs are derived from file paths and stored in vfile data.

## Configuration

Edit `quartz.config.ts` for:
- Site metadata (title, baseUrl, locale)
- Theme colors and typography
- Analytics provider
- Plugin configuration

Edit `quartz.layout.ts` for page layout structure.
