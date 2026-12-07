import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { Bookmark, Check, ChevronDown, Lightbulb, PenLine, RotateCcw, X } from 'lucide-react'
import {
  CampoDuploAnimado,
  CircuitoEquivalenteMono,
  CircuitoPartida,
  CurvaCampoDuplo,
  CurvaTorque,
  PoloSombreado,
  type TipoPartida,
} from '../components/monofasico/Diagramas'
import { br, calcularMono, DADOS_DELTORO, DADOS_P2, polar, retangular, type DadosMono } from '../content/monofasico/calculo'
import { apostas, casos, exemplosRapidos, naoEsqueca } from '../content/monofasico/macetes'
import { discursivasMono, formulasMono, marcarMono, type Desenho, type DiscursivaMono } from '../content/monofasico/conteudo'

const ABAS = [
  { to: '/monofasico', label: 'Aprender do zero' },
  { to: '/monofasico/macetes', label: 'Macetes e casos' },
  { to: '/monofasico/p2', label: 'P2 resolvida' },
  { to: '/monofasico/questoes', label: 'Questões' },
  { to: '/monofasico/formulas', label: 'Fórmulas' },
  { to: '/monofasico/calculadora', label: 'Calculadora' },
]

// ---------------- peças comuns ----------------

function Caixa({ titulo, children, tom = 'line' }: { titulo?: string; children: ReactNode; tom?: 'line' | 'accent' | 'verde' }) {
  const borda = tom === 'accent' ? 'border-accent/50 bg-accent/10' : tom === 'verde' ? 'border-emerald-400/40 bg-emerald-400/5' : 'border-line/25 bg-surface'
  return (
    <div className={`border rounded p-4 ${borda}`}>
      {titulo && <div className="font-semibold mb-2">{titulo}</div>}
      <div className="text-sm leading-relaxed text-text/90 space-y-2">{children}</div>
    </div>
  )
}

function Passo({ n, titulo, children }: { n: number; titulo: string; children: ReactNode }) {
  return (
    <section id={`passo-${n}`} className="scroll-mt-20 border-t border-line/20 pt-8 mt-10 first:mt-0 first:border-0 first:pt-0">
      <div className="font-mono text-accent text-xs tracking-widest">PASSO {n}</div>
      <h2 className="text-3xl mt-1 mb-4">{titulo}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

const NOMES_TIPO: Record<TipoPartida | 'polos', string> = {
  'fase-dividida': 'Fase dividida (resistência)',
  'cap-partida': 'Capacitor de partida',
  'cap-permanente': 'Capacitor permanente',
  'dois-cap': 'Dois capacitores',
  polos: 'Polos sombreados',
}

function DesenhoView({ d }: { d: Desenho }) {
  switch (d) {
    case 'campo':
      return <CampoDuploAnimado />
    case 'curva-duplo':
      return <CurvaCampoDuplo />
    case 'circuito-eq':
      return <CircuitoEquivalenteMono />
    case 'polos':
      return (
        <div className="space-y-3">
          <PoloSombreado />
          <CurvaTorque tipo="polos" />
        </div>
      )
    case 'tipos':
      return <TiposPartida />
    default:
      return (
        <div className="grid md:grid-cols-2 gap-3">
          <CircuitoPartida tipo={d} />
          <CurvaTorque tipo={d} />
        </div>
      )
  }
}

// ---------------- tipos de partida ----------------

const FICHA: Record<TipoPartida | 'polos', { como: string; tp: string; onde: string; macete: string }> = {
  'fase-dividida': {
    como: 'O auxiliar é de fio fino (R alto, X baixo). A corrente dele fica menos atrasada que a do principal: defasagem de ~25° a 45°.',
    tp: 'Médio: 90% a 200% do nominal',
    onde: 'Ventiladores, bombas pequenas, máquinas de lavar',
    macete: 'Defasagem pela diferença de R/X entre os enrolamentos. Chave centrífuga tira o auxiliar.',
  },
  'cap-partida': {
    como: 'Capacitor eletrolítico (~100 µF) em série com o auxiliar adianta IA. A defasagem chega perto de 90°.',
    tp: 'Muito elevado: até ~400%',
    onde: 'Compressores, geladeiras, bombas, partida com carga',
    macete: 'Tp ∝ IM·IA·sen α: com α ≈ 90°, o sen α é máximo. Capacitor e auxiliar saem pela chave.',
  },
  'cap-permanente': {
    como: 'Capacitor a óleo sempre ligado e sem chave. O auxiliar é igual ao principal: vira um bifásico equilibrado perto da carga nominal.',
    tp: 'Baixo: 60% a 75%',
    onde: 'Ventiladores de teto, exaustores, onde importa o silêncio',
    macete: 'Campo quase circular: suave, silencioso, FP e η melhores. Fácil de inverter. O preço é o Tp baixo.',
  },
  'dois-cap': {
    como: 'C1 (regime, óleo) fica sempre ligado. C2 (partida, eletrolítico) em paralelo, retirado pela chave.',
    tp: 'Elevado: ~380%',
    onde: 'Compressores maiores, ar-condicionado',
    macete: 'Junta o melhor dos dois: Tp alto do capacitor de partida e operação suave do permanente.',
  },
  polos: {
    como: 'Sem auxiliar, sem capacitor e sem chave. Um anel de cobre em curto numa parte de cada polo atrasa o fluxo daquela parte.',
    tp: 'Baixo: ~50%',
    onde: 'Abaixo de 1/20 HP: exaustores, microventiladores, secadores',
    macete: 'Robusto e barato, mas η baixo (perdas no anel) e sentido de rotação fixo.',
  },
}

function TiposPartida() {
  const [tipo, setTipo] = useState<TipoPartida | 'polos'>('fase-dividida')
  const f = FICHA[tipo]
  return (
    <div className="border border-line/25 rounded bg-surface p-4">
      <div className="flex flex-wrap gap-1.5 mb-4">
        {(Object.keys(NOMES_TIPO) as (TipoPartida | 'polos')[]).map((k) => (
          <button
            key={k}
            onClick={() => setTipo(k)}
            className={`px-3 py-1.5 rounded text-sm ${tipo === k ? 'bg-line text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}
          >
            {NOMES_TIPO[k]}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-bg/60 rounded p-2">
          <div className="text-xs font-mono text-muted mb-1">Circuito</div>
          {tipo === 'polos' ? <PoloSombreado /> : <CircuitoPartida tipo={tipo} />}
        </div>
        <div className="bg-bg/60 rounded p-2">
          <div className="text-xs font-mono text-muted mb-1">Torque × velocidade</div>
          <CurvaTorque tipo={tipo} />
        </div>
      </div>
      <dl className="grid sm:grid-cols-2 gap-3 mt-4 text-sm">
        <div>
          <dt className="text-line font-semibold">Como cria a defasagem</dt>
          <dd className="text-text/90">{f.como}</dd>
        </div>
        <div>
          <dt className="text-line font-semibold">Torque de partida</dt>
          <dd className="text-text/90">{f.tp}</dd>
        </div>
        <div>
          <dt className="text-line font-semibold">Onde se usa</dt>
          <dd className="text-text/90">{f.onde}</dd>
        </div>
        <div>
          <dt className="text-accent font-semibold">Para lembrar</dt>
          <dd className="text-text/90">{f.macete}</dd>
        </div>
      </dl>
    </div>
  )
}

// ---------------- Aba 1: aprender ----------------

function Aprender() {
  return (
    <div>
      <Caixa titulo="O motor monofásico em 1 minuto" tom="accent">
        <p>
          Ele é um motor de indução igual ao trifásico (estator com bobinas, rotor de gaiola), só que ligado numa rede de{' '}
          <b>uma fase só</b>. Com uma fase só, o campo <b>não gira, só pulsa</b>. Por isso ele <b>não parte sozinho</b>.
        </p>
        <p>
          A solução é colocar uma <b>segunda bobina (auxiliar)</b> a 90° e fazer a corrente dela ficar defasada. Aí o campo gira
          e o motor parte. Cada <b>tipo de motor</b> é um jeito diferente de criar essa defasagem.
        </p>
        <p>
          Para os cálculos, usa-se a <b>teoria do campo girante duplo</b>: o campo pulsante vira dois campos girando em
          sentidos opostos, e o circuito equivalente ganha duas metades (direta e inversa).
        </p>
      </Caixa>

      <nav className="flex flex-wrap gap-1.5 my-6 text-xs" aria-label="Passos">
        {['O problema', 'Campo duplo', 'A solução', 'Tipos', 'Polos sombreados', 'Mono × tri', 'Circuito', 'Potências'].map((t, i) => (
          <a key={t} href={`#passo-${i + 1}`} className="px-2.5 py-1 rounded bg-surface text-muted hover:text-text">
            {i + 1}. {t}
          </a>
        ))}
      </nav>

      <Passo n={1} titulo="O problema: uma fase só faz o campo pulsar">
        <p className="leading-relaxed">
          No trifásico, três bobinas a 120° com correntes defasadas de 120° criam um campo que <b>gira</b>, e o rotor vai atrás.
          No monofásico há <b>uma bobina só</b>. O campo dela fica <b>sempre na mesma direção</b>: cresce, zera, inverte, zera,
          cresce… É como uma luz que pisca no mesmo lugar, e não uma luz que corre em volta.
        </p>
        <CampoDuploAnimado />
        <Caixa titulo="Por que não parte (resposta da Q1b)">
          <p>
            Parado, o motor é só um <b>transformador</b>: o estator é o primário, o rotor em curto é o secundário. A corrente
            induzida no rotor fica a 90° do fluxo no espaço e, debaixo de cada polo, há tantos condutores empurrando para um
            lado quanto para o outro. <b>Torque líquido zero.</b>
          </p>
          <p className="text-muted">
            Curiosidade que cai na prova: se você der um empurrão com a mão, ele <b>gira para o lado que você empurrou</b>.
          </p>
        </Caixa>
      </Passo>

      <Passo n={2} titulo="A teoria do campo girante duplo (Q2 da P2)">
        <p className="leading-relaxed">
          A sacada: <b>um campo pulsante é a soma de dois campos girantes</b>, cada um com <b>metade</b> da amplitude, girando
          na velocidade síncrona em <b>sentidos opostos</b>. Na animação acima, a seta laranja é sempre a soma da verde com a
          vermelha.
        </p>
        <div className="border border-line/40 bg-bg/60 rounded p-4 font-mono text-sm space-y-2 overflow-x-auto">
          <div className="text-muted">// campo de uma bobina (α = posição, ωt = tempo)</div>
          <div className="text-accent text-base">b(α,t) = Bm · sen ωt · cos α</div>
          <div className="text-muted">// identidade: sen x·cos y = ½ sen(x − y) + ½ sen(x + y)</div>
          <div className="text-accent text-base">
            b(α,t) = <span className="text-emerald-400">(Bm/2)·sen(ωt − α)</span> + <span className="text-red-300">(Bm/2)·sen(ωt + α)</span>
          </div>
          <div>
            <span className="text-emerald-400">1º termo</span>: o pico está em α = ωt − 90°. Com o tempo, α aumenta: gira no sentido + (campo direto).
          </div>
          <div>
            <span className="text-red-300">2º termo</span>: o pico está em α = 90° − ωt. Com o tempo, α diminui: gira no sentido − (campo inverso).
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <CurvaCampoDuplo />
          <div className="space-y-3 text-sm leading-relaxed">
            <p>
              Cada campo produz uma curva de torque igual à do trifásico, uma <span className="text-emerald-400">para frente</span> e
              outra <span className="text-red-300">para trás</span>. O torque do motor é a <span className="text-accent">soma</span>.
            </p>
            <p>
              <b>Parado (n = 0):</b> as duas puxam com a mesma força e o resultado é zero.
            </p>
            <p>
              <b>Girando para frente:</b> o campo direto ganha e sobra torque. Os escorregamentos são diferentes:
            </p>
            <div className="font-mono text-accent">s = (ns − n)/ns · sb = (ns + n)/ns = 2 − s</div>
          </div>
        </div>
      </Passo>

      <Passo n={3} titulo="A solução: o enrolamento auxiliar">
        <p className="leading-relaxed">
          Para ter campo girante, a receita é a do <b>motor bifásico</b>: duas bobinas <b>deslocadas 90° no espaço</b> e com
          correntes <b>defasadas no tempo</b>. Aperte “Principal + auxiliar” na animação do Passo 1 para ver o campo girar.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-line/25">
            <thead className="bg-surface">
              <tr className="text-left">
                <th className="p-2"></th>
                <th className="p-2 text-line">Principal</th>
                <th className="p-2 text-accent">Auxiliar</th>
              </tr>
            </thead>
            <tbody className="[&_td]:p-2 [&_tr]:border-t [&_tr]:border-line/15">
              <tr>
                <td className="text-muted">Ranhuras</td>
                <td>~2/3 do estator</td>
                <td>~1/3 restante, a 90° elétricos</td>
              </tr>
              <tr>
                <td className="text-muted">Fio e espiras</td>
                <td>Fio grosso, muitas espiras</td>
                <td>Fio fino, menos espiras</td>
              </tr>
              <tr>
                <td className="text-muted">Elétrica</td>
                <td>R baixo, X alto → I bem atrasada</td>
                <td>R alto, X baixo (ou capacitor) → I mais em fase</td>
              </tr>
              <tr>
                <td className="text-muted">Regime</td>
                <td>Contínuo</td>
                <td>Intermitente (só partida), sai pela chave centrífuga em ~75% ns</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Caixa titulo="A fórmula que explica tudo (Q1d)" tom="verde">
          <p className="font-mono text-accent text-base">Tp ∝ IM · IA · sen α</p>
          <p>
            α é o ângulo entre as correntes. Na fase dividida, α ≈ 25° a 45° (sen α pequeno → Tp médio). Com capacitor, α ≈ 90°
            (sen α ≈ 1 → Tp máximo). É por isso que o capacitor existe.
          </p>
        </Caixa>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="bg-surface rounded p-2">
            <div className="text-xs font-mono text-muted mb-1">Esquema básico (desenhe este na Q1c)</div>
            <CircuitoPartida tipo="fase-dividida" />
          </div>
          <Caixa titulo="Como desenhar na prova">
            <p>1. Fonte V à esquerda, duas linhas (fase e neutro).</p>
            <p>2. Enrolamento principal ligado direto entre as linhas.</p>
            <p>3. Em paralelo: enrolamento auxiliar em série com a chave centrífuga (e o capacitor, se houver).</p>
            <p>4. Rotor de gaiola no meio. Escreva “R alto, X baixo” no auxiliar e “R baixo, X alto” no principal.</p>
          </Caixa>
        </div>
      </Passo>

      <Passo n={4} titulo="Os tipos de partida (Q1e): circuito + curva de cada um">
        <p className="leading-relaxed">
          Todos têm o mesmo objetivo (defasar as correntes). Muda só o <b>jeito</b>. Clique em cada tipo:
        </p>
        <TiposPartida />
        <Caixa titulo="Como ler as curvas">
          <p>
            <span className="text-accent">Laranja:</span> os dois enrolamentos ligados (partida). <span className="text-line">Azul:</span> só
            o principal. A linha vermelha tracejada é o momento em que a <b>chave centrífuga abre</b> (~75% de ns) e o torque
            salta de uma curva para a outra. O capacitor permanente e os polos sombreados não têm chave: uma curva só.
          </p>
        </Caixa>
      </Passo>

      <Passo n={5} titulo="Polos sombreados (Q3 da P2)">
        <PoloSombreado />
        <div className="grid md:grid-cols-3 gap-3">
          <Caixa titulo="1. Corrente subindo">
            <p>O fluxo quer aumentar. O anel (Lei de Lenz) cria uma corrente que <b>impede o aumento</b> na parte dele. O fluxo se concentra na parte <b>sem anel</b>.</p>
          </Caixa>
          <Caixa titulo="2. No pico">
            <p>O fluxo para de variar (dφ/dt ≈ 0). Some a corrente no anel e o fluxo se espalha <b>por igual</b> na face do polo.</p>
          </Caixa>
          <Caixa titulo="3. Corrente descendo">
            <p>O fluxo quer diminuir. O anel <b>impede a redução</b> na parte dele. O fluxo se concentra na parte <b>com anel</b>.</p>
          </Caixa>
        </div>
        <Caixa titulo="Juntando" tom="accent">
          <p>
            O fluxo “varre” a face do polo <b>da parte livre para a parte sombreada</b>. É um campo que se desloca, e por isso há
            torque de partida.
          </p>
          <p>
            <b>Sentido fixo:</b> o anel está preso numa posição da chapa e não há terminal para inverter. <b>Baixo rendimento:</b> o anel
            está sempre em curto, dissipando I²R; o campo é fraco e elíptico, com campo inverso forte; o escorregamento é alto.
          </p>
        </Caixa>
      </Passo>

      <Passo n={6} titulo="Monofásico × trifásico (Q1a)">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-line/25">
            <thead className="bg-surface text-left">
              <tr>
                <th className="p-2"></th>
                <th className="p-2 text-line">Trifásico</th>
                <th className="p-2 text-accent">Monofásico</th>
              </tr>
            </thead>
            <tbody className="[&_td]:p-2 [&_tr]:border-t [&_tr]:border-line/15">
              {[
                ['Campo', 'Girante, amplitude constante', 'Pulsante (fixo no espaço)'],
                ['Partida', 'Sozinho', 'Precisa de auxiliar/capacitor e chave'],
                ['Inverter', 'Troca 2 fases', 'Troca os terminais do auxiliar'],
                ['Potência', 'Até MW', 'Frações de HP (residencial)'],
                ['FP e η', 'Maiores', 'Menores (campo inverso dá perdas)'],
                ['Torque', 'Praticamente constante', 'Pulsa a 2f (120 Hz): ruído, vibração'],
                ['Tamanho/custo', 'Menor por kW', 'Maior e mais caro por kW'],
                ['Sentido', 'Definido pela sequência de fases', 'Gira para onde for empurrado'],
              ].map(([a, b, cc]) => (
                <tr key={a}>
                  <td className="text-muted">{a}</td>
                  <td>{b}</td>
                  <td>{cc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">Na P2 ele pediu “no mínimo 04”. Escreva 5 ou 6, cada uma comparando os dois lados.</p>
      </Passo>

      <Passo n={7} titulo="O circuito equivalente (Q4a)">
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="bg-surface rounded p-2">
            <CircuitoEquivalenteMono />
          </div>
          <div className="text-sm leading-relaxed space-y-2">
            <p>É o circuito do trifásico com o rotor <b>dividido em duas metades em série</b>, uma para cada campo girante.</p>
            <p>
              <span className="text-emerald-400 font-semibold">Metade direta:</span> usa <span className="font-mono">0,5R2/s</span>.
            </p>
            <p>
              <span className="text-red-300 font-semibold">Metade inversa:</span> usa <span className="font-mono">0,5R2/(2−s)</span>.
            </p>
            <p>Tudo leva <b>0,5</b> porque cada campo tem metade da amplitude.</p>
            <p className="text-muted">Com s pequeno, 0,5R2/s fica grande: quase toda a tensão cai na metade direta (VF ≫ VB).</p>
          </div>
        </div>
        <Caixa titulo="Roteiro do cálculo (é sempre igual)" tom="accent">
          <ol className="list-decimal pl-5 space-y-1">
            <li>Calcular 0,5ZF (paralelo de j0,5Xm com 0,5R2/s + j0,5X2).</li>
            <li>Calcular 0,5ZB (igual, com 0,5R2/(2−s)).</li>
            <li>Zin = R1 + jX1 + 0,5ZF + 0,5ZB, em forma polar.</li>
            <li>I1 = V/Zin e FP = cos(ângulo de Zin).</li>
            <li>Quedas: VF = I1·0,5ZF e VB = I1·0,5ZB.</li>
            <li>PAG,F = I²·0,5RF, PAG,B = I²·0,5RB, PAG = PAG,F − PAG,B.</li>
            <li>Pconv = (1−s)·PAG, Psaída = Pconv − núcleo − atrito, η = Psaída/Pent.</li>
          </ol>
          <p>
            Veja a P2 inteira resolvida assim na aba <NavLink to="/monofasico/p2" className="text-line underline">P2 resolvida</NavLink>, e
            treine com outros números na <NavLink to="/monofasico/calculadora" className="text-line underline">Calculadora</NavLink>.
          </p>
        </Caixa>
      </Passo>

      <Passo n={8} titulo="Fluxo de potência">
        <div className="font-mono text-sm space-y-1.5 border border-line/25 rounded bg-surface p-4 overflow-x-auto">
          <div className="text-accent">Pent = V · I · cos θ</div>
          <div className="pl-4 text-red-300">− perdas no cobre do estator (I²R1)</div>
          <div className="text-accent">PAG = PAG,F − PAG,B   (entreferro)</div>
          <div className="pl-4 text-red-300">− perdas no cobre do rotor: s·PAG,F + (2−s)·PAG,B</div>
          <div className="text-accent">Pconv = (1 − s) · PAG   (mecânica desenvolvida)</div>
          <div className="pl-4 text-red-300">− perdas no núcleo − atrito e ventilação</div>
          <div className="text-accent">Psaída   →   η = Psaída / Pent</div>
        </div>
        <p className="text-sm text-muted">
          Diferença para o trifásico: a potência do campo inverso (PAG,B) é <b>toda perdida</b> no rotor. Por isso o rendimento é menor.
        </p>
      </Passo>
    </div>
  )
}

// ---------------- resolução passo a passo ----------------

function Linha({ rotulo, formula, conta, resultado }: { rotulo: string; formula: string; conta?: string; resultado: string }) {
  return (
    <div className="border border-line/20 rounded bg-bg/50 p-3">
      <div className="text-sm font-semibold">{rotulo}</div>
      <div className="font-mono text-xs text-muted mt-1 break-words">{formula}</div>
      {conta && <div className="font-mono text-xs text-text/80 mt-1 break-words">{conta}</div>}
      <div className="font-mono text-accent mt-1 break-words">{resultado}</div>
    </div>
  )
}

function Resolucao({ d, letras = false }: { d: DadosMono; letras?: boolean }) {
  const r = calcularMono(d)
  const L = (x: string) => (letras ? `${x}) ` : '')
  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Velocidades" formula="ns = 120·f/p · sb = 2 − s" resultado={`ns = ${br(r.ns, 0)} rpm · n = ${br(r.n, 0)} rpm · sb = ${br(r.sb, 3)}`} />
        <Linha rotulo="Resistências do rotor" formula="0,5R2/s · 0,5R2/(2−s)" resultado={`${br((0.5 * d.r2) / d.s, 3)} Ω · ${br((0.5 * d.r2) / r.sb, 4)} Ω`} />
      </div>
      <Linha
        rotulo="Metade direta 0,5ZF"
        formula="(j0,5Xm)·(0,5R2/s + j0,5X2) / [0,5R2/s + j0,5(X2+Xm)]"
        conta={`(j${br(d.xm / 2, 2)})·(${br((0.5 * d.r2) / d.s, 3)} + j${br(d.x2 / 2, 2)}) / (${br((0.5 * d.r2) / d.s, 3)} + j${br((d.x2 + d.xm) / 2, 2)})`}
        resultado={`0,5ZF = ${retangular(r.zf, 3)} Ω = ${polar(r.zf, 3)} Ω`}
      />
      <Linha
        rotulo="Metade inversa 0,5ZB"
        formula="(j0,5Xm)·(0,5R2/(2−s) + j0,5X2) / [0,5R2/(2−s) + j0,5(X2+Xm)]"
        conta={`(j${br(d.xm / 2, 2)})·(${br((0.5 * d.r2) / r.sb, 4)} + j${br(d.x2 / 2, 2)}) / (${br((0.5 * d.r2) / r.sb, 4)} + j${br((d.x2 + d.xm) / 2, 2)})`}
        resultado={`0,5ZB = ${retangular(r.zb, 3)} Ω = ${polar(r.zb, 3)} Ω`}
      />
      <Linha
        rotulo="Impedância de entrada"
        formula="Zin = R1 + jX1 + 0,5ZF + 0,5ZB"
        conta={`(${br(d.r1)} + j${br(d.x1)}) + (${retangular(r.zf, 3)}) + (${retangular(r.zb, 3)})`}
        resultado={`Zin = ${retangular(r.zin, 3)} Ω = ${polar(r.zin, 3)} Ω`}
      />
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo={`${L('b')}Corrente de estator`} formula="I1 = V / Zin" conta={`${br(d.V, 0)} ∠ 0° / ${polar(r.zin, 3)}`} resultado={`I1 = ${polar(r.i, 2)} A`} />
        <Linha rotulo={`${L('c')}Fator de potência`} formula="FP = cos θ (θ de Zin)" conta={`cos ${br(r.zin.ang, 2)}°`} resultado={`FP = ${br(r.fp, 3)} atrasado`} />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo={`${L('d')}Queda na sequência positiva`} formula="VF = I1 · 0,5ZF" conta={`${polar(r.i, 2)} · ${polar(r.zf, 3)}`} resultado={`VF = ${polar(r.vf, 2)} V`} />
        <Linha rotulo={`${L('d')}Queda na sequência negativa`} formula="VB = I1 · 0,5ZB" conta={`${polar(r.i, 2)} · ${polar(r.zb, 3)}`} resultado={`VB = ${polar(r.vb, 2)} V`} />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Potência de entrada" formula="Pent = V·I1·cos θ" conta={`${br(d.V, 0)} · ${br(r.i.mod, 3)} · ${br(r.fp, 4)}`} resultado={`Pent = ${br(r.pEntrada, 1)} W`} />
        <Linha
          rotulo="Entreferro"
          formula="PAG,F = I²·0,5RF · PAG,B = I²·0,5RB"
          conta={`${br(r.i.mod, 3)}² · ${br(r.zf.re, 3)} · ${br(r.i.mod, 3)}² · ${br(r.zb.re, 3)}`}
          resultado={`PAG,F = ${br(r.pAgF, 1)} W · PAG,B = ${br(r.pAgB, 1)} W · PAG = ${br(r.pAg, 1)} W`}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Potência convertida" formula="Pconv = (1 − s)·PAG" conta={`(1 − ${br(d.s, 3)}) · ${br(r.pAg, 1)}`} resultado={`Pconv = ${br(r.pConv, 1)} W`} />
        <Linha
          rotulo={`${L('e')}Potência de saída`}
          formula="Psaída = Pconv − Pnúcleo − Patrito"
          conta={`${br(r.pConv, 1)} − ${br(d.pNucleo, 1)} − ${br(d.pAtrito, 1)}`}
          resultado={`Psaída = ${br(r.pSaida, 1)} W (${br(r.pSaida / 746, 3)} HP)`}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo={`${L('f')}Rendimento`} formula="η = Psaída / Pent" conta={`${br(r.pSaida, 1)} / ${br(r.pEntrada, 1)}`} resultado={`η = ${br(r.rendimento * 100, 1)} %`} />
        <Linha rotulo="Extra: torque induzido" formula="τ = PAG / ωs" conta={`${br(r.pAg, 1)} / (2π·${br(r.ns, 0)}/60)`} resultado={`τ = ${br(r.torque, 2)} N·m`} />
      </div>
    </div>
  )
}

// ---------------- Aba 2: P2 resolvida ----------------

function RespostaDiscursiva({ q, aberta: inicial = false }: { q: DiscursivaMono; aberta?: boolean }) {
  const [aberta, setAberta] = useState(inicial)
  return (
    <div>
      <button onClick={() => setAberta((a) => !a)} className="flex items-center gap-1.5 text-sm text-line hover:underline">
        <ChevronDown size={15} className={`transition-transform ${aberta ? 'rotate-180' : ''}`} />
        {aberta ? 'Esconder a resposta modelo' : 'Ver a resposta modelo'}
      </button>
      {aberta && (
        <div className="mt-3 space-y-3">
          <div className="space-y-2">
            {q.resposta.map((p) => (
              <p key={p} className={`leading-relaxed text-text/90 ${p.startsWith('b(α, t) =') ? 'font-mono text-accent' : ''}`}>
                {p}
              </p>
            ))}
          </div>
          {q.desenhe && (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-sm text-accent font-semibold">
                <PenLine size={15} /> Desenhe na prova:
              </div>
              {q.desenhe.map((d) => (
                <div key={d} className={d === 'tipos' ? '' : 'max-w-2xl'}>
                  <DesenhoView d={d} />
                </div>
              ))}
            </div>
          )}
          <div className="border border-emerald-400/30 rounded p-3">
            <div className="text-emerald-400 text-sm font-semibold mb-1.5">O que não pode faltar (é onde vale ponto)</div>
            <ul className="flex flex-wrap gap-1.5">
              {q.pontos.map((p) => (
                <li key={p} className="text-xs bg-emerald-400/10 text-emerald-300 rounded px-2 py-1">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

const NOTAS_P2: Record<string, string> = {
  Q1a: 'Valeu 0,8. Faltou chegar a 4 diferenças bem explicadas, comparando os dois motores.',
  Q1b: 'Valeu 0,4. A explicação precisa citar o campo pulsante e os dois torques que se anulam.',
  Q1c: 'Valeu 0,0. Tem duas partes: diferença construtiva/elétrica E o esquema do circuito. Sem o desenho perde muito.',
  Q1d: 'Valeu 0,2. A chave é “vira um bifásico”: 90° no espaço + defasagem no tempo → campo girante.',
  Q1e: 'Valeu 0,6. Pede circuito E curva de CADA tipo. São 5 tipos.',
  Q2: 'Valeu 1,0 de 2,0. Ele sublinhou “Demostre matematicamente”: faltou a demonstração com a identidade.',
  Q3: 'Valeu 0,0. Lei de Lenz, o fluxo que varre da parte livre para a sombreada, sentido fixo e perdas no anel.',
}

function ProvaP2() {
  const porP2 = (k: string) => discursivasMono.find((q) => q.p2 === k)!
  const itensQ1: [string, string][] = [
    ['Q1a', 'a)'],
    ['Q1b', 'b)'],
    ['Q1c', 'c)'],
    ['Q1d', 'd)'],
    ['Q1e', 'e)'],
  ]
  return (
    <div className="space-y-8">
      <Caixa tom="accent" titulo="Como o professor cobra">
        <p>
          2ª prova de 24/11/2026 (Prof. Kaisson): <b>7 pontos de discursiva</b> (explicar, esquematizar e demonstrar) e{' '}
          <b>3 pontos de cálculo</b> com o circuito equivalente. Nas discursivas ele quer <b>desenho</b> (circuito e curva) e{' '}
          <b>demonstração</b> quando pede. Cada resposta abaixo traz a resposta modelo, o que desenhar e os pontos que não
          podem faltar.
        </p>
      </Caixa>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">QUESTÃO 01 · 4,0 pontos</div>
        <h2 className="text-2xl mt-1 mb-4">Sobre o motor de indução monofásico</h2>
        <div className="space-y-6">
          {itensQ1.map(([k, letra]) => {
            const q = porP2(k)
            return (
              <div key={k} className="border-t border-line/15 pt-4 first:border-0 first:pt-0">
                <p className="font-medium leading-relaxed">
                  <span className="text-accent font-mono mr-1">{letra}</span>
                  {q.pergunta}
                </p>
                <p className="text-xs text-red-300 mt-1">{NOTAS_P2[k]}</p>
                <div className="mt-2">
                  <RespostaDiscursiva q={q} />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {(['Q2', 'Q3'] as const).map((k, i) => {
        const q = porP2(k)
        return (
          <section key={k} className="border border-line/25 rounded bg-surface p-5">
            <div className="font-mono text-accent text-xs">QUESTÃO 0{i + 2} · {k === 'Q2' ? '2,0 pontos' : '1,0 ponto'}</div>
            <p className="font-medium leading-relaxed mt-2">{q.pergunta}</p>
            <p className="text-xs text-red-300 mt-1">{NOTAS_P2[k]}</p>
            <div className="mt-3">
              <RespostaDiscursiva q={q} />
            </div>
          </section>
        )
      })}

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">QUESTÃO 04 · 3,0 pontos (você tirou 3,0)</div>
        <p className="font-medium leading-relaxed mt-2">
          Motor monofásico com capacitor de partida, 600 W, 115 V, 6 polos, 60 Hz: r1 = 1,07 Ω, X1 = 1,83 Ω, r’2 = 1,47 Ω, X’2 =
          1,12 Ω, Xm = 434,3 Ω. Perdas no núcleo de 57 W, atrito e ventilação de 17,7 W, s = 6,5%. Pede-se: a) circuito
          equivalente; b) corrente de estator; c) fator de potência; d) quedas de tensão nas impedâncias de sequência positiva e
          negativa; e) potência de saída; f) rendimento.
        </p>
        <div className="mt-4 space-y-4">
          <div>
            <div className="text-sm font-semibold mb-2">a) Circuito equivalente</div>
            <div className="bg-bg/60 rounded p-2 max-w-xl">
              <CircuitoEquivalenteMono />
            </div>
            <p className="text-xs text-muted mt-1">
              O capacitor de partida não entra: com s = 6,5% a chave centrífuga já abriu e só o principal está ligado.
            </p>
          </div>
          <Resolucao d={DADOS_P2} letras />
          <p className="text-xs text-muted">
            Observação: a saída calculada (≈ 700 W) passa dos 600 W da placa. É o que os dados da questão dão. Na prova, siga as
            contas.
          </p>
        </div>
      </section>
    </div>
  )
}

// ---------------- Aba 3: questões ----------------

const CHAVE = 'mono-revisao-v1'

interface Progresso {
  aval: Record<string, 'sabia' | 'revisar'>
  resp: Record<string, number>
}

function carregar(): Progresso {
  try {
    const b = localStorage.getItem(CHAVE)
    if (b) return { aval: {}, resp: {}, ...JSON.parse(b) }
  } catch {
    // Sem armazenamento: vale só nesta visita.
  }
  return { aval: {}, resp: {} }
}

const CALCULOS: { id: string; titulo: string; dados: DadosMono; obs?: string }[] = [
  { id: 'c-p2', titulo: 'Questão 04 da P2 (s = 6,5%)', dados: DADOS_P2 },
  { id: 'c-p2-5', titulo: 'Mesmo motor da P2, agora com s = 5%', dados: { ...DADOS_P2, s: 0.05 } },
  { id: 'c-p2-3', titulo: 'Mesmo motor da P2 quase em vazio (s = 3%)', dados: { ...DADOS_P2, s: 0.03 } },
  { id: 'c-dt', titulo: 'Exemplo 9-1 do Del Toro: 1/4 HP, 110 V, 4 polos, 60 Hz, s = 4%', dados: DADOS_DELTORO, obs: 'Perdas rotacionais de 15 W. O livro arredonda as contas e acha I = 4,51 A, FP = 0,525, Psaída = 182 W e η = 70%. Aqui as contas não são arredondadas no meio.' },
  {
    id: 'c-novo',
    titulo: 'Motor de 1/3 HP, 110 V, 6 polos, 60 Hz, s = 5%',
    dados: { V: 110, f: 60, polos: 6, r1: 1.52, x1: 2.1, r2: 3.13, x2: 1.56, xm: 58.2, s: 0.05, pNucleo: 35, pAtrito: 28 },
    obs: 'Perdas no núcleo de 35 W; atrito, ventilação e suplementares de 28 W.',
  },
]

function Questoes() {
  const [tipo, setTipo] = useState<'discursiva' | 'marcar' | 'calculo'>('discursiva')
  const [prog, setProg] = useState<Progresso>(carregar)
  const [abertos, setAbertos] = useState<Set<string>>(new Set())

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prog))
    } catch {
      // ignora
    }
  }, [prog])

  const acertos = useMemo(() => marcarMono.filter((q) => prog.resp[q.id] === q.correta).length, [prog])
  const respondidas = useMemo(() => marcarMono.filter((q) => prog.resp[q.id] !== undefined).length, [prog])

  const avaliar = (id: string, a: 'sabia' | 'revisar') => setProg((p) => ({ ...p, aval: { ...p.aval, [id]: a } }))
  const alternar = (id: string) =>
    setAbertos((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(
          [
            ['discursiva', `Discursivas (${discursivasMono.length})`],
            ['marcar', `De marcar (${marcarMono.length})`],
            ['calculo', `Cálculo (${CALCULOS.length})`],
          ] as const
        ).map(([k, l]) => (
          <button key={k} onClick={() => setTipo(k)} className={`px-3 py-1.5 rounded text-sm ${tipo === k ? 'bg-line text-bg font-semibold' : 'bg-surface text-muted hover:text-text'}`}>
            {l}
          </button>
        ))}
        {tipo === 'marcar' && (
          <span className="ml-auto font-mono text-sm text-muted">
            Acertos: <span className="text-accent">{acertos}</span> / {respondidas}
          </span>
        )}
        <button onClick={() => setProg({ aval: {}, resp: {} })} className="flex items-center gap-1 text-xs text-muted hover:text-text ml-2">
          <RotateCcw size={13} /> Zerar
        </button>
      </div>

      {tipo === 'discursiva' && (
        <div className="space-y-4">
          <p className="text-sm text-muted flex gap-2">
            <Lightbulb size={16} className="text-accent shrink-0" /> Tente responder em voz alta ou no papel antes de abrir. Depois compare com os pontos em verde.
          </p>
          {discursivasMono.map((q, i) => (
            <article key={q.id} className="border border-line/25 bg-surface rounded p-4">
              <div className="flex flex-wrap gap-2 font-mono text-xs mb-1">
                <span className="text-accent font-semibold">Questão {i + 1}</span>
                {q.p2 && <span className="bg-accent text-bg rounded px-1.5 font-semibold">CAIU NA P2 · {q.p2}</span>}
                {prog.aval[q.id] === 'sabia' && <span className="text-emerald-400">✓ sabia</span>}
                {prog.aval[q.id] === 'revisar' && <span className="text-accent">● revisar</span>}
              </div>
              <p className="font-medium leading-relaxed">{q.pergunta}</p>
              <div className="mt-2">
                <RespostaDiscursiva q={q} />
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => avaliar(q.id, 'sabia')} className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs border ${prog.aval[q.id] === 'sabia' ? 'bg-emerald-400 text-bg border-emerald-400' : 'border-line/30 text-muted'}`}>
                  <Check size={13} /> Sabia
                </button>
                <button onClick={() => avaliar(q.id, 'revisar')} className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs border ${prog.aval[q.id] === 'revisar' ? 'bg-accent text-bg border-accent' : 'border-line/30 text-muted'}`}>
                  <Bookmark size={13} /> Revisar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {tipo === 'marcar' && (
        <div className="space-y-4">
          {marcarMono.map((q, i) => {
            const r = prog.resp[q.id]
            const respondeu = r !== undefined
            return (
              <article key={q.id} className="border border-line/25 bg-surface rounded p-4">
                <div className="font-mono text-xs text-accent font-semibold mb-1">Questão {i + 1}</div>
                <p className="font-medium leading-relaxed">{q.pergunta}</p>
                <div className="grid gap-1.5 mt-3">
                  {q.opcoes.map((o, j) => {
                    const certa = j === q.correta
                    const marcada = r === j
                    const estilo = !respondeu
                      ? 'border-line/30 hover:border-line hover:bg-bg/50'
                      : certa
                        ? 'border-emerald-400 bg-emerald-400/10'
                        : marcada
                          ? 'border-red-400 bg-red-400/10'
                          : 'border-line/15 opacity-60'
                    return (
                      <button
                        key={o}
                        disabled={respondeu}
                        onClick={() => setProg((p) => ({ ...p, resp: { ...p.resp, [q.id]: j } }))}
                        className={`text-left flex items-center gap-2 border rounded px-3 py-2 text-sm ${estilo}`}
                      >
                        <span className="font-mono text-muted">{String.fromCharCode(97 + j)})</span>
                        <span className="flex-1">{o}</span>
                        {respondeu && certa && <Check size={15} className="text-emerald-400" />}
                        {respondeu && marcada && !certa && <X size={15} className="text-red-400" />}
                      </button>
                    )
                  })}
                </div>
                {respondeu && (
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <p className="text-sm text-text/90">
                      <span className={r === q.correta ? 'text-emerald-400 font-semibold' : 'text-red-300 font-semibold'}>{r === q.correta ? 'Certo. ' : 'Errado. '}</span>
                      {q.explicacao}
                    </p>
                    <button
                      onClick={() =>
                        setProg((p) => {
                          const resp = { ...p.resp }
                          delete resp[q.id]
                          return { ...p, resp }
                        })
                      }
                      className="text-xs text-muted hover:text-text shrink-0"
                    >
                      Refazer
                    </button>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {tipo === 'calculo' && (
        <div className="space-y-4">
          <p className="text-sm text-muted flex gap-2">
            <Lightbulb size={16} className="text-accent shrink-0" /> Pede-se em todas: corrente de estator, fator de potência, quedas VF e VB, potência de saída e rendimento. Faça na calculadora e confira.
          </p>
          {CALCULOS.map((c, i) => {
            const d = c.dados
            return (
              <article key={c.id} className="border border-line/25 bg-surface rounded p-4">
                <div className="font-mono text-xs text-accent font-semibold mb-1">Cálculo {i + 1}</div>
                <p className="font-medium">{c.titulo}</p>
                <p className="font-mono text-xs text-muted mt-1 break-words">
                  V = {br(d.V, 0)} V · {d.polos} polos · {d.f} Hz · r1 = {br(d.r1)} · X1 = {br(d.x1)} · r’2 = {br(d.r2)} · X’2 = {br(d.x2)} · Xm = {br(d.xm, 1)} Ω · s = {br(d.s * 100, 1)}% · núcleo {br(d.pNucleo, 1)} W · atrito {br(d.pAtrito, 1)} W
                </p>
                {c.obs && <p className="text-xs text-muted mt-1">{c.obs}</p>}
                <button onClick={() => alternar(c.id)} className="flex items-center gap-1.5 text-sm text-line hover:underline mt-3">
                  <ChevronDown size={15} className={`transition-transform ${abertos.has(c.id) ? 'rotate-180' : ''}`} />
                  {abertos.has(c.id) ? 'Esconder a resolução' : 'Ver a resolução passo a passo'}
                </button>
                {abertos.has(c.id) && (
                  <div className="mt-3">
                    <Resolucao d={d} />
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ---------------- Aba 4: fórmulas ----------------

function Formulas() {
  return (
    <div className="space-y-8">
      <Caixa tom="accent" titulo="Atenção ao monofásico">
        <p>
          Aqui é <b>uma fase só</b>: potência é V·I·cos θ, sem √3 e sem 3. Toda a parte do rotor leva <b>0,5</b> (metade direta e
          metade inversa).
        </p>
      </Caixa>
      {formulasMono.map((g) => (
        <section key={g.titulo}>
          <h2 className="text-2xl mb-3">{g.titulo}</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {g.itens.map((f) => (
              <article key={f.nome} className="formula-card border border-line/25 bg-surface rounded p-4">
                <h3 className="font-sans normal-case tracking-normal font-semibold text-sm">{f.nome}</h3>
                <div className="font-mono text-accent text-sm sm:text-base mt-2 break-words">{f.expr}</div>
                <p className="text-muted text-xs mt-2 leading-relaxed">{f.obs}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
      <button onClick={() => window.print()} className="no-print bg-line text-bg font-semibold text-sm px-3 py-1.5 rounded">
        Imprimir fórmulas
      </button>
    </div>
  )
}

// ---------------- Aba 5: calculadora ----------------

const CAMPOS: { k: keyof DadosMono; rotulo: string; passo: number }[] = [
  { k: 'V', rotulo: 'Tensão V (V)', passo: 1 },
  { k: 'f', rotulo: 'Frequência (Hz)', passo: 1 },
  { k: 'polos', rotulo: 'Polos', passo: 2 },
  { k: 'r1', rotulo: 'r1 (Ω)', passo: 0.01 },
  { k: 'x1', rotulo: 'X1 (Ω)', passo: 0.01 },
  { k: 'r2', rotulo: 'r’2 (Ω)', passo: 0.01 },
  { k: 'x2', rotulo: 'X’2 (Ω)', passo: 0.01 },
  { k: 'xm', rotulo: 'Xm (Ω)', passo: 0.1 },
  { k: 'pNucleo', rotulo: 'Perdas no núcleo (W)', passo: 0.1 },
  { k: 'pAtrito', rotulo: 'Atrito e ventilação (W)', passo: 0.1 },
]

type Textos = Record<keyof DadosMono, string>

const paraTextos = (d: DadosMono): Textos => {
  const t = {} as Textos
  for (const k of Object.keys(d) as (keyof DadosMono)[]) t[k] = String(k === 's' ? +(d.s * 100).toFixed(4) : d[k])
  return t
}

function Calculadora() {
  const [txt, setTxt] = useState<Textos>(() => paraTextos(DADOS_P2))
  const num = (v: string) => Number(v.replace(',', '.'))
  const d = {} as DadosMono
  for (const k of Object.keys(txt) as (keyof DadosMono)[]) d[k] = k === 's' ? num(txt.s) / 100 : num(txt[k])
  const valido =
    CAMPOS.every((c) => txt[c.k].trim() !== '' && Number.isFinite(d[c.k]) && d[c.k] >= 0) && d.s > 0 && d.s < 1 && d.polos > 0 && d.xm > 0 && d.V > 0

  return (
    <div className="space-y-5">
      <Caixa>
        <p>Já vem com os dados da P2. Troque qualquer valor e a resolução inteira se refaz, com as contas de cada passo.</p>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setTxt(paraTextos(DADOS_P2))} className="px-2.5 py-1 rounded text-xs bg-bg text-muted hover:text-text">
            Dados da P2
          </button>
          <button onClick={() => setTxt(paraTextos(DADOS_DELTORO))} className="px-2.5 py-1 rounded text-xs bg-bg text-muted hover:text-text">
            Exemplo 9-1 do Del Toro
          </button>
        </div>
      </Caixa>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {[...CAMPOS, { k: 's' as const, rotulo: 'Escorregamento s (%)', passo: 0.1 }].map((c) => (
          <label key={c.k} className="text-xs text-muted">
            {c.rotulo}
            <input
              type="text"
              inputMode="decimal"
              value={txt[c.k]}
              onChange={(e) => setTxt((x) => ({ ...x, [c.k]: e.target.value }))}
              className={`mt-1 w-full bg-bg border rounded px-2 py-1.5 font-mono text-sm text-text ${c.k === 's' ? 'border-accent/50' : 'border-line/30'}`}
            />
          </label>
        ))}
      </div>
      {valido ? <Resolucao d={d} /> : <p className="text-red-300 text-sm">Confira os valores: s precisa estar entre 0 e 100%, e as grandezas devem ser positivas.</p>}
    </div>
  )
}

// ---------------- Aba: macetes e casos ----------------

const COR_CHANCE = { 'Muito alta': 'bg-red-400 text-bg', Alta: 'bg-accent text-bg', Média: 'bg-line/70 text-bg' } as const

function CasoCard({ c }: { c: (typeof casos)[number] }) {
  const [aberto, setAberto] = useState(false)
  return (
    <article className="border border-line/25 bg-surface rounded p-4">
      <div className="font-mono text-xs text-accent">{c.local}</div>
      <h3 className="font-sans normal-case tracking-normal text-lg font-semibold mt-1">{c.titulo}</h3>
      <p className="text-sm text-text/90 leading-relaxed mt-2">{c.situacao}</p>
      <ul className="mt-2 space-y-1">
        {c.perguntas.map((p) => (
          <li key={p} className="text-sm text-line">❓ {p}</li>
        ))}
      </ul>
      <p className="text-xs text-muted mt-2">Pense na resposta antes de abrir.</p>
      <button onClick={() => setAberto((a) => !a)} className="flex items-center gap-1.5 text-sm text-line hover:underline mt-2">
        <ChevronDown size={15} className={`transition-transform ${aberto ? 'rotate-180' : ''}`} />
        {aberto ? 'Esconder o diagnóstico' : 'Ver diagnóstico e solução'}
      </button>
      {aberto && (
        <div className="mt-3 grid md:grid-cols-2 gap-3 text-sm">
          <div className="border border-line/20 rounded p-3">
            <div className="text-line font-semibold mb-1">Diagnóstico (o raciocínio)</div>
            <ul className="space-y-1.5 text-text/90">
              {c.diagnostico.map((d) => (
                <li key={d}>▸ {d}</li>
              ))}
            </ul>
          </div>
          <div className="border border-emerald-400/30 rounded p-3">
            <div className="text-emerald-400 font-semibold mb-1">Solução</div>
            <ul className="space-y-1.5 text-text/90">
              {c.solucao.map((d) => (
                <li key={d}>✓ {d}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 border border-accent/40 bg-accent/10 rounded p-3">
            <span className="text-accent font-semibold">Conceito da prova por trás: </span>
            {c.conceito}
          </div>
        </div>
      )}
    </article>
  )
}

function ExemploRapidoCard({ e, i }: { e: (typeof exemplosRapidos)[number]; i: number }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div className="border border-line/20 rounded bg-bg/50 p-3">
      <p className="text-sm"><span className="font-mono text-accent mr-1">{i + 1}.</span>{e.pergunta}</p>
      {aberto ? (
        <p className="font-mono text-xs text-emerald-300 mt-2 break-words">{e.resposta}</p>
      ) : (
        <button onClick={() => setAberto(true)} className="text-xs text-line hover:underline mt-2">Mostrar resposta</button>
      )}
    </div>
  )
}

function Macetes() {
  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-3xl mb-4">Não pode esquecer</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {naoEsqueca.map((g, gi) => (
            <div key={g.titulo} className={`border rounded p-4 ${gi === 0 ? 'border-accent/50 bg-accent/10 md:col-span-2' : gi === 2 ? 'border-red-400/40 bg-red-400/5' : 'border-line/25 bg-surface'}`}>
              <h3 className="font-sans normal-case tracking-normal font-semibold text-lg mb-3">{g.titulo}</h3>
              <ol className={`space-y-2 text-sm leading-relaxed ${gi === 0 ? 'md:columns-2 md:gap-8' : ''}`}>
                {g.itens.map((it, i) => (
                  <li key={it} className="flex gap-2 break-inside-avoid mb-2">
                    <span className={`font-mono shrink-0 ${gi === 2 ? 'text-red-300' : 'text-accent'}`}>{gi === 2 ? '✗' : i + 1 + '.'}</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-2">O que eu acho que vai cair</h2>
        <p className="text-sm text-muted mb-4">É um palpite baseado na P2, no estilo do professor e no peso de cada assunto no Cap. 9. Estude de cima para baixo.</p>
        <div className="space-y-2">
          {apostas.map((a) => (
            <div key={a.tema} className="border border-line/25 bg-surface rounded p-3 grid md:grid-cols-[110px_1fr] gap-2">
              <span className={`self-start text-center text-xs font-semibold rounded px-2 py-1 ${COR_CHANCE[a.chance]}`}>{a.chance}</span>
              <div>
                <div className="font-semibold">{a.tema}</div>
                <div className="text-sm text-muted">{a.porque}</div>
                <div className="text-sm text-text/90 mt-1"><span className="text-line">Como pode cair: </span>{a.comoCai}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-2">Situações práticas</h2>
        <p className="text-sm text-muted mb-4">
          Casos de cliente, oficina e indústria. Treine o raciocínio de engenheiro: sintoma → teoria → solução. Servem também para
          enriquecer as discursivas (“por exemplo, num compressor de geladeira…”).
        </p>
        <div className="space-y-4">
          {casos.map((c) => (
            <CasoCard key={c.id} c={c} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-2">Contas rápidas para aquecer</h2>
        <p className="text-sm text-muted mb-4">Pequenos pedaços do cálculo grande. Faça de cabeça ou na calculadora antes de abrir.</p>
        <div className="grid md:grid-cols-2 gap-3">
          {exemplosRapidos.map((e, i) => (
            <ExemploRapidoCard key={e.pergunta} e={e} i={i} />
          ))}
        </div>
      </section>
    </div>
  )
}

// ---------------- página ----------------

const TITULOS: Record<string, { titulo: string; resumo: string }> = {
  aprender: { titulo: 'Motor Monofásico', resumo: 'Do zero, em 8 passos, com animações. Cada passo responde a uma questão da P2.' },
  macetes: { titulo: 'Macetes e casos', resumo: 'O que não pode esquecer, o que deve cair e situações reais de cliente, oficina e indústria.' },
  p2: { titulo: 'P2 resolvida', resumo: 'A prova de 24/11 questão por questão: resposta modelo, o que desenhar e onde se perde ponto.' },
  questoes: { titulo: 'Questões', resumo: 'Discursivas no estilo do professor, de marcar com correção na hora e cálculos com resolução.' },
  formulas: { titulo: 'Fórmulas', resumo: 'Tudo o que entra no cálculo do circuito equivalente pelo campo girante duplo.' },
  calculadora: { titulo: 'Calculadora', resumo: 'Resolve o motor monofásico passo a passo, com as contas de cada etapa.' },
}

export function Monofasico() {
  const { aba = 'aprender' } = useParams()
  const t = TITULOS[aba] ?? TITULOS.aprender
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6 grid-mesh -mx-4 sm:-mx-6 px-4 sm:px-6 py-7 border-b border-line/30">
        <div className="font-mono text-accent text-sm tracking-widest">CAP. 9 · DEL TORO · MOTOR DE INDUÇÃO MONOFÁSICO</div>
        <h1 className="text-4xl md:text-5xl mt-1">{t.titulo}</h1>
        <p className="text-muted mt-3 max-w-2xl font-mono text-sm">{t.resumo}</p>
      </div>
      <nav className="no-print flex flex-wrap gap-1.5 mb-8" aria-label="Abas do monofásico">
        {ABAS.map((a) => (
          <NavLink
            key={a.to}
            to={a.to}
            end
            className={({ isActive }) => `px-3 py-1.5 rounded text-sm ${isActive ? 'bg-accent text-bg font-semibold' : 'bg-surface text-muted hover:text-text'}`}
          >
            {a.label}
          </NavLink>
        ))}
      </nav>
      {aba === 'macetes' ? <Macetes /> : aba === 'p2' ? <ProvaP2 /> : aba === 'questoes' ? <Questoes /> : aba === 'formulas' ? <Formulas /> : aba === 'calculadora' ? <Calculadora /> : <Aprender />}
    </div>
  )
}
