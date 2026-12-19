// Theme switching for ayush.cooking.
// A canvas "ink wash" spreads out from the toggle button: a wobbling boundary
// grows across the page, inverting the paper behind it, while thin tendrils
// crawl ahead of the edge like something alive. Clicking again pulls it back.

const root = () => document.documentElement
const TAU = Math.PI * 2
const { min, max, hypot, sin, cos, PI } = Math

const clamp = (u: number) => max(0, min(1, u))
const smooth = (u: number) => {
  const s = clamp(u)
  return s * s * (3 - 2 * s)
}

export function applyTheme(dark: boolean) {
  const el = root()
  el.classList.add('theme-instant')
  el.dataset.theme = dark ? 'dark' : 'light'
  el.style.colorScheme = dark ? 'dark' : 'light'
  try {
    localStorage.setItem('ayush-theme', dark ? 'dark' : 'light')
  } catch {
    /* storage blocked */
  }
  void el.offsetWidth
  el.classList.remove('theme-instant')
}

type Strand = { x: number; y: number; r: number; nx?: number; ny?: number; light?: number }

function ribbon(ctx: CanvasRenderingContext2D, points: Strand[], color: string, offset: number, width: number | ((p: Strand) => number)) {
  if (points.length < 2) return
  const path = new Path2D()
  const count = points.length
  for (const side of [1, -1]) {
    for (let j = 0; j <= count; j++) {
      const i = side === 1 ? min(j, count - 1) : count - 1 - min(j, count - 1)
      const p = points[i]
      const half = typeof width === 'number' ? width : width(p)
      const d = p.r * (offset + side * half)
      path.lineTo(p.x + (p.nx ?? 0) * d, p.y + (p.ny ?? 0) * d)
    }
  }
  ctx.fillStyle = color
  ctx.fill(path)
}

function coat(ctx: CanvasRenderingContext2D, points: Strand[]) {
  // smooth the spine a little before computing normals
  for (let pass = 0; pass < 2; pass++) {
    let prev = points[0]
    for (let i = 1; i < points.length - 1; i++) {
      const p = points[i]
      const next = points[i + 1]
      const x = (prev.x + 2 * p.x + next.x) / 4
      const y = (prev.y + 2 * p.y + next.y) / 4
      prev = p
      points[i] = { ...p, x, y }
    }
  }
  for (let i = 0; i < points.length; i++) {
    const p = points[i]
    const prev = points[i - 1] || p
    const next = points[i + 1] || p
    const dx = next.x - prev.x
    const dy = next.y - prev.y
    const len = hypot(dx, dy) || 1
    p.nx = -dy / len
    p.ny = dx / len
    const facing = 0.55 * p.nx + 0.83 * p.ny
    p.light = smooth(0.57 + 0.48 * facing)
  }
  ribbon(ctx, points, 'rgba(0,0,0,0.18)', 0, 1.25)
  ribbon(ctx, points, '#06080c', 0, 1)
  ribbon(ctx, points, '#141922', -0.32, (p) => 0.26 * (p.light ?? 0))
  ribbon(ctx, points, '#2c3646', -0.48, (p) => 0.12 * (p.light ?? 0))
  ribbon(ctx, points, '#7c8ea6', -0.54, (p) => 0.04 * (p.light ?? 0))
  ribbon(ctx, points, '#1b222d', 0.68, (p) => 0.12 * (1 - 0.8 * (p.light ?? 0)))
}

function makeRenderer(canvas: HTMLCanvasElement, wash: HTMLCanvasElement, x: number, y: number, mobile: boolean) {
  const w = root().clientWidth
  const h = root().clientHeight
  if (!w || !h) return null
  const far = hypot(max(x, w - x), max(y, h - y))
  const scale = min(mobile ? min(w, h) / 530 : 1.55, far / 1110)
  const dpr = min(1.25, window.devicePixelRatio || 1, Math.sqrt((mobile ? 540000 : 1250000) / (w * h)))
  canvas.width = wash.width = Math.ceil(w * dpr)
  canvas.height = wash.height = Math.ceil(h * dpr)
  const c = canvas.getContext('2d')
  const wc = wash.getContext('2d')
  if (!c || !wc) return null
  c.scale(canvas.width / w, canvas.height / h)
  wc.scale(wash.width / w, wash.height / h)

  const count = mobile ? 34 : 52
  const arms = Array.from({ length: count }, (_, i) => {
    const angle = TAU * (i + 0.31 * sin(i * 31)) / count
    const seed = 3.71 * i
    return {
      angle,
      seed,
      dx: cos(angle),
      dy: sin(angle),
      length: 150 + 78 * sin(8.6 * i) + 44 * cos(i * 17),
      size: 19 + 7 * cos(i * 5.6) + 5 * sin(i * 7.8),
      speed: 17 + 4 * sin(i * 7),
      side: i % 2 ? 1 : -1,
    }
  })
  const segments = mobile ? 150 : 340
  const trunkSteps = mobile ? 24 : 44
  const forkSteps = mobile ? 12 : 20
  const rootSteps = mobile ? 6 : 11
  const angles = Array.from({ length: segments }, (_, i) => {
    const a = (i * TAU) / segments
    return { a, dx: cos(a), dy: sin(a) }
  })

  return (t: number) => {
    c.clearRect(0, 0, w, h)
    wc.clearRect(0, 0, w, h)
    const pulse = sin(PI * t)
    const strength = scale * smooth(t * 3.8) * smooth((1 - t) * 4.4)
    const radius = (far + 8) * (0.62 * t + 0.38 * smooth(t))
    const wave = t * 7.5

    const boundary = (a: number) => {
      const folds =
        44 * sin(5 * a + wave * 0.4) +
        33 * cos(9 * a - wave * 0.36) +
        20 * sin(16 * a + wave * 0.7) +
        8 * cos(29 * a - wave) +
        4 * sin(43 * a + wave)
      return radius + folds * strength
    }

    // the inverted paper behind the advancing edge
    const blob = new Path2D()
    for (const { a, dx, dy } of angles) {
      const r = boundary(a)
      blob.lineTo(x + dx * r, y + dy * r)
    }
    blob.closePath()
    wc.fillStyle = '#f5f5f5'
    wc.fill(blob)

    if (strength < 0.01) return

    // dark rim along the boundary, then the strands on top
    c.save()
    c.globalAlpha = min(1, strength * 1.2)
    const rimWidth = strength * (16 + 5 * sin(wave * 1.3))
    c.strokeStyle = '#080b11'
    c.lineWidth = rimWidth
    c.lineJoin = 'round'
    c.stroke(blob)
    c.strokeStyle = '#161d29'
    c.lineWidth = rimWidth * 0.45
    c.stroke(blob)
    c.restore()

    for (const { angle, seed, dx, dy, length, size, speed, side } of arms) {
      const base = boundary(angle)
      const bx = x + dx * base
      const by = y + dy * base
      if (bx < -100 * scale || bx > w + 100 * scale || by < -100 * scale || by > h + 100 * scale) continue
      const cycle = t * speed + seed
      const grip = smooth(0.5 + 0.5 * sin(cycle))
      const pull = 0.88 + 0.34 * smooth(0.45 + 0.65 * sin(cycle - 1))
      const reach = strength * (length * (0.72 + 0.34 * grip) + 14 * sin(cycle * 0.63)) * pull
      const thickness = (size * strength * (0.94 - 0.24 * grip)) / Math.sqrt(pull)
      const bend = 0.55 + 0.45 * pulse

      const trail = (distance: number) => {
        const k = distance / scale
        return (
          (24 * sin(k * 0.025 + seed) + 10 * cos(k * 0.049 + seed * 3) + 22 * sin(k * 0.014 - seed)) *
          strength *
          bend
        )
      }
      const start = trail(base)
      const center = (u: number) => {
        const distance = base + reach * u
        const offset =
          trail(distance) -
          start * (1 - smooth(u * 1.4)) +
          strength * u * (10 * sin(cycle - 5 * u) + 18 * side * cos(cycle * 0.52 - 6 * u))
        return { x: x + dx * distance - dy * offset, y: y + dy * distance + dx * offset }
      }

      const points: Strand[] = []
      for (let i = rootSteps; i > 0; i--) {
        const v = i / rootSteps
        const distance = base - 56 * strength * v
        const offset = (trail(distance) - start) * 0.56
        points.push({
          x: x + distance * dx - offset * dy,
          y: y + distance * dy + offset * dx,
          r: thickness * (1 - smooth(v)),
        })
      }
      for (let i = 0; i <= trunkSteps; i++) {
        const u = i / trunkSteps
        const taper = 0.72 * (1 - u) ** 2 + 0.28 * (1 - u) + 0.08
        const bulge = 0.15 * sin(seed + u * 9) + 0.09 * cos(u * 15)
        const tip = 0.13 * grip * smooth((u - 0.82) * 9)
        const r = thickness * (taper * (1 + bulge) + tip) * Math.sqrt(clamp((1 - u) * 18))
        points.push({ ...center(u), r })
      }
      const forkStart = center(0.32)
      const fork: Strand[] = []
      for (let i = 0; i <= forkSteps; i++) {
        const u = i / forkSteps
        const p = center(0.26 + u * 0.52)
        const spread = side * strength * u * (46 + 22 * sin(seed + 4 * u) + 12 * sin(seed - u * 9))
        fork.push({
          x: forkStart.x + (p.x - forkStart.x) - dy * spread,
          y: forkStart.y + (p.y - forkStart.y) + dx * spread,
          r: thickness * 0.24 * (1 - u) ** 1.25,
        })
      }
      coat(c, fork)
      coat(c, points)
    }
  }
}

type RunState = { dark: boolean; finish: () => void; resetTimeout: () => void }
let running: RunState | null = null
let graphicsLost = false
if (typeof document !== 'undefined') {
  for (const event of ['contextlost', 'webglcontextlost']) {
    document.addEventListener(event, () => {
      graphicsLost = true
      running?.finish()
    }, true)
  }
}

export function toggleTheme(
  button: HTMLElement | null,
  currentDark: boolean,
  onChange: (dark: boolean) => void,
) {
  const el = root()
  const dark = running ? !running.dark : !currentDark
  try {
    localStorage.setItem('ayush-theme', dark ? 'dark' : 'light')
  } catch {
    /* storage blocked */
  }
  const commit = (value: boolean) => {
    applyTheme(value)
    onChange(value)
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (running) {
    running.dark = dark
    running.resetTimeout()
    return
  }
  if (!button || reduced.matches || document.hidden || graphicsLost || !window.Path2D) {
    commit(dark)
    return
  }

  const events = new AbortController()
  const { signal } = events
  const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  const duration = mobile ? (dark ? 1250 : 1100) : dark ? 1720 : 1560
  const rect = button.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2

  const wash = document.createElement('canvas')
  const ink = document.createElement('canvas')
  wash.className = 'theme-wash'
  ink.className = 'theme-ink'
  for (const layer of [wash, ink]) {
    layer.setAttribute('aria-hidden', 'true')
    layer.style.width = `${el.clientWidth}px`
    layer.style.height = `${el.clientHeight}px`
  }

  let frame = 0
  let timeout = 0
  const state: RunState = {
    dark,
    finish: () => finish(),
    resetTimeout: () => {
      window.clearTimeout(timeout)
      timeout = window.setTimeout(() => finish(), duration + 1000)
    },
  }

  function finish() {
    if (running !== state) return
    running = null
    events.abort()
    window.clearTimeout(timeout)
    cancelAnimationFrame(frame)
    wash.remove()
    ink.remove()
    wash.width = ink.width = 0
    el.classList.remove('switching-theme')
    if (state.dark !== (el.dataset.theme === 'dark')) commit(state.dark)
  }

  try {
    running = state
    el.classList.add('switching-theme')
    const render = makeRenderer(ink, wash, x, y, mobile)
    if (!render) return finish()
    document.body.append(wash, ink)
    for (const event of ['resize', 'scroll', 'pagehide']) {
      window.addEventListener(event, finish, { signal, passive: true })
    }
    document.addEventListener('visibilitychange', finish, { signal })
    reduced.addEventListener('change', finish, { signal })
    window.addEventListener(
      'storage',
      (event) => {
        if (event.key === 'ayush-theme' || event.key === null) {
          state.dark = event.newValue === 'dark'
          finish()
        }
      },
      { signal },
    )
    let previous = performance.now()
    let progress = dark ? 0 : 1
    const paint = (now: number) => {
      if (running !== state) return
      const elapsed = now - previous
      if (elapsed > 300) return finish()
      if (elapsed >= 15) {
        previous = now
        progress = clamp(progress + (state.dark ? elapsed : -elapsed) / duration)
        if (progress <= 0 || progress >= 1) return finish()
        render(progress)
      }
      frame = requestAnimationFrame(paint)
    }
    state.resetTimeout()
    frame = requestAnimationFrame(paint)
  } catch {
    graphicsLost = true
    finish()
  }
}
