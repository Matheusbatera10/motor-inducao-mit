import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

// Desenhos da máquina CC em SVG: circuitos por tipo de excitação, comutador animado,
// escorvamento interativo, curvas características e o simulador de controle de velocidade.

const FIO = 'stroke-text/80'
const TXT = 'fill-text text-[11px]'
const TXT_PEQ = 'fill-muted text-[10px]'

const fmt = (x: number, c = 0) => x.toLocaleString('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c })

// ---------- símbolos ----------

function ResistorH({ x, y, w = 40, cor = FIO }: { x: number; y: number; w?: number; cor?: string }) {
  const p = w / 8
  let d = `M ${x} ${y}`
  for (let i = 0; i < 8; i++) d += ` L ${x + p * (i + 0.5)} ${y + (i % 2 ? 6 : -6)}`
  d += ` L ${x + w} ${y}`
  return <path d={d} className={cor} fill="none" strokeWidth={2} />
}

function ResistorV({ x, y, h = 36, ajustavel = false }: { x: number; y: number; h?: number; ajustavel?: boolean }) {
  const p = h / 8
  let d = `M ${x} ${y}`
  for (let i = 0; i < 8; i++) d += ` L ${x + (i % 2 ? 6 : -6)} ${y + p * (i + 0.5)}`
  d += ` L ${x} ${y + h}`
  return (
    <g>
      <path d={d} className={FIO} fill="none" strokeWidth={2} />
      {ajustavel && (
        <>
          <line x1={x - 12} y1={y + h - 4} x2={x + 12} y2={y + 4} className="stroke-accent" strokeWidth={1.8} />
          <path d={`M ${x + 12} ${y + 4} l -7 1 l 4 5 z`} className="fill-accent" />
        </>
      )}
    </g>
  )
}

function BobinaV({ x, y, voltas = 4, passo = 10, cor = 'stroke-line' }: { x: number; y: number; voltas?: number; passo?: number; cor?: string }) {
  let d = `M ${x} ${y}`
  for (let i = 0; i < voltas; i++) d += ` a ${passo / 2} ${passo / 2} 0 0 1 0 ${passo}`
  return <path d={d} className={cor} fill="none" strokeWidth={2} />
}

function BobinaH({ x, y, voltas = 4, passo = 12, cor = 'stroke-accent' }: { x: number; y: number; voltas?: number; passo?: number; cor?: string }) {
  let d = `M ${x} ${y}`
  for (let i = 0; i < voltas; i++) d += ` a ${passo / 2} ${passo / 2} 0 0 1 ${passo} 0`
  return <path d={d} className={cor} fill="none" strokeWidth={2} />
}

function Armadura({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={22} className="stroke-line" fill="none" strokeWidth={2} />
      <rect x={x - 6} y={y - 30} width={12} height={9} className="fill-text/80" />
      <rect x={x - 6} y={y + 21} width={12} height={9} className="fill-text/80" />
      <text x={x} y={y + 4} textAnchor="middle" className="fill-line text-[12px] font-semibold">
        Ea
      </text>
      <text x={x + 12} y={y - 26} className={TXT}>
        +
      </text>
      <text x={x + 12} y={y + 34} className={TXT}>
        −
      </text>
    </g>
  )
}

/** Seta de corrente horizontal (dir = 1 para a direita, −1 para a esquerda). */
function SetaH({ x, y, dir, rotulo, cor = 'fill-accent' }: { x: number; y: number; dir: 1 | -1; rotulo: string; cor?: string }) {
  return (
    <g>
      <path d={`M ${x} ${y} l ${-8 * dir} -5 l 0 10 z`} className={cor} />
      <text x={x - 4 * dir} y={y - 9} textAnchor="middle" className={`${cor} text-[11px] font-semibold`}>
        {rotulo}
      </text>
    </g>
  )
}

function SetaV({ x, y, rotulo, cor = 'fill-accent' }: { x: number; y: number; rotulo: string; cor?: string }) {
  return (
    <g>
      <path d={`M ${x} ${y} l -5 -8 l 10 0 z`} className={cor} />
      <text x={x - 9} y={y - 1} textAnchor="end" className={`${cor} text-[11px] font-semibold`}>
        {rotulo}
      </text>
    </g>
  )
}

// ---------- circuitos por excitação ----------

export type TipoExc = 'independente' | 'shunt' | 'serie' | 'composto'
export type Modo = 'gerador' | 'motor'

export function CircuitoCC({ tipo, modo }: { tipo: TipoExc; modo: Modo }) {
  const xa = 160 // armadura
  const yt = 40
  const yb = 190
  const ym = (yt + yb) / 2
  const xt = 400 // terminais
  const xs = 330 // ramo shunt
  const temSerie = tipo === 'serie' || tipo === 'composto'
  const temShunt = tipo === 'shunt' || tipo === 'composto'
  const dir: 1 | -1 = modo === 'gerador' ? 1 : -1
  const ger = modo === 'gerador'
  return (
    <svg viewBox="0 0 470 225" className="w-full h-auto" role="img" aria-label={`${modo} CC ${tipo}`}>
      {/* armadura e trilhos */}
      <line x1={xa} y1={yt} x2={xa} y2={ym - 30} className={FIO} strokeWidth={2} />
      <line x1={xa} y1={ym + 30} x2={xa} y2={yb} className={FIO} strokeWidth={2} />
      <Armadura x={xa} y={ym} />
      <line x1={xa} y1={yt} x2={190} y2={yt} className={FIO} strokeWidth={2} />
      <ResistorH x={190} y={yt} w={40} />
      <text x={210} y={yt - 12} textAnchor="middle" className={TXT}>
        Ra
      </text>
      {temSerie ? (
        <>
          <line x1={230} y1={yt} x2={245} y2={yt} className={FIO} strokeWidth={2} />
          <BobinaH x={245} y={yt} voltas={4} passo={11} />
          <text x={267} y={yt - 12} textAnchor="middle" className="fill-accent text-[11px] font-semibold">
            Rs (série)
          </text>
          <line x1={289} y1={yt} x2={xt} y2={yt} className={FIO} strokeWidth={2} />
        </>
      ) : (
        <line x1={230} y1={yt} x2={xt} y2={yt} className={FIO} strokeWidth={2} />
      )}
      <line x1={xa} y1={yb} x2={xt} y2={yb} className={FIO} strokeWidth={2} />
      <SetaH x={tipo === 'serie' || tipo === 'composto' ? 180 : 255} y={yt} dir={dir} rotulo="Ia" />

      {/* ramo shunt */}
      {temShunt && (
        <>
          <circle cx={xs} cy={yt} r={2.5} className="fill-text" />
          <circle cx={xs} cy={yb} r={2.5} className="fill-text" />
          <line x1={xs} y1={yt} x2={xs} y2={62} className={FIO} strokeWidth={2} />
          <ResistorV x={xs} y={62} h={34} ajustavel />
          <text x={xs + 16} y={84} className={TXT_PEQ}>
            Raj
          </text>
          <line x1={xs} y1={96} x2={xs} y2={110} className={FIO} strokeWidth={2} />
          <BobinaV x={xs} y={110} voltas={5} passo={9} />
          <text x={xs + 13} y={136} className="fill-line text-[11px] font-semibold">
            Rf
          </text>
          <line x1={xs} y1={155} x2={xs} y2={yb} className={FIO} strokeWidth={2} />
          <SetaV x={xs} y={60} rotulo="If" cor="fill-line" />
        </>
      )}

      {/* terminais e VT */}
      <circle cx={xt} cy={yt} r={3.5} className="fill-bg stroke-text" strokeWidth={1.5} />
      <circle cx={xt} cy={yb} r={3.5} className="fill-bg stroke-text" strokeWidth={1.5} />
      <line x1={xt - 16} y1={yb - 10} x2={xt - 16} y2={yt + 12} className="stroke-muted" strokeWidth={1.2} />
      <path d={`M ${xt - 16} ${yt + 10} l -4 8 l 8 0 z`} className="fill-muted" />
      <text x={xt - 22} y={ym + 4} textAnchor="end" className={TXT}>
        VT
      </text>
      <SetaH x={xt - 25} y={yt} dir={dir} rotulo="IL" cor="fill-emerald-400" />
      <rect x={xt + 18} y={yt + 30} width={36} height={90} rx={3} className={ger ? 'stroke-emerald-400' : 'stroke-red-300'} fill="none" strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={xt} y1={yt} x2={xt + 36} y2={yt} className={FIO} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={xt + 36} y1={yt} x2={xt + 36} y2={yt + 30} className={FIO} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={xt} y1={yb} x2={xt + 36} y2={yb} className={FIO} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={xt + 36} y1={yb} x2={xt + 36} y2={yt + 120} className={FIO} strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={xt + 40} y={ym} textAnchor="middle" transform={`rotate(-90 ${xt + 40} ${ym})`} className={`${ger ? 'fill-emerald-400' : 'fill-red-300'} text-[11px] font-semibold`}>
        {ger ? 'CARGA' : 'FONTE'}
      </text>

      {/* campo independente: circuito separado à esquerda */}
      {tipo === 'independente' && (
        <g>
          <line x1={20} y1={60} x2={95} y2={60} className={FIO} strokeWidth={2} />
          <line x1={20} y1={170} x2={95} y2={170} className={FIO} strokeWidth={2} />
          <line x1={20} y1={60} x2={20} y2={100} className={FIO} strokeWidth={2} />
          <line x1={20} y1={130} x2={20} y2={170} className={FIO} strokeWidth={2} />
          <line x1={8} y1={108} x2={32} y2={108} className={FIO} strokeWidth={2} />
          <line x1={13} y1={118} x2={27} y2={118} className={FIO} strokeWidth={3} />
          <text x={12} y={102} className={TXT_PEQ}>
            +
          </text>
          <text x={36} y={118} className={TXT}>
            Vf
          </text>
          <line x1={95} y1={60} x2={95} y2={70} className={FIO} strokeWidth={2} />
          <ResistorV x={95} y={70} h={30} ajustavel />
          <line x1={95} y1={100} x2={95} y2={112} className={FIO} strokeWidth={2} />
          <BobinaV x={95} y={112} voltas={4} passo={9} />
          <line x1={95} y1={148} x2={95} y2={170} className={FIO} strokeWidth={2} />
          <text x={58} y={52} textAnchor="middle" className="fill-line text-[11px] font-semibold">
            If (fonte própria)
          </text>
        </g>
      )}

      {ger && <path d={`M ${xa - 48} ${ym + 40} a 16 16 0 1 1 10 -24`} className="stroke-muted" fill="none" strokeWidth={1.4} markerEnd="" />}
      <text x={xa - 52} y={ym + 58} textAnchor="middle" className={TXT_PEQ}>
        {ger ? 'máquina primária gira' : 'eixo → carga'}
      </text>
    </svg>
  )
}

const EQS: Record<Modo, Record<TipoExc, string[]>> = {
  gerador: {
    independente: ['Ia = IL', 'VT = Ea − Ra·Ia', 'Vf = (Raj + Rf)·If'],
    shunt: ['Ia = IL + If', 'VT = Ea − Ra·Ia', 'If = VT / (Rf + Raj)'],
    serie: ['Ia = Is = IL', 'VT = Ea − (Ra + Rs)·Ia'],
    composto: ['Ia = IL + If = Is (longo)', 'VT = Ea − (Ra + Rs)·Ia', 'If = VT / (Rf + Raj)'],
  },
  motor: {
    independente: ['Ia = IL', 'VT = Ea + Ra·Ia', 'ω = (VT − Ra·Ia)/(Kφ)'],
    shunt: ['Ia = IL − If', 'VT = Ea + Ra·Ia', 'If = VT / (Rf + Raj)'],
    serie: ['Ia = Is = IL', 'VT = Ea + (Ra + Rs)·Ia', 'τ ∝ Ia²'],
    composto: ['Ia = IL − If = Is (longo)', 'VT = Ea + (Ra + Rs)·Ia', 'If = VT / (Rf + Raj)'],
  },
}

const NOMES_EXC: Record<TipoExc, string> = { independente: 'Independente', shunt: 'Shunt (derivação)', serie: 'Série', composto: 'Composto' }

export function ExploradorCircuitos({ modoInicial = 'gerador' }: { modoInicial?: Modo }) {
  const [modo, setModo] = useState<Modo>(modoInicial)
  const [tipo, setTipo] = useState<TipoExc>('shunt')
  return (
    <div className="border border-line/25 rounded bg-surface p-4">
      <div className="flex flex-wrap gap-1.5 mb-2">
        {(['gerador', 'motor'] as const).map((m) => (
          <button key={m} onClick={() => setModo(m)} className={`px-3 py-1.5 rounded text-sm ${modo === m ? 'bg-accent text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}>
            {m === 'gerador' ? 'Gerador' : 'Motor'}
          </button>
        ))}
        <span className="w-px bg-line/20 mx-1" />
        {(Object.keys(NOMES_EXC) as TipoExc[]).map((t) => (
          <button key={t} onClick={() => setTipo(t)} className={`px-3 py-1.5 rounded text-sm ${tipo === t ? 'bg-line text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}>
            {NOMES_EXC[t]}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-[1fr_220px] gap-4 items-center">
        <div className="bg-bg/60 rounded p-2">
          <CircuitoCC tipo={tipo} modo={modo} />
        </div>
        <div className="space-y-1.5">
          <div className="text-xs font-mono text-muted">Equações ({modo})</div>
          {EQS[modo][tipo].map((e) => (
            <div key={e} className="font-mono text-accent text-sm">
              {e}
            </div>
          ))}
          <div className="font-mono text-line text-sm">Ea = K·φ·ω</div>
          <p className="text-xs text-muted pt-1">
            {modo === 'gerador' ? 'Gerador: Ea > VT, a corrente SAI da armadura para a carga.' : 'Motor: VT > Ea, a corrente ENTRA da fonte na armadura.'}
          </p>
        </div>
      </div>
    </div>
  )
}

// ---------- comutador animado ----------

export function ComutadorAnimado() {
  const [com, setCom] = useState(true)
  const [bobinas, setBobinas] = useState(1)
  const [rodando, setRodando] = useState(true)
  const [th, setTh] = useState(0)
  const ref = useRef<number>(0)
  useEffect(() => {
    if (!rodando) return
    let ant = performance.now()
    const passo = (t: number) => {
      setTh((x) => (x + ((t - ant) / 1000) * 1.6) % (4 * Math.PI))
      ant = t
      ref.current = requestAnimationFrame(passo)
    }
    ref.current = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(ref.current)
  }, [rodando])

  // tensão numa espira: forma trapezoidal (B constante debaixo da face polar)
  const espira = (a: number) => {
    const s = Math.sin(a)
    return Math.max(-1, Math.min(1, s * 1.6))
  }
  const saida = (a: number) => {
    if (!com) return espira(a)
    let soma = 0
    for (let i = 0; i < bobinas; i++) soma += Math.abs(espira(a + (i * Math.PI) / bobinas))
    return soma / bobinas
  }
  const W = 300
  const H = 140
  const x0 = 20
  const y0 = 75
  const pts: string[] = []
  for (let i = 0; i <= 200; i++) {
    const a = (i / 200) * 4 * Math.PI
    pts.push(`${x0 + (i / 200) * (W - 30)},${y0 - saida(a) * 50}`)
  }
  const px = x0 + (th / (4 * Math.PI)) * (W - 30)
  const py = y0 - saida(th) * 50

  // posição dos lados da espira (vista frontal)
  const cx = 95
  const cy = 80
  const r = 42
  const a1 = th + Math.PI / 2
  const lado = (a: number) => ({ x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) })
  const p1 = lado(a1)
  const p2 = lado(a1 + Math.PI)
  const entra = (p: { x: number }) => p.x < cx // lado debaixo do polo N (esquerda): ⊗

  return (
    <div className="border border-line/25 rounded bg-surface p-4">
      <div className="flex flex-wrap gap-1.5 mb-3 items-center">
        <button onClick={() => setCom(false)} className={`px-3 py-1.5 rounded text-sm ${!com ? 'bg-line text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}>
          Sem comutador (anéis)
        </button>
        <button onClick={() => setCom(true)} className={`px-3 py-1.5 rounded text-sm ${com ? 'bg-line text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}>
          Com comutador
        </button>
        {com && (
          <span className="flex gap-1 ml-2 text-xs items-center text-muted">
            Bobinas:
            {[1, 2, 8].map((b) => (
              <button key={b} onClick={() => setBobinas(b)} className={`px-2 py-1 rounded ${bobinas === b ? 'bg-accent text-bg font-semibold' : 'bg-bg hover:text-text'}`}>
                {b === 8 ? 'muitas' : b}
              </button>
            ))}
          </span>
        )}
        <button onClick={() => setRodando((x) => !x)} className="ml-auto p-1.5 rounded bg-bg text-muted hover:text-text" aria-label={rodando ? 'Pausar' : 'Continuar'}>
          {rodando ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
      <div className="grid md:grid-cols-[260px_1fr] gap-3 items-center">
        <svg viewBox="0 0 190 165" className="w-full h-auto max-w-[260px] mx-auto">
          <path d="M 10 30 h 25 v 100 h -25" className="stroke-red-300" fill="none" strokeWidth={2} />
          <text x={20} y={85} className="fill-red-300 text-[14px] font-bold">
            N
          </text>
          <path d="M 180 30 h -25 v 100 h 25" className="stroke-sky-300" fill="none" strokeWidth={2} />
          <text x={161} y={85} className="fill-sky-300 text-[14px] font-bold">
            S
          </text>
          {[44, 62, 80, 98, 116].map((y) => (
            <line key={y} x1={38} y1={y} x2={152} y2={y} className="stroke-line/20" strokeWidth={1} />
          ))}
          <circle cx={cx} cy={cy} r={r} className="stroke-line/50" fill="none" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className="stroke-accent" strokeWidth={2} />
          {[p1, p2].map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={7} className="fill-bg stroke-accent" strokeWidth={2} />
              {entra(p) ? (
                <path d={`M ${p.x - 4} ${p.y - 4} L ${p.x + 4} ${p.y + 4} M ${p.x + 4} ${p.y - 4} L ${p.x - 4} ${p.y + 4}`} className="stroke-accent" strokeWidth={1.6} />
              ) : (
                <circle cx={p.x} cy={p.y} r={2} className="fill-accent" />
              )}
            </g>
          ))}
          <text x={95} y={158} textAnchor="middle" className={TXT_PEQ}>
            ⊗ entra · ⊙ sai (tensão induzida)
          </text>
        </svg>
        <svg viewBox={`0 0 ${W} ${H + 10}`} className="w-full h-auto max-w-[480px]">
          <line x1={x0} y1={y0} x2={W - 5} y2={y0} className="stroke-muted/60" strokeWidth={1} />
          <line x1={x0} y1={10} x2={x0} y2={H} className="stroke-muted/60" strokeWidth={1} />
          <text x={x0 + 4} y={16} className={TXT_PEQ}>
            tensão nos terminais
          </text>
          <text x={W - 8} y={y0 + 14} textAnchor="end" className={TXT_PEQ}>
            ângulo (2 voltas)
          </text>
          <polyline points={pts.join(' ')} className={com ? 'stroke-emerald-400' : 'stroke-red-300'} fill="none" strokeWidth={2} />
          <circle cx={px} cy={py} r={4} className="fill-accent" />
        </svg>
      </div>
      <p className="text-xs text-muted mt-2">
        {!com
          ? 'Com anéis contínuos, a tensão troca de sinal a cada meia volta: isso é a tensão ALTERNADA que existe dentro da máquina.'
          : bobinas === 1
            ? 'O comutador inverte a ligação a cada meia volta: a tensão fica sempre positiva, mas pulsante.'
            : bobinas === 2
              ? 'Duas bobinas (4 lâminas): a ondulação já diminui bastante.'
              : 'Muitas bobinas e lâminas: a tensão fica praticamente contínua. É assim na máquina real.'}
      </p>
    </div>
  )
}

// ---------- escorvamento interativo (curva do exercício: Ea = 300·If/(2+If) a 800 rpm) ----------

export function Escorvamento() {
  const [rf, setRf] = useState(30)
  const [n, setN] = useState(720)
  const k = n / 800
  const ea = (i: number) => (k * 300 * i) / (2 + i)
  const rCrit = 150 * k
  const iEq = (300 * k) / rf - 2
  const escorva = iEq > 0
  const vt = escorva ? rf * iEq : 0
  const W = 360
  const H = 230
  const X = (i: number) => 40 + (i / 14) * (W - 60)
  const Y = (v: number) => H - 30 - (v / 280) * (H - 50)
  const curva: string[] = []
  for (let i = 0; i <= 80; i++) {
    const If = (i / 80) * 14
    curva.push(`${X(If)},${Y(ea(If))}`)
  }
  // escada a partir do residual
  const res = 6 * k
  const escada: string[] = [`${X(0)},${Y(res)}`]
  let e = res
  for (let s = 0; s < 18; s++) {
    const i = e / rf
    if (i > 14) break
    escada.push(`${X(i)},${Y(e)}`)
    const e2 = Math.max(ea(i), res)
    escada.push(`${X(i)},${Y(e2)}`)
    if (Math.abs(e2 - e) < 0.5) break
    e = e2
  }
  const iFimReta = Math.min(14, 280 / rf)
  return (
    <div className="border border-line/25 rounded bg-surface p-4">
      <div className="grid md:grid-cols-[1fr_230px] gap-4 items-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          <line x1={40} y1={H - 30} x2={W - 10} y2={H - 30} className="stroke-muted/60" />
          <line x1={40} y1={10} x2={40} y2={H - 30} className="stroke-muted/60" />
          <text x={W - 12} y={H - 14} textAnchor="end" className={TXT_PEQ}>
            If (A)
          </text>
          <text x={44} y={18} className={TXT_PEQ}>
            Ea, VT (V)
          </text>
          {[0, 2, 4, 6, 8, 10, 12, 14].map((i) => (
            <text key={i} x={X(i)} y={H - 18} textAnchor="middle" className={TXT_PEQ}>
              {i}
            </text>
          ))}
          {[100, 200].map((v) => (
            <text key={v} x={34} y={Y(v) + 3} textAnchor="end" className={TXT_PEQ}>
              {v}
            </text>
          ))}
          <line x1={X(0)} y1={Y(0)} x2={X(Math.min(14, 280 / rCrit))} y2={Y(Math.min(14, 280 / rCrit) * rCrit)} className="stroke-red-300/70" strokeDasharray="5 4" strokeWidth={1.4} />
          <polyline points={curva.join(' ')} className="stroke-line" fill="none" strokeWidth={2.2} />
          <line x1={X(0)} y1={Y(0)} x2={X(iFimReta)} y2={Y(iFimReta * rf)} className="stroke-accent" strokeWidth={1.8} />
          {escorva && <polyline points={escada.join(' ')} className="stroke-emerald-400" fill="none" strokeWidth={1.3} />}
          {escorva && <circle cx={X(iEq)} cy={Y(vt)} r={5} className="fill-emerald-400" />}
          <circle cx={X(0)} cy={Y(res)} r={3} className="fill-text" />
          <text x={X(0) + 6} y={Y(res) + 12} className={TXT_PEQ}>
            residual
          </text>
        </svg>
        <div className="space-y-3 text-sm">
          <label className="block text-xs text-muted">
            Resistência total do campo Rf = <span className="text-accent font-mono">{fmt(rf, 1)} Ω</span>
            <input type="range" min={10} max={180} step={0.5} value={rf} onChange={(e) => setRf(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
          </label>
          <label className="block text-xs text-muted">
            Velocidade n = <span className="text-accent font-mono">{n} rpm</span>
            <input type="range" min={300} max={1000} step={10} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
          </label>
          <div className="font-mono text-xs space-y-1">
            <div>
              <span className="text-line">━</span> curva Ea(If) a {n} rpm
            </div>
            <div>
              <span className="text-accent">━</span> reta do campo VT = Rf·If
            </div>
            <div>
              <span className="text-red-300">┅</span> Rf crítica = {fmt(rCrit, 1)} Ω
            </div>
          </div>
          <div className={`rounded p-2 text-sm ${escorva ? 'bg-emerald-400/10 text-emerald-300' : 'bg-red-400/10 text-red-300'}`}>
            {escorva ? (
              <>
                Escorva: If = {fmt(iEq, 2)} A e <b>VT em vazio = {fmt(vt, 1)} V</b>
              </>
            ) : (
              <>Não escorva: Rf ({fmt(rf, 1)} Ω) está acima da crítica. A tensão fica no residual.</>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => { setRf(30); setN(720) }} className="px-2 py-1 rounded text-xs bg-bg text-muted hover:text-text">
              Exercício item b)
            </button>
            <button onClick={() => { setRf(28.125); setN(800) }} className="px-2 py-1 rounded text-xs bg-bg text-muted hover:text-text">
              Rf do item a)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------- curvas características ----------

export function CurvaTerminal() {
  const W = 360
  const H = 220
  const X = (i: number) => 40 + i * (W - 135)
  const Y = (v: number) => H - 30 - v * (H - 55)
  const linha = (f: (x: number) => number) => {
    const p: string[] = []
    for (let i = 0; i <= 40; i++) {
      const x = (i / 40) * 1.05
      p.push(`${X(x)},${Y(f(x))}`)
    }
    return p.join(' ')
  }
  const curvas = [
    { nome: 'Supercomposto', cor: 'stroke-emerald-400', tx: 'fill-emerald-400', f: (x: number) => 0.8 + 0.22 * x - 0.08 * x * x },
    { nome: 'Composto plano', cor: 'stroke-accent', tx: 'fill-accent', f: (x: number) => 0.8 + 0.12 * x - 0.12 * x * x },
    { nome: 'Subcomposto', cor: 'stroke-sky-300', tx: 'fill-sky-300', f: (x: number) => 0.8 - 0.03 * x - 0.1 * x * x },
    { nome: 'Independente', cor: 'stroke-line', tx: 'fill-line', f: (x: number) => 0.8 - 0.1 * x - 0.06 * x * x },
    { nome: 'Shunt', cor: 'stroke-red-300', tx: 'fill-red-300', f: (x: number) => 0.8 - 0.12 * x - 0.22 * x * x * x },
  ]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <line x1={40} y1={H - 30} x2={W - 10} y2={H - 30} className="stroke-muted/60" />
      <line x1={40} y1={10} x2={40} y2={H - 30} className="stroke-muted/60" />
      <text x={W - 12} y={H - 14} textAnchor="end" className={TXT_PEQ}>
        IL (carga)
      </text>
      <text x={44} y={18} className={TXT_PEQ}>
        VT
      </text>
      <line x1={X(1)} y1={Y(0)} x2={X(1)} y2={Y(1)} className="stroke-muted/40" strokeDasharray="3 3" />
      <text x={X(1)} y={H - 18} textAnchor="middle" className={TXT_PEQ}>
        IN
      </text>
      <line x1={40} y1={Y(0.8)} x2={W - 20} y2={Y(0.8)} className="stroke-muted/30" strokeDasharray="3 3" />
      <text x={36} y={Y(0.8) + 3} textAnchor="end" className={TXT_PEQ}>
        Vvazio
      </text>
      {curvas.map((c, i) => (
        <g key={c.nome}>
          <polyline points={linha(c.f)} className={c.cor} fill="none" strokeWidth={2} />
          <text x={X(1.05) + 5} y={Y(c.f(1.05)) + [-2, 2, -2, 8, 3][i]} className={`${c.tx} text-[10px] font-semibold`}>
            {c.nome}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function CurvaMotores() {
  const W = 360
  const H = 220
  const X = (t: number) => 40 + t * (W - 70)
  const Y = (w: number) => H - 30 - w * (H - 55)
  const linha = (f: (t: number) => number, t0 = 0) => {
    const p: string[] = []
    for (let i = 0; i <= 60; i++) {
      const t = t0 + (i / 60) * (1.05 - t0)
      p.push(`${X(t)},${Y(Math.min(1.02, f(t)))}`)
    }
    return p.join(' ')
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <line x1={40} y1={H - 30} x2={W - 10} y2={H - 30} className="stroke-muted/60" />
      <line x1={40} y1={10} x2={40} y2={H - 30} className="stroke-muted/60" />
      <text x={W - 12} y={H - 14} textAnchor="end" className={TXT_PEQ}>
        torque (carga)
      </text>
      <text x={44} y={18} className={TXT_PEQ}>
        velocidade
      </text>
      <polyline points={linha((t) => 0.62 - 0.08 * t)} className="stroke-line" fill="none" strokeWidth={2.2} />
      <text x={X(0.28)} y={Y(0.6) + 15} className="fill-line text-[10px] font-semibold">
        Shunt / independente (quase constante)
      </text>
      <polyline points={linha((t) => 0.78 - 0.32 * t)} className="stroke-accent" fill="none" strokeWidth={2} />
      <text x={W - 12} y={Y(0.44) + 13} textAnchor="end" className="fill-accent text-[10px] font-semibold">
        Composto
      </text>
      <polyline points={linha((t) => 0.16 / Math.sqrt(t), 0.025)} className="stroke-red-300" fill="none" strokeWidth={2.2} />
      <text x={X(0.1)} y={34} className="fill-red-300 text-[10px] font-semibold">
        Série: em vazio DISPARA ↑
      </text>
      <text x={W - 12} y={Y(0.2)} textAnchor="end" className="fill-red-300 text-[10px] font-semibold">
        Série: com carga pesada, anda devagar
      </text>
    </svg>
  )
}

function PainelReacao({ x, carga }: { x: number; carga: boolean }) {
    const inc = carga ? 0.35 : 0
    const cx = x + 85
    const cy = 95
    return (
      <g>
        <path d={`M ${x + 5} 35 h 30 v 120 h -30`} className="stroke-red-300" fill="none" strokeWidth={2} />
        <text x={x + 13} y={100} className="fill-red-300 text-[13px] font-bold">
          N
        </text>
        <path d={`M ${x + 165} 35 h -30 v 120 h 30`} className="stroke-sky-300" fill="none" strokeWidth={2} />
        <text x={x + 150} y={100} className="fill-sky-300 text-[13px] font-bold">
          S
        </text>
        <circle cx={cx} cy={cy} r={44} className="stroke-line/60" fill="none" strokeWidth={1.5} />
        {[-36, -18, 0, 18, 36].map((d) => (
          <path
            key={d}
            d={`M ${x + 37} ${cy + d} C ${cx - 20} ${cy + d - inc * 30}, ${cx + 20} ${cy + d + inc * 30}, ${x + 133} ${cy + d}`}
            className="stroke-accent/70"
            fill="none"
            strokeWidth={1.3}
          />
        ))}
        <line
          x1={cx - 58 * Math.sin(inc)}
          y1={cy - 58 * Math.cos(inc)}
          x2={cx + 58 * Math.sin(inc)}
          y2={cy + 58 * Math.cos(inc)}
          className="stroke-emerald-400"
          strokeWidth={1.8}
          strokeDasharray="5 3"
        />
        <text x={cx} y={176} textAnchor="middle" className="fill-emerald-400 text-[10px] font-semibold">
          {carga ? 'plano neutro DESLOCADO' : 'plano neutro'}
        </text>
        <text x={cx} y={20} textAnchor="middle" className={TXT}>
          {carga ? 'Com carga (Ia alta)' : 'Em vazio (Ia ≈ 0)'}
        </text>
      </g>
    )
}

export function ReacaoArmadura() {
  return (
    <svg viewBox="0 0 360 185" className="w-full h-auto">
      <PainelReacao x={0} carga={false} />
      <PainelReacao x={185} carga />
    </svg>
  )
}

// ---------- simulador de controle de velocidade ----------

type TipoMotor = 'shunt' | 'serie'

export function SimuladorMotor() {
  const [tipo, setTipo] = useState<TipoMotor>('shunt')
  const [vt, setVt] = useState(250)
  const [raj, setRaj] = useState(0)
  const [carga, setCarga] = useState(40)
  const [rodando, setRodando] = useState(true)
  const est = useRef({ w: 0, hist: [] as { w: number; ia: number }[] })
  const [, setTick] = useState(0)
  const par = useRef({ tipo, vt, raj, carga })
  par.current = { tipo, vt, raj, carga }

  const RA = 0.5
  const RF = 250
  const C_SHUNT = 2 // Kφ por ampere de campo
  const RS_TOT = 1
  const C_SERIE = 0.08
  const W_MAX = 420
  const J = 5 // inércia grande de propósito, para o transitório durar ~1 s e dar para ver

  const calc = (w: number) => {
    const p = par.current
    if (p.tipo === 'shunt') {
      const iF = p.vt / (RF + p.raj)
      const kphi = C_SHUNT * iF
      const ea = kphi * w
      const ia = (p.vt - ea) / RA
      return { iF, kphi, ea, ia, t: kphi * ia }
    }
    const ia = p.vt / (RS_TOT + C_SERIE * w)
    const kphi = C_SERIE * ia
    return { iF: ia, kphi, ea: kphi * w, ia, t: kphi * ia }
  }

  useEffect(() => {
    if (!rodando) return
    let id = 0
    let ant = performance.now()
    const passo = (t: number) => {
      const dt = Math.min(0.05, (t - ant) / 1000)
      ant = t
      const s = est.current
      for (let k = 0; k < 10; k++) {
        const r = calc(s.w)
        // carga só “segura” depois que o eixo começa a girar; atrito viscoso pequeno
        const tc = par.current.carga * (s.w > 0.5 ? 1 : 0) + 0.005 * s.w
        const acel = (r.t - tc) / J
        s.w = Math.max(0, Math.min(W_MAX, s.w + acel * (dt / 10)))
      }
      const r = calc(s.w)
      s.hist.push({ w: s.w, ia: r.ia })
      if (s.hist.length > 240) s.hist.shift()
      setTick((x) => x + 1)
      id = requestAnimationFrame(passo)
    }
    id = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rodando])

  const s = est.current
  const r = calc(s.w)
  const disparou = s.w >= W_MAX - 1
  const rpm = (s.w * 60) / (2 * Math.PI)
  const W = 340
  const H = 140
  const ptsW = s.hist.map((h, i) => `${10 + (i / 240) * (W - 20)},${H - 15 - (h.w / W_MAX) * (H - 30)}`).join(' ')
  const iaMax = tipo === 'shunt' ? 520 : 260
  const ptsI = s.hist.map((h, i) => `${10 + (i / 240) * (W - 20)},${H - 15 - (Math.min(iaMax, Math.max(0, h.ia)) / iaMax) * (H - 30)}`).join(' ')

  const partir = () => {
    est.current = { w: 0, hist: [] }
    setRodando(true)
  }

  return (
    <div className="border border-accent/40 rounded bg-surface p-4">
      <div className="flex flex-wrap gap-1.5 mb-3 items-center">
        {(['shunt', 'serie'] as const).map((t) => (
          <button
            key={t}
            onClick={() => {
              setTipo(t)
              if (t === 'serie') setCarga(60)
              else setCarga(40)
              est.current = { w: 0, hist: [] }
            }}
            className={`px-3 py-1.5 rounded text-sm ${tipo === t ? 'bg-accent text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}
          >
            Motor {t === 'shunt' ? 'shunt' : 'série'}
          </button>
        ))}
        <button onClick={partir} className="flex items-center gap-1 px-3 py-1.5 rounded text-sm bg-bg text-muted hover:text-text">
          <RotateCcw size={14} /> Partir de novo
        </button>
        <button onClick={() => setRodando((x) => !x)} className="ml-auto p-1.5 rounded bg-bg text-muted hover:text-text" aria-label={rodando ? 'Pausar' : 'Continuar'}>
          {rodando ? <Pause size={15} /> : <Play size={15} />}
        </button>
      </div>
      <div className="grid md:grid-cols-[230px_1fr] gap-4">
        <div className="space-y-3">
          <label className="block text-xs text-muted">
            Tensão aplicada VT = <span className="text-accent font-mono">{vt} V</span>
            <input type="range" min={100} max={300} step={5} value={vt} onChange={(e) => setVt(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
          </label>
          {tipo === 'shunt' && (
            <label className="block text-xs text-muted">
              Reostato de campo Raj = <span className="text-accent font-mono">{raj} Ω</span>
              <input type="range" min={0} max={250} step={5} value={raj} onChange={(e) => setRaj(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
            </label>
          )}
          <label className="block text-xs text-muted">
            Torque da carga = <span className="text-accent font-mono">{carga} N·m</span>
            <input type="range" min={0} max={tipo === 'shunt' ? 120 : 160} step={2} value={carga} onChange={(e) => setCarga(Number(e.target.value))} className="w-full accent-[var(--color-accent)]" />
          </label>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-xs">
            {[
              ['If', `${fmt(r.iF, 2)} A`],
              ['Kφ', fmt(r.kphi, 2)],
              ['Ea', `${fmt(r.ea, 0)} V`],
              ['Ia', `${fmt(r.ia, 1)} A`],
              ['τ ind', `${fmt(r.t, 1)} N·m`],
              ['n', `${fmt(rpm, 0)} rpm`],
            ].map(([a, b]) => (
              <div key={a} className="bg-bg/60 rounded px-2 py-1">
                <span className="text-muted">{a} </span>
                <span className="text-accent">{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-w-[520px] bg-bg/50 rounded">
            <polyline points={ptsW} className="stroke-emerald-400" fill="none" strokeWidth={2} />
            <polyline points={ptsI} className="stroke-accent" fill="none" strokeWidth={1.5} />
            <text x={12} y={14} className="fill-emerald-400 text-[10px] font-semibold">
              velocidade
            </text>
            <text x={80} y={14} className="fill-accent text-[10px] font-semibold">
              corrente de armadura Ia
            </text>
            <text x={W - 10} y={H - 3} textAnchor="end" className={TXT_PEQ}>
              tempo →
            </text>
          </svg>
          {disparou ? (
            <p className="text-sm text-red-300 font-semibold mt-2">DISPAROU! Sem carga, o fluxo do motor série cai para quase zero e a velocidade sobe sem limite.</p>
          ) : (
            <p className="text-xs text-muted mt-2">
              {tipo === 'shunt'
                ? 'Experimente: aumente o Raj e veja Ia dar um pico, o motor acelerar e Ia voltar. A velocidade final fica MAIOR. Depois aumente VT. Clique em “Partir de novo” para ver a corrente de partida (Ea = 0).'
                : 'Experimente: tire a carga devagar e veja a velocidade subir cada vez mais rápido até disparar. Com carga alta, a velocidade cai e o torque fica enorme.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
