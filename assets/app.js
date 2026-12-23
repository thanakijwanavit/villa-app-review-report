import R from './reviews.js'
import { text, country, tongue, problems } from './text.js'

// ---------- the 82 and what they add up to ----------
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)]
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const count = f => R.filter(f).length
const by = Object.fromEntries([...problems, 'happy', 'other'].map(p => [p, R.flatMap((r, i) => r.p === p ? [i] : [])]))
const again = p => problems.includes(p) && by[p].some(i => R[i].d > '2026')          // named again in 2026
const n = {
  all: R.length, rated: count(r => r.s), low: count(r => r.s === 1 || r.s === 2), one: count(r => r.s === 1), play: count(r => !r.c), playAll: 389,
  abroad: count(r => r.c && r.c !== 'TH'), countries: new Set(R.map(r => r.c).filter(Boolean)).size, happy: by.happy.length, other: by.other.length,
  six: problems.reduce((a, p) => a + by[p].length, 0), login: by.login.length, fixed: count(r => r.f.includes('f')), fixedOpen: count(r => r.f.includes('f') && again(r.p))
}
n.hidden = n.playAll - n.play; n.hurt = n.all - n.happy
const best3 = [...problems].sort((a, b) => by[b].length - by[a].length).slice(0, 3), sum = list => list.reduce((a, p) => a + by[p].length, 0)

let lang = new URLSearchParams(location.search).get('lang') || (() => { try { return localStorage.getItem('villa-82-lang') } catch { } })()
if (lang !== 'th') lang = 'en'
let t = text[lang]
const day = (d, month = 'long') => new Intl.DateTimeFormat(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(new Date(d))
const from = r => r.c ? country[lang][r.c] : 'Google Play'

// ---------- one mark: a speech bubble with its stars ----------
const star = (x, y, r) => `<path d="${Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .5 : r; return `${k ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}` }).join('')}Z"/>`
const spots = [[], [[51, 47, 21]], [[34.5, 47, 14.5], [67.500, 47, 14.5]], [[51, 31.5, 12.5], [34, 58, 12.5], [68, 58, 12.5]], [[36, 32.5, 11.5], [66, 32.5, 11.5], [36, 61.5, 11.5], [66, 61.5, 11.5]], [[51, 24.5, 10.5], [28.5, 41, 10.5], [73.500, 41, 10.5], [37, 67, 10.5], [65, 67, 10.5]]]
const face = r => `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#bub"/><g>${spots[r.s].map(p => star(...p)).join('')}</g></svg>`
const mood = r => !r.s ? 'none' : r.s < 3 ? 'pain' : r.s === 3 ? 'mid' : 'good'
const D = 120, stage = $('#stage'), marks = $('#marks'), says = $('#says'), labels = $('#labels'), draw = $('#draw'), field = $('#field'), pop = $('#pop'), card = $('#card')
const M = R.map((r, i) => {
  const b = document.createElement('button')
  b.type = 'button'; b.className = 'm ' + mood(r); b.dataset.i = i; b.tabIndex = i ? -1 : 0; b.innerHTML = face(r)
  marks.append(b)
  return { b, x: 0, y: 0, s: 0, tx: 0, ty: 0, ts: 0, vx: 0, vy: 0, vs: 0, wait: 0, d: 40 }
})

// ---------- motion: each mark hangs on its own spring ----------
let running = false, last = 0, live = null, seen = true, born = false
const put = m => { m.b.style.transform = `translate(${m.x.toFixed(2)}px,${m.y.toFixed(2)}px) scale(${m.s.toFixed(4)})` }
function tick(now) {
  const dt = Math.min(.032, (now - last) / 1000); last = now
  let busy = false
  live?.(now / 1000)
  M.forEach((m, i) => {
    if (m.wait > 0) { m.wait -= dt; busy = true; return }
    const k = 62 + (i * 7 % 11) * 2.4, c = 13.6
    m.vx += ((m.tx - m.x) * k - m.vx * c) * dt; m.vy += ((m.ty - m.y) * k - m.vy * c) * dt; m.vs += ((m.ts - m.s) * k - m.vs * c) * dt
    m.x += m.vx * dt; m.y += m.vy * dt; m.s = Math.max(.01, m.s + m.vs * dt)
    if (Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) > .15 || Math.abs(m.vx) + Math.abs(m.vy) > 2 || Math.abs(m.ts - m.s) > .0008) busy = true
    else { m.x = m.tx; m.y = m.ty; m.s = m.ts; m.vx = m.vy = m.vs = 0 }
    put(m)
  })
  if ((busy || live) && seen) requestAnimationFrame(tick); else running = false
}
const run = () => { if (!running && seen) { running = true; last = performance.now(); requestAnimationFrame(tick) } }

// ---------- geometry ----------
let W = 0, H = 0, phone = false, px = 16, top = 56
const fit = (c, w, h) => { let best = { p: 0 }; for (let k = 1; k <= c; k++) { const p = Math.min(w / k, h / Math.ceil(c / k)); if (p > best.p) best = { p, c: k, r: Math.ceil(c / k) } } return best }
const hex = (() => { const a = []; for (let q = -9; q <= 9; q++) for (let r = -9; r <= 9; r++) a.push([q + r / 2, r * .866]); a.sort((u, v) => (u[0] ** 2 + u[1] ** 2) - (v[0] ** 2 + v[1] ** 2) || Math.atan2(u[1], u[0]) - Math.atan2(v[1], v[0])); return a })()
// columns whose first and last bubble stand exactly under the edges of the text above them
const cols = (x, w, c, d) => j => x + d * .43 + (c > 1 ? j * (w - d * .88) / (c - 1) : 0)
const line = (d, c = '') => `<path class="${c}" d="${d}"/>`
function box(sc) {
  const s = stage.getBoundingClientRect(), hd = $('.hd', sc.el)?.getBoundingClientRect(), ft = $('.ft', sc.el)?.getBoundingClientRect()
  const shelf = sc.shelf ? (phone ? 34 : 40) : 0, gap = phone ? 14 : 26
  let x = px, y = top + 6, x2 = W - px, y2 = H - (phone ? 18 : 30) - shelf
  if (phone || sc.side === 'top') { y = hd.bottom - s.top + gap; if (ft?.height) y2 = Math.min(y2, ft.top - s.top - gap); if (phone && sc.id === 'all') y2 = $('.go', sc.el).getBoundingClientRect().top - s.top - 10 }
  else if (sc.side === 'left') x = Math.max(hd.right, ft?.right || 0) - s.left + W * .05
  else x2 = Math.min(hd.left, ft?.left || W) - s.left - W * .05
  return { x, y, w: x2 - x, h: Math.max(80, y2 - y) }
}
// everyone who is not in the picture waits on a shelf along the lower edge, always at the same place
function shelf(T, keep, packed) {
  const per = phone ? 41 : 82, p = (W - 2 * px) / per, y0 = H - (phone ? 16 + p : 26); let k = 0
  R.forEach((_, i) => { if (keep.has(i)) return; const j = packed ? k++ : i; T[i] = { x: px + p * (j % per + .5), y: packed ? H - 26 : y0 + p * Math.floor(j / per), d: Math.min(p * .86, 15), far: true } })
  return px + p * k
}

const lay = {
  all(b, o) {
    const f = fit(82, b.w, b.h), pw = b.w / f.c, ph = Math.min(b.h / f.r, pw * 1.06), y = b.y + (phone ? 0 : (b.h - ph * f.r) / 2), d = Math.min(pw, ph) * .9, X = cols(b.x, b.w, f.c, d)
    R.forEach((_, i) => o.T[i] = { x: X(i % f.c), y: y + ph * (Math.floor(i / f.c) + .5), d })
  },
  stars(b, o) {
    const g = [1, 2, 3, 4, 5, 0].map(s => R.flatMap((r, i) => r.s === s ? [i] : []))
    if (phone) {
      const lw = 72; let p = 42, per, rows
      for (; p > 10; p -= .5) { per = Math.floor((b.w - lw) / p); rows = g.reduce((a, l) => a + Math.ceil(l.length / per), 0); if (rows * p + 5 * 12 <= b.h) break }
      const X = cols(b.x + lw, b.w - lw, per, p * .9); let y = b.y
      g.forEach((l, k) => {
        l.forEach((i, j) => o.T[i] = { x: X(j % per), y: y + p * (Math.floor(j / per) + .5), d: p * .9 })
        o.lab.push({ x: b.x, y: y + p / 2 - 1, c: 'mid tot', h: `<b>${l.length}</b>${k < 5 ? t.star(k + 1) : t.noStar}` })
        y += Math.ceil(l.length / per) * p + 12
      })
    } else {
      const k = 3, p = Math.min((b.h - 96) / 18, b.w / (6 * k + 5 * 1.2)), y0 = b.y + b.h - 40, w = p * (k + 1.2), x0 = b.x + (b.w - (6 * w - 1.2 * p)) / 2
      g.forEach((l, c) => {
        l.forEach((i, j) => o.T[i] = { x: x0 + c * w + p * (j % k + .5), y: y0 - p * (Math.floor(j / k) + .5), d: p * .92 })
        const hTop = y0 - p * Math.ceil(l.length / k)
        o.lab.push({ x: x0 + c * w + p * k / 2, y: hTop - 26, c: 'mid ctr num', h: l.length }, { x: x0 + c * w + p * k / 2, y: y0 + 22, c: 'mid ctr', h: c < 5 ? t.star(c + 1) : t.noStar })
      })
      o.svg += line(`M${x0} ${y0 + 3}H${x0 + 6 * w - 1.2 * p}`, 'thin')
    }
  },
  months(b, o) {
    const cell = r => r.d < '2023' ? [0, 0] : [+r.d.slice(0, 4) - 2023, +r.d.slice(5, 7)], cells = {}
    R.forEach((r, i) => (cells[cell(r)] ??= []).push(i))
    const max = [0, 0, 0, 0]; for (const k in cells) { const y = +k.split(',')[0]; max[y] = Math.max(max[y], cells[k].length) }
    const yw = phone ? 16 : 92, lh = phone ? 24 : 26, cw = (b.w - yw) / 13, foot = 26
    let best = { p: 0 }
    for (let q = 1; q < 5; q++) { const L = max.map(v => Math.ceil(v / q)), p = Math.min(cw / (q + .3), (b.h - foot - lh * 4) / L.reduce((a, v) => a + v, 0), phone ? 30 : 46); if (p > best.p) best = { p, q, L } }
    let y = b.y
    best.L.forEach((l, r) => {
      y += l * best.p + lh
      o.svg += line(`M${b.x + (r ? yw + cw : phone ? 0 : yw)} ${y + 2}H${b.x + yw + cw * (r === 3 ? 9 : 13)}`, 'thin')
      o.lab.push(phone ? { x: b.x + (r ? 0 : yw + cw), y: y - l * best.p - 11, c: 'mid yr', h: 2023 + r } : { x: b.x, y: y - 12, c: 'mid yr', h: 2023 + r })
      for (let m = 0; m < 13; m++) (cells[[r, m]] || []).slice().reverse().forEach((i, j) => {
        const q = Math.min(best.q, cells[[r, m]].length)
        o.T[i] = { x: phone && r + m === 0 ? b.x + best.p * .46 : b.x + yw + cw * (m + .5) + best.p * (j % best.q - (q - 1) / 2), y: y - best.p * (Math.floor(j / best.q) + .5), d: best.p * .92 }
      })
    })
    o.lab.push(phone ? { x: b.x, y: b.y + best.L[0] * best.p + lh - best.p - 20, c: 'mid', h: t.firstDay.replace(' ', '<br>') } : { x: b.x + yw + cw * .5, y: b.y + best.L[0] * best.p + lh + 18, c: 'mid ctr', h: t.firstDay })
    for (let m = 1; m < 13; m++) o.lab.push({ x: b.x + yw + cw * (m + .5), y: y + 18, c: 'mid ctr', h: phone ? m : new Intl.DateTimeFormat(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-GB', { month: 'short' }).format(new Date(2024, m - 1, 5)) })
  },
  countries(b, o) {
    const at = phone
      ? { GB: [.13, .09], NL: [.4, .05], DE: [.63, .1], RU: [.9, .07], FR: [.12, .33], CH: [.4, .28], AE: [.64, .34], JP: [.89, .3], US: [.17, .62], HK: [.86, .53], TH: [.6, .71], SG: [.47, .95], AU: [.88, .94], '': [.14, .93] }
      : { US: [.1, .3], GB: [.36, .17], NL: [.45, .07], DE: [.545, .17], FR: [.38, .47], CH: [.49, .43], RU: [.68, .1], AE: [.6, .62], HK: [.905, .53], JP: [.945, .24], TH: [.735, .6], SG: [.66, .93], AU: [.93, .9], '': [.47, .87] }
    const p = phone ? Math.min(b.w / 16.5, b.h / 21) : Math.min(b.w / 29, b.h / 15.5), groups = {}
    R.forEach((r, i) => (groups[r.c] ??= []).push(i))
    for (const c in groups) {
      const [fx, fy] = at[c], cx = b.x + fx * b.w, cy = b.y + fy * (b.h - 30), l = groups[c]; let low = 0
      l.forEach((i, j) => { const [hx, hy] = hex[j]; low = Math.max(low, hy * p); o.T[i] = { x: cx + hx * p, y: cy + hy * p, d: p * .94 } })
      o.lab.push({ x: cx, y: cy + low + p / 2 + 14, c: 'mid ctr', h: `${country[lang][c]}${l.length > 1 ? ` <b>${l.length}</b>` : ''}` })
    }
  },
  unseen(b, o) {
    const all = n.all + n.hidden, f = fit(all, b.w, b.h), p = f.p, X = cols(b.x, b.w, f.c, p * .92)
    for (let k = 0; k < all; k++) {
      const x = X(k % f.c), y = b.y + p * (Math.floor(k / f.c) + .5)
      if (k < n.all) o.T[k] = { x, y, d: p * .92 }
      else o.svg += `<use href="#bub" class="ring" x="${(x - p * .42).toFixed(1)}" y="${(y - p * .42).toFixed(1)}" width="${(p * .84).toFixed(1)}" height="${(p * .84).toFixed(1)}"/>`
    }
  },
  problems(b, o) {
    const rows = phone ? [['start', 'login'], ['delivery', 'refund', 'payment'], ['search', 'happy', 'other']] : [['start', 'login', 'delivery'], ['refund', 'payment', 'search', 'happy', 'other']]
    const heap = g => { const h = hex.slice(0, by[g].length), xs = h.map(q => q[0]), ys = h.map(q => q[1]), x0 = Math.min(...xs); return { g, h, x0, w: Math.max(...xs) - x0 + 1, low: Math.max(...ys), hi: Math.max(...ys) - Math.min(...ys) + 1 } }
    const S = rows.map(r => r.map(heap)), lab = phone ? 52 : 72, name = phone ? 92 : 104, gap = phone ? 14 : 30
    let p = phone ? 30 : 48
    for (; p > 12; p -= .5) if (S.every(r => r.reduce((a, q) => a + Math.max(q.w * p, name), 0) + (r.length - 1) * 8 <= b.w) && S.reduce((a, r) => a + Math.max(...r.map(q => q.hi)) * p + lab, 0) + gap * (S.length - 1) <= b.h) break
    const used = S.reduce((a, r) => a + Math.max(...r.map(q => q.hi)) * p + lab, 0), space = Math.min(phone ? 40 : 90, (b.h - used) / (S.length - 1))
    let y = b.y + (b.h - used - space * (S.length - 1)) / 2
    for (const r of S) {
      const base = y + Math.max(...r.map(q => q.hi)) * p, ws = r.map(q => Math.max(q.w * p, name)), between = (b.w - ws.reduce((a, w) => a + w, 0)) / (r.length - 1); let x = b.x
      r.forEach((q, k) => {
        const mid = x + ws[k] / 2, x0 = mid - q.w * p / 2
        by[q.g].forEach((i, j) => o.T[i] = { x: x0 + (q.h[j][0] - q.x0 + .5) * p, y: base - (q.low - q.h[j][1] + .5) * p, d: p * .94 })
        o.lab.push({ x: mid, y: base + 8, c: 'ctr isl' + (q.g === 'happy' || q.g === 'other' ? ' soft' : ''), h: `<b>${by[q.g].length}</b>${t.p[q.g].s}` })
        x += ws[k] + between
      })
      y = base + lab + space
    }
  },
  open(b, o) {
    const lw = phone ? 0 : 150, t0 = +new Date('2022-12-10'), t1 = +new Date('2026-08-25'), lh = phone ? 24 : 10, foot = 24
    const lanes = [...problems.map(p => [p, by[p]]), ['rest', [...by.happy, ...by.other]]]
    const xs = (d, p) => b.x + lw + p / 2 + (+new Date(d) - t0) / (t1 - t0) * (b.w - lw - p)
    let p = phone ? 24 : 44, sol
    for (; p > 7; p -= .5) {
      sol = lanes.map(([, l]) => {
        const put = [], step = p / 2; let lo = 0, hi = 0
        for (const i of l.slice().sort((a, c) => R[c].d < R[a].d ? -1 : 1)) {
          const x = xs(R[i].d, p); let y = 0
          for (let k = 0; ; k++) { y = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step; if (put.every(q => (q.x - x) ** 2 + (q.y - y) ** 2 >= (p * .97) ** 2)) break }
          put.push({ i, x, y }); lo = Math.min(lo, y); hi = Math.max(hi, y)
        }
        const real = hi - lo + p, h = Math.max(real, phone ? 0 : 46); return { put, lo, hi, h, pad: (h - real) / 2 }
      })
      if (sol.reduce((a, s) => a + s.h + lh, 0) + foot <= b.h) break
    }
    const spare = (b.h - foot - sol.reduce((a, s) => a + s.h + lh, 0)) / 7, xa = xs('2026-01-01', p) - p / 2, xb = b.x + b.w
    let y = b.y
    o.svg += `<rect class="now" x="${xa}" y="${b.y - 6}" width="${xb - xa + (phone ? px : 0)}" height="${b.h - foot + 8}"/>`
    lanes.forEach(([g, l], k) => {
      const s = sol[k], y0 = y + lh + spare / 2 + s.pad - s.lo + p / 2
      s.put.forEach(q => o.T[q.i] = { x: q.x, y: y0 + q.y, d: p * .94, o: R[q.i].d > '2026' && g !== 'rest' ? 1 : g === 'rest' ? .3 : .34 })
      o.lab.push(phone ? { x: b.x, y: y + spare / 2 + 10, c: 'mid', h: g === 'rest' ? `${t.p.happy.s}, ${t.p.other.s.toLowerCase()}` : `<b>${t.p[g].s}</b>` } : { x: b.x, y: y0 + (s.lo + s.hi) / 2, c: 'mid', h: g === 'rest' ? `${t.p.happy.s}<br>${t.p.other.s}` : `<b>${t.p[g].s}</b><br>${day(R[l[0]].d, 'short')}` })
      if (phone && g !== 'rest') o.lab.push({ x: xa - 6, y: y + spare / 2 + 10, c: 'mid rgt', h: day(R[l[0]].d, 'short') })
      y += s.h + lh + spare
      if (k < 6) o.svg += line(`M${b.x} ${y + 1}H${b.x + b.w}`, 'thin')
    })
    ;[2023, 2024, 2025, 2026].forEach(v => o.lab.push({ x: xs(v + '-01-01', p) - (v === 2026 ? -4 : 0), y: b.y + b.h - 8, c: 'mid', h: v === 2026 ? `<b>${v}</b>` : v }))
  },
  // a loading ring that never ends
  start(b, o) {
    const l = by.start, rad = Math.min(b.w, b.h) / 2, d = 2 * Math.PI * rad / l.length * .94, q = rad - d / 2, cx = b.x + b.w / 2, cy = b.y + b.h / 2
    l.forEach((i, k) => { const a = -Math.PI / 2 + k / l.length * Math.PI * 2; o.T[i] = { x: cx + q * Math.cos(a), y: cy + q * Math.sin(a), d: d * (.38 + .62 * k / l.length), big: d } })
    o.lab.push({ x: cx, y: cy, c: 'mid ctr said ask', h: 'Villa Market', l: 'en', f: Math.min(phone ? 32 : Math.min(76, W * .046), (q - d / 2) * .32) })
    if (!calm.matches) o.live = s => l.forEach((i, k) => { const u = ((k - s * 11) % l.length + l.length) % l.length / l.length; M[i].ts = d * (.38 + .62 * u) / D })
  },
  // a padlock
  login(b, o) {
    const l = by.login, u = Math.min(b.w / 4, b.h / 5.4), cx = b.x + b.w / 2, y0 = b.y + (b.h - 5.4 * u) / 2 + 2.95 * u
    l.forEach((i, k) => {
      if (k < 6) { const a = Math.PI + k / 5 * Math.PI; o.T[i] = { x: cx + 1.5 * u * Math.cos(a), y: y0 - .98 * u + 1.5 * u * Math.sin(a), d: u * .93 } }
      else o.T[i] = { x: cx + u * ((k - 6) % 4 - 1.5), y: y0 + u * Math.floor((k - 6) / 4), d: u * .93 }
    })
  },
  // the road home, and nobody arrives
  delivery(b, o) {
    const l = by.delivery, w = Math.min(b.w, b.h * 1.25), h = Math.min(b.h, b.w * .95), x = b.x + (b.w - w) / 2, y = b.y + (b.h - h) / 2, P = (u, v) => `${(x + u * w).toFixed(1)} ${(y + v * h).toFixed(1)}`
    const d = `M${P(.05, .16)}C${P(.45, .1)} ${P(.98, .06)} ${P(.93, .34)}S${P(.2, .42)} ${P(.12, .62)}S${P(.42, .88)} ${P(.8, .84)}`
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path'); path.setAttribute('d', d); const len = path.getTotalLength(), s = Math.min(len * .74 / l.length, w * .16)
    l.forEach((i, k) => { const q = path.getPointAtLength(len * .15 + (l.length - 1 - k) * (len * .66 / (l.length - 1))); o.T[i] = { x: q.x, y: q.y, d: s * .9 } })
    const hx = x + .9 * w, hy = y + .84 * h, k = w * .085, sx = x + .05 * w, sy = y + .16 * h
    o.svg += `<path class="road" style="stroke-width:${s * 1.06}" d="${d}"/><path class="road dash" d="${d}"/>` + `<path class="obj" d="M${hx - k} ${hy + k * .8}V${hy - k * .25}L${hx} ${hy - k * 1.15}L${hx + k} ${hy - k * .25}V${hy + k * .8}ZM${hx - k * .26} ${hy + k * .8}V${hy + k * .12}H${hx + k * .26}V${hy + k * .8}"/>`
    o.lab.push({ x: sx - .04 * w, y: sy - s * .9, c: 'mid', h: t.promised }, { x: x + .02 * w, y: y + .62 * h + s * 1.9, c: 'mid', h: t.waited })
  },
  // the receipt of five orders
  refund(b, o) {
    const l = by.refund, w = Math.min(b.w, phone ? 340 : 520), h = Math.min(b.h, phone ? 330 : 620), x = b.x + (b.w - w) / 2, y = b.y + (b.h - h) / 2, z = 11, k = Math.round(w / (2 * z)), zz = w / k
    let d = `M${x} ${y}H${x + w}V${y + h - z}`; for (let j = 0; j < k; j++) d += `L${x + w - zz * (j + .5)} ${y + h}L${x + w - zz * (j + 1)} ${y + h - z}`
    o.svg += `<path class="paper" d="${d}Z"/>`
    const row = (h - z - 14) / 5, s = Math.min(row * .74, phone ? 44 : 84), pad = phone ? 14 : 30
    const say = { '2024-10-22': 'a', '2025-03-08': 'b', '2024-04-17': 'c', '2023-03-19': 'd', '2023-03-09': 'e' }
    l.forEach((i, j) => {
      const cy = y + 8 + row * (j + .5); o.T[i] = { x: x + pad + s / 2, y: cy, d: s }
      o.lab.push({ x: x + pad + s + (phone ? 12 : 22), y: cy, w: w - 2 * pad - s - (phone ? 12 : 22), c: lang === 'en' ? 'mid said' : 'mid said ours', h: lang === 'en' ? `“${t.bits[say[R[i].d]]}”` : t.bits[say[R[i].d]], l: lang, f: phone && row < 46 ? 14 : 0 })
      if (j) o.svg += line(`M${x + pad} ${cy - row / 2}H${x + w - pad}`, 'dots')
    })
  },
  // paid, and the basket is still full
  payment(b, o) {
    const l = by.payment, w = Math.min(b.w, b.h * 1.15, phone ? 300 : 620), h = w * .78, x = b.x + (b.w - w) / 2, y = b.y + (b.h - h) / 2, X = u => x + u * w, Y = v => y + v * h, s = w * .27
    ;[[.26, .37], [.5, .27], [.74, .37]].forEach(([u, v], k) => o.T[l[k]] = { x: X(u), y: Y(v), d: s })
    let rib = ''; for (let k = 1; k < 7; k++) rib += `M${X(.1 + .8 * k / 7)} ${Y(.6)}L${X(.17 + .66 * k / 7)} ${Y(.94)}`
    o.svg += `<path class="obj fill" d="M${X(.06)} ${Y(.52)}H${X(.94)}L${X(.85)} ${Y(1)}H${X(.15)}Z"/><path class="obj" d="${rib}M${X(.02)} ${Y(.52)}H${X(.98)}M${X(.12)} ${Y(.52)}C${X(.16)} ${Y(-.13)} ${X(.84)} ${Y(-.13)} ${X(.88)} ${Y(.52)}"/>`
  },
  // the glass finds nothing, the goods lie next to it
  search(b, o) {
    const l = by.search, u = Math.min(b.w, b.h * 1.2, phone ? 340 : 700), x = b.x + (b.w - u) / 2, y = b.y + (b.h - u * .82) / 2, r = u * .27, cx = x + r + u * .02, cy = y + r + u * .03
    o.svg += `<circle class="obj lens" cx="${cx}" cy="${cy}" r="${r}"/><path class="obj thick" d="M${cx + r * .74} ${cy + r * .74}L${cx + r * 1.62} ${cy + r * 1.62}"/>`
    o.lab.push({ x: cx, y: cy, c: 'mid ctr said ask', h: 'cheese', l: 'en' })
    ;[[.8, .16], [.9, .5], [.2, .77]].forEach(([a, c], k) => o.T[l[k]] = { x: x + a * u, y: y + c * u, d: u * .2 })
  },
  // one field of all complaints; the green side grows with every repair
  repair(b, o) {
    const yes = [...on].flatMap(p => by[p]), no = [...problems.filter(p => !on.has(p)), 'other'].flatMap(p => by[p]), lh = 34, h = b.h - lh, w = b.w, gap = phone ? 18 : 34
    let best = { p: 0 }
    for (let r = 1; r <= 40; r++) { const c = Math.ceil(no.length / r) + Math.ceil(yes.length / r), cAll = Math.max(c, Math.ceil(n.hurt / r) + 1), p = Math.min(h / r, (w - gap) / cAll); if (p > best.p) best = { p, r, c } }
    const { p, r } = best, cn = Math.ceil(no.length / r), y0 = b.y + lh + (h - r * p) / 2, cy = Math.ceil(yes.length / r)
    const right = b.x + w, x1 = right - cy * p, edge = yes.length ? x1 - gap / 2 : W
    no.forEach((i, k) => o.T[i] = { x: b.x + p * (k % cn + .5), y: y0 + p * (Math.floor(k / cn) + .5), d: p * .9 })
    yes.forEach((i, k) => o.T[i] = { x: x1 + p * (k % cy + .5), y: y0 + p * (Math.floor(k / cy) + .5), d: p * .9, c: 'done' })
    const xs = shelf(o.T, new Set([...yes, ...no]), true)
    o.lab.push({ x: xs + 8, y: H - 26, c: 'mid', h: `<b>${n.happy}</b> ${t.p.happy.s.toLowerCase()}` })
    o.field = { x: edge, y: phone ? b.y - 6 : top, h: phone ? b.h + 12 : H - top }
    if (no.length) o.lab.push({ x: b.x, y: b.y + 14, c: 'mid', h: `<b>${no.length}</b> ${t.waiting}` })
    if (yes.length) o.lab.push({ x: right, y: b.y + 14, c: 'mid rgt onfield', h: `${t.answered} <b>${yes.length}</b>` })
  }
}

// ---------- scenes ----------
const quotes = { start: ['2024-06-02', 'DE', /I have to delete.*?picture\./, 'ต้องลบแอปแล้วลงใหม่ทุกวัน เพราะมันโชว์แค่รูป ‘Villa Market’'], login: ['2025-11-23', 'HK', /Then I tried.*gone\./, 'ลองเข้าใหม่ก็ไม่เคยสำเร็จ แล้วแต้มก็หายหมด'], delivery: ['2024-03-04', 'TH', /My family.*food\./, 'ครอบครัวของฉันกำลังรออาหาร'], refund: ['2024-10-22', '', /They will.*?weight\./, 'เขาจะเปลี่ยนเป็นยี่ห้ออื่นที่แพงเกือบสองเท่า และให้น้ำหนักแค่เกือบครึ่งเดียว'], payment: ['2026-03-26', 'TH', /After paying.*?cart/, 'จ่ายเงินแล้ว แต่สินค้ายังอยู่ในตะกร้า'], search: ['2026-07-06', 'NL', /I type 'cheese'.*?appear/, 'พิมพ์ ‘cheese’ แล้ว Mainland Tasty Cheese ไม่ขึ้น'] }
const order = [...problems]
const scenes = [['all', 'top'], ['stars', 'left'], ['months', 'top'], ['countries', 'top'], ['unseen', 'left'], ['problems', 'left'], ['open', 'top'], ...order.map((p, k) => [p, k % 2 ? 'right' : 'left', p]), ['repair', 'left']].map(([id, side, p]) => ({ id, side, p, shelf: !!p || id === 'repair' }))
const on = new Set(); let demo = 0, touched = false
let cur = 0

function build() {
  document.documentElement.lang = lang; document.title = t.title
  $$('[data-t]').forEach(e => e.innerHTML = t[e.dataset.t])
  const lb = $('#lang'); lb.textContent = t.other; lb.lang = lang === 'en' ? 'th' : 'en'; lb.setAttribute('aria-label', t.otherName)
  marks.setAttribute('aria-label', t.title)
  M.forEach((m, i) => m.b.setAttribute('aria-label', `${t.of5(R[i].s)}, ${from(R[i])}, ${day(R[i].d)}${R[i].t ? ': ' + R[i].t : ''}`))
  const old = $('#says'); old.replaceChildren()
  const steps = $('#steps'); steps.replaceChildren()
  scenes.forEach((s, k) => {
    const e = document.createElement('div'); e.className = `say ${s.side} ${s.p ? 'voice' : s.id === 'all' ? 'hero' : s.id}`; e.dataset.id = s.id
    if (s.id === 'all') e.innerHTML = `<div class="hd"><h1>${t.h1(n)}</h1><div class="lead"><p>${t.heroP(n)}</p><a class="go" href="#repair">${t.heroGo}</a></div></div>`
    else if (s.id === 'repair') e.innerHTML = `<div class="hd"><h2>${t.fixH}</h2><p class="score"><b id="score"></b><span>${t.fixOf(n)}</span></p><p class="verdict" id="verdict" aria-live="polite"></p></div><div class="ft"><div class="switches" role="group" aria-label="${t.fixH}">${[...problems].sort((a, b) => by[b].length - by[a].length).map(p => `<button type="button" role="switch" aria-checked="false" data-fix="${p}"><i></i><span>${t.p[p].s}</span><b>${by[p].length}</b></button>`).join('')}</div></div>`
    else if (s.p) {
      const [d, c, re, th] = quotes[s.p], r = R.find(r => r.d === d && r.c === c), q = r.x.match(re)[0].replace(/[^.!?]$/, '$&…'), newest = R[by[s.p][0]].d
      s.quote = R.indexOf(r)
      e.innerHTML = `<div class="hd"><blockquote class="${q.length > 80 ? 'long' : q.length < 40 ? 'short' : ''}"><p lang="${r.l}">“${esc(q)}”</p>${lang === 'th' ? `<p class="tr">${th}</p>` : ''}<footer>${from(r)}, ${day(d)}</footer></blockquote></div><div class="ft"><h2><b>${by[s.p].length}</b> <span>${t.p[s.p].w}</span></h2><p class="new">${t.newest(day(newest))}</p><p class="fix"><b>${t.repair}</b> ${t.p[s.p].fix}</p></div>`
    } else { const [h, p] = t[s.id](n); e.innerHTML = `<div class="hd"><h2>${h}</h2><p>${p}</p></div>` }
    s.el = e; old.append(e)
    const st = document.createElement('div'); st.className = 'step'; st.id = s.id; steps.append(st)
  })
  fixes(); desk(); rest()
}

function place(instant) {
  W = stage.clientWidth; H = stage.clientHeight; phone = W < 820; px = phone ? 16 : Math.max(36, Math.min(80, W * .045)); top = $('#bar').offsetHeight
  const s = scenes[cur], o = { T: [], lab: [], svg: '', live: null, field: null }
  const b = box(s); lay[s.id](b, o)
  if (s.p) shelf(o.T, new Set(by[s.p]))
  draw.setAttribute('viewBox', `0 0 ${W} ${H}`)
  for (const [e, html] of [[draw, o.svg], [labels, o.lab.map(l => `<span class="lab ${l.c}"${l.l ? ` lang="${l.l}"` : ''} style="left:${l.x.toFixed(1)}px;top:${l.y.toFixed(1)}px${l.w ? `;width:${l.w}px` : ''}${l.f ? `;font-size:${l.f.toFixed(1)}px` : ''}">${l.h}</span>`).join('')]]) { e.classList.remove('in'); e.innerHTML = html; void e.getBoundingClientRect(); e.classList.add('in') }
  if (o.field) { field.style.top = o.field.y + 'px'; field.style.height = o.field.h + 'px'; field.style.transform = `translateX(${o.field.x}px)`; field.classList.add('in') } else { field.style.transform = `translateX(${W}px)`; field.classList.remove('in') }
  live = o.live
  const still = instant || calm.matches
  M.forEach((m, i) => {
    const g = o.T[i]; if (!born) { m.x = W / 2 + (i % 9 - 4) * 30; m.y = H + 80; m.s = .2 }
    m.tx = g.x; m.ty = g.y; m.ts = g.d / D; m.d = g.big || g.d; m.wait = still ? 0 : (i * 37 % 82) / 82 * .3
    m.b.style.opacity = g.o ?? 1; m.b.classList.toggle('done', g.c === 'done'); m.b.classList.toggle('far', !!g.far)
    if (still) { m.x = m.tx; m.y = m.ty; m.s = m.ts; m.vx = m.vy = m.vs = 0; put(m) }
  })
  born = true; run()
}
function go(k, force) {
  if (k === cur && !force) return
  cur = k; scenes.forEach((s, i) => s.el.classList.toggle('on', i === k)); stage.dataset.scene = scenes[k].id
  shut(); hush(); place()
  if (scenes[k].id === 'repair' && !touched && !on.size) { clearTimeout(demo); const step = j => { if (touched || scenes[cur].id !== 'repair' || j > 2) return; on.add(best3[j]); fixes(); place(); if (calm.matches) step(j + 1); else demo = setTimeout(step, 900, j + 1) }; if (calm.matches) step(0); else demo = setTimeout(step, 900, 0) }
}
const story = $('#story')
function follow() {
  const k = Math.max(0, Math.min(scenes.length - 1, Math.round((scrollY - story.offsetTop) / stage.clientHeight)))
  const was = seen; seen = story.getBoundingClientRect().bottom > 60; if (seen && !was) run()
  if (k !== cur) go(k)
}

// ---------- repairs ----------
function fixes() {
  const v = sum([...on]); $('#score').textContent = v
  $$('[data-fix]').forEach(b => b.setAttribute('aria-checked', on.has(b.dataset.fix)))
  const top3 = sum(best3), show = `<button type="button" class="link" id="best">${t.fixShow}</button>`
  $('#verdict').innerHTML = !on.size ? `${t.fixAsk} ${touched ? show : ''}` : on.size === 3 ? (v === top3 ? t.fixBest : `${t.fixBetter(top3)} ${show}`) : `${t.fixMany(on.size)} ${show}`
}
says.addEventListener('click', e => {
  const f = e.target.closest('[data-fix]'), b = e.target.closest('#best')
  if (!f && !b) return
  touched = true; clearTimeout(demo)
  if (f) on.has(f.dataset.fix) ? on.delete(f.dataset.fix) : on.add(f.dataset.fix); else { on.clear(); best3.forEach(p => on.add(p)) }
  fixes(); place()
})

// ---------- a mark speaks: its title grows out of the bubble ----------
let popOn = -1, chatter = 0
function speak(i) {
  const m = M[i], r = R[i], words = r.t || r.x.slice(0, 34).replace(/\s\S*$/, '') + '…', d = Math.max(m.d, phone ? 38 : 46), left = m.tx > W * .55
  pop.className = `pop ${mood(r)} ${left ? 'l' : 'r'}`; pop.lang = r.l; pop.innerHTML = `<span>${esc(words)}</span>${face(r)}`
  pop.style.cssText = `--d:${d}px;top:${m.ty - d * .46}px;${left ? `right:${W - m.tx - d * .46}px` : `left:${m.tx - d * .46}px`};max-width:${left ? m.tx + d / 2 - 8 : W - m.tx + d / 2 - 8}px`
  void pop.offsetWidth; pop.classList.add('in'); popOn = i
}
function hush() { pop.classList.remove('in'); popOn = -1 }
const short = R.flatMap((r, i) => r.t && r.t.length < 27 && r.s ? [i] : [])
function talk() {
  if (scenes[cur].id === 'all' && card.hidden && !document.hidden && seen && !marks.matches(':hover') && !marks.contains(document.activeElement) && scrollY < 40 && !calm.matches) speak(short[(chatter++ * 17 + 4) % short.length])
  else if (scenes[cur].id === 'all' && popOn >= 0 && !marks.matches(':hover') && !marks.contains(document.activeElement)) hush()
}
const near = (e, reach = 26) => { const s = stage.getBoundingClientRect(), x = e.clientX - s.left, y = e.clientY - s.top; let b = -1, q = 1e9; M.forEach((m, i) => { const d = Math.hypot(m.x - x, m.y - y) - m.d / 2; if (d < q) { q = d; b = i } }); return q < reach ? b : -1 }
marks.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !card.hidden) return; const i = near(e, 12); if (i < 0) hush(); else if (i !== popOn) speak(i); marks.style.cursor = i < 0 ? '' : 'pointer' })
marks.addEventListener('pointerleave', () => hush())
marks.addEventListener('click', e => { const i = e.detail === 0 ? +e.target.closest('.m')?.dataset.i : near(e); if (i >= 0) show(i, e.detail === 0); else shut() })
marks.addEventListener('focusin', e => { const i = +e.target.dataset.i; if (e.target.matches(':focus-visible')) speak(i) })
marks.addEventListener('focusout', hush)
marks.addEventListener('keydown', e => {
  const i = +e.target.dataset.i, dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!dir) return
  e.preventDefault(); let b = -1, q = 1e9
  M.forEach((m, k) => { const dx = m.tx - M[i].tx, dy = m.ty - M[i].ty, along = dx * dir[0] + dy * dir[1], off = Math.abs(dx * dir[1] + dy * dir[0]); if (k !== i && along > 1) { const v = along + off * 2.5; if (v < q) { q = v; b = k } } })
  if (b >= 0) { M[i].b.tabIndex = -1; M[b].b.tabIndex = 0; M[b].b.focus({ preventScroll: true }) }
})

// ---------- the real words ----------
let open = -1, back = null
const inGroup = i => scenes[cur].p && by[scenes[cur].p].includes(i) ? by[scenes[cur].p] : R.map((_, k) => k)
const words = r => `${r.t ? `<h3 lang="${r.l}">${esc(r.t)}</h3>` : ''}${r.x !== r.t && r.x !== '!' ? `<p class="said" lang="${r.l}">${esc(r.x)}</p>` : ''}${r[lang] ? `<p class="tr"><b>${t.transl}</b>${[r[lang][0], r[lang][1]].filter((s, k, a) => s && s !== '!' && a.indexOf(s) === k && !/^\p{Extended_Pictographic}/u.test(s)).map(s => esc(s).replace(/[.!?…]*$/, m => m || '.')).join(' ')}</p>` : ''}`
const meta = r => `<div class="meta"><span class="face ${mood(r)}">${face(r)}</span><p><b>${t.of5(r.s)}</b><br>${from(r)}${r.c ? ', ' + t.store : ''}, ${day(r.d)}</p></div>`
function show(i, focus) {
  hush(); open = i; const r = R[i]; if (!back) back = document.activeElement
  M.forEach((m, k) => m.b.classList.toggle('open', k === i))
  card.innerHTML = `${meta(r)}<div class="body">${words(r)}<p class="count">${t.counted}: ${t.p[r.p].n}</p></div><div class="acts"><a href="#answers" class="link" data-draft="${i}">${t.more}</a><span><button type="button" data-go="-1" aria-label="${t.prev}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-go="1" aria-label="${t.next}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><button type="button" data-shut aria-label="${t.close}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span></div>`
  card.setAttribute('aria-label', `${t.of5(r.s)}, ${from(r)}`); card.hidden = false; card.style.cssText = ''
  if (!phone) {
    const m = M[i], w = card.offsetWidth, h = card.offsetHeight, right = m.tx + m.d / 2 + 18, x = right + w < W - 16 ? right : m.tx - m.d / 2 - 18 - w
    card.style.left = Math.max(16, Math.min(W - w - 16, x)) + 'px'; card.style.top = Math.max(top + 8, Math.min(H - h - 16, m.ty - 70)) + 'px'
  }
  requestAnimationFrame(() => card.classList.add('in'))
  if (focus) card.querySelector('[data-go="1"]').focus()
}
function shut() { if (card.hidden) return; card.hidden = true; card.classList.remove('in'); M.forEach(m => m.b.classList.remove('open')); open = -1; if (card.contains(document.activeElement)) back?.focus?.({ preventScroll: true }); back = null }
card.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'), d = e.target.closest('[data-draft]')
  if (g) { const l = inGroup(open), k = (l.indexOf(open) + +g.dataset.go + l.length) % l.length, dir = g.dataset.go; show(l[k]); $(`[data-go="${dir}"]`, card).focus({ preventScroll: true }) }
  else if (e.target.closest('[data-shut]')) shut()
  else if (d) { pick = +d.dataset.draft; which = 'all'; inLang = ''; shut(); drafts() }
})
addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); hush() } })
document.addEventListener('pointerdown', e => { if (!card.hidden && !card.contains(e.target) && !marks.contains(e.target)) shut() })

// ---------- the reply desk ----------
let which = '2026', inLang = '', pick = 0
const sent = new Set((() => { try { return JSON.parse(localStorage.getItem('villa-82-copied') || '[]') } catch { return [] } })())
const kinds = { 2026: r => r.d > '2026', all: () => true, f: r => r.f.includes('f'), m: r => r.f.includes('m') }
const chosen = () => R.flatMap((r, i) => (kinds[which] || (q => q.p === which))(r) && (!inLang || r.rl === inLang) ? [i] : [])
function desk() {
  const opt = (v, s, c) => `<option value="${v}">${s} (${c})</option>`
  $('#answers').innerHTML = `<div class="dh"><h2>${t.deskH}</h2><p>${t.deskP(n)}</p><p class="note">${t.deskNote(n)}</p></div>
<div class="dm"><div class="picks"><label>${t.show}<select id="which">${opt('2026', t.y2026, count(kinds[2026]))}${opt('all', t.all, n.all)}${opt('f', t.saysFixed, n.fixed)}${opt('m', t.saysMoney, count(kinds.m))}${[...problems, 'happy', 'other'].map(p => opt(p, t.p[p].s, by[p].length)).join('')}</select></label><label>${t.answerIn}<select id="inlang">${opt('', t.any, n.all)}${['en', 'th', 'ja', 'de', 'ru'].map(l => opt(l, tongue[lang][l], count(r => r.rl === l))).join('')}</select></label></div><div class="index" id="index" role="group" aria-label="${t.show}"></div><p class="tally" id="done" aria-live="polite"></p></div>
<article class="pair" id="pair" aria-live="polite"></article>`
  $('#which').onchange = e => { which = e.target.value; pick = -1; drafts() }
  $('#inlang').onchange = e => { inLang = e.target.value; pick = -1; drafts() }
  drafts()
}
function drafts() {
  const l = chosen(); if (!l.includes(pick)) pick = l[0] ?? -1
  $('#which').value = which; $('#inlang').value = inLang
  $('#index').innerHTML = l.map(i => `<button type="button" class="i ${mood(R[i])}${sent.has(i) ? ' sent' : ''}" data-i="${i}"${i === pick ? ' aria-current="true"' : ''} aria-label="${esc(`${t.of5(R[i].s)}, ${from(R[i])}, ${day(R[i].d)}${sent.has(i) ? ', ' + t.copied : ''}`)}">${face(R[i])}</button>`).join('')
  $('#done').textContent = l.length ? t.copiedN(l.filter(i => sent.has(i)).length, l.length) : ''
  if (pick < 0) { $('#pair').innerHTML = `<p class="empty">${t.none}</p><button type="button" class="link" id="reset">${t.reset}</button>`; $('#reset').onclick = () => { which = '2026'; inLang = ''; drafts() }; return }
  const r = R[pick], warn = []
  if (r.f.includes('f')) warn.push(again(r.p) ? t.warnFOpen : t.warnF)
  if (r.f.includes('m')) warn.push(t.warnM)
  if (r.f.includes('l')) warn.push(t.warnL(tongue[lang][r.l], tongue[lang][r.rl]))
  if (r.f.includes('n')) warn.push(t.warnN)
  const tr = lang === 'th' ? r.rth : r.ren
  $('#pair').innerHTML = `<div class="them">${meta(r)}${words(r)}</div><div class="us"><h3>${t.draft}</h3><p id="draft" lang="${r.rl}">${esc(r.r)}</p>${tr ? `<p class="tr"><b>${t.transl}</b>${esc(tr)}</p>` : ''}${warn.length ? `<ul class="warn">${warn.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}<div class="acts"><button type="button" class="go" id="copy">${sent.has(pick) ? t.copied : t.copy}</button><span><button type="button" data-step="-1" aria-label="${t.prev}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-step="1" aria-label="${t.next}"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></span></div></div>`
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(r.r) } catch {
      const s = getSelection(), g = document.createRange(); g.selectNodeContents($('#draft')); s.removeAllRanges(); s.addRange(g)
      if (!document.execCommand?.('copy')) { $('#done').textContent = t.copyFail; return }
    }
    sent.add(pick); try { localStorage.setItem('villa-82-copied', JSON.stringify([...sent])) } catch { }
    $('#copy').textContent = t.copied; $('#copy').classList.add('ok'); $(`#index [data-i="${pick}"]`)?.classList.add('sent'); $('#done').textContent = t.copiedN(chosen().filter(i => sent.has(i)).length, chosen().length)
  }
}
$('#answers').addEventListener('click', e => {
  const i = e.target.closest('.i'), s = e.target.closest('[data-step]')
  if (i) { pick = +i.dataset.i; drafts(); $(`#index [data-i="${pick}"]`).focus({ preventScroll: true }) }
  if (s) { const l = chosen(), d = s.dataset.step; pick = l[(l.indexOf(pick) + +d + l.length) % l.length]; drafts(); $(`[data-step="${d}"]`).focus({ preventScroll: true }) }
})

function rest() {
  $('#list summary').textContent = t.listH(n)
  $('#list .table').innerHTML = `<table><thead><tr><th>${t.thDate}</th><th>${t.thWho}</th><th>${t.thStars}</th><th>${t.counted}</th><th>${t.thWords}</th></tr></thead><tbody>${R.map(r => `<tr><td>${day(r.d, 'short')}</td><td>${from(r)}</td><td>${r.s || '–'}</td><td>${t.p[r.p].s}</td><td>${words(r)}</td></tr>`).join('')}</tbody></table>`
  $('#how').innerHTML = `<h2>${t.howH}</h2><dl>${t.how(n).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`
  $('#foot').innerHTML = `<p>${t.foot}</p><a href="#all">${t.top}</a>`
}

// ---------- start ----------
function setLang(l) {
  lang = l; t = text[l]; try { localStorage.setItem('villa-82-lang', l) } catch { }
  const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u) }
  shut(); hush(); build(); go(cur, true)
}
$('#lang').onclick = () => setLang(lang === 'en' ? 'th' : 'en')
document.addEventListener('appearance:language', e => { const c = e.detail?.code; if (c && c !== lang) setLang(c) })
document.addEventListener('click', e => {                                     // jumps go at once, the marks do the travelling
  const a = e.target.closest('a[href^="#"]'), to = a && document.getElementById(a.getAttribute('href').slice(1)); if (!to) return
  e.preventDefault(); shut(); to.scrollIntoView({ behavior: 'instant', block: 'start' }); follow()
  if (a.hash === '#repair') { touched = false; on.clear(); fixes(); go(scenes.length - 1, true) }
  if (a.hash === '#answers') { $('#which')?.focus({ preventScroll: true }) }
})
build(); go(0, true)
if (location.hash.length > 1) requestAnimationFrame(() => { document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); follow() })
addEventListener('scroll', () => { if (!card.hidden && phone === false) shut(); requestAnimationFrame(follow) }, { passive: true })
let wide = 0; new ResizeObserver(() => { if (stage.clientWidth !== wide || Math.abs(stage.clientHeight - H) > 4) { wide = stage.clientWidth; place(true) } }).observe(stage)
document.fonts?.ready.then(() => place())
setTimeout(() => { talk(); setInterval(talk, 2900) }, 1900)
