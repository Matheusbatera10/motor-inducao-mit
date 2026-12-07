// Cálculo do desempenho do motor de indução monofásico pela teoria do campo girante duplo
// (Del Toro, seção 9-5; mesmo roteiro do Chapman). Usado pela calculadora e pelas questões de cálculo,
// para que os números mostrados venham sempre da mesma conta.

export interface DadosMono {
  V: number
  f: number
  polos: number
  r1: number
  x1: number
  r2: number
  x2: number
  xm: number
  s: number
  pNucleo: number
  pAtrito: number
}

interface C {
  re: number
  im: number
}

const c = (re: number, im = 0): C => ({ re, im })
const soma = (a: C, b: C) => c(a.re + b.re, a.im + b.im)
const mult = (a: C, b: C) => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re)
const divide = (a: C, b: C) => {
  const d = b.re * b.re + b.im * b.im
  return c((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d)
}
const modulo = (a: C) => Math.hypot(a.re, a.im)
const angulo = (a: C) => (Math.atan2(a.im, a.re) * 180) / Math.PI

export interface Fasor {
  re: number
  im: number
  mod: number
  ang: number
}

const fasor = (a: C): Fasor => ({ re: a.re, im: a.im, mod: modulo(a), ang: angulo(a) })

export interface ResultadoMono {
  ns: number
  n: number
  sb: number
  zf: Fasor
  zb: Fasor
  zin: Fasor
  i: Fasor
  fp: number
  vf: Fasor
  vb: Fasor
  pEntrada: number
  pAgF: number
  pAgB: number
  pAg: number
  pCobreRotor: number
  pConv: number
  pSaida: number
  rendimento: number
  torque: number
  pCobreEstator: number
}

/** Metade de ZF ou ZB: (j·Xm/2) em paralelo com (R/2 + j·X2/2), onde R = r2/s ou r2/(2−s). */
function metadeZ(r2s: number, x2: number, xm: number): C {
  const a = c(0, xm / 2)
  const b = c(r2s / 2, x2 / 2)
  return divide(mult(a, b), soma(a, b))
}

export function calcularMono(d: DadosMono): ResultadoMono {
  const ns = (120 * d.f) / d.polos
  const sb = 2 - d.s
  const zf = metadeZ(d.r2 / d.s, d.x2, d.xm)
  const zb = metadeZ(d.r2 / sb, d.x2, d.xm)
  const zin = soma(soma(c(d.r1, d.x1), zf), zb)
  const i = divide(c(d.V), zin)
  const I = modulo(i)
  const fp = Math.cos((angulo(zin) * Math.PI) / 180)
  const pAgF = I * I * zf.re
  const pAgB = I * I * zb.re
  const pAg = pAgF - pAgB
  const pConv = (1 - d.s) * pAg
  return {
    ns,
    n: (1 - d.s) * ns,
    sb,
    zf: fasor(zf),
    zb: fasor(zb),
    zin: fasor(zin),
    i: fasor(i),
    fp,
    vf: fasor(mult(i, zf)),
    vb: fasor(mult(i, zb)),
    pEntrada: d.V * I * fp,
    pAgF,
    pAgB,
    pAg,
    pCobreRotor: d.s * pAg,
    pConv,
    pSaida: pConv - d.pNucleo - d.pAtrito,
    rendimento: (pConv - d.pNucleo - d.pAtrito) / (d.V * I * fp),
    torque: pAg / ((2 * Math.PI * ns) / 60),
    pCobreEstator: I * I * d.r1,
  }
}

/** Número no padrão brasileiro, com casas fixas. */
export function br(v: number, casas = 2): string {
  return v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
}

export function retangular(z: Fasor, casas = 2): string {
  const sinal = z.im < 0 ? '−' : '+'
  return `${br(z.re, casas)} ${sinal} j${br(Math.abs(z.im), casas)}`
}

export function polar(z: Fasor, casas = 2): string {
  return `${br(z.mod, casas)} ∠ ${br(z.ang, 1)}°`
}

/** Questão 04 da P2 de 24/11/2026. */
export const DADOS_P2: DadosMono = {
  V: 115,
  f: 60,
  polos: 6,
  r1: 1.07,
  x1: 1.83,
  r2: 1.47,
  x2: 1.12,
  xm: 434.3,
  s: 0.065,
  pNucleo: 57,
  pAtrito: 17.7,
}

/** Exemplo 9-1 do Del Toro (1/4 HP, 110 V, 4 polos). Ele não dá perda no núcleo separada. */
export const DADOS_DELTORO: DadosMono = {
  V: 110,
  f: 60,
  polos: 4,
  r1: 1.3,
  x1: 2.5,
  r2: 3.2,
  x2: 2.2,
  xm: 48,
  s: 0.04,
  pNucleo: 0,
  pAtrito: 15,
}
