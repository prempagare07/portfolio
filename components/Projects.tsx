'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { featured, projectId } from '@/lib/content'
import { GITHUB_USER } from '@/lib/github'
import { External, GitHub } from './Icons'

const INITIAL = 6

export function Projects() {
  const [open, setOpen] = useState(false)
  const list = open ? featured : featured.slice(0, INITIAL)

  // Links like #project-SocioProd can point at a collapsed project: expand, then scroll to it.
  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      const i = featured.findIndex((p) => projectId(p) === id)
      if (i >= INITIAL) {
        setOpen(true)
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
      }
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])
  return (
    <>
      <ul className="project-list" data-tour="projects">
        {list.map((p) => (
          <li key={projectId(p)} className="project" id={projectId(p)}>
            <div className="project-meta">
              <span>{p.year}</span>
              <span>{p.kind}</span>
              {p.award && <span className="award">{p.award}</span>}
            </div>
            <div>
              <h3>{p.title}</h3>
              <p className="project-pitch">{p.pitch}</p>
              <ol className="flow" aria-label="How it works">
                {p.flow.map((step) => (
                  <li key={step}>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="stack">{p.stack.join(', ')}</p>
              {p.image && (
                <div className="project-shot">
                  <Image src={p.image} alt={`Screenshot of ${p.title}`} width={1040} height={485} sizes="(max-width: 860px) 100vw, 520px" />
                </div>
              )}
            </div>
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
          </li>
        ))}
      </ul>
      {featured.length > INITIAL && (
        <div className="more-row">
          <button className="btn ghost" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? 'Show fewer projects' : `Show all ${featured.length} highlighted projects`}
          </button>
        </div>
      )}
    </>
  )
}
