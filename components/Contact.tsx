'use client'
import { useState } from 'react'
import { profile } from '@/lib/content'
import { copyEmail } from '@/lib/events'
import { GitHub, LinkedIn, Mail } from './Icons'

type State = { tone: 'idle' | 'busy' | 'ok' | 'err'; msg: string }

export function Contact() {
  const [state, setState] = useState<State>({ tone: 'idle', msg: '' })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return
    setState({ tone: 'busy', msg: 'Sending…' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: profile.web3formsKey, from_name: 'Portfolio contact form' }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      setState({ tone: 'ok', msg: 'Message sent. I usually reply within two days.' })
    } catch {
      setState({ tone: 'err', msg: `The message did not go through. Email me directly at ${profile.email}.` })
    }
  }

  return (
    <div className="contact-grid">
      <div>
        <h2>Let&apos;s talk</h2>
        <p className="intro">
          I&apos;m looking for software engineering internships and co-ops in backend, cloud and AI infrastructure.
          If you&apos;re hiring, building something interesting, or just want to compare notes on distributed systems, write to me.
        </p>
        <ul className="contact-links">
          <li>
            <button onClick={() => copyEmail(profile.email)}>
              <Mail size={20} /> {profile.email} <small>copy</small>
            </button>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedIn size={20} /> LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitHub size={20} /> GitHub
            </a>
          </li>
        </ul>
      </div>
      <form className="form" onSubmit={onSubmit} data-tour="contact">
        <div className="row">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" required maxLength={100} />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" required maxLength={150} />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={6} required maxLength={5000} />
        </div>
        <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="form-foot">
          <button className="btn" type="submit" disabled={state.tone === 'busy'}>
            {state.tone === 'busy' ? 'Sending…' : 'Send message'}
          </button>
          <p className="form-msg" role="status" data-tone={state.tone}>{state.msg}</p>
        </div>
      </form>
    </div>
  )
}
