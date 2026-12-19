import { ArrowUpRight, Award, BookOpen, Clapperboard, Globe, Star, TrendingUp } from 'lucide-react'

const externalLinks = {
  x: 'https://x.com/Ayushasb9',
  linkedin: 'https://www.linkedin.com/in/ayushasb9/',
  github: 'https://github.com/ayush-ASB9',
  portfolio: 'https://www.ayushasb9.vip',
  insights: 'https://asb9insights.substack.com',
  theoff9: 'https://www.theoff9.xyz',
  ledgervoid: 'https://ledgervoid.vercel.app',
  xorvai: 'https://xorvai.vercel.app',
}

const skills = [
  'reading pitch decks',
  'investor research',
  'fundraising story',
  'market sizing',
  'GTM research',
  'consumer research',
  'breaking startup ideas',
  'anime & IP rabbit holes',
  'writing on substack',
  'decks that make sense',
  'AI-assisted research',
  'poking at code until it works',
  'a little JavaScript',
  'HTML/CSS',
  'shell (self-taught)',
]

const projects = [
  {
    name: 'ASB9 Insights',
    href: externalLinks.insights,
    desc: 'decks + writing on the machinery under anime, sports, media and business.',
  },
  {
    name: 'The Jailer Archive',
    href: 'https://jailer-archive.dino.icu',
    desc: 'movie reviews, for when you need one before deciding what to watch.',
  },
  {
    name: 'ASB9 Club',
    href: 'https://www.asb9.club',
    desc: 'a free four-week cohort for nine young builders.',
  },
  {
    name: 'startup idea graveyard',
    href: 'https://www.ayushasb9.vip/graveyard.html',
    desc: '15+ startup ideas we killed on purpose. receipts included.',
  },
  {
    name: 'THEOFF9',
    href: externalLinks.theoff9,
    desc: 'stealth. consumer products, some research on the side.',
  },
  {
    name: 'LedgerVoid',
    href: externalLinks.ledgervoid,
    desc: 'turns an annual report into a plain-English financial summary.',
  },
  {
    name: 'XorvAI',
    href: externalLinks.xorvai,
    desc: 'a search engine that attacks a startup thesis.',
  },
  {
    name: 'Hidden Layer Ventures',
    desc: 'the first team. the first deal went sideways and it dissolved.',
  },
  {
    name: 'Ezoraise',
    desc: 'the first real company attempt. shut down after a brutal reality check.',
  },
]

const receipts = [
  'started ASB9 Insights at 16 with decks on LinkedIn and writing on Substack',
  'wrote my first investment memo, got cut out of the deal, kept going',
  'helped 7+ founders across 5 countries with decks and fundraising (pro bono)',
  '11th-grade me did two Forage sims: Goldman Sachs risk and private equity M&A',
  'killed 15+ startup ideas with my cofounder, one obituary at a time',
  'recommended by Tanush Chintala, founder of Kairos Health (YC F26)',
  'tested seven trading rules over 12,080 trades. net negative after costs. kept the receipt.',
]

const chapters = [
  {
    title: 'before i knew what i was doing',
    stage: 'age 15',
    points: [
      'youtube rabbit holes into VCs, hedge funds and private equity.',
      'tried learning CFA and quant from lectures at 15.',
      'then discovered Formula 1, and it was pretty damn cool.',
    ],
  },
  {
    title: 'ASB9 Insights and the first rabbit holes',
    stage: '16',
    points: [
      'decks on LinkedIn, writing on Substack.',
      'went down the transmedia rabbit hole in anime and sports.',
      'wanted to understand the machinery underneath the stories.',
    ],
  },
  {
    title: 'my first investment memo',
    stage: 'end of 11th',
    points: [
      'found a startup, researched funds, wrote the memo myself.',
      'got cut out of the deal. except that wasn\'t the end.',
    ],
  },
  {
    title: 'Hidden Layer Ventures, then Ezoraise',
    stage: '11th → 12th',
    points: [
      'built a team with AI and LinkedIn. it fell apart.',
      'then Ezoraise. cried after the Impactful Pitch meeting. shut it down.',
    ],
  },
  {
    title: 'seven founders, five countries, a lot of unpaid work',
    stage: '12th grade',
    points: [
      '10+ pitch deck reviews, investor research, fundraising strategy.',
      'all pro bono. learned how fundraising actually works.',
    ],
  },
  {
    title: 'a technical cofounder and 15 ideas',
    stage: 'Hack Club',
    points: [
      'joined Hack Club to find a technical cofounder. found one.',
      'explored 15+ startup ideas together. most went to the graveyard.',
    ],
  },
  {
    title: 'looking for work and trying more things',
    stage: 'almost 17',
    points: [
      'reached out to a lot of Y Combinator founders.',
      'on my 17th birthday, Tanush Chintala replied.',
      'now teaching myself technology and still cooking.',
    ],
  },
]

const animePicks = [
  'Monster',
  'One Piece',
  'Kaiji',
  'Pluto',
  'Mob Psycho 100',
  'Vinland Saga',
  'Paranoia Agent',
  'Code Geass',
]

const numbers = [
  ['17', 'years old, 12th grade commerce'],
  ['100+', 'anime finished, still counting'],
  ['15+', 'startup ideas killed on purpose'],
  ['7', 'founders helped across 5 countries'],
  ['Ir 77', 'the kitchen never closes'],
  ['9', 'favourite number'],
]

function GithubLogo({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedinLogo({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function XLogo({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

type OrbitNode = {
  label: string
  href: string
  pos: string
  icon: React.ReactNode
  external?: boolean
}

const orbitNodes: OrbitNode[] = [
  { label: 'X', href: externalLinks.x, pos: 'x', icon: <XLogo />, external: true },
  { label: 'Story', href: '#story', pos: 'resume', icon: <BookOpen size={17} /> },
  { label: 'Portfolio', href: externalLinks.portfolio, pos: 'portfolio', icon: <Globe size={17} />, external: true },
  { label: 'LinkedIn', href: externalLinks.linkedin, pos: 'linkedin', icon: <LinkedinLogo />, external: true },
  { label: 'GitHub', href: externalLinks.github, pos: 'github', icon: <GithubLogo />, external: true },
]

const starDots = [
  { top: '12%', left: '34%' },
  { top: '22%', left: '62%' },
  { top: '38%', left: '8%' },
  { top: '44%', left: '92%' },
  { top: '66%', left: '30%' },
  { top: '74%', left: '70%' },
  { top: '88%', left: '22%' },
  { top: '18%', left: '78%' },
  { top: '54%', left: '46%' },
  { top: '82%', left: '58%' },
]

export function ConstellationLanding() {
  return (
    <section className="landing" id="top" aria-label="Overview">
      <h1 className="sr-only">Ayush Singh (ASB9) — always cooking something</h1>
      <div className="ld-stars" aria-hidden="true">
        {starDots.map((dot, i) => (
          <span key={i} style={{ top: dot.top, left: dot.left }} />
        ))}
      </div>

      <div className="ld-grid">
        <div className="ld-col ld-left">
          <section className="ld-panel ld-looking">
            <p className="ld-label">looking for</p>
            <a className="ld-pill" href="#contact">
              Founder&apos;s Office
              <ArrowUpRight size={12} />
            </a>
            <p className="ld-micro">open to conversations</p>
          </section>

          <section className="ld-panel">
            <p className="ld-label">interests</p>
            <div className="ld-tags">
              <span className="ld-tag">startups</span>
              <span className="ld-tag">research</span>
              <span className="ld-tag">AI</span>
              <span className="ld-tag">anime</span>
              <span className="ld-tag">F1</span>
              <span className="ld-tag">transmedia</span>
              <span className="ld-tag">movies</span>
            </div>
          </section>

          <section className="ld-panel ld-achievements">
            <p className="ld-label">receipts</p>
            <ul>
              {receipts.map((item, i) => (
                <li key={item}>
                  {(i === 0 || i === 1 || i === 4 || i === 5 || i === 6) && <Star size={13} />}
                  {i === 2 && <TrendingUp size={13} />}
                  {i === 3 && <Award size={13} />}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="ld-col ld-center">
          <section className="ld-panel ld-skills">
            <p className="ld-label">things i actually do</p>
            <div className="ld-tags ld-tags-skills">
              {skills.map((skill) => (
                <span className="ld-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <div className="ld-orbit">
            <svg className="ld-lines" viewBox="0 0 400 360" aria-hidden="true">
              <circle cx="200" cy="187" r="78" />
              <circle cx="200" cy="187" r="132" />
              <line x1="200" y1="187" x2="88" y2="58" />
              <line x1="200" y1="187" x2="304" y2="50" />
              <line x1="200" y1="187" x2="44" y2="187" />
              <line x1="200" y1="187" x2="344" y2="180" />
              <line x1="200" y1="187" x2="196" y2="317" />
              <path d="M20 292 Q 190 340 380 250" className="ld-arc" />
            </svg>

            <div className="ld-avatar">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/avatar.jpg" alt="Ayush Singh" width={112} height={112} />
            </div>

            {orbitNodes.map((node) => (
              <a
                key={node.label}
                className={`ld-node ld-node-${node.pos}`}
                href={node.href}
                {...(node.external ? { target: '_blank', rel: 'me noreferrer' } : {})}
              >
                <span className="ld-node-icon">{node.icon}</span>
                <span className="ld-node-label">{node.label}</span>
              </a>
            ))}
          </div>

          <section className="ld-panel ld-about">
            <p className="ld-label">about</p>
            <p>
              i&apos;m <strong>ayush</strong>, 17, from a tiny village in haryana. i like figuring out
              how stories, IP and businesses actually work underneath. i&apos;m not a programmer,
              i&apos;m not going to pretend i am. i just really like figuring shit out. i started with
              finance rabbit holes, made decks as ASB9 Insights, got cut out of my first deal, killed
              my first company, helped a few founders, and now i&apos;m always cooking something. the
              long version is right below.
            </p>
          </section>
        </div>

        <div className="ld-col ld-right">
          <section className="ld-panel">
            <p className="ld-label">things i&apos;ve cooked</p>
            <ul className="ld-projects">
              {projects.map((project) => (
                <li key={project.name}>
                  {project.href ? (
                    <a
                      className="ld-project-name"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.name}
                      <ArrowUpRight size={12} />
                    </a>
                  ) : (
                    <span className="ld-project-name">{project.name}</span>
                  )}
                  <p>{project.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="ld-panel ld-offclock">
            <p className="ld-label">off the clock</p>
            <ul className="ld-offclock-list">
              <li>
                <a
                  className="ld-project-name"
                  href="https://jailer-archive.dino.icu"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Clapperboard size={13} />
                  The Jailer Archive
                  <ArrowUpRight size={12} />
                </a>
                <p>movie reviews, for when you need one before deciding what to watch.</p>
              </li>
              <li>
                <div className="ld-job-head">
                  <span className="ld-job-role">anime ledger</span>
                  <span className="ld-job-dates">100+ finished // still counting</span>
                </div>
                <div className="ld-tags ld-tags-anime">
                  {animePicks.map((title) => (
                    <span className="ld-tag" key={title}>
                      {title}
                    </span>
                  ))}
                  <span className="ld-tag ld-tag-more">+ 90 more</span>
                </div>
              </li>
            </ul>
          </section>

          <section className="ld-panel" id="experience">
            <p className="ld-label">the road so far</p>
            <ul className="ld-experience">
              {chapters.map((chapter) => (
                <li key={chapter.title}>
                  <div className="ld-job-head">
                    <span className="ld-job-role">{chapter.title}</span>
                    <span className="ld-job-dates">{chapter.stage}</span>
                  </div>
                  <ul className="ld-job-points">
                    {chapter.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="ld-panel">
            <p className="ld-label">by the numbers</p>
            <ul className="ld-numbers">
              {numbers.map(([value, label]) => (
                <li key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
