'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, ExternalLink, Menu, Moon, Sun, X } from 'lucide-react'
import { toggleTheme } from '@/lib/ink-theme'
import { chapters, projects, testimonial } from '@/lib/content'

const formatDateStamp = (date: Date) =>
  [date.getMonth() + 1, date.getDate(), date.getFullYear() % 100]
    .map((part) => String(part).padStart(2, '0'))
    .join('.')

const navItems = [
  ['story', '#story'],
  ['work', '#projects'],
  ['thinking', '#thinking'],
  ['now', '#now'],
  ['contact', '#contact'],
]

const externalLinks = {
  insights: 'https://asb9insights.substack.com',
  theoff9: 'https://theoff9.xyz',
  club: 'https://asb9.club',
  ihateStudy: 'https://ihate.study',
  graveyard: 'https://www.ayushasb9.vip/graveyard.html',
  short: 'https://www.ayushasb9.vip',
}

const animeWatched = [
  'Naruto',
  'Bleach',
  'Boruto',
  'Jujutsu Kaisen',
  'Hunter x Hunter',
  'Monster',
  'One Piece',
  'Bungo Stray Dogs',
  'Re:Zero',
  'Kaiji',
  'Kaiju No. 8',
  'Vinland Saga',
  'Tokyo Ghoul',
  'Bucchigiri?!',
  'Tokyo Revengers',
  'Wind Breaker',
  'Dororo',
  'Hell’s Paradise',
  'Gachiakuta',
  'Mob Psycho 100',
  'My 100 Bucket List',
  'One Punch Man',
  'My Hero Academia',
  'Mashle: Magic and Muscles',
  '91 Days',
  'Gungrave',
  'Code Geass',
  'Pluto',
  'Parasyte',
  'Paranoia Agent',
  'The Promised Neverland',
  'Ranking of Kings',
  'Black Butler',
]

const thinkingItems = [
  'i learn by exploring things that interest me, even before i understand them.',
  'i research unfamiliar markets and industries.',
  'i reach out to people instead of only consuming content.',
  'i turn ideas into experiments.',
  'i challenge assumptions, including my own.',
  'i enjoy trying to disprove startup ideas rather than blindly validating them.',
  'i work with people who know things i don’t.',
  'i keep building even when a previous project fails.',
]

function LinkRow({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="chips" aria-label="Related links">
      {links.map((link) => (
        <a className="chip" key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
          <ArrowUpRight size={12} />
        </a>
      ))}
    </div>
  )
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className={reverse ? 'marquee marquee-rev' : 'marquee'} aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  )
}

function SpinBadge() {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" startOffset="0">
            always cooking · ir 77 · still cooking · 9 ·
          </textPath>
        </text>
      </svg>
      <strong>9</strong>
    </div>
  )
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const themeButton = useRef<HTMLButtonElement | null>(null)
  const [activeSection, setActiveSection] = useState('')
  const [activeChapter, setActiveChapter] = useState('01')
  const storyRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'))
    const chaptersEls = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    const targets = [...sections, ...chaptersEls]
    let observer: IntersectionObserver | null = null

    // rootMargin percentages resolve against viewport width, so derive the
    // observation band in pixels from the viewport height and rebuild on resize.
    const build = () => {
      observer?.disconnect()
      const vh = window.innerHeight
      const top = -Math.round(vh * 0.45)
      const bottom = -Math.round(vh * 0.5)
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const { spy, chapter } = (entry.target as HTMLElement).dataset
            if (spy) setActiveSection(spy)
            if (chapter) setActiveChapter(chapter)
          })
        },
        { rootMargin: `${top}px 0px ${bottom}px 0px`, threshold: 0 },
      )
      targets.forEach((el) => observer?.observe(el))
    }

    build()
    window.addEventListener('resize', build)
    return () => {
      window.removeEventListener('resize', build)
      observer?.disconnect()
    }
  }, [])

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const vh = window.innerHeight
    const pending: HTMLElement[] = []

    // Mark anything already on screen before hiding, so the first paint never flashes.
    document.documentElement.classList.add('reveal-on')
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh * 0.92) el.classList.add('is-in')
      else pending.push(el)
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -64px 0px', threshold: 0.08 },
    )
    pending.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <header className="site-header">
        <div className="progress" aria-hidden="true" />
        <a className="wordmark" href="#top" aria-label="ayush.cooking home">
          <span className="mark">A9</span>
          <span>
            ayush<span className="dot">.</span>cooking
          </span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={activeSection === href.slice(1) ? 'is-active' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            ref={themeButton}
            className="theme-toggle"
            type="button"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            onClick={() => toggleTheme(themeButton.current, dark, setDark)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="head-cta" href={externalLinks.short} target="_blank" rel="noreferrer">
            the short version
            <ArrowUpRight size={12} />
          </a>
        </div>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <div className="hero-topline">
            <span className="hero-kicker">
              the long version <span>/</span> ayush singh
            </span>
            <SpinBadge />
          </div>
          <h1 id="hero-title">
            <span>i&apos;m ayush.</span>
            <span>i&apos;m 17, and i&apos;m</span>
            <span>
              always <span className="accent">cooking</span> something.
            </span>
          </h1>
          <p className="hero-sub">
            i&apos;m a strategy generalist. startups, research, fundraising, technology, and the occasional
            attempt to understand what the hell i&apos;m doing.
          </p>
          <div className="hero-actions">
            <a className="button" href="#story">
              read the story
              <ArrowDown size={14} />
            </a>
            <a className="link-quiet" href={externalLinks.short} target="_blank" rel="noreferrer">
              the short version
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <aside className="panel" aria-label="Current status">
          <div className="panel-bar">
            <span>ASB9 // CURRENT BUILD</span>
            <span className="on">in progress</span>
          </div>
          <dl className="status-rows">
            <div className="status-row">
              <dt>status</dt>
              <dd>online</dd>
            </div>
            <div className="status-row">
              <dt>age</dt>
              <dd>17</dd>
            </div>
            <div className="status-row">
              <dt>grade</dt>
              <dd>12th</dd>
            </div>
            <div className="status-row">
              <dt>building</dt>
              <dd>THEOFF9 (stealth)</dd>
            </div>
            <div className="status-row">
              <dt>also</dt>
              <dd>ASB9 Club</dd>
            </div>
            <div className="status-row">
              <dt>studying</dt>
              <dd>quant research, markets</dd>
            </div>
            <div className="status-row">
              <dt>element</dt>
              <dd>Ir // 77 (iridium)</dd>
            </div>
            <div className="status-row">
              <dt>lucky no.</dt>
              <dd>9</dd>
            </div>
          </dl>
          <p className="status-note">not calling myself a polymath yet. but yh, on my way.</p>
        </aside>
      </section>

      <div className="shell">
        <div className="decals reveal" aria-label="A few constants">
          <div className="decal">
            <span className="decal-num">77</span>
            <span className="decal-sym">Ir</span>
            <span className="decal-meta">
              <strong>iridium</strong>
              atomic no. 77 // always cooking
            </span>
          </div>
          <div className="decal">
            <span className="decal-num">09</span>
            <span className="decal-sym">9</span>
            <span className="decal-meta">
              <strong>favourite number</strong>
              ninth time&apos;s the charm
            </span>
          </div>
          <div className="decal">
            <span className="decal-num">180°</span>
            <span className="decal-sym">°C</span>
            <span className="decal-meta">
              <strong>kitchen status</strong>
              preheated // never closed
            </span>
          </div>
        </div>
      </div>

      <Marquee
        items={['always cooking', 'ir 77', 'ninth time’s the charm', 'startups', 'research', 'the long version', 'still in progress']}
      />

      <section className="section" aria-labelledby="domain-title">
        <div className="shell">
          <div className="kitchen-grid reveal">
            <div>
              <span className="label">the kitchen</span>
              <p className="domain-word">
                ayush<em>.</em>cooking
              </p>
              <p className="domain-note">
                the domain was expensive. my kidneys are still safe, but i did spend my lifetime savings to buy
                it. so now i have to make it count, i guess.
              </p>
            </div>
            <div className="answer">
              <h2 className="display" id="domain-title">
                so before i start the story u hv a doubt right why the hell the domain is ayush.cooking
              </h2>
              <div style={{ marginTop: '22px' }}>
                <p>
                  well cuz i am always cooking sometimes food sometimes startup ideas sometimes reaserch
                  soemtimes exparimants
                </p>
                <p>different disciplines, same kitchen. this site is where i keep the receipts.</p>
                <p>menu changes weekly. fire stays at ir 77.</p>
              </div>
              <LinkRow
                links={[
                  { label: 'ASB9 Insights', href: externalLinks.insights },
                  { label: 'ihate.study', href: externalLinks.ihateStudy },
                  { label: 'THEOFF9', href: externalLinks.theoff9 },
                  { label: 'ASB9 Club', href: externalLinks.club },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="story" data-spy="story" ref={storyRef} aria-labelledby="story-title">
        <div className="shell">
          <div className="section-head reveal">
            <span className="label">the long version</span>
            <h2 className="display" id="story-title">
              the story so far.
            </h2>
            <p className="lede">
              not a perfectly linear career story. more like a trail of rabbit holes, half-built things,
              uncomfortable conversations, and a few things that actually worked.
            </p>
          </div>

          <div className="story-layout">
            <nav className="story-rail" aria-label="Story chapters">
              <span className="rail-label">contents</span>
              <ol>
                {chapters.map((chapter) => (
                  <li key={chapter.number}>
                    <a
                      href={`#chapter-${chapter.number}`}
                      className={activeChapter === chapter.number ? 'is-active' : undefined}
                    >
                      <span>{chapter.number}</span>
                      {chapter.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="chapters">
              {chapters.map((chapter) => (
                <article
                  className="chapter reveal"
                  id={`chapter-${chapter.number}`}
                  data-chapter={chapter.number}
                  key={chapter.number}
                >
                  <div className="chapter-meta">
                    <span>chapter {chapter.number}</span>
                    <span className="rule" />
                  </div>
                  <h3>{chapter.title}</h3>
                  {chapter.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  {chapter.note && <p className="margin-note">{chapter.note}</p>}

                  {chapter.number === '02' && (
                    <LinkRow links={[{ label: 'ASB9 Insights', href: externalLinks.insights }]} />
                  )}

                  {chapter.number === '07' && (
                    <>
                      <LinkRow links={[{ label: 'visit the idea graveyard', href: externalLinks.graveyard }]} />
                      <p className="margin-note">
                        i hate studying, so naturally i ended up buying{' '}
                        <a href={externalLinks.ihateStudy} target="_blank" rel="noreferrer">
                          ihate.study
                        </a>
                        .
                      </p>
                    </>
                  )}

                  {chapter.number === '08' && (
                    <blockquote className="quote">
                      <p>“{testimonial.quote}”</p>
                      <cite>
                        {testimonial.person}, {testimonial.role}
                      </cite>
                    </blockquote>
                  )}

                  {chapter.number === '09' && (
                    <p className="invite">
                      if you&apos;re building something and want someone to challenge it instead of blindly
                      validating it, drop me a dm. unless you&apos;re scared of course.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="projects" data-spy="projects" aria-labelledby="projects-title">
        <div className="shell">
          <div className="section-head reveal">
            <span className="label">the archive</span>
            <h2 className="display" id="projects-title">
              things i&apos;ve cooked.
            </h2>
            <p className="lede">
              some are alive. some are not. some are still sitting on the counter while i figure out what they
              are.
            </p>
          </div>

          <div className="work-grid">
            {projects.map((project, index) => {
              const [name, status, description, href] = project as readonly [string, string, string, string?]
              return (
                <article className="work-card reveal" key={name}>
                  <div className="work-top">
                    <span className="work-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className={`status-tag status-${status}`}>{status}</span>
                  </div>
                  <h3>
                    {href ? (
                      <a className="work-link" href={href} target="_blank" rel="noreferrer">
                        {name}
                        <ArrowUpRight size={15} />
                      </a>
                    ) : (
                      name
                    )}
                  </h3>
                  <p>{description}</p>
                </article>
              )
            })}
          </div>

          <LinkRow
            links={[
              { label: 'THEOFF9', href: externalLinks.theoff9 },
              { label: 'ASB9 Club', href: externalLinks.club },
            ]}
          />
        </div>
      </section>

      <section className="section" id="thinking" data-spy="thinking" aria-labelledby="thinking-title">
        <div className="shell">
          <div className="section-head reveal">
            <span className="label">notes from the counter</span>
            <h2 className="display" id="thinking-title">
              how i think. <span style={{ color: 'var(--muted)' }}>(or at least how i seem to work)</span>
            </h2>
          </div>

          <div className="think-grid">
            {thinkingItems.map((item, index) => (
              <div className="think-item reveal" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="anime-title">
        <div className="shell">
          <div className="anime-head reveal">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <span className="label">off the clock // the watchlist</span>
              <h2 className="display" id="anime-title">
                things i&apos;ve watched instead of doing homework.
              </h2>
              <p className="lede">
                i keep a running ledger of every anime i finish. the list below is the short version.
              </p>
            </div>
            <div className="anime-count">
              <strong>100+</strong>
              <span>finished // still counting</span>
            </div>
          </div>
          <div className="anime-wall reveal">
            {animeWatched.map((title, i) => (
              <span key={title} style={{ ['--i' as string]: i }}>
                {title}
              </span>
            ))}
            <span className="anime-more">+ 70 more</span>
          </div>
        </div>
      </section>

      <section className="section" id="now" data-spy="now" aria-labelledby="now-title">
        <div className="shell">
          <div className="now-panel reveal">
            <div>
              <span className="label">open chapter</span>
              <h2 id="now-title">the unfinished part.</h2>
              <p>
                THEOFF9 is in stealth. ASB9 Club is being built. i&apos;m exploring quant research, technology,
                financial markets, startups, and whatever else captures my attention.
              </p>
              <p>
                i&apos;m still in school and still figuring things out. which is probably why this page keeps
                changing.
              </p>
              <LinkRow
                links={[
                  { label: 'THEOFF9', href: externalLinks.theoff9 },
                  { label: 'ASB9 Club', href: externalLinks.club },
                ]}
              />
            </div>
            <div className="stamp">
              still cooking
              <strong>{formatDateStamp(new Date())}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="The other site">
        <div className="shell">
          <div className="bridge reveal">
            <a href="#top">
              <span className="here">you are here</span>
              <span className="site">
                ayush.cooking <ArrowUpRight size={13} />
              </span>
              <span className="desc">the long version. the story, the archive, the notes.</span>
            </a>
            <a href={externalLinks.short} target="_blank" rel="noreferrer">
              <span className="here" style={{ color: 'var(--muted)' }}>
                the other half
              </span>
              <span className="site">
                ayushasb9.vip <ArrowUpRight size={13} />
              </span>
              <span className="desc">
                the short version. my first site and my first piece of the internet, still standing.
              </span>
            </a>
          </div>
        </div>
      </section>

      <Marquee
        reverse
        items={['ir 77', '9', 'always cooking', 'keep the receipts', 'the kitchen never closes']}
      />

      <footer className="footer" id="contact" data-spy="contact">
        <div className="shell">
          <div className="footer-top">
            <div>
              <span className="label">leave a note</span>
              <h2>
                want to challenge an idea together?
              </h2>
            </div>
            <a className="button" href="mailto:ayushsingh160909@gmail.com">
              email me
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="footer-links">
            <div>
              <h3>contact</h3>
              <ul>
                <li>
                  <a href="mailto:ayushsingh160909@gmail.com">
                    email <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/ayushasb9" target="_blank" rel="me noreferrer">
                    linkedin <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href="https://x.com/Ayushasb9" target="_blank" rel="me noreferrer">
                    x <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/ayush-ASB9" target="_blank" rel="me noreferrer">
                    github <ExternalLink size={11} />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>projects</h3>
              <ul>
                <li>
                  <a href={externalLinks.theoff9} target="_blank" rel="noreferrer">
                    THEOFF9 <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href={externalLinks.club} target="_blank" rel="noreferrer">
                    ASB9 Club <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href={externalLinks.ihateStudy} target="_blank" rel="noreferrer">
                    ihate.study <ExternalLink size={11} />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>writing</h3>
              <ul>
                <li>
                  <a href={externalLinks.insights} target="_blank" rel="noreferrer">
                    ASB9 Insights <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href={externalLinks.graveyard} target="_blank" rel="noreferrer">
                    graveyard <ExternalLink size={11} />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3>elsewhere</h3>
              <ul>
                <li>
                  <a href={externalLinks.short} target="_blank" rel="noreferrer">
                    ayushasb9.vip <ExternalLink size={11} />
                  </a>
                </li>
                <li>
                  <a href="#top">back to top</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <a className="wordmark" href="#top">
              <span className="mark">A9</span>
              <span>
                ayush<span className="dot">.</span>cooking
              </span>
            </a>
            <span>© 2026 / Ir 77 · 9 · still cooking</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
