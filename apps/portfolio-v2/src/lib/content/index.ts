import path from 'path'
import type { ContentProvider, NodeWithRoute } from './types'
import { FileSystemContentProvider } from './FileSystemContentProvider'
import { InMemoryContentProvider } from './InMemoryContentProvider'

export type { ContentProvider, NodeWithRoute } from './types'
export { FileSystemContentProvider } from './FileSystemContentProvider'
export { InMemoryContentProvider } from './InMemoryContentProvider'

/**
 * Module-level cache for nodes
 * This solves the performance problem of loading all nodes on every request
 */
let cachedNodes: NodeWithRoute[] | null = null
let testProvider: ContentProvider | null = null

/**
 * Get the content provider with built-in caching
 * Uses filesystem by default, but can be overridden for testing
 */
export function getContentProvider(): ContentProvider {
  // Allow tests to inject their own provider
  if (process.env.NODE_ENV === 'test' && testProvider) {
    return testProvider
  }
  
  const contentDir = path.join(process.cwd(), 'content')
  const fsProvider = new FileSystemContentProvider(contentDir)
  
  // Return a cached wrapper that only loads once
  return {
    async loadAllNodes() {
      if (!cachedNodes) {
        cachedNodes = await fsProvider.loadAllNodes()
      }
      return cachedNodes
    },
    
    async findNodeByRoute(route: string) {
      const nodes = await this.loadAllNodes()
      return nodes.find(n => n.route === route) ?? null
    },
    
    async findNodeById(id: string) {
      const nodes = await this.loadAllNodes()
      return nodes.find(n => n.id === id) ?? null
    }
  }
}

/**
 * Set a test provider (for testing only)
 */
export function setTestProvider(provider: ContentProvider) {
  testProvider = provider
}

/**
 * Create an in-memory provider with the given nodes
 */
export function createInMemoryProvider(nodes: NodeWithRoute[]): ContentProvider {
  return new InMemoryContentProvider(nodes)
}

/**
 * Clear the cache (useful for testing or hot reload)
 */
export function clearCache() {
  cachedNodes = null
}
