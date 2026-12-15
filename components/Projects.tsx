'use client'
import Image from 'next/image'
import { useCallback, useState } from 'react'
import { useRevealOnHash } from '@/lib/reveal'
import { featured, projectId, type Project } from '@/lib/content'
import { GITHUB_USER } from '@/lib/github'
import { Chevron, External, GitHub } from './Icons'

const SHOWCASE = 3
/** Cards shown before the gallery is expanded. */
const PREVIEW = 3

function Links({ p }: { p: Project }) {
  return (
    <div className="project-links">
      {p.repo && (
        <a className="btn ghost" href={`https://github.com/${GITHUB_USER}/${p.repo}`} target="_blank" rel="noreferrer">
          <GitHub size={15} /> Code
        </a>
      )}
      {p.demo && (
        <a className="btn ghost" href={p.demo} target="_blank" rel="noreferrer">
          <External /> Live demo
        </a>
      )}
    </div>
  )
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow" aria-label="How it works">
      {steps.map((s) => (
        <li key={s}>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  )
}

function Media({ p, sizes, priority }: { p: Project; sizes: string; priority?: boolean }) {
  return (
    <div className="media" data-ui={p.image.ui ? 'true' : undefined}>
      <Image src={p.image.src} alt={p.image.alt} fill sizes={sizes} quality={85} priority={priority} />
      {p.image.ui && <span className="media-tag">Actual UI</span>}
    </div>
  )
}

const showcase = featured.slice(0, SHOWCASE)
const rest = featured.slice(SHOWCASE)
const hiddenIds = new Set(rest.slice(PREVIEW).map(projectId))
const match = (h: string) => hiddenIds.has(h)

export function Projects() {
  const [all, setAll] = useState(false)
  const reveal = useCallback(() => setAll(true), [])
  useRevealOnHash(match, reveal)
  return (
    <div data-tour="projects">
      <ul className="showcase">
        {showcase.map((p) => (
          <li key={projectId(p)} id={projectId(p)} className="showcase-item">
            <Media p={p} sizes="(max-width: 900px) 100vw, 58vw" />
            <div className="showcase-copy">
              <p className="meta">
                <span>{p.kind}</span>
                <span>{p.year}</span>
                {p.award && <span className="award">{p.award}</span>}
              </p>
              <h3>{p.title}</h3>
              <p className="pitch">{p.pitch}</p>
              {p.role && <p className="role"><strong>My role.</strong> {p.role}</p>}
              <Flow steps={p.flow} />
              <p className="stack">{p.stack.join(', ')}</p>
              <Links p={p} />
            </div>
          </li>
        ))}
      </ul>
      <ul className="card-grid">
        {rest.map((p) => (
          <li key={projectId(p)} id={projectId(p)} className="card" hidden={!all && hiddenIds.has(projectId(p))}>
            <Media p={p} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            <div className="card-body">
              <p className="meta">
                <span>{p.kind}</span>
                <span>{p.year}</span>
                {p.award && <span className="award">{p.award}</span>}
              </p>
              <h3>{p.title}</h3>
              <p className="pitch">{p.pitch}</p>
              {p.role && <p className="role"><strong>My role.</strong> {p.role}</p>}
              <p className="stack">{p.stack.join(', ')}</p>
              <Links p={p} />
            </div>
          </li>
        ))}
      </ul>
      {rest.length > PREVIEW && (
        <div className="gallery-more">
          <button type="button" className="btn ghost" aria-expanded={all} onClick={() => setAll((v) => !v)}>
            {all ? 'Show fewer projects' : `Show all ${featured.length} projects`}
            <Chevron />
          </button>
        </div>
      )}
    </div>
  )
}
