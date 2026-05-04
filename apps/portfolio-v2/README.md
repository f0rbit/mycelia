# Mycelia Portfolio

A comprehensive portfolio showcase demonstrating the full capabilities of Mycelia.

## Features

This portfolio site showcases:
- **947 static pages** generated from semantic MDX content
- **466 individual node pages** with custom semantic rendering
- **10+ semantic types**: projects, people, skills, tasks, essays, research, etc.
- **Interactive graph visualization** with Cytoscape.js and Force Graph
- **Advanced navigation**: breadcrumbs, backlinks, type pages
- **Full Next.js 15** with App Router and React Server Components
- **Static site generation** ready for deployment

## What This Demonstrates

This is not a simple "getting started" demo - it's a real-world example of:
- Large-scale knowledge graph (317+ nodes, 316+ edges)
- Complex semantic relationships and hierarchies
- Custom renderers for different content types
- Professional portfolio presentation

## Running the Portfolio

```bash
# Install dependencies
bun install

# Development
bun run dev

# Build for production
bun run build

# Export static site
bun run export
```

## Looking for a Simple Demo?

A simpler demo application with fewer pages and easier-to-understand examples will be available soon at `apps/demo`.

## Content Structure

The portfolio includes:
- **Developer Journey**: Complete programming journey from Scratch to professional development
- **Project Portfolio**: Projects like Chamber, Burning Blends, Arena, and GM-Server
- **Blog Content**: Technical blog posts and writing on development topics
- **Learning Resources**: Skills, books, and learning methodology documentation

## Architecture

- **Parser**: `@mycelia/parser` processes MDX files into knowledge graphs
- **Renderer**: `@mycelia/render` converts parsed content into React components
- **Custom Components**: Enhanced link components for different relationship types
- **Static Export**: Ready for deployment to GitHub Pages or any static host

## Technology Stack

- Next.js 15.5.2
- React 19
- TypeScript (strict mode)
- Tailwind CSS
- @mycelia/render (unified React + SSR)
- @mycelia/parser (MDX → JSON graph)
- @mycelia/graph (visualization)