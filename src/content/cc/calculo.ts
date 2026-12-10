// Contas da máquina CC: gerador shunt, motor shunt e motor série.
// Sempre em regime permanente, com as convenções dos slides do Prof. Kaisson.

export type TipoCalc = 'gerador-shunt' | 'motor-shunt' | 'motor-serie'

export interface DadosCC {
  tipo: TipoCalc
  vt: number // tensão terminal (V)
  il: number // corrente de linha / carga (A)
  ra: number // resistência de armadura (Ω)
  rf: number // shunt: resistência total do campo (Rf + Rajuste). série: Rs
  n: number // rpm
  prot: number // perdas rotacionais (W)
}

export interface ResultadoCC {
  if: number // corrente de campo (shunt) ou Is (série)
  ia: number
  ea: number
  w: number
  kphi: number
  pConv: number
  pEnt: number
  pSaida: number
  perdasCobreA: number
  perdasCobreF: number
  rendimento: number
  tInd: number
  tEixo: number
  iPartida: number
}

export const rpmParaRad = (n: number) => (2 * Math.PI * n) / 60

export function calcularCC(d: DadosCC): ResultadoCC {
  const w = rpmParaRad(d.n)
  let iF: number
  let ia: number
  let ea: number
  let perdasCobreF: number
  if (d.tipo === 'gerador-shunt') {
    iF = d.vt / d.rf
    ia = d.il + iF
    ea = d.vt + d.ra * ia
    perdasCobreF = d.vt * iF
  } else if (d.tipo === 'motor-shunt') {
    iF = d.vt / d.rf
    ia = d.il - iF
    ea = d.vt - d.ra * ia
    perdasCobreF = d.vt * iF
  } else {
    iF = d.il
    ia = d.il
    ea = d.vt - (d.ra + d.rf) * ia
    perdasCobreF = d.rf * ia * ia
  }
  const pConv = ea * ia
  const perdasCobreA = d.ra * ia * ia
  let pEnt: number
  let pSaida: number
  if (d.tipo === 'gerador-shunt') {
    pSaida = d.vt * d.il
    pEnt = pConv + d.prot
  } else {
    pEnt = d.vt * d.il
    pSaida = pConv - d.prot
  }
  const tInd = pConv / w
  // gerador: torque que a máquina primária aplica no eixo; motor: torque útil no eixo
  const tEixo = d.tipo === 'gerador-shunt' ? pEnt / w : pSaida / w
  const iPartida = d.tipo === 'motor-serie' ? d.vt / (d.ra + d.rf) : d.vt / d.ra
  return {
    if: iF,
    ia,
    ea,
    w,
    kphi: ea / w,
    pConv,
    pEnt,
    pSaida,
    perdasCobreA,
    perdasCobreF,
    rendimento: pSaida / pEnt,
    tInd,
    tEixo,
    iPartida,
  }
}

/** Exercício 1 da lista (gerador shunt de 10 kW). */
export const DADOS_EX_10KW: DadosCC = { tipo: 'gerador-shunt', vt: 250, il: 40, ra: 0.15, rf: 250 / 1.64, n: 1000, prot: 540 }
/** Exercício 2 c) da lista (curva Ea = 300If/(2+If)). */
export const DADOS_EX_800: DadosCC = { tipo: 'gerador-shunt', vt: 225, il: 142, ra: 0.1, rf: 28.125, n: 800, prot: 2000 }
/** Motor shunt de exemplo. */
export const DADOS_MOTOR_SHUNT: DadosCC = { tipo: 'motor-shunt', vt: 250, il: 52, ra: 0.2, rf: 125, n: 1200, prot: 600 }
/** Motor série de exemplo. */
export const DADOS_MOTOR_SERIE: DadosCC = { tipo: 'motor-serie', vt: 220, il: 40, ra: 0.3, rf: 0.2, n: 900, prot: 400 }

export const br = (x: number, casas = 2) =>
  Number.isFinite(x) ? x.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) : '—'
