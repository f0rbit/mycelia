import type { Metadata } from 'next'
import Link from 'next/link'
import { getContentProvider } from '@/lib/content'

interface PageParams {
  slug?: string[]
}

export default async function Page({ params }: { params: Promise<PageParams> }) {
  const resolvedParams = await params
  const slug = Array.isArray(resolvedParams.slug) ? resolvedParams.slug : []
  const route = slug.length === 0 ? '/' : '/' + slug.join('/')
  
  const provider = getContentProvider()
  const node = await provider.findNodeByRoute(route)
  
  if (!node) {
    const nodes = await provider.loadAllNodes()
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Not Found</h1>
        <p>Route: {route}</p>
        <p className="mt-4">Available routes:</p>
        <ul className="list-disc list-inside mt-2">
          {nodes.map(n => (
            <li key={n.id}>
              <Link href={n.route} className="text-blue-600 hover:underline">
                {n.route} ({n.type})
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  
  return (
    <div className="p-8">
      <div className="mb-4">
        <Link href="/" className="text-blue-600 hover:underline">← Home</Link>
      </div>
      <h1 className="text-2xl font-bold mb-4">{node.route}</h1>
      <div className="mb-4">
        <span className="text-sm text-gray-600">Type: {node.type}</span>
      </div>
      <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
        {JSON.stringify(node, null, 2)}
      </pre>
    </div>
  )
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const resolvedParams = await params
  const slug = Array.isArray(resolvedParams.slug) ? resolvedParams.slug : []
  const route = slug.length === 0 ? '/' : '/' + slug.join('/')
  
  const provider = getContentProvider()
  const node = await provider.findNodeByRoute(route)
  
  if (!node) {
    return {
      title: 'Not Found',
      description: 'Page not found',
    }
  }
  
  // Extract title and description from node
  const title = node.primitive === 'Content' ? node.title || node.id : node.id
  const description = node.primitive === 'Content' && node.content 
    ? node.content.slice(0, 160) 
    : `${node.type} - ${node.id}`
  
  return {
    title,
    description,
  }
}

export async function generateStaticParams() {
  const provider = getContentProvider()
  const nodes = await provider.loadAllNodes()
  
  return nodes.map(node => ({
    slug: node.route === '/' ? [] : node.route.split('/').filter(Boolean),
  }))
}
