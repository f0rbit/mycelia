import type { ContentProvider, NodeWithRoute } from './types'

/**
 * In-memory content provider for testing
 * Stores nodes in memory instead of reading from filesystem
 */
export class InMemoryContentProvider implements ContentProvider {
  constructor(private nodes: NodeWithRoute[]) {}
  
  async loadAllNodes(): Promise<NodeWithRoute[]> {
    return this.nodes
  }
  
  async findNodeByRoute(route: string): Promise<NodeWithRoute | null> {
    return this.nodes.find(n => n.route === route) ?? null
  }
  
  async findNodeById(id: string): Promise<NodeWithRoute | null> {
    return this.nodes.find(n => n.id === id) ?? null
  }
}
