import type { ComponentType } from 'react'
import { notFound } from '@tanstack/react-router'

type MDXModule = {
  default: ComponentType
}

const mdxModules = import.meta.glob<MDXModule>('../content/**/*.mdx')

export async function resolveMdx(path: string): Promise<MDXModule> {
  const normalizedPath = path.replace(/^\/|\/$/g, '')

  const loader = mdxModules[`../content/${normalizedPath}.mdx`]

  if (!loader) {
    throw notFound()
  }

  return loader()
}

export function listMdx(folder: string) {
  const prefix = `../content/${folder}/`

  return Object.keys(mdxModules)
    .filter((key) => key.startsWith(prefix))
    .map((key) => key.slice(prefix.length, -'.mdx'.length))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}
