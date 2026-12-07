import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

// Desenhos do motor monofásico em SVG: circuitos de cada tipo de partida, curvas de torque,
// circuito equivalente e as animações do campo pulsante e do polo sombreado.

const FIO = 'stroke-text/80'
const TXT = 'fill-text text-[11px]'
const TXT_PEQ = 'fill-muted text-[10px]'

// ---------- símbolos ----------

function BobinaV({ x, y, voltas = 4, passo = 12, cor = FIO }: { x: number; y: number; voltas?: number; passo?: number; cor?: string }) {
  let d = `M ${x} ${y}`
  for (let i = 0; i < voltas; i++) d += ` a ${passo / 2} ${passo / 2} 0 0 1 0 ${passo}`
  return <path d={d} className={cor} fill="none" strokeWidth={2} />
}

function BobinaH({ x, y, voltas = 4, passo = 12 }: { x: number; y: number; voltas?: number; passo?: number }) {
  let d = `M ${x} ${y}`
  for (let i = 0; i < voltas; i++) d += ` a ${passo / 2} ${passo / 2} 0 0 1 ${passo} 0`
  return <path d={d} className={FIO} fill="none" strokeWidth={2} />
}

function ResistorH({ x, y, w = 40 }: { x: number; y: number; w?: number }) {
  const p = w / 8
  let d = `M ${x} ${y}`
  for (let i = 0; i < 8; i++) d += ` L ${x + p * (i + 0.5)} ${y + (i % 2 ? 6 : -6)}`
  d += ` L ${x + w} ${y}`
  return <path d={d} className={FIO} fill="none" strokeWidth={2} />
}

function ResistorV({ x, y, h = 36 }: { x: number; y: number; h?: number }) {
  const p = h / 8
  let d = `M ${x} ${y}`
  for (let i = 0; i < 8; i++) d += ` L ${x + (i % 2 ? 6 : -6)} ${y + p * (i + 0.5)}`
  d += ` L ${x} ${y + h}`
  return <path d={d} className={FIO} fill="none" strokeWidth={2} />
}

/** Capacitor vertical: placas em y e y+8; fios chegam em y-? pelo chamador. */
function CapacitorV({ x, y, rotulo }: { x: number; y: number; rotulo: string }) {
  return (
    <g>
      <line x1={x - 11} y1={y} x2={x + 11} y2={y} className="stroke-accent" strokeWidth={3} />
      <line x1={x - 11} y1={y + 8} x2={x + 11} y2={y + 8} className="stroke-accent" strokeWidth={3} />
      <text x={x + 15} y={y + 8} className="fill-accent text-[11px] font-semibold">
        {rotulo}
      </text>
    </g>
  )
}

/** Chave centrífuga vertical, aberta, entre y e y+20. */
function Chave({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={2.5} className="fill-text" />
      <circle cx={x} cy={y + 20} r={2.5} className="fill-text" />
      <line x1={x} y1={y} x2={x + 11} y2={y + 16} className="stroke-red-300" strokeWidth={2} />
    </g>
  )
}

function Fonte({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} className={FIO} fill="none" strokeWidth={2} />
      <path d={`M ${x - 7} ${y} q 3.5 -7 7 0 t 7 0`} className={FIO} fill="none" strokeWidth={1.8} />
    </g>
  )
}

function Rotor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={20} className="stroke-line" fill="none" strokeWidth={2} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={x + 12 * Math.cos((a * Math.PI) / 180)} cy={y + 12 * Math.sin((a * Math.PI) / 180)} r={2.5} className="fill-line" />
      ))}
      <text x={x} y={y + 34} textAnchor="middle" className={TXT_PEQ}>
        rotor de gaiola
      </text>
    </g>
  )
}

// ---------- circuitos dos tipos de partida ----------

export type TipoPartida = 'fase-dividida' | 'cap-partida' | 'cap-permanente' | 'dois-cap'

export function CircuitoPartida({ tipo }: { tipo: TipoPartida }) {
  const temChave = tipo !== 'cap-permanente'
  const xa = 290 // ramo auxiliar
  return (
    <svg viewBox="0 0 380 200" className="w-full h-auto" role="img" aria-label={`Circuito do motor: ${tipo}`}>
      {/* trilhos */}
      <line x1={30} y1={30} x2={xa} y2={30} className={FIO} strokeWidth={2} />
      <line x1={30} y1={176} x2={xa} y2={176} className={FIO} strokeWidth={2} />
      <line x1={30} y1={30} x2={30} y2={89} className={FIO} strokeWidth={2} />
      <line x1={30} y1={117} x2={30} y2={176} className={FIO} strokeWidth={2} />
      <Fonte x={30} y={103} />
      <text x={50} y={107} className={TXT}>
        V
      </text>

      {/* enrolamento principal */}
      <line x1={150} y1={30} x2={150} y2={70} className={FIO} strokeWidth={2} />
      <BobinaV x={150} y={70} voltas={5} passo={12} cor="stroke-line" />
      <line x1={150} y1={130} x2={150} y2={176} className={FIO} strokeWidth={2} />
      <text x={142} y={92} textAnchor="end" className="fill-line text-[11px] font-semibold">
        Principal
      </text>
      <text x={142} y={106} textAnchor="end" className={TXT_PEQ}>
        R baixo, X alto
      </text>

      <Rotor x={222} y={98} />

      {/* ramo auxiliar */}
      {tipo === 'fase-dividida' && <line x1={xa} y1={30} x2={xa} y2={70} className={FIO} strokeWidth={2} />}
      {tipo === 'cap-partida' && (
        <>
          <line x1={xa} y1={30} x2={xa} y2={44} className={FIO} strokeWidth={2} />
          <CapacitorV x={xa} y={44} rotulo="Cp" />
          <line x1={xa} y1={52} x2={xa} y2={70} className={FIO} strokeWidth={2} />
        </>
      )}
      {tipo === 'cap-permanente' && (
        <>
          <line x1={xa} y1={30} x2={xa} y2={44} className={FIO} strokeWidth={2} />
          <CapacitorV x={xa} y={44} rotulo="C" />
          <line x1={xa} y1={52} x2={xa} y2={70} className={FIO} strokeWidth={2} />
        </>
      )}
      {tipo === 'dois-cap' && (
        <>
          {/* C1 de regime direto no ramo, C2 de partida em paralelo com a chave */}
          <line x1={xa} y1={30} x2={xa} y2={42} className={FIO} strokeWidth={2} />
          <CapacitorV x={xa} y={42} rotulo="C1" />
          <line x1={xa} y1={50} x2={xa} y2={70} className={FIO} strokeWidth={2} />
          <line x1={xa} y1={30} x2={345} y2={30} className={FIO} strokeWidth={2} />
          <line x1={345} y1={30} x2={345} y2={36} className={FIO} strokeWidth={2} />
          <CapacitorV x={345} y={36} rotulo="" />
          <text x={358} y={44} className="fill-accent text-[11px] font-semibold">
            C2
          </text>
          <line x1={345} y1={44} x2={345} y2={46} className={FIO} strokeWidth={2} />
          <Chave x={345} y={46} />
          <line x1={345} y1={66} x2={345} y2={64} className={FIO} strokeWidth={2} />
          <line x1={xa} y1={66} x2={345} y2={66} className={FIO} strokeWidth={2} />
        </>
      )}
      <BobinaV x={xa} y={70} voltas={4} passo={10} cor="stroke-accent" />
      <text x={xa + 12} y={84} className="fill-accent text-[11px] font-semibold">
        Auxiliar
      </text>
      <text x={xa + 12} y={98} className={TXT_PEQ}>
        {tipo === 'fase-dividida' ? 'R alto, X baixo' : '90° no espaço'}
      </text>
      {temChave && tipo !== 'dois-cap' ? (
        <>
          <line x1={xa} y1={110} x2={xa} y2={130} className={FIO} strokeWidth={2} />
          <Chave x={xa} y={130} />
          <line x1={xa} y1={150} x2={xa} y2={176} className={FIO} strokeWidth={2} />
          <text x={xa + 16} y={140} className="fill-red-300 text-[10px]">
            chave
          </text>
          <text x={xa + 16} y={152} className="fill-red-300 text-[10px]">
            centrífuga
          </text>
        </>
      ) : (
        <line x1={xa} y1={110} x2={xa} y2={176} className={FIO} strokeWidth={2} />
      )}
      {tipo === 'dois-cap' && (
        <text x={300} y={150} className="fill-red-300 text-[10px]">
          chave tira só C2
        </text>
      )}
    </svg>
  )
}

// ---------- curvas de torque x velocidade ----------

type Ponto = [number, number]

/** Curva suave (Catmull-Rom convertida em Bézier). */
function caminhoSuave(pts: Ponto[]): string {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`
  }
  return d
}

// Formatos aproximados das figuras 9.22, 9.24, 9.26 e 9.29 do Del Toro (torque em % do nominal).
const SO_PRINCIPAL: Ponto[] = [[0, 0], [0.3, 85], [0.6, 170], [0.75, 205], [0.85, 230], [0.92, 190], [1, 0]]
const PERMANENTE: Ponto[] = [[0, 70], [0.3, 95], [0.6, 135], [0.8, 195], [0.88, 220], [0.95, 140], [1, 0]]

const CURVAS: Record<TipoPartida | 'polos', { partida?: Ponto[]; regime: Ponto[]; troca?: number; tmax: number }> = {
  'fase-dividida': { partida: [[0, 170], [0.3, 195], [0.6, 235], [0.75, 250]], regime: SO_PRINCIPAL, troca: 0.75, tmax: 300 },
  'cap-partida': { partida: [[0, 290], [0.3, 305], [0.6, 335], [0.75, 330]], regime: SO_PRINCIPAL, troca: 0.75, tmax: 400 },
  'cap-permanente': { regime: PERMANENTE, tmax: 300 },
  'dois-cap': { partida: [[0, 270], [0.3, 290], [0.6, 320], [0.75, 325]], regime: PERMANENTE, troca: 0.75, tmax: 400 },
  polos: { regime: [[0, 45], [0.3, 80], [0.6, 115], [0.8, 145], [0.88, 135], [0.95, 80], [1, 0]], tmax: 200 },
}

function valorEm(pts: Ponto[], x: number): number {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[i + 1]
    if (x >= x0 && x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return pts[pts.length - 1][1]
}

export function CurvaTorque({ tipo }: { tipo: TipoPartida | 'polos' }) {
  const W = 360
  const H = 200
  const L = 40
  const B = 170
  const T = 15
  const R = 345
  const cfg = CURVAS[tipo]
  const px = (x: number) => L + x * (R - L)
  const py = (y: number) => B - (y / cfg.tmax) * (B - T)
  const map = (pts: Ponto[]) => pts.map(([x, y]) => [px(x), py(y)] as Ponto)

  const regimeVisivel = cfg.troca ? cfg.regime.filter(([x]) => x >= cfg.troca!) : cfg.regime
  const regimeComeco: Ponto[] = cfg.troca ? [[cfg.troca, valorEm(cfg.regime, cfg.troca)], ...regimeVisivel] : regimeVisivel
  const partidaFim = cfg.partida ? cfg.partida[cfg.partida.length - 1] : undefined

  return (
    <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full h-auto" role="img" aria-label="Curva torque × velocidade">
      {/* grade */}
      {[0, 100, 200, 300, 400].filter((v) => v <= cfg.tmax).map((v) => (
        <g key={v}>
          <line x1={L} y1={py(v)} x2={R} y2={py(v)} className="stroke-line/15" />
          <text x={L - 6} y={py(v) + 4} textAnchor="end" className={TXT_PEQ}>
            {v}%
          </text>
        </g>
      ))}
      <line x1={L} y1={B} x2={R} y2={B} className={FIO} strokeWidth={1.5} />
      <line x1={L} y1={B} x2={L} y2={T - 5} className={FIO} strokeWidth={1.5} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <text key={v} x={px(v)} y={B + 14} textAnchor="middle" className={TXT_PEQ}>
          {v.toLocaleString('pt-BR')}
        </text>
      ))}
      <text x={R} y={B + 30} textAnchor="end" className={TXT_PEQ}>
        n / ns →
      </text>
      <text x={L + 4} y={T} className={TXT_PEQ}>
        Torque
      </text>

      {/* curva do regime, tracejada antes da troca */}
      {cfg.troca && <path d={caminhoSuave(map(cfg.regime.filter(([x]) => x <= cfg.troca!).concat([[cfg.troca, valorEm(cfg.regime, cfg.troca)]])))} className="stroke-line/50" fill="none" strokeWidth={1.5} strokeDasharray="4 4" />}
      {cfg.partida && <path d={caminhoSuave(map(cfg.partida))} className="stroke-accent" fill="none" strokeWidth={3} />}
      {partidaFim && (
        <line x1={px(partidaFim[0])} y1={py(partidaFim[1])} x2={px(cfg.troca!)} y2={py(valorEm(cfg.regime, cfg.troca!))} className="stroke-red-300" strokeWidth={2} strokeDasharray="3 3" />
      )}
      <path d={caminhoSuave(map(regimeComeco))} className="stroke-line" fill="none" strokeWidth={3} />

      {cfg.troca && (
        <text x={px(cfg.troca) - 4} y={py(partidaFim![1]) - 10} textAnchor="end" className="fill-red-300 text-[10px]">
          chave abre (~75% ns)
        </text>
      )}
      {cfg.partida && (
        <text x={px(0.02)} y={py(cfg.partida[0][1]) - 8} className="fill-accent text-[10px]">
          com auxiliar
        </text>
      )}
      <text x={px(0.02)} y={py(cfg.regime[0][1]) - 6} className="fill-line text-[10px]">
        {cfg.troca ? '' : 'Tp'}
      </text>
    </svg>
  )
}

// ---------- torque pelos dois campos (Fig. 9.13c) ----------

export function CurvaCampoDuplo() {
  const L = 30
  const R = 390
  const M = 120
  const esc = 78
  const sm = 0.2
  const tf = (s: number) => (s <= 0 ? 0 : 2 / (s / sm + sm / s))
  const pts = { f: [] as Ponto[], b: [] as Ponto[], r: [] as Ponto[] }
  for (let k = 0; k <= 200; k++) {
    const n = -1 + k / 100 // n/ns de -1 a 1
    const s = 1 - n
    const f = tf(s)
    const b = -tf(2 - s)
    const x = L + ((n + 1) / 2) * (R - L)
    pts.f.push([x, M - f * esc])
    pts.b.push([x, M - b * esc])
    pts.r.push([x, M - (f + b) * esc])
  }
  const linha = (p: Ponto[]) => 'M ' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')
  const xMeio = (L + R) / 2
  return (
    <svg viewBox="0 0 420 250" className="w-full h-auto" role="img" aria-label="Torques dos campos direto e inverso">
      <line x1={L} y1={M} x2={R} y2={M} className={FIO} strokeWidth={1.5} />
      <line x1={xMeio} y1={20} x2={xMeio} y2={230} className={FIO} strokeWidth={1.5} />
      <path d={linha(pts.f)} className="stroke-emerald-400" fill="none" strokeWidth={2} strokeDasharray="5 4" />
      <path d={linha(pts.b)} className="stroke-red-300" fill="none" strokeWidth={2} strokeDasharray="5 4" />
      <path d={linha(pts.r)} className="stroke-accent" fill="none" strokeWidth={3} />
      <circle cx={xMeio} cy={M} r={4} className="fill-accent" />
      <text x={xMeio + 8} y={M - 8} className="fill-accent text-[11px] font-semibold">
        parado: T = 0
      </text>
      <text x={R - 150} y={30} className="fill-emerald-400 text-[11px]">
        T direto (Tf)
      </text>
      <text x={L + 40} y={224} className="fill-red-300 text-[11px]">
        T inverso (Tb)
      </text>
      <text x={R - 150} y={44} className="fill-accent text-[11px] font-semibold">
        resultante
      </text>
      <text x={R} y={244} textAnchor="end" className={TXT_PEQ}>
        n = +ns (s = 0)
      </text>
      <text x={L} y={244} className={TXT_PEQ}>
        n = −ns (s = 2)
      </text>
      <text x={xMeio - 6} y={30} textAnchor="end" className={TXT_PEQ}>
        torque
      </text>
      <text x={xMeio} y={244} textAnchor="middle" className={TXT_PEQ}>
        n = 0 (s = 1)
      </text>
    </svg>
  )
}

// ---------- circuito equivalente ----------

function Bloco({ y, rotulo }: { y: number; rotulo: string }) {
  // ramo de magnetização em x=230 e ramo do rotor em x=310, entre y e y+105
  return (
    <g>
      <line x1={260} y1={y} x2={260} y2={y + 15} className={FIO} strokeWidth={2} />
      <line x1={230} y1={y + 15} x2={310} y2={y + 15} className={FIO} strokeWidth={2} />
      <line x1={230} y1={y + 15} x2={230} y2={y + 30} className={FIO} strokeWidth={2} />
      <BobinaV x={230} y={y + 30} voltas={4} passo={12} />
      <line x1={230} y1={y + 78} x2={230} y2={y + 95} className={FIO} strokeWidth={2} />
      <text x={190} y={y + 58} className={TXT}>
        j0,5Xm
      </text>
      <line x1={310} y1={y + 15} x2={310} y2={y + 22} className={FIO} strokeWidth={2} />
      <ResistorV x={310} y={y + 22} h={32} />
      <BobinaV x={310} y={y + 58} voltas={3} passo={10} />
      <line x1={310} y1={y + 88} x2={310} y2={y + 95} className={FIO} strokeWidth={2} />
      <text x={322} y={y + 42} className="fill-accent text-[11px] font-semibold">
        {rotulo}
      </text>
      <text x={322} y={y + 76} className={TXT}>
        j0,5X2
      </text>
      <line x1={230} y1={y + 95} x2={310} y2={y + 95} className={FIO} strokeWidth={2} />
      <line x1={260} y1={y + 95} x2={260} y2={y + 110} className={FIO} strokeWidth={2} />
    </g>
  )
}

export function CircuitoEquivalenteMono() {
  return (
    <svg viewBox="0 0 475 290" className="w-full h-auto" role="img" aria-label="Circuito equivalente do motor monofásico">
      <Fonte x={30} y={150} />
      <text x={50} y={154} className={TXT}>
        V
      </text>
      <line x1={30} y1={30} x2={30} y2={136} className={FIO} strokeWidth={2} />
      <line x1={30} y1={164} x2={30} y2={272} className={FIO} strokeWidth={2} />
      <line x1={30} y1={30} x2={70} y2={30} className={FIO} strokeWidth={2} />
      <ResistorH x={70} y={30} w={40} />
      <text x={80} y={18} className={TXT}>
        R1
      </text>
      <line x1={110} y1={30} x2={135} y2={30} className={FIO} strokeWidth={2} />
      <BobinaH x={135} y={30} voltas={4} passo={11} />
      <text x={148} y={18} className={TXT}>
        jX1
      </text>
      <line x1={179} y1={30} x2={260} y2={30} className={FIO} strokeWidth={2} />
      <text x={70} y={52} className="fill-line text-[11px]">
        I1 →
      </text>
      <Bloco y={30} rotulo="0,5R2/s" />
      <Bloco y={140} rotulo="0,5R2/(2−s)" />
      <line x1={260} y1={250} x2={260} y2={272} className={FIO} strokeWidth={2} />
      <line x1={30} y1={272} x2={260} y2={272} className={FIO} strokeWidth={2} />
      {/* chaves laterais */}
      <path d="M 404 45 h 8 v 80 h -8" className="stroke-emerald-400" fill="none" strokeWidth={2} />
      <text x={418} y={78} className="fill-emerald-400 text-[11px] font-semibold">
        0,5ZF
      </text>
      <text x={418} y={92} className="fill-emerald-400 text-[10px]">
        (direto)
      </text>
      <path d="M 404 155 h 8 v 80 h -8" className="stroke-red-300" fill="none" strokeWidth={2} />
      <text x={418} y={188} className="fill-red-300 text-[11px] font-semibold">
        0,5ZB
      </text>
      <text x={418} y={202} className="fill-red-300 text-[10px]">
        (inverso)
      </text>
      <text x={110} y={110} className={TXT_PEQ}>
        Queda VF = I1·0,5ZF
      </text>
      <text x={110} y={214} className={TXT_PEQ}>
        Queda VB = I1·0,5ZB
      </text>
    </svg>
  )
}

// ---------- animação: campo pulsante = dois campos girantes ----------

export function CampoDuploAnimado() {
  const [modo, setModo] = useState<'pulsante' | 'girante'>('pulsante')
  const [rodando, setRodando] = useState(true)
  const [t, setT] = useState(0)
  const ref = useRef<number | null>(null)

  useEffect(() => {
    if (!rodando) return
    let ultimo = performance.now()
    const passo = (agora: number) => {
      setT((v) => v + (agora - ultimo) / 1000)
      ultimo = agora
      ref.current = requestAnimationFrame(passo)
    }
    ref.current = requestAnimationFrame(passo)
    return () => {
      if (ref.current) cancelAnimationFrame(ref.current)
    }
  }, [rodando])

  const w = 2 * Math.PI * 0.35 * t // ~0,35 volta por segundo
  const C = 120
  const R = 80
  // Pulsante: B = Bm·cos(ωt) no eixo vertical. Metades giram em sentidos opostos.
  const bPuls = Math.cos(w)
  const fx = 0.5 * Math.sin(w)
  const fy = 0.5 * Math.cos(w)
  const bx = -0.5 * Math.sin(w)
  const by = 0.5 * Math.cos(w)
  // Girante: principal (vertical, cos) + auxiliar (horizontal, sen) defasados 90°.
  const gx = Math.sin(w)
  const gy = Math.cos(w)

  const P = (x: number, y: number) => [C + x * R, C - y * R] as const

  const seta = (x: number, y: number, cls: string, x0 = 0, y0 = 0, larg = 3) => {
    const [ax, ay] = P(x0, y0)
    const [bx2, by2] = P(x, y)
    return <line x1={ax} y1={ay} x2={bx2} y2={by2} className={cls} strokeWidth={larg} markerEnd="url(#ponta)" strokeLinecap="round" />
  }

  return (
    <div className="border border-line/25 rounded bg-bg/60 p-4">
      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={() => setModo('pulsante')}
          className={`px-3 py-1.5 rounded text-sm ${modo === 'pulsante' ? 'bg-line text-bg font-semibold' : 'bg-surface text-muted hover:text-text'}`}
        >
          Só o principal (1 fase)
        </button>
        <button
          onClick={() => setModo('girante')}
          className={`px-3 py-1.5 rounded text-sm ${modo === 'girante' ? 'bg-line text-bg font-semibold' : 'bg-surface text-muted hover:text-text'}`}
        >
          Principal + auxiliar (90°)
        </button>
        <button onClick={() => setRodando((r) => !r)} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded text-sm bg-surface text-muted hover:text-text">
          {rodando ? <Pause size={14} /> : <Play size={14} />} {rodando ? 'Pausar' : 'Continuar'}
        </button>
      </div>
      <div className="grid md:grid-cols-[260px_1fr] gap-4 items-center">
        <svg viewBox="0 0 240 240" className="w-full max-w-[260px] mx-auto" role="img" aria-label="Animação do campo magnético">
          <defs>
            <marker id="ponta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
            </marker>
          </defs>
          <circle cx={C} cy={C} r={R} className="stroke-line/30" fill="none" strokeDasharray="3 4" />
          <circle cx={C} cy={C} r={R / 2} className="stroke-line/15" fill="none" strokeDasharray="2 4" />
          <line x1={C} y1={C - R - 12} x2={C} y2={C + R + 12} className="stroke-line/25" />
          {modo === 'pulsante' ? (
            <>
              {seta(fx, fy, 'stroke-emerald-400', 0, 0, 2.5)}
              {seta(fx + bx, fy + by, 'stroke-red-300', fx, fy, 2.5)}
              {seta(0, bPuls, 'stroke-accent', 0, 0, 4)}
            </>
          ) : (
            <>
              <line x1={C - R - 12} y1={C} x2={C + R + 12} y2={C} className="stroke-line/25" />
              {seta(0, gy, 'stroke-line', 0, 0, 2)}
              {seta(gx, gy, 'stroke-accent/70', 0, gy, 2)}
              {seta(gx, gy, 'stroke-accent', 0, 0, 4)}
            </>
          )}
          <circle cx={C} cy={C} r={3} className="fill-text" />
        </svg>
        <div className="text-sm leading-relaxed space-y-2">
          {modo === 'pulsante' ? (
            <>
              <p>
                <span className="text-accent font-semibold">Seta laranja:</span> o campo de uma bobina só. Ela não gira: fica na
                mesma direção, cresce, zera e inverte (B = Bm·sen ωt·cos α).
              </p>
              <p>
                <span className="text-emerald-400 font-semibold">Verde</span> e <span className="text-red-300 font-semibold">vermelha</span>:
                duas setas com <b>metade do tamanho</b> girando em <b>sentidos opostos</b>. Somadas, elas dão exatamente a laranja.
              </p>
              <p className="text-muted">
                Com o rotor parado, cada uma puxa para um lado com a mesma força: torque zero. Isso é a teoria do campo girante
                duplo.
              </p>
            </>
          ) : (
            <>
              <p>
                Agora há <b>duas bobinas a 90° no espaço</b> (principal na vertical, auxiliar na horizontal) com correntes{' '}
                <b>defasadas 90° no tempo</b>.
              </p>
              <p>
                A soma (<span className="text-accent font-semibold">seta laranja</span>) tem tamanho constante e <b>gira</b>. É o
                mesmo princípio do motor bifásico. Com campo girante, o motor parte sozinho.
              </p>
              <p className="text-muted">
                Na prática a defasagem não chega a 90° (fase dividida dá uns 25° a 45°). O campo então fica elíptico, mas ainda
                gira e ainda dá partida.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ---------- polo sombreado ----------

export function PoloSombreado() {
  return (
    <div className="border border-line/25 rounded bg-bg/60 p-4">
      <style>{`
        @keyframes onda-fluxo { 0%, 100% { opacity: .12 } 40% { opacity: 1 } }
        .onda-fluxo { animation: onda-fluxo 2.4s ease-in-out infinite; }
      `}</style>
      <svg viewBox="0 0 360 230" className="w-full h-auto max-w-xl mx-auto" role="img" aria-label="Motor de polos sombreados">
        {/* núcleo do estator */}
        <path d="M 60 30 H 300 V 200 H 60 Z M 80 50 V 180 H 280 V 50 Z" className="fill-line/15 stroke-line/60" fillRule="evenodd" />
        {/* polos */}
        <rect x={140} y={50} width={80} height={30} className="fill-line/25 stroke-line/60" />
        <rect x={140} y={150} width={80} height={30} className="fill-line/25 stroke-line/60" />
        {/* bobina */}
        <rect x={60} y={95} width={20} height={40} className="fill-accent/30 stroke-accent" />
        <text x={70} y={150} textAnchor="middle" className="fill-accent text-[10px]">
          bobina
        </text>
        {/* anéis de sombra (parte direita de cima, parte esquerda de baixo) */}
        <rect x={200} y={62} width={20} height={20} className="fill-none stroke-orange-400" strokeWidth={4} />
        <rect x={140} y={148} width={20} height={20} className="fill-none stroke-orange-400" strokeWidth={4} />
        <text x={226} y={66} className="fill-orange-400 text-[10px] font-semibold">
          anel de cobre
        </text>
        <text x={226} y={78} className="fill-orange-400 text-[10px]">
          (espira em curto)
        </text>
        {/* rotor */}
        <circle cx={180} cy={115} r={28} className="stroke-line fill-bg" strokeWidth={2} />
        <path d="M 160 95 A 28 28 0 0 1 200 95" className="stroke-emerald-400" fill="none" strokeWidth={2} markerEnd="url(#ponta-polo)" />
        <defs>
          <marker id="ponta-polo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" className="fill-emerald-400" />
          </marker>
        </defs>
        {/* onda de fluxo na face do polo de cima: da parte livre para a sombreada */}
        {[150, 170, 190, 210].map((x, i) => (
          <rect key={x} x={x - 6} y={84} width={12} height={8} className="fill-accent onda-fluxo" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        <text x={180} y={218} textAnchor="middle" className="fill-muted text-[10px]">
          O fluxo “anda” da parte sem anel para a parte com anel → o rotor segue nesse sentido
        </text>
      </svg>
    </div>
  )
}
