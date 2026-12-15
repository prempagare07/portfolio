'use client'
import Image from 'next/image'
import { featured, projectId, type Project } from '@/lib/content'
import { GITHUB_USER } from '@/lib/github'
import { External, GitHub } from './Icons'

const SHOWCASE = 3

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

export function Projects() {
  const showcase = featured.slice(0, SHOWCASE)
  const rest = featured.slice(SHOWCASE)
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
              <Flow steps={p.flow} />
              <p className="stack">{p.stack.join(', ')}</p>
              <Links p={p} />
            </div>
          </li>
        ))}
      </ul>
      <ul className="card-grid">
        {rest.map((p) => (
          <li key={projectId(p)} id={projectId(p)} className="card">
            <Media p={p} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            <div className="card-body">
              <p className="meta">
                <span>{p.kind}</span>
                <span>{p.year}</span>
                {p.award && <span className="award">{p.award}</span>}
              </p>
              <h3>{p.title}</h3>
              <p className="pitch">{p.pitch}</p>
              <p className="stack">{p.stack.join(', ')}</p>
              <Links p={p} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
