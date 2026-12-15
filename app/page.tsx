import Image from 'next/image'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { GitHub, LinkedIn } from '@/components/Icons'
import { Palette } from '@/components/Palette'
import { Projects } from '@/components/Projects'
import { RepoExplorer } from '@/components/RepoExplorer'
import { Toast } from '@/components/Toast'
import { Tour, TourButton } from '@/components/Tour'
import { Trace } from '@/components/Trace'
import { career, featured, profile, skills } from '@/lib/content'
import { getRepos } from '@/lib/github'
import { duration, formatRange } from '@/lib/time'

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
          <div className="hero-media" aria-hidden="true">
            <Image
              src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4"
              alt=""
              fill
              priority
              quality={85}
              sizes="100vw"
            />
          </div>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="hero-name">{profile.fullName}</p>
              <p className="status">{profile.status}</p>
              <h1>Applied AI engineer building agent swarms that are secure and scale.</h1>
              <p className="lede">
                I research NLP and multi-agent LLM systems in my M.S. at Arizona State University, and build agent swarms,
                retrieval pipelines and evaluation harnesses with guardrails, least-privilege tools and room to scale. Before that I spent three years shipping cloud-native
                banking services at Infosys, used by banks in 130+ countries, so my agents are checked by code, not
                trusted by default.
              </p>
              <div className="hero-actions">
                <a className="btn light" href="#projects">See projects</a>
                <a className="btn outline-light" href="#contact">Get in touch</a>
                <TourButton />
                <a className="icon-btn on-dark" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GitHub />
                </a>
                <a className="icon-btn on-dark" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedIn />
                </a>
              </div>
            </div>
            <aside className="profile-card" aria-label="About Prem">
              <div className="portrait">
                <Image src="/images/prem.jpeg" alt="Portrait of Prem Pagare" width={400} height={452} priority />
              </div>
              <dl className="facts">
                <div>
                  <dt>Focus</dt>
                  <dd>Agent swarms, RAG and evals, secure and scalable</dd>
                </div>
                <div>
                  <dt>Now</dt>
                  <dd>M.S. Computer Science, Arizona State University</dd>
                </div>
                <div>
                  <dt>Before</dt>
                  <dd>3 years at EdgeVerve (Infosys)</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>{profile.location}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          <div className="wrap stats-row">
            <div><strong>3+ years</strong><span>building production backends at Infosys</span></div>
            <div><strong>4.00 GPA</strong><span>M.S. Computer Science, Arizona State University</span></div>
            <div><strong>LA Hacks 2026</strong><span>winner with Margin, a multi-agent AI assistant</span></div>
            <div><strong>130+ countries</strong><span>run the banking platform I helped modernize</span></div>
          </div>
        </section>

        <section className="glance" aria-labelledby="glance-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="glance-title">Career at a glance</h2>
              <p>School, work and recent projects drawn as one trace. Select any bar to jump to the details.</p>
            </div>
            <Trace />
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-title">Career</h2>
              <p>A computer science degree in India, three years shipping production microservices at EdgeVerve, and now multi-agent LLM research and AWS teaching at Arizona State University.</p>
            </div>
            <ol className="career-list" reversed>
              {career.map((c) => (
                <li key={c.id} id={`career-${c.id}`} className="career-item" style={{ ['--c' as string]: kindColor[c.kind] }}>
                  <div className="career-rail" aria-hidden="true">
                    <span className={`org-logo${c.logo.wide ? ' wide' : ''}${c.logo.full ? ' full' : ''}`}>
                      <Image src={c.logo.src} alt="" width={96} height={96} />
                    </span>
                  </div>
                  <div className="career-card">
                    <div className="career-top">
                      <div>
                        <p className="career-when">
                          <span>{formatRange(c.start, c.end)}</span>
                          <span className="dot" aria-hidden="true" />
                          <span>{duration(c.start, c.end)}</span>
                          {c.end === 'present' && <span className="now-pill">Current</span>}
                        </p>
                        <h3>{c.title}</h3>
                        <p className="career-org">
                          <span className="sr-only">{c.logo.alt}. </span>
                          {c.org}, {c.place}
                        </p>
                      </div>
                      <div className="career-metric">
                        <strong>{c.metric.value}</strong>
                        <span>{c.metric.label}</span>
                      </div>
                    </div>
                    <p className="career-summary">{c.summary}</p>
                    <ul className="career-points">
                      {c.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <ul className="career-tags" aria-label="Tools and topics">
                      <li className="kind">{c.kind === 'work' ? 'Work' : 'School'}</li>
                      {c.tags.map((t) => <li key={t}>{t}</li>)}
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
