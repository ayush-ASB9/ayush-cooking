import { ArrowUpRight, Award, FileText, Globe, Star, TrendingUp } from 'lucide-react'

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
  'Fundraising advisory',
  'Investor research',
  'Pitch deck review',
  'Market research',
  'Market sizing',
  'GTM strategy',
  'Consumer research',
  'Cohort and funnel reading',
  'Retention loops',
  'Lifecycle copy',
  'AI-assisted research',
  'Typography',
  'JavaScript',
  'HTML/CSS',
  'Shell',
]

const projects = [
  {
    name: 'Bata study',
    desc: 'study timer where sessions are on a public wall',
  },
  {
    name: 'THEOFF9',
    href: externalLinks.theoff9,
    desc: 'stealth. consumer products, some research on the side.',
  },
  {
    name: 'LedgerVoid',
    href: externalLinks.ledgervoid,
    desc: 'turns an annual report into a financial summary (paper view, sample pending)',
  },
  {
    name: 'XorvAI',
    href: externalLinks.xorvai,
    desc: 'search engine that attacks a startup thesis (report format in progress)',
  },
  {
    name: 'Vini Select',
    desc: 'exam-practice workspace built for repeat sittings',
  },
]

const achievements = [
  'Goldman Sachs Risk Job Simulation (Forage)',
  'Goldman Sachs Equity M&A Job Simulation (Forage)',
  'Published seven trading rules tested over 12,080 trades, net negative after costs',
  'Recommended by Tanush Chintala, founder of Kairos Health (YC F26)',
]

const experience = [
  {
    role: 'Founder',
    org: 'THEOFF9',
    dates: 'Aug 2026 – Present',
    points: ['Builds and ships consumer products, including Vini Select.'],
  },
  {
    role: 'Fundraising & M&A Advisor',
    org: 'Independent',
    dates: 'Jun 2026 – Present',
    points: [
      'Helped 7+ founders across 5 countries with fundraising strategy.',
      'Reviewed 10+ pitch decks, pre and post raise.',
    ],
  },
  {
    role: 'Project Trainee',
    org: 'Sierra Economic Research',
    dates: '2026',
    points: ['Research trainee alongside independent advisory work.'],
  },
  {
    role: 'GTM Research',
    org: 'Kairos Health (YC F26)',
    dates: 'Mar 2026 – May 2026',
    points: ['Researched US dental practices and GTM strategy for the founder.'],
  },
  {
    role: 'Founder & Lead Analyst',
    org: 'ASB9 Insights',
    dates: 'Jun 2026 – Present',
    points: ['Independent research publication on business models and IP across AI, media, sports and gaming.'],
  },
]

const education = [
  {
    school: 'Aisha Vidhyapeeth Sr. Sec. School',
    detail: 'Class XII, Commerce',
    dates: '2025 – 2027',
    note: 'still in school',
  },
  {
    school: 'Kaka Mandir Public School',
    detail: 'Class X (84.4%)',
    dates: '2023 – 2025',
    note: 'studied in',
  },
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
  { label: 'Resume', href: '#experience', pos: 'resume', icon: <FileText size={17} /> },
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
              <span className="ld-tag">Startups</span>
              <span className="ld-tag">Research</span>
              <span className="ld-tag">AI</span>
            </div>
          </section>

          <section className="ld-panel ld-achievements">
            <p className="ld-label">achievements</p>
            <ul>
              {achievements.map((item, i) => (
                <li key={item}>
                  {i === 0 && <Award size={13} />}
                  {i === 1 && <TrendingUp size={13} />}
                  {i === 2 && <Star size={13} />}
                  {i === 3 && <Star size={13} />}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="ld-col ld-center">
          <section className="ld-panel ld-skills">
            <p className="ld-label">skills</p>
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
              <strong>Ayush Singh</strong> is a 17-year-old builder from Faridabad who builds consumer
              products and then measures them. He is strongest in fundraising advisory and investor
              research, having helped 7+ founders across 5 countries. LedgerVoid and XorvAI are his
              latest experiments, and the long version of the story lives right below.
            </p>
          </section>
        </div>

        <div className="ld-col ld-right">
          <section className="ld-panel">
            <p className="ld-label">projects</p>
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

          <section className="ld-panel" id="experience">
            <p className="ld-label">experience</p>
            <ul className="ld-experience">
              {experience.map((job) => (
                <li key={`${job.role}-${job.org}`}>
                  <div className="ld-job-head">
                    <span className="ld-job-role">{job.role}</span>
                    <span className="ld-job-org">{job.org}</span>
                    <span className="ld-job-dates">{job.dates}</span>
                  </div>
                  <ul className="ld-job-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section className="ld-panel">
            <p className="ld-label">education</p>
            <ul className="ld-edu">
              {education.map((school) => (
                <li key={school.school}>
                  <div className="ld-job-head">
                    <span className="ld-edu-school">{school.school}</span>
                    <span className="ld-job-dates">{school.dates}</span>
                  </div>
                  <div className="ld-job-head">
                    <span className="ld-edu-detail">{school.detail}</span>
                    <span className="ld-job-dates">{school.note}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
