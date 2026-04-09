import { useState, useEffect, type ComponentType } from 'react'
import { Navigate } from 'react-router-dom'
import { ProjectLayout } from '../../components/ProjectLayout'
import { projects } from '../../../site/portfolio.config'

// Vite resolves this glob at build time — all MDX files in site/projects/ are bundled.
const contentModules = import.meta.glob('../../../site/projects/*.mdx')

export function ProjectPage({ id }: { id: string }) {
  const [Content, setContent] = useState<ComponentType | null>(null)
  const meta = projects.find(p => p.id === id)

  useEffect(() => {
    const key = Object.keys(contentModules).find(k => k.endsWith(`/${id}.mdx`))
    if (key) {
      contentModules[key]().then((m: unknown) => {
        setContent(() => (m as { default: ComponentType }).default)
      })
    }
  }, [id])

  if (!meta) return <Navigate to="/" replace />

  return (
    <ProjectLayout meta={meta}>
      {Content ? (
        <Content />
      ) : (
        <div className="flex items-center justify-center py-32">
          <div className="w-6 h-6 rounded-full border-2 border-purple border-t-transparent animate-spin" />
        </div>
      )}
    </ProjectLayout>
  )
}
