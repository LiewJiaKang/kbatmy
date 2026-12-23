import { ChevronDown, ChevronRight, Folder, FolderOpen, Search } from '@primeicons/react'
import { Button } from '@primereact/ui/button'
import { Card } from '@primereact/ui/card'
import { IconField } from '@primereact/ui/iconfield'
import { InputText } from '@primereact/ui/inputtext'
import { Tree } from '@primereact/ui/tree'
import type {
  TreeExpandedKeys,
  TreeNodeData,
  TreeRootExpandedChangeEvent,
  TreeRootSelectionChangeEvent,
} from '@primereact/ui/tree'
import { createFileRoute, createLink, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import type { ChangeEvent, ComponentProps } from 'react'

import { listMdx } from '@/lib/mdx'
import { findSubject } from '@/lib/subjects'
import PinButton from '#/components/PinButton'

export const Route = createFileRoute('/_protected/_dashboard/dashboard/$subject/resources/')({
  component: ResourcesIndex,
  validateSearch: (search): { lang?: 'dlp' } => (search.lang === 'dlp' ? { lang: 'dlp' } : {}),
})

type ButtonStyleProps = ComponentProps<typeof Button>

function AnchorButton(props: ComponentProps<'a'> & ButtonStyleProps) {
  return <Button as="a" {...props} />
}

const ButtonLink = createLink(AnchorButton)

function formatSegment(segment: string) {
  return segment.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function buildTree(paths: string[]) {
  const root: TreeNodeData[] = []

  for (const path of paths) {
    const parts = path.split('/')
    let level = root
    let key = ''

    parts.forEach((part, index) => {
      const isFile = index === parts.length - 1
      key += isFile ? part : `${part}/`

      let node = level.find((item) => item.key === key)
      if (!node) {
        node = { key, label: formatSegment(part), children: isFile ? undefined : [] }
        level.push(node)
      }
      level = node.children ?? []
    })
  }

  return root
}

function sortTree(nodes: TreeNodeData[]): TreeNodeData[] {
  return nodes
    .map((node) => (node.children ? { ...node, children: sortTree(node.children) } : node))
    .sort((a, b) => Number(!!a.children) - Number(!!b.children))
}

function filterTree(nodes: TreeNodeData[], query: string): TreeNodeData[] {
  return nodes.flatMap((node) => {
    if (String(node.label).toLowerCase().includes(query)) return [node]

    const children = filterTree(node.children ?? [], query)
    return children.length > 0 ? [{ ...node, children }] : []
  })
}

function getFolderKeys(nodes: TreeNodeData[]): string[] {
  return nodes.flatMap((node) => (node.children ? [String(node.key), ...getFolderKeys(node.children)] : []))
}

function ResourcesIndex() {
  const { subject } = Route.useParams()
  const { lang = 'bm' } = Route.useSearch()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [expandedKeys, setExpandedKeys] = useState<TreeExpandedKeys>({})
  const all = listMdx(subject)
  const hasDlp = all.some((path) => path.startsWith('dlp/'))
  const prefix = all.some((path) => path.startsWith(`${lang}/`)) ? `${lang}/` : ''
  const paths = all.filter((path) => path.startsWith(prefix)).map((path) => path.slice(prefix.length))

  const search = query.trim().toLowerCase()
  const nodes = sortTree(buildTree(paths))
  const visibleNodes = search ? filterTree(nodes, search) : nodes
  const openKeys = search
    ? Object.fromEntries(getFolderKeys(visibleNodes).map((key) => [key, true]))
    : expandedKeys

  const openNode = (e: TreeRootSelectionChangeEvent) => {
    const value: unknown = e.value
    const key = typeof value === 'string' ? value : Object.keys(value ?? {})[0]
    if (!key) return

    if (key.endsWith('/')) {
      setExpandedKeys((keys) => ({ ...keys, [key]: !keys[key] }))
    } else {
      navigate({ to: '/dashboard/$subject/resources/$', params: { subject, _splat: prefix + key } })
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className='flex justify-between w-full'>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold">{findSubject(subject)}</h1>
          <PinButton subject={subject} />
        </div>
        {hasDlp && (
          <div className="flex gap-2">
            <ButtonLink
              to="/dashboard/$subject/resources"
              params={{ subject }}
              search={{}}
              variant={lang === 'bm' ? undefined : 'text'}
            >
              BM
            </ButtonLink>
            <ButtonLink
              to="/dashboard/$subject/resources"
              params={{ subject }}
              search={{ lang: 'dlp' }}
              variant={lang === 'dlp' ? undefined : 'text'}
            >
              DLP
            </ButtonLink>
          </div>
        )}
      </div>

      {paths.length === 0 && (
        <Card.Root>
          <Card.Body className="bg-surface-50 dark:bg-surface-800 rounded-md border border-dashed border-surface-400 dark:border-surface-500">
            <Card.Caption>
              <Card.Title>No resources yet</Card.Title>
              <Card.Subtitle>Notes for this subject will show up here.</Card.Subtitle>
            </Card.Caption>
          </Card.Body>
        </Card.Root>
      )}

      {paths.length > 0 && (
        <>
          <IconField.Root>
            <IconField.Inset>
              <Search />
            </IconField.Inset>
            <InputText
              value={query}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
              placeholder="Search notes"
              aria-label="Search notes"
              className="w-full"
            />
          </IconField.Root>

          {visibleNodes.length === 0 && <p className="text-muted-color">No notes found</p>}

          <div className="grid items-start gap-4 grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
            {visibleNodes.map((folder) => (
              <Card.Root key={folder.key}>
                <Card.Body className="border border-surface-300 dark:border-surface-600 rounded-md">
                  <Card.Caption>
                    <Card.Title className="text-primary">{folder.label}</Card.Title>
                  </Card.Caption>
                  <Card.Content>
                    <Tree.Root
                      value={folder.children ?? [folder]}
                      expandedKeys={openKeys}
                      onExpandedChange={(e: TreeRootExpandedChangeEvent) => {
                        if (!search) setExpandedKeys(e.value)
                      }}
                      selectionMode="single"
                      selectionKeys={{}}
                      onSelectionChange={openNode}
                      className="w-full p-0!"
                      aria-label={String(folder.label)}
                    >
                      <Tree.Nodes>
                        {({ node, leaf, expanded }) => (
                          <Tree.Node uKey={node.key}>
                            <Tree.Content>
                              <Tree.Toggle>
                                <Tree.ToggleIndicator match="expanded">
                                  <ChevronDown />
                                </Tree.ToggleIndicator>
                                <Tree.ToggleIndicator match="collapsed">
                                  <ChevronRight />
                                </Tree.ToggleIndicator>
                              </Tree.Toggle>
                              {leaf ? <></> : expanded ? <FolderOpen /> : <Folder />}
                              <Tree.Label>{node.label}</Tree.Label>
                            </Tree.Content>
                          </Tree.Node>
                        )}
                      </Tree.Nodes>
                    </Tree.Root>
                  </Card.Content>
                </Card.Body>
              </Card.Root>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
