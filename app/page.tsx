import Image from 'next/image'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { GitHub, LinkedIn } from '@/components/Icons'
import { Palette } from '@/components/Palette'
import { Projects } from '@/components/Projects'
import { RepoExplorer } from '@/components/RepoExplorer'
import { Toast } from '@/components/Toast'
import { Tour } from '@/components/Tour'
import { Trace } from '@/components/Trace'
import { career, featured, profile, skills } from '@/lib/content'
import { getRepos } from '@/lib/github'
import { formatRange } from '@/lib/time'

// Rebuild the page at most every 6 hours so the GitHub list stays fresh.
export const revalidate = 21600

const kindColor = { education: 'var(--teal)', work: 'var(--amber)' } as const

export default async function Home() {
  const { repos, live } = await getRepos()

  return (
    <>
      <Header />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap">
            <div className="hero-top">
              <div>
                <p className="status">{profile.status}</p>
                <h1>Applied AI engineer building agents that show their work.</h1>
                <p className="lede">
                  I&apos;m <strong>{profile.fullName}</strong>. I research NLP and multi-agent LLM systems in my M.S. at
                  Arizona State, and build LLM agents, retrieval pipelines and evaluation harnesses. Before that I spent
                  three years shipping cloud-native banking services at Infosys, used by banks in 130+ countries, so my
                  agents are checked by code, not trusted by default.
                </p>
                <div className="hero-actions">
                  <a className="btn" href="#projects">See projects</a>
                  <a className="btn ghost" href="#contact">Get in touch</a>
                  <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <GitHub />
                  </a>
                  <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <LinkedIn />
                  </a>
                </div>
              </div>
              <div className="hero-side">
                <div className="portrait">
                  <Image src="/images/prem.jpeg" alt="Portrait of Prem Pagare" width={400} height={452} priority />
                </div>
                <dl className="facts">
                  <div>
                    <dt>Focus</dt>
                    <dd>LLM agents, retrieval, evals</dd>
                  </div>
                  <div>
                    <dt>Now</dt>
                    <dd>M.S. CS at Arizona State (4.00 GPA), AWS teaching fellow</dd>
                  </div>
                  <div>
                    <dt>Before</dt>
                    <dd>3 years at EdgeVerve (Infosys), core banking</dd>
                  </div>
                  <div>
                    <dt>Based in</dt>
                    <dd>{profile.location}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <Trace />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-title">Career</h2>
              <p>A computer science degree in India, three years shipping production microservices at EdgeVerve, and now multi-agent LLM research and AWS teaching at ASU.</p>
            </div>
            <ol className="career-list" reversed>
              {career.map((c) => (
                <li key={c.id} id={`career-${c.id}`} className="career-item">
                  <div className="career-when" style={{ ['--c' as string]: kindColor[c.kind] }}>
                    <div>{formatRange(c.start, c.end)}</div>
                    <div className="kind">{c.kind === 'work' ? 'Work' : 'School'}</div>
                  </div>
                  <div>
                    <h3>{c.title}</h3>
                    <p className="career-org">{c.org}, {c.place}</p>
                    <p className="career-summary">{c.summary}</p>
                    <ul className="career-points">
                      {c.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="projects-title">Projects</h2>
              <p>Mostly applied AI: agents, retrieval and evaluation, plus the backends that run them and a few early favorites. Each one shows the path its data takes.</p>
            </div>
            <Projects />
            <div id="repos">
              <RepoExplorer repos={repos} live={live} featured={featured.flatMap((f) => (f.repo ? [f.repo] : []))} />
            </div>
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="skills-title">Skills</h2>
              <p>The tools I reach for, grouped by the kind of problem they solve.</p>
            </div>
            <div className="skills-grid">
              {skills.map((s) => (
                <div key={s.area}>
                  <h3>{s.area}</h3>
                  <p className="note">{s.note}</p>
                  <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <span id="contact-title" className="sr-only">Contact</span>
            <Contact />
          </div>
        </section>
      </main>
      <Footer />
      <Tour />
      <Palette />
      <Toast />
    </>
  )
}
