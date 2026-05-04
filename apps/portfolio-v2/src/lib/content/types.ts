import type { MyceliaNode } from '@mycelia/core'

/**
 * Extended node with route information
 * The parser doesn't add route, so we compute it from the source file path
 */
export type NodeWithRoute = MyceliaNode & {
  route: string
}

/**
 * Interface for content loading and querying
 * Allows different implementations (filesystem, in-memory, remote)
 */
export interface ContentProvider {
  /**
   * Load all nodes from the content source
   */
  loadAllNodes(): Promise<NodeWithRoute[]>
  
  /**
   * Find a node by its route path
   */
  findNodeByRoute(route: string): Promise<NodeWithRoute | null>
  
  /**
   * Find a node by its ID
   */
  findNodeById(id: string): Promise<NodeWithRoute | null>
}
