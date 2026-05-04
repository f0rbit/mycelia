import { promises as fs } from 'fs'
import path from 'path'
import { markdown } from '@mycelia/parser'
import type { ContentProvider, NodeWithRoute } from './types'

/**
 * Generates a route from a file path
 * Example: content/blog/my-post.mdx -> /blog/my-post
 * Example: content/index.mdx -> /
 */
function getRouteFromFilePath(filePath: string, contentDir: string): string {
  const relativePath = path.relative(contentDir, filePath)
  const routePath = relativePath
    .replace(/\.(mdx?|md)$/i, '')  // Remove file extension
    .replace(/\/index$/i, '')      // Remove /index
    .replace(/^index$/i, '')       // Remove root index
    .replace(/\\/g, '/')           // Normalize path separators
  
  return routePath === '' ? '/' : `/${routePath}`
}

/**
 * Content provider that loads nodes from the filesystem
 * Recursively scans a directory for .md and .mdx files
 */
export class FileSystemContentProvider implements ContentProvider {
  constructor(private contentDir: string) {}
  
  async loadAllNodes(): Promise<NodeWithRoute[]> {
    const nodes: NodeWithRoute[] = []
    
    // Check if content directory exists
    try {
      await fs.access(this.contentDir)
    } catch {
      console.warn(`Content directory not found: ${this.contentDir}`)
      return []
    }
    
    await this.processDirectory(this.contentDir, nodes)
    return nodes
  }
  
  private async processDirectory(dir: string, nodes: NodeWithRoute[]): Promise<void> {
    let entries
    try {
      entries = await fs.readdir(dir, { withFileTypes: true })
    } catch (error) {
      console.error(`Failed to read directory ${dir}:`, error)
      return
    }
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)
      
      if (entry.isDirectory()) {
        await this.processDirectory(fullPath, nodes)
      } else if (this.isContentFile(entry.name)) {
        try {
          const content = await fs.readFile(fullPath, 'utf-8')
          const result = await markdown.parseContent(content, fullPath)
          
          if (result.errors.length > 0) {
            console.error(`Errors parsing ${fullPath}:`, result.errors)
          }
          
          if (result.warnings.length > 0) {
            console.warn(`Warnings parsing ${fullPath}:`, result.warnings)
          }
          
          // Extract nodes from the graph and add routes
          const parsedNodes = Object.values(result.graph.nodes)
          for (const parsedNode of parsedNodes) {
            const route = getRouteFromFilePath(fullPath, this.contentDir)
            nodes.push({
              ...parsedNode,
              route
            })
          }
        } catch (error) {
          console.error(`Failed to process ${fullPath}:`, error)
        }
      }
    }
  }
  
  private isContentFile(filename: string): boolean {
    return /\.(mdx?|md)$/i.test(filename)
  }
  
  async findNodeByRoute(route: string): Promise<NodeWithRoute | null> {
    const nodes = await this.loadAllNodes()
    return nodes.find(n => n.route === route) ?? null
  }
  
  async findNodeById(id: string): Promise<NodeWithRoute | null> {
    const nodes = await this.loadAllNodes()
    return nodes.find(n => n.id === id) ?? null
  }
}
