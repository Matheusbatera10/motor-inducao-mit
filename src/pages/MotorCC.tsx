import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { Bookmark, Check, ChevronDown, ExternalLink, Lightbulb, PenLine, RotateCcw, X } from 'lucide-react'
import { ComutadorAnimado, CurvaMotores, CurvaTerminal, Escorvamento, ExploradorCircuitos, ReacaoArmadura, SimuladorMotor } from '../components/cc/Diagramas'
import { br, calcularCC, DADOS_EX_10KW, DADOS_EX_800, DADOS_MOTOR_SERIE, DADOS_MOTOR_SHUNT, type DadosCC, type TipoCalc } from '../content/cc/calculo'
import { discursivasCC, formulasCC, marcarCC, type DesenhoCC, type DiscursivaCC } from '../content/cc/conteudo'
import { apostas, casos, exemplosRapidos, naoEsqueca, videos } from '../content/cc/macetes'

const ABAS = [
  { to: '/motor-cc', label: 'Aprender do zero' },
  { to: '/motor-cc/extra', label: 'Questão extra (vídeos)' },
  { to: '/motor-cc/exercicios', label: 'Exercícios do professor' },
  { to: '/motor-cc/macetes', label: 'Macetes e casos' },
  { to: '/motor-cc/questoes', label: 'Questões' },
  { to: '/motor-cc/formulas', label: 'Fórmulas' },
  { to: '/motor-cc/calculadora', label: 'Calculadora' },
]

// ---------------- peças comuns ----------------

function Caixa({ titulo, children, tom = 'line' }: { titulo?: string; children: ReactNode; tom?: 'line' | 'accent' | 'verde' | 'vermelho' }) {
  const borda =
    tom === 'accent'
      ? 'border-accent/50 bg-accent/10'
      : tom === 'verde'
        ? 'border-emerald-400/40 bg-emerald-400/5'
        : tom === 'vermelho'
          ? 'border-red-400/40 bg-red-400/5'
          : 'border-line/25 bg-surface'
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

/** Cadeia de causa e efeito: a forma que o professor quer nas explicações. */
function Cadeia({ itens }: { itens: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm">
      {itens.map((it, i) => (
        <span key={it} className="flex items-center gap-1.5">
          <span className="bg-bg/70 border border-line/25 rounded px-2 py-1 text-accent">{it}</span>
          {i < itens.length - 1 && <span className="text-muted">→</span>}
        </span>
      ))}
    </div>
  )
}

function FluxoPotencia({ modo }: { modo: 'motor' | 'gerador' }) {
  const linhas =
    modo === 'motor'
      ? [
          { t: 'Pent = VT · IL', c: 'text-accent', s: '(elétrica, da fonte)' },
          { t: '− perdas no campo: Rf·If² = VT·If', c: 'pl-4 text-red-300' },
          { t: '− perdas na armadura: Ra·Ia²', c: 'pl-4 text-red-300' },
          { t: 'Pconv = Ea · Ia = τind · ω', c: 'text-accent', s: '(convertida em mecânica)' },
          { t: '− perdas rotacionais: atrito, ventilação, núcleo', c: 'pl-4 text-red-300' },
          { t: 'Psaída = τeixo · ω', c: 'text-emerald-400', s: '(o “HP” do motor)' },
        ]
      : [
          { t: 'Pent = τap · ω', c: 'text-accent', s: '(mecânica, da máquina primária)' },
          { t: '− perdas rotacionais: atrito, ventilação, núcleo', c: 'pl-4 text-red-300' },
          { t: 'Pconv = Ea · Ia = τind · ω', c: 'text-accent', s: '(convertida em elétrica)' },
          { t: '− perdas na armadura: Ra·Ia²', c: 'pl-4 text-red-300' },
          { t: '− perdas no campo: VT·If', c: 'pl-4 text-red-300' },
          { t: 'Psaída = VT · IL', c: 'text-emerald-400', s: '(entregue à carga)' },
        ]
  return (
    <div className="font-mono text-sm space-y-1.5 border border-line/25 rounded bg-surface p-4 overflow-x-auto">
      <div className="text-xs text-muted uppercase tracking-widest mb-1">{modo}</div>
      {linhas.map((l) => (
        <div key={l.t} className={l.c}>
          {l.t} {l.s && <span className="text-muted text-xs">{l.s}</span>}
        </div>
      ))}
      <div className="text-text/80 pt-1">η = Psaída / Pent</div>
    </div>
  )
}

function DesenhoView({ d }: { d: DesenhoCC }) {
  switch (d) {
    case 'comutador':
      return <ComutadorAnimado />
    case 'circuitos-gerador':
      return <ExploradorCircuitos modoInicial="gerador" />
    case 'circuitos-motor':
      return <ExploradorCircuitos modoInicial="motor" />
    case 'escorvamento':
      return <Escorvamento />
    case 'terminal':
      return (
        <div className="bg-surface rounded p-2 max-w-xl">
          <CurvaTerminal />
        </div>
      )
    case 'curva-motores':
      return (
        <div className="bg-surface rounded p-2 max-w-xl">
          <CurvaMotores />
        </div>
      )
    case 'reacao':
      return (
        <div className="bg-surface rounded p-2 max-w-xl">
          <ReacaoArmadura />
        </div>
      )
    case 'potencia-motor':
      return <FluxoPotencia modo="motor" />
    case 'potencia-gerador':
      return <FluxoPotencia modo="gerador" />
  }
}

// ---------------- Aba 1: aprender ----------------

function Aprender() {
  const passos = ['O que é', 'Comutador', 'As 2 equações', 'Geradores', 'Escorvamento', 'Reação de armadura', 'Tensão × carga', 'Motor', 'Controle de velocidade', 'Motor série', 'Potências']
  return (
    <div>
      <Caixa titulo="A máquina CC em 1 minuto" tom="accent">
        <p>
          É uma máquina que funciona como <b>motor</b> (entra energia elétrica CC, sai giro) ou como <b>gerador</b> (entra giro, sai
          tensão CC). O <b>campo</b> fica parado no <b>estator</b>, e a <b>armadura</b> gira no <b>rotor</b>.
        </p>
        <p>
          Tudo se resolve com duas equações: <span className="font-mono text-accent">Ea = Kφω</span> (girar no campo gera tensão) e{' '}
          <span className="font-mono text-accent">τ = KφIa</span> (corrente no campo gera torque). Mais a malha da armadura:{' '}
          <span className="font-mono text-accent">VT = Ea ± Ra·Ia</span>.
        </p>
        <p>
          A grande vantagem dela é o <b>controle de velocidade fácil</b>, e esse é justamente o assunto dos vídeos da questão extra.
        </p>
      </Caixa>

      <nav className="flex flex-wrap gap-1.5 my-6 text-xs" aria-label="Passos">
        {passos.map((t, i) => (
          <a key={t} href={`#passo-${i + 1}`} className="px-2.5 py-1 rounded bg-surface text-muted hover:text-text">
            {i + 1}. {t}
          </a>
        ))}
      </nav>

      <Passo n={1} titulo="O que é e onde se usa">
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="Estator (parado) = CAMPO">
            <p>Carcaça · polos principais com sapatas · <b>enrolamento de campo</b> (CC, cria o fluxo φ) · interpolos · enrolamento compensador · porta-escovas e escovas de carvão.</p>
          </Caixa>
          <Caixa titulo="Rotor (gira) = ARMADURA">
            <p>Núcleo de chapas com ranhuras · <b>enrolamento de armadura</b> (onde nasce a tensão Ea) · <b>comutador</b> (lâminas de cobre isoladas por mica) · eixo.</p>
          </Caixa>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-line/25">
            <thead className="bg-surface text-left">
              <tr>
                <th className="p-2 text-emerald-400">Vantagens</th>
                <th className="p-2 text-red-300">Desvantagens</th>
              </tr>
            </thead>
            <tbody className="[&_td]:p-2 [&_tr]:border-t [&_tr]:border-line/15">
              {[
                ['Controle de velocidade fácil, acima e abaixo da nominal', 'Manutenção intensa (escovas e comutador gastam)'],
                ['Alto torque de partida', 'Faísca no comutador: proibido em ambiente explosivo'],
                ['Acelera, freia e inverte rápido', 'Mais caro e maior que o de indução da mesma potência'],
                ['Não consome reativo nem gera harmônicos', 'Precisa de fonte retificadora'],
              ].map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">
          Onde aparece: máquinas de papel, bobinadeiras, laminadores, impressoras, extrusoras, prensas, elevadores, pontes rolantes, tração de
          locomotivas diesel-elétricas, bancadas de teste. Hoje muitos foram trocados por motor de indução + inversor.
        </p>
      </Passo>

      <Passo n={2} titulo="O comutador: por que sai tensão contínua">
        <p className="leading-relaxed">
          Cada lado da espira passa alternadamente pelo polo N e pelo polo S, então a tensão em cada espira é <b>alternada</b>. O comutador é um{' '}
          <b>retificador mecânico</b>: a cada meia volta ele troca a ligação da espira com as escovas, exatamente quando a tensão inverte.
        </p>
        <ComutadorAnimado />
        <Caixa titulo="Demonstração da espira (cai como “demonstre”)" tom="verde">
          <p className="font-mono text-accent">e = (v × B)·l → lados ab e cd: vBl cada · lados bc e da: 0 → e = 2·v·B·l</p>
          <p className="font-mono text-accent">v = rω, φ = B·πrl → e = (2/π)·φ·ω · τ = 2·r·i·l·B = (2/π)·φ·i</p>
          <p>
            Na máquina real (Z condutores, p polos, a caminhos): <span className="font-mono text-accent">K = Zp/(2πa)</span> →{' '}
            <span className="font-mono text-accent">Ea = Kφω</span> e <span className="font-mono text-accent">τ = KφIa</span>.
          </p>
        </Caixa>
      </Passo>

      <Passo n={3} titulo="As 2 equações e a regra motor × gerador">
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="Ea = K·φ·ω" tom="accent">
            <p>Girar condutores dentro do campo gera tensão. Mais fluxo ou mais velocidade → mais tensão.</p>
            <p className="text-muted">No motor ela é a <b>força contraeletromotriz</b>: briga contra VT e limita a corrente.</p>
          </Caixa>
          <Caixa titulo="τ = K·φ·Ia" tom="accent">
            <p>Corrente na armadura dentro do campo gera força (F = i·l·B), portanto torque. Mais fluxo ou mais corrente → mais torque.</p>
          </Caixa>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="GERADOR: Ea > VT">
            <p className="font-mono text-accent">VT = Ea − Ra·Ia</p>
            <p>A corrente SAI da armadura. Shunt: <span className="font-mono">Ia = IL + If</span> (a armadura alimenta a carga e o campo).</p>
          </Caixa>
          <Caixa titulo="MOTOR: VT > Ea">
            <p className="font-mono text-accent">VT = Ea + Ra·Ia</p>
            <p>A corrente ENTRA na armadura. Shunt: <span className="font-mono">Ia = IL − If</span> (a linha alimenta a armadura e o campo).</p>
          </Caixa>
        </div>
        <ExploradorCircuitos />
        <p className="text-sm text-muted">Clique em cada tipo de excitação e em gerador/motor. Na prova, desenhe com as setas de corrente e escreva as equações ao lado.</p>
      </Passo>

      <Passo n={4} titulo="Geradores: tipos de excitação">
        <p className="leading-relaxed">
          A classificação é por <b>de onde vem a corrente de campo</b>:
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="Excitação independente">
            <p>Fonte externa alimenta o campo. A tensão cai pouco com a carga.</p>
          </Caixa>
          <Caixa titulo="Autoexcitado shunt (derivação)">
            <p>Campo em <b>paralelo</b> com a armadura, fio fino e muitas espiras. O mais comum nos exercícios.</p>
          </Caixa>
          <Caixa titulo="Autoexcitado série">
            <p>Campo em <b>série</b>, fio grosso e poucas espiras. Uma corrente só: Ia = Is = IL.</p>
          </Caixa>
          <Caixa titulo="Composto (longo ou curto)">
            <p>Os dois campos. Cumulativo (somam) ou diferencial (subtraem). Longo: o série carrega Ia. Curto: o série carrega IL.</p>
          </Caixa>
        </div>
      </Passo>

      <Passo n={5} titulo="Escorvamento: como o gerador shunt “se liga sozinho”">
        <Cadeia itens={['magnetismo residual', 'Ea pequena', 'If pequena', 'φ ↑', 'Ea ↑', 'If ↑', '… até a saturação']} />
        <Escorvamento />
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="As 3 condições (decore!)" tom="verde">
            <ol className="list-decimal pl-5 space-y-1">
              <li>Existir magnetismo residual.</li>
              <li>O campo da If ajudar o residual (ligação no sentido certo).</li>
              <li>Resistência total do campo menor que a crítica.</li>
            </ol>
          </Caixa>
          <Caixa titulo="Resistência crítica">
            <p>É a reta que coincide com o trecho linear da curva de magnetização. Rf acima dela: não escorva.</p>
            <p>Depende da velocidade: girando mais devagar, a curva abaixa e a Rf crítica diminui. Mexa no controle de rpm acima e veja.</p>
          </Caixa>
        </div>
        <p className="text-sm text-muted">
          A curva do gráfico é a do exercício de fixação (Ea = 300·If/(2+If) a 800 rpm). O botão “Exercício item b)” mostra a resposta dele: 210 V.
        </p>
      </Passo>

      <Passo n={6} titulo="Reação de armadura">
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="bg-surface rounded p-2">
            <ReacaoArmadura />
          </div>
          <div className="text-sm leading-relaxed space-y-2">
            <p>Com carga, a corrente da armadura cria um campo próprio que <b>distorce</b> o campo dos polos.</p>
            <p>
              <b className="text-red-300">Problema 1:</b> o plano neutro se desloca → as escovas comutam bobinas com tensão → <b>faíscas</b>.
            </p>
            <p>
              <b className="text-red-300">Problema 2:</b> metade da sapata satura → <b>o fluxo líquido diminui</b> (gerador perde tensão, motor ganha
              velocidade).
            </p>
            <p>
              <b className="text-emerald-400">Soluções:</b> interpolos (em série com a armadura), enrolamento compensador (nas sapatas, máquinas grandes),
              deslocar as escovas (só serve para uma carga).
            </p>
          </div>
        </div>
      </Passo>

      <Passo n={7} titulo="Tensão terminal × carga (geradores)">
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="bg-surface rounded p-2">
            <CurvaTerminal />
          </div>
          <div className="text-sm leading-relaxed space-y-2">
            <p>
              <b>Independente:</b> VT cai por 2 motivos: queda <span className="font-mono">Ra·Ia</span> e reação de armadura.
            </p>
            <p>
              <b>Shunt:</b> os mesmos 2 <b>+ um terceiro</b>: VT cai → If = VT/Rf cai → φ cai → VT cai mais. Por isso cai mais.
            </p>
            <p>
              <b>Composto:</b> o campo série reforça o fluxo com a carga. <b>Plano</b>: VT plena carga = VT vazio. <b>Super</b>: sobe (compensa cabos longos).{' '}
              <b>Sub</b>: cai um pouco.
            </p>
          </div>
        </div>
      </Passo>

      <Passo n={8} titulo="O motor CC funcionando (vídeo de revisão)">
        <Cadeia itens={['aplica VT', 'Ia circula', 'F = i·l·B → τ', 'acelera', 'Ea = Kφω ↑', 'Ia = (VT−Ea)/Ra ↓', 'τ ↓', 'τind = τcarga', 'ω constante']} />
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="O segredo: Ea limita a corrente">
            <p>
              Quanto mais rápido o motor gira, maior a Ea e menor a corrente. Por isso ele “se regula sozinho”: se a carga aumenta, ele desacelera um
              pouco, Ea cai, Ia sobe e o torque aumenta até equilibrar de novo.
            </p>
          </Caixa>
          <Caixa titulo="Partida: o perigo" tom="vermelho">
            <p>
              Parado, ω = 0 → <b>Ea = 0</b>. Só a Ra (décimos de ohm) limita: <span className="font-mono">Ia = VT/Ra</span>, dezenas de vezes a
              nominal.
            </p>
            <p>
              Solução: resistor de partida <span className="font-mono">Rp = VT/Imax − Ra</span>, retirado em degraus, ou tensão reduzida por conversor.
            </p>
          </Caixa>
        </div>
      </Passo>

      <Passo n={9} titulo="Controle de velocidade (vídeo #08a): mexa você mesmo">
        <p className="leading-relaxed">
          A velocidade do motor sai da malha: <span className="font-mono text-accent">ω = (VT − Ra·Ia)/(K·φ)</span>. Então dá para mexer em{' '}
          <b>VT</b> (numerador) ou em <b>φ</b> (denominador, pelo reostato de campo).
        </p>
        <SimuladorMotor />
        <div className="grid md:grid-cols-2 gap-3">
          <Caixa titulo="Aumentar o reostato de campo (Raj)" tom="accent">
            <Cadeia itens={['Raj ↑', 'If ↓', 'φ ↓', 'Ea ↓', 'Ia ↑↑', 'τ ↑', 'acelera', 'ω MAIOR']} />
            <p>Campo mais fraco = motor mais rápido. Simples e barato (mexe numa corrente pequena). Para velocidades <b>acima</b> da nominal.</p>
          </Caixa>
          <Caixa titulo="Aumentar a tensão de armadura (VT)" tom="accent">
            <Cadeia itens={['VT ↑', 'ω igual (inércia)', 'Ia ↑', 'τ ↑', 'acelera', 'Ea ↑ até equilibrar', 'ω MAIOR']} />
            <p>“O elétrico é mais rápido que o mecânico.” Para velocidades <b>abaixo</b> da nominal, mantendo o torque.</p>
          </Caixa>
        </div>
        <Caixa titulo="E se o campo abrir?" tom="vermelho">
          <p>If = 0 → φ fica só o residual → Ea despenca → Ia dispara e, com carga leve, a velocidade vai lá em cima: o motor DISPARA. Por isso se usa relé de perda de campo.</p>
        </Caixa>
      </Passo>

      <Passo n={10} titulo="Motor série (vídeo #09A)">
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="bg-surface rounded p-2">
            <CurvaMotores />
          </div>
          <div className="space-y-3">
            <Caixa titulo="Torque de partida altíssimo" tom="verde">
              <Cadeia itens={['mesma Ia no campo', 'φ ∝ Ia', 'τ = KφIa ∝ Ia²']} />
              <p>Na partida Ia é enorme → τ enorme. Guindastes, pontes rolantes, elevadores de carga, locomotivas.</p>
            </Caixa>
            <Caixa titulo="Em vazio DISPARA" tom="vermelho">
              <Cadeia itens={['sem carga', 'Ia ≈ 0', 'φ ≈ residual', 'Ea = Kφω ≈ VT', 'ω enorme']} />
              <p>Sempre partir com carga acoplada e nunca usar correia/polia. Volte ao simulador, escolha “Motor série” e tire a carga.</p>
            </Caixa>
          </div>
        </div>
      </Passo>

      <Passo n={11} titulo="Potências e rendimento">
        <div className="grid md:grid-cols-2 gap-3">
          <FluxoPotencia modo="motor" />
          <FluxoPotencia modo="gerador" />
        </div>
        <p className="text-sm text-muted">
          Pconv = Ea·Ia é sempre a ponte entre o elétrico e o mecânico. Em vazio o τind não é zero: ele sustenta as perdas rotacionais. Veja tudo isso nos{' '}
          <NavLink to="/motor-cc/exercicios" className="text-line underline">
            exercícios do professor
          </NavLink>
          .
        </p>
      </Passo>
    </div>
  )
}

// ---------------- resolução genérica ----------------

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

function ResolucaoCC({ d }: { d: DadosCC }) {
  const r = calcularCC(d)
  const ger = d.tipo === 'gerador-shunt'
  const serie = d.tipo === 'motor-serie'
  return (
    <div className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        {serie ? (
          <Linha rotulo="Correntes (tudo em série)" formula="Ia = Is = IL" resultado={`Ia = ${br(r.ia, 2)} A`} />
        ) : (
          <Linha rotulo="Corrente de campo" formula="If = VT / Rf" conta={`${br(d.vt, 1)} / ${br(d.rf, 3)}`} resultado={`If = ${br(r.if, 3)} A`} />
        )}
        {!serie && (
          <Linha
            rotulo="Corrente de armadura"
            formula={ger ? 'Ia = IL + If (gerador)' : 'Ia = IL − If (motor)'}
            conta={`${br(d.il, 2)} ${ger ? '+' : '−'} ${br(r.if, 3)}`}
            resultado={`Ia = ${br(r.ia, 3)} A`}
          />
        )}
        <Linha
          rotulo="Tensão induzida"
          formula={ger ? 'Ea = VT + Ra·Ia' : serie ? 'Ea = VT − (Ra + Rs)·Ia' : 'Ea = VT − Ra·Ia'}
          conta={ger ? `${br(d.vt, 1)} + ${br(d.ra, 3)}·${br(r.ia, 3)}` : serie ? `${br(d.vt, 1)} − (${br(d.ra, 3)} + ${br(d.rf, 3)})·${br(r.ia, 2)}` : `${br(d.vt, 1)} − ${br(d.ra, 3)}·${br(r.ia, 3)}`}
          resultado={`Ea = ${br(r.ea, 2)} V`}
        />
        <Linha rotulo="Velocidade angular" formula="ω = 2π·n / 60" conta={`2π·${br(d.n, 0)} / 60`} resultado={`ω = ${br(r.w, 2)} rad/s`} />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Potência convertida" formula="Pconv = Ea·Ia" conta={`${br(r.ea, 2)} · ${br(r.ia, 3)}`} resultado={`Pconv = ${br(r.pConv, 1)} W`} />
        <Linha rotulo="Torque induzido (desenvolvido)" formula="τind = Pconv / ω" conta={`${br(r.pConv, 1)} / ${br(r.w, 2)}`} resultado={`τind = ${br(r.tInd, 2)} N·m · Kφ = ${br(r.kphi, 3)}`} />
      </div>
      {ger ? (
        <div className="grid sm:grid-cols-2 gap-3">
          <Linha rotulo="Potência de saída (elétrica)" formula="Psaída = VT·IL" conta={`${br(d.vt, 1)} · ${br(d.il, 2)}`} resultado={`Psaída = ${br(r.pSaida, 1)} W`} />
          <Linha rotulo="Potência de entrada (mecânica)" formula="Pent = Pconv + Prot" conta={`${br(r.pConv, 1)} + ${br(d.prot, 1)}`} resultado={`Pent = ${br(r.pEnt, 1)} W`} />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-3">
          <Linha rotulo="Potência de entrada (elétrica)" formula="Pent = VT·IL" conta={`${br(d.vt, 1)} · ${br(d.il, 2)}`} resultado={`Pent = ${br(r.pEnt, 1)} W`} />
          <Linha rotulo="Potência de saída (eixo)" formula="Psaída = Pconv − Prot" conta={`${br(r.pConv, 1)} − ${br(d.prot, 1)}`} resultado={`Psaída = ${br(r.pSaida, 1)} W (${br(r.pSaida / 746, 2)} HP)`} />
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Rendimento" formula="η = Psaída / Pent" conta={`${br(r.pSaida, 1)} / ${br(r.pEnt, 1)}`} resultado={`η = ${br(r.rendimento * 100, 2)} %`} />
        <Linha
          rotulo={ger ? 'Torque aplicado pela máquina primária' : 'Torque no eixo'}
          formula={ger ? 'τap = Pent / ω' : 'τeixo = Psaída / ω'}
          conta={`${br(ger ? r.pEnt : r.pSaida, 1)} / ${br(r.w, 2)}`}
          resultado={`τ = ${br(r.tEixo, 2)} N·m`}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Linha rotulo="Conferência: perdas no cobre" formula={serie ? 'Ra·Ia² + Rs·Ia²' : 'Ra·Ia² + VT·If'} resultado={`${br(r.perdasCobreA, 1)} W + ${br(r.perdasCobreF, 1)} W`} />
        {!ger && <Linha rotulo="Extra: corrente se partir direto" formula={serie ? 'Ia = VT / (Ra + Rs)' : 'Ia = VT / Ra (Ea = 0)'} resultado={`Ia,partida = ${br(r.iPartida, 0)} A (${br(r.iPartida / r.ia, 1)}× a de regime)`} />}
      </div>
    </div>
  )
}

// ---------------- Aba: questão extra (vídeos) ----------------

function RespostaDiscursiva({ q }: { q: DiscursivaCC }) {
  const [aberta, setAberta] = useState(false)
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
              <p key={p} className="leading-relaxed text-text/90">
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
                <div key={d} className="max-w-3xl">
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

function Extra() {
  const doVideo = discursivasCC.filter((q) => q.video)
  return (
    <div className="space-y-8">
      <Caixa tom="accent" titulo="O que é a questão extra">
        <p>
          O professor indicou 3 vídeos (canal do Prof. Marco Aurélio). Eles tratam de <b>motor CC</b>: funcionamento, controle de velocidade e motor série.
          Abaixo está o resumo de cada um (tirado das legendas) e as 4 respostas modelo que cobrem tudo o que eles explicam.
        </p>
      </Caixa>
      <div className="grid gap-4">
        {videos.map((v) => (
          <article key={v.url} className="border border-line/25 bg-surface rounded p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-mono text-xs text-accent">VÍDEO {v.codigo}</div>
                <h3 className="font-sans normal-case tracking-normal text-lg font-semibold">{v.titulo}</h3>
              </div>
              <a href={v.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-line hover:underline">
                Abrir no YouTube <ExternalLink size={12} />
              </a>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-text/90">
              {v.resumo.map((r) => (
                <li key={r}>▸ {r}</li>
              ))}
            </ul>
            <p className="text-sm mt-2">
              <span className="text-accent font-semibold">O que pode cair: </span>
              {v.caiDisso}
            </p>
          </article>
        ))}
      </div>
      <section>
        <h2 className="text-3xl mb-2">Respostas modelo da questão extra</h2>
        <p className="text-sm text-muted mb-4">Responda no papel antes de abrir. Escreva sempre a cadeia de causa e efeito: é ela que o professor corrige.</p>
        <div className="space-y-4">
          {doVideo.map((q, i) => (
            <article key={q.id} className="border border-line/25 bg-surface rounded p-4">
              <div className="font-mono text-xs text-accent font-semibold mb-1">Extra {i + 1}</div>
              <p className="font-medium leading-relaxed">{q.pergunta}</p>
              <div className="mt-2">
                <RespostaDiscursiva q={q} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <SimuladorMotor />
    </div>
  )
}

// ---------------- Aba: exercícios do professor ----------------

function Quadro({ letra }: { letra: string }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div>
      <button onClick={() => setAberto((a) => !a)} className="text-xs text-line hover:underline">
        {aberto ? 'Esconder a foto do quadro' : 'Ver como o professor resolveu no quadro'}
      </button>
      {aberto && <img src={`/cc/quadro-${letra}.jpg`} alt={`Resolução do item ${letra} no quadro`} className="mt-2 rounded border border-line/25 w-full" loading="lazy" />}
    </div>
  )
}

function Exercicios() {
  const ex2a = { ea: 225 + 0.1 * 150 }
  return (
    <div className="space-y-8">
      <Caixa tom="accent" titulo="Os exercícios de fixação dos slides">
        <p>
          São os 3 exercícios da apresentação do Prof. Kaisson. O último ele resolveu no quadro (as fotos estão aqui). O modelo de cálculo da prova deve
          ser parecido: <b>desenhar o circuito → achar If → achar Ia → achar Ea → potências → rendimento → torque</b>.
        </p>
      </Caixa>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">EXERCÍCIO 1 · GERADOR COMPOSTO LONGO COM DESVIADOR</div>
        <p className="font-medium leading-relaxed mt-2">
          Gerador composto de 50 kW, 500 V, com resistor de desvio, entrega a corrente nominal na tensão nominal. O campo em derivação está direto nos
          terminais da carga. As correntes no campo shunt e no desviador são 4 A e 21 A. Ra = 0,1 Ω e Rs = 0,02 Ω. a) Corrente do campo série? b) Resistência
          de desvio? c) Tensão de armadura gerada?
        </p>
        <div className="mt-4 space-y-3">
          <Caixa>
            <p>
              <b>Leitura do circuito:</b> armadura → Ra → (campo série ∥ desviador Rd) → nó → campo shunt e carga em paralelo nos 500 V. É composto{' '}
              <b>longo</b>: o conjunto série + desviador carrega toda a Ia.
            </p>
          </Caixa>
          <div className="grid sm:grid-cols-2 gap-3">
            <Linha rotulo="Corrente de carga" formula="IL = P / VT" conta="50 000 / 500" resultado="IL = 100 A" />
            <Linha rotulo="Corrente de armadura" formula="Ia = IL + If" conta="100 + 4" resultado="Ia = 104 A" />
            <Linha rotulo="a) Corrente do campo série" formula="Ia = Is + Id → Is = Ia − Id" conta="104 − 21" resultado="Is = 83 A" />
            <Linha rotulo="b) Resistência de desvio" formula="Rs·Is = Rd·Id (mesma tensão, estão em paralelo)" conta="0,02·83 = 1,66 V → Rd = 1,66 / 21" resultado="Rd = 0,0790 Ω" />
          </div>
          <Linha rotulo="c) Tensão gerada" formula="Ea = VT + Ra·Ia + Rs·Is" conta="500 + 0,1·104 + 1,66 = 500 + 10,4 + 1,66" resultado="Ea = 512,06 V" />
        </div>
      </section>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">EXERCÍCIO 2 · GERADOR SHUNT 10 kW</div>
        <p className="font-medium leading-relaxed mt-2">
          Gerador CC shunt de 10 kW, 250 V, a 1000 rpm. Ra = 0,15 Ω, If = 1,64 A com VT = 250 V em carga nominal. Perdas rotacionais de 540 W. Calcule
          para a carga nominal: a) a fem induzida; b) o torque desenvolvido; c) o rendimento.
        </p>
        <div className="mt-4 space-y-3">
          <Linha rotulo="Corrente de carga" formula="IL = P / VT" conta="10 000 / 250" resultado="IL = 40 A" />
          <ResolucaoCC d={DADOS_EX_10KW} />
          <p className="text-xs text-muted">Respostas: a) Ea ≈ 256,25 V · b) τ desenvolvido ≈ 101,9 N·m · c) η ≈ 89,2 %.</p>
        </div>
      </section>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">EXERCÍCIO 3 · GERADOR SHUNT COM CURVA Ea = 300·If/(2+If) (resolvido no quadro)</div>
        <p className="font-medium leading-relaxed mt-2">
          A característica em vazio a 800 rpm é Ea = 300·If/(2+If). Ra = 0,1 Ω, resistência do enrolamento de campo = 20 Ω. Despreze a reação de armadura.
          a) VT = 225 V com Ia = 150 A a 800 rpm: calcule o reostato de campo. b) Reostato em 10 Ω, sem carga, a 720 rpm: calcule VT. c) Volte ao item a),
          com perdas rotacionais de 2 kW: potência de saída, rendimento e torque de entrada.
        </p>
        <div className="mt-4 space-y-6">
          <div className="space-y-3">
            <div className="font-semibold">a) Reostato de campo</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Linha rotulo="Tensão gerada (Kirchhoff)" formula="Ea = VT + Ra·Ia" conta="225 + 0,1·150" resultado={`Ea = ${br(ex2a.ea, 0)} V`} />
              <Linha rotulo="Curva de magnetização" formula="240 = 300·If / (2 + If)" conta="300·If = 480 + 240·If → 60·If = 480" resultado="If = 8 A" />
              <Linha rotulo="Resistência total do campo" formula="Rf = VT / If" conta="225 / 8" resultado="Rf = 28,125 Ω" />
              <Linha rotulo="Reostato" formula="Rreostato = Rf − Rshunt" conta="28,125 − 20" resultado="Rreostato = 8,125 Ω" />
            </div>
            <Quadro letra="a" />
          </div>
          <div className="space-y-3">
            <div className="font-semibold">b) Tensão em vazio a 720 rpm</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Linha rotulo="Resistência do campo" formula="Rf = Rreostato + Rshunt" conta="10 + 20" resultado="Rf = 30 Ω" />
              <Linha rotulo="Curva na nova velocidade" formula="Ea ∝ n → Ea(720) = (720/800)·Ea(800)" resultado="Ea(720) = 0,9·300·If / (2 + If)" />
              <Linha rotulo="Em vazio (IL = 0, Ia = If pequena)" formula="VT ≈ Ea e VT = Rf·If" conta="30·If = 0,9·300·If/(2+If) → 30 = 270/(2+If) → 2 + If = 9" resultado="If = 7 A" />
              <Linha rotulo="Tensão terminal" formula="VT = Rf·If" conta="30·7" resultado="VT = 210 V" />
            </div>
            <Quadro letra="b" />
            <p className="text-xs text-muted">
              Veja esse ponto no gráfico interativo do{' '}
              <NavLink to="/motor-cc#passo-5" className="text-line underline">
                Passo 5 (escorvamento)
              </NavLink>
              : botão “Exercício item b)”.
            </p>
          </div>
          <div className="space-y-3">
            <div className="font-semibold">c) Potência de saída, rendimento e torque de entrada</div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Linha rotulo="Corrente de carga" formula="IL = Ia − If" conta="150 − 8" resultado="IL = 142 A" />
            </div>
            <ResolucaoCC d={DADOS_EX_800} />
            <p className="text-xs text-muted">
              No quadro: Psaída = 31 950 W, Pent = 38 000 W, η = 84,07 % e τ = 453,62 N·m (ele arredondou ω para 83,77 rad/s; sem arredondar dá 453,6 N·m e
              84,08 %).
            </p>
            <Quadro letra="c" />
          </div>
        </div>
      </section>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">EXTRA · MOTOR SHUNT (no estilo dos vídeos)</div>
        <p className="font-medium leading-relaxed mt-2">
          Motor CC shunt de 250 V, Ra = 0,2 Ω, resistência total do campo 125 Ω, absorve 52 A da linha a 1200 rpm. Perdas rotacionais de 600 W. Calcule Ea,
          torque induzido, potência de saída, rendimento e torque no eixo.
        </p>
        <div className="mt-4 space-y-3">
          <ResolucaoCC d={DADOS_MOTOR_SHUNT} />
          <Caixa titulo="Continuação: e se a carga dobrar a corrente de armadura (Ia = 100 A), com o mesmo fluxo?">
            <p className="font-mono text-accent">Ea2 = 250 − 0,2·100 = 230 V → n2 = n1·Ea2/Ea1 = 1200·230/240 = 1150 rpm</p>
            <p>A velocidade cai pouco: é a curva “quase constante” do shunt.</p>
          </Caixa>
          <Caixa titulo="Continuação: e se o reostato reduzir If para 1,6 A, com o mesmo torque de carga?">
            <p className="font-mono text-accent">φ2/φ1 = 1,6/2 = 0,8 → Ia2 = Ia1·φ1/φ2 = 50/0,8 = 62,5 A → Ea2 = 250 − 0,2·62,5 = 237,5 V</p>
            <p className="font-mono text-accent">n2 = n1·(Ea2/Ea1)·(φ1/φ2) = 1200·(237,5/240)·(1/0,8) ≈ 1484 rpm</p>
            <p>Campo mais fraco → velocidade maior (e corrente maior para o mesmo torque).</p>
          </Caixa>
          <Caixa titulo="Continuação: resistor de partida para limitar a 2× a corrente nominal">
            <p className="font-mono text-accent">Sem resistor: Ia = 250/0,2 = 1250 A · Com resistor: Rp = 250/100 − 0,2 = 2,3 Ω</p>
          </Caixa>
        </div>
      </section>

      <section className="border border-line/25 rounded bg-surface p-5">
        <div className="font-mono text-accent text-xs">EXTRA · MOTOR SÉRIE</div>
        <p className="font-medium leading-relaxed mt-2">
          Motor CC série de 220 V, Ra = 0,3 Ω, Rs = 0,2 Ω, absorve 40 A a 900 rpm, perdas rotacionais de 400 W. Calcule o desempenho. Depois, considerando o
          circuito magnético linear, ache a velocidade e o torque quando a corrente cai para 20 A.
        </p>
        <div className="mt-4 space-y-3">
          <ResolucaoCC d={DADOS_MOTOR_SERIE} />
          <Caixa titulo="Corrente cai para 20 A (φ ∝ Ia)">
            <p className="font-mono text-accent">Ea2 = 220 − 0,5·20 = 210 V · φ2/φ1 = 20/40 = 0,5</p>
            <p className="font-mono text-accent">n2 = n1·(Ea2/Ea1)·(φ1/φ2) = 900·(210/200)·2 = 1890 rpm</p>
            <p className="font-mono text-accent">τ2/τ1 = (Ia2/Ia1)² = 0,25 → τ2 = 0,25·84,9 ≈ 21,2 N·m</p>
            <p>Metade da corrente: velocidade mais que dobra e torque cai para 1/4. Continuando a aliviar a carga, ele dispara.</p>
          </Caixa>
        </div>
      </section>
    </div>
  )
}

// ---------------- Aba: questões ----------------

const CHAVE = 'cc-revisao-v1'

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

const CALCULOS: { id: string; titulo: string; dados: DadosCC; obs?: string }[] = [
  { id: 'c1', titulo: 'Gerador shunt 10 kW, 250 V, 1000 rpm (exercício 2 dos slides)', dados: DADOS_EX_10KW, obs: 'If = 1,64 A → Rf = 250/1,64.' },
  { id: 'c2', titulo: 'Gerador shunt do exercício 3, item c): 225 V, Ia = 150 A, 800 rpm, Prot = 2 kW', dados: DADOS_EX_800 },
  { id: 'c3', titulo: 'Gerador shunt 25 kW, 250 V, 1500 rpm, Ra = 0,08 Ω, Rf = 100 Ω, Prot = 1,2 kW', dados: { tipo: 'gerador-shunt', vt: 250, il: 100, ra: 0.08, rf: 100, n: 1500, prot: 1200 } },
  { id: 'c4', titulo: 'Motor shunt 250 V, 52 A, 1200 rpm, Ra = 0,2 Ω, Rf = 125 Ω, Prot = 600 W', dados: DADOS_MOTOR_SHUNT },
  { id: 'c5', titulo: 'Motor shunt 220 V, 30 A, 1750 rpm, Ra = 0,35 Ω, Rf = 220 Ω, Prot = 350 W', dados: { tipo: 'motor-shunt', vt: 220, il: 30, ra: 0.35, rf: 220, n: 1750, prot: 350 } },
  { id: 'c6', titulo: 'Motor série 220 V, 40 A, 900 rpm, Ra = 0,3 Ω, Rs = 0,2 Ω, Prot = 400 W', dados: DADOS_MOTOR_SERIE },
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

  const acertos = useMemo(() => marcarCC.filter((q) => prog.resp[q.id] === q.correta).length, [prog])
  const respondidas = useMemo(() => marcarCC.filter((q) => prog.resp[q.id] !== undefined).length, [prog])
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
            ['discursiva', `Discursivas (${discursivasCC.length})`],
            ['marcar', `De marcar (${marcarCC.length})`],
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
            <Lightbulb size={16} className="text-accent shrink-0" /> Tente responder no papel antes de abrir. Depois compare com os pontos em verde.
          </p>
          {discursivasCC.map((q, i) => (
            <article key={q.id} className="border border-line/25 bg-surface rounded p-4">
              <div className="flex flex-wrap gap-2 font-mono text-xs mb-1">
                <span className="text-accent font-semibold">Questão {i + 1}</span>
                {q.video && <span className="bg-accent text-bg rounded px-1.5 font-semibold">VÍDEO · QUESTÃO EXTRA</span>}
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
          {marcarCC.map((q, i) => {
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
            <Lightbulb size={16} className="text-accent shrink-0" /> Calcule em todas: If, Ia, Ea, potência convertida, torque induzido, entrada, saída, rendimento e torque no eixo.
          </p>
          {CALCULOS.map((c, i) => (
            <article key={c.id} className="border border-line/25 bg-surface rounded p-4">
              <div className="font-mono text-xs text-accent font-semibold mb-1">Cálculo {i + 1}</div>
              <p className="font-medium">{c.titulo}</p>
              {c.obs && <p className="text-xs text-muted mt-1">{c.obs}</p>}
              <button onClick={() => alternar(c.id)} className="flex items-center gap-1.5 text-sm text-line hover:underline mt-3">
                <ChevronDown size={15} className={`transition-transform ${abertos.has(c.id) ? 'rotate-180' : ''}`} />
                {abertos.has(c.id) ? 'Esconder a resolução' : 'Ver a resolução passo a passo'}
              </button>
              {abertos.has(c.id) && (
                <div className="mt-3">
                  <ResolucaoCC d={c.dados} />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

// ---------------- Aba: fórmulas ----------------

function Formulas() {
  return (
    <div className="space-y-8">
      <Caixa tom="accent" titulo="A regra de ouro">
        <p>
          <b>Motor:</b> VT = Ea + Ra·Ia e Ia = IL − If. <b>Gerador:</b> VT = Ea − Ra·Ia e Ia = IL + If. Velocidade sempre em rad/s nas potências: ω = 2πn/60.
        </p>
      </Caixa>
      {formulasCC.map((g) => (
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

// ---------------- Aba: calculadora ----------------

type Campo = 'vt' | 'il' | 'ra' | 'rf' | 'n' | 'prot'
type Textos = Record<Campo, string>

const paraTextos = (d: DadosCC): Textos => ({
  vt: String(d.vt),
  il: String(d.il),
  ra: String(d.ra),
  rf: String(+d.rf.toFixed(4)),
  n: String(d.n),
  prot: String(d.prot),
})

const NOMES_CALC: Record<TipoCalc, string> = { 'gerador-shunt': 'Gerador shunt', 'motor-shunt': 'Motor shunt', 'motor-serie': 'Motor série' }

function Calculadora() {
  const [tipo, setTipo] = useState<TipoCalc>('gerador-shunt')
  const [txt, setTxt] = useState<Textos>(() => paraTextos(DADOS_EX_10KW))
  const num = (v: string) => Number(v.replace(',', '.'))
  const d: DadosCC = { tipo, vt: num(txt.vt), il: num(txt.il), ra: num(txt.ra), rf: num(txt.rf), n: num(txt.n), prot: num(txt.prot) }
  const campos: { k: Campo; rotulo: string }[] = [
    { k: 'vt', rotulo: 'Tensão terminal VT (V)' },
    { k: 'il', rotulo: tipo === 'gerador-shunt' ? 'Corrente de carga IL (A)' : 'Corrente de linha IL (A)' },
    { k: 'ra', rotulo: 'Ra (Ω)' },
    { k: 'rf', rotulo: tipo === 'motor-serie' ? 'Rs, campo série (Ω)' : 'Rf total = Rf + Raj (Ω)' },
    { k: 'n', rotulo: 'Velocidade (rpm)' },
    { k: 'prot', rotulo: 'Perdas rotacionais (W)' },
  ]
  const valido = campos.every((c) => txt[c.k].trim() !== '' && Number.isFinite(d[c.k]) && d[c.k] >= 0) && d.vt > 0 && d.n > 0 && d.rf > 0 && d.il > 0
  const r = valido ? calcularCC(d) : null
  const coerente = r ? r.ia > 0 && r.ea > 0 : false
  const escolher = (t: TipoCalc) => {
    setTipo(t)
    setTxt(paraTextos(t === 'gerador-shunt' ? DADOS_EX_10KW : t === 'motor-shunt' ? DADOS_MOTOR_SHUNT : DADOS_MOTOR_SERIE))
  }
  return (
    <div className="space-y-5">
      <Caixa>
        <p>Escolha o tipo de máquina e troque qualquer valor: a resolução inteira se refaz, com as contas de cada passo.</p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(NOMES_CALC) as TipoCalc[]).map((t) => (
            <button key={t} onClick={() => escolher(t)} className={`px-3 py-1.5 rounded text-sm ${tipo === t ? 'bg-accent text-bg font-semibold' : 'bg-bg text-muted hover:text-text'}`}>
              {NOMES_CALC[t]}
            </button>
          ))}
          {tipo === 'gerador-shunt' && (
            <button onClick={() => setTxt(paraTextos(DADOS_EX_800))} className="px-2.5 py-1 rounded text-xs bg-bg text-muted hover:text-text">
              Dados do exercício 3 c)
            </button>
          )}
        </div>
      </Caixa>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {campos.map((c) => (
          <label key={c.k} className="text-xs text-muted">
            {c.rotulo}
            <input
              type="text"
              inputMode="decimal"
              value={txt[c.k]}
              onChange={(e) => setTxt((x) => ({ ...x, [c.k]: e.target.value }))}
              className="mt-1 w-full bg-bg border border-line/30 rounded px-2 py-1.5 font-mono text-sm text-text"
            />
          </label>
        ))}
      </div>
      {!valido ? (
        <p className="text-red-300 text-sm">Confira os valores: todos precisam ser números positivos.</p>
      ) : !coerente ? (
        <p className="text-red-300 text-sm">Com esses valores a corrente de armadura ou a Ea ficam negativas. Confira IL e as resistências.</p>
      ) : (
        <ResolucaoCC d={d} />
      )}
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
          <li key={p} className="text-sm text-line">
            ❓ {p}
          </li>
        ))}
      </ul>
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
      <p className="text-sm">
        <span className="font-mono text-accent mr-1">{i + 1}.</span>
        {e.pergunta}
      </p>
      {aberto ? (
        <p className="font-mono text-xs text-emerald-300 mt-2 break-words">{e.resposta}</p>
      ) : (
        <button onClick={() => setAberto(true)} className="text-xs text-line hover:underline mt-2">
          Mostrar resposta
        </button>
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
        <p className="text-sm text-muted mb-4">Palpite baseado nos vídeos da questão extra, nos exercícios resolvidos em sala e no peso de cada assunto nos slides. Estude de cima para baixo.</p>
        <div className="space-y-2">
          {apostas.map((a) => (
            <div key={a.tema} className="border border-line/25 bg-surface rounded p-3 grid md:grid-cols-[110px_1fr] gap-2">
              <span className={`self-start text-center text-xs font-semibold rounded px-2 py-1 ${COR_CHANCE[a.chance]}`}>{a.chance}</span>
              <div>
                <div className="font-semibold">{a.tema}</div>
                <div className="text-sm text-muted">{a.porque}</div>
                <div className="text-sm text-text/90 mt-1">
                  <span className="text-line">Como pode cair: </span>
                  {a.comoCai}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-2">Situações práticas</h2>
        <p className="text-sm text-muted mb-4">Casos de cliente, laboratório e indústria: sintoma → teoria → solução. Servem também para enriquecer as discursivas.</p>
        <div className="space-y-4">
          {casos.map((c) => (
            <CasoCard key={c.id} c={c} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl mb-2">Contas rápidas para aquecer</h2>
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
  aprender: { titulo: 'Máquina de Corrente Contínua', resumo: 'Do zero, em 11 passos, com simulador de velocidade, comutador animado e escorvamento interativo.' },
  extra: { titulo: 'Questão extra (vídeos)', resumo: 'Resumo dos 3 vídeos indicados pelo professor e as respostas modelo do que eles explicam.' },
  exercicios: { titulo: 'Exercícios do professor', resumo: 'Os exercícios de fixação dos slides, resolvidos passo a passo, com as fotos do quadro.' },
  macetes: { titulo: 'Macetes e casos', resumo: 'O que não pode esquecer, o que deve cair e situações reais de cliente, laboratório e indústria.' },
  questoes: { titulo: 'Questões', resumo: 'Discursivas no estilo do professor, de marcar com correção na hora e cálculos com resolução.' },
  formulas: { titulo: 'Fórmulas', resumo: 'Tudo de gerador e motor CC: correntes, tensões, potências e rendimento.' },
  calculadora: { titulo: 'Calculadora', resumo: 'Resolve gerador shunt, motor shunt e motor série passo a passo.' },
}

export function MotorCC() {
  const { aba = 'aprender' } = useParams()
  const t = TITULOS[aba] ?? TITULOS.aprender
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6 grid-mesh -mx-4 sm:-mx-6 px-4 sm:px-6 py-7 border-b border-line/30">
        <div className="font-mono text-accent text-sm tracking-widest">CAP. V · MÁQUINAS DE CORRENTE CONTÍNUA · PROF. KAISSON</div>
        <h1 className="text-4xl md:text-5xl mt-1">{t.titulo}</h1>
        <p className="text-muted mt-3 max-w-2xl font-mono text-sm">{t.resumo}</p>
      </div>
      <nav className="no-print flex flex-wrap gap-1.5 mb-8" aria-label="Abas da máquina CC">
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
      {aba === 'extra' ? (
        <Extra />
      ) : aba === 'exercicios' ? (
        <Exercicios />
      ) : aba === 'macetes' ? (
        <Macetes />
      ) : aba === 'questoes' ? (
        <Questoes />
      ) : aba === 'formulas' ? (
        <Formulas />
      ) : aba === 'calculadora' ? (
        <Calculadora />
      ) : (
        <Aprender />
      )}
    </div>
  )
}
