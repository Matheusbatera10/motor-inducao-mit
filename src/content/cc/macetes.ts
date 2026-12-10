// Macetes, apostas, situações práticas e o resumo dos vídeos da questão extra (máquina CC).

export const naoEsqueca: { titulo: string; itens: string[] }[] = [
  {
    titulo: 'As 10 frases que salvam a discursiva',
    itens: [
      'CAMPO no ESTATOR, ARMADURA no ROTOR. O comutador fica no rotor; as escovas, fixas no estator.',
      'Ea = Kφω (tensão depende da VELOCIDADE) · τ = KφIa (torque depende da CORRENTE).',
      'Dentro da máquina a tensão é ALTERNADA. O comutador é um retificador mecânico.',
      'Motor: VT = Ea + RaIa (VT > Ea). Gerador: VT = Ea − RaIa (Ea > VT).',
      'Motor shunt: Ia = IL − If. Gerador shunt: Ia = IL + If.',
      'Cadeia do motor: VT → Ia → τ → acelera → Ea ↑ → Ia ↓ → equilíbrio (τind = τcarga).',
      'Aumentar Rajuste → If ↓ → φ ↓ → Ea ↓ → Ia ↑↑ → τ ↑ → velocidade MAIOR.',
      'Série: φ ∝ Ia → τ ∝ Ia² (partida altíssima) · em vazio φ → residual → DISPARA.',
      'Escorvamento: residual + campo ajudando + Rf < Rf crítica.',
      'Reação de armadura: desloca o plano neutro (faísca) e reduz o fluxo. Cura: interpolos e enrolamento compensador.',
    ],
  },
  {
    titulo: 'Macetes de memória',
    itens: [
      '“Ea é do ômega, τ é do Ia.” As duas têm Kφ.',
      'Motor CONSOME: a corrente ENTRA e se divide (IL − If). Gerador FORNECE: a armadura dá para a carga e para o campo (IL + If).',
      '“Campo fraco, motor corre.” Menos fluxo = mais velocidade (é contraintuitivo e o professor adora).',
      '“Série sem carga é série sem freio.” Nunca em vazio, nunca com correia.',
      'Shunt = fio fino, muitas espiras, R alta (centenas de Ω). Série = fio grosso, poucas espiras, R baixa (igual à armadura).',
      'O elétrico é rápido, o mecânico é lento: no instante da mudança, ω ainda não mudou.',
      'Escorvamento é uma “escada”: sobe entre a curva e a reta até a saturação parar.',
      'Composto: SUPER sobe, PLANO fica, SUB cai um pouco, SHUNT cai mais.',
      'Partida: “parado não tem Ea”, então Ia = VT/Ra → precisa de resistor de partida.',
      'Controle: abaixo da nominal mexe em VT; acima da nominal mexe no campo.',
    ],
  },
  {
    titulo: 'Erros que tiram ponto',
    itens: [
      'Trocar Ia = IL + If (gerador) com Ia = IL − If (motor).',
      'Usar rpm direto em P = τ·ω. Converta: ω = 2πn/60.',
      'Dizer que aumentar a resistência de campo diminui a velocidade. É o contrário.',
      'Esquecer de somar Prot no gerador: Pent = Ea·Ia + Prot.',
      'Esquecer de tirar Prot no motor: Psaída = Ea·Ia − Prot.',
      'No exercício de vazio, esquecer que IL = 0 e que VT ≈ Ea = Rf·If.',
      'Esquecer que a curva Ea(If) dada vale para UMA velocidade: em outra rotação multiplique por n2/n1.',
      'Não desenhar o circuito quando ele pede “esquematize”. Desenhe com setas de corrente e polaridades.',
      'Explicar o controle de velocidade só com a conclusão. Ele quer a CADEIA (If → φ → Ea → Ia → τ → ω).',
    ],
  },
  {
    titulo: 'Na hora do cálculo',
    itens: [
      'Desenhe o circuito e marque IL, If, Ia com setas. Metade do exercício é acertar a soma das correntes.',
      'Ache If primeiro: If = VT/Rf (shunt). Depois Ia (soma ou subtrai). Depois Ea pela malha.',
      'ω = 2πn/60. Anote: 800 rpm = 83,78 · 1000 rpm = 104,72 · 1200 rpm = 125,66 rad/s.',
      'Pconv = Ea·Ia sempre. Torque induzido = Pconv/ω.',
      'Mudou a velocidade ou o fluxo? Ea2/Ea1 = (φ2·n2)/(φ1·n1).',
      'Curva Ea = f(If) dada em equação: iguale à reta do campo e isole If (vira equação do 1º grau).',
      'Confira o rendimento: máquina CC de exercício dá entre 80% e 95%.',
      'Desviador em paralelo com o série: as tensões são iguais → Rs·Is = Rd·Id.',
    ],
  },
]

export const apostas: { tema: string; chance: 'Muito alta' | 'Alta' | 'Média'; porque: string; comoCai: string }[] = [
  { tema: 'Controle de velocidade do motor shunt (Rajuste e VT)', chance: 'Muito alta', porque: 'É o assunto de 2 dos 3 vídeos da questão extra.', comoCai: '“Explique o que acontece com If, φ, Ea, Ia, τ e ω quando se aumenta o reostato de campo / a tensão.”' },
  { tema: 'Motor série: torque de partida e disparo em vazio', chance: 'Muito alta', porque: 'É o vídeo #09A da questão extra.', comoCai: '“Por que o motor série tem alto torque de partida? Por que não pode operar em vazio?” Pode pedir a curva torque × velocidade.' },
  { tema: 'Cálculo de gerador shunt (os exercícios de fixação)', chance: 'Muito alta', porque: 'O professor resolveu no quadro e você tem as fotos. Ele costuma repetir o modelo.', comoCai: 'Ea, torque, rendimento; reostato de campo com curva Ea = f(If); tensão em vazio em outra velocidade.' },
  { tema: 'Princípio de funcionamento do motor CC', chance: 'Alta', porque: 'É o vídeo de revisão e a base de tudo.', comoCai: '“Explique o funcionamento do motor CC desde a aplicação da tensão até a velocidade constante.”' },
  { tema: 'Escorvamento e resistência crítica', chance: 'Alta', porque: 'Tem 3 slides só disso, com as 3 condições em lista.', comoCai: '“Cite as condições para o escorvamento” / “O que é resistência de campo crítica?” com gráfico.' },
  { tema: 'Tipos de excitação (circuitos e equações)', chance: 'Alta', porque: 'Metade dos slides são os circuitos com as equações.', comoCai: '“Esquematize os geradores/motores CC quanto à excitação.”' },
  { tema: 'Reação de armadura', chance: 'Alta', porque: 'Os 2 problemas estão listados no slide.', comoCai: '“O que é reação de armadura? Quais os problemas? Como minimizar?”' },
  { tema: 'Comutador e tensão induzida numa espira', chance: 'Média', porque: 'Está na apostila e nos slides, com a demonstração e = 2vBl.', comoCai: '“Explique a função do comutador” ou “Demonstre a tensão induzida na espira”.' },
  { tema: 'Característica terminal (VT × IL) e compostos', chance: 'Média', porque: 'Tem 6 slides de curvas.', comoCai: '“Por que a VT do shunt cai mais que a do independente?” / “Diferencie plano, sub e supercomposto.”' },
  { tema: 'Partes construtivas, vantagens e desvantagens', chance: 'Média', porque: 'Início da apostila. Boa para questão rápida.', comoCai: '“Cite as partes do estator e do rotor e suas funções” / “Vantagens e desvantagens do motor CC”.' },
]

export interface Caso {
  id: string
  local: string
  titulo: string
  situacao: string
  perguntas: string[]
  diagnostico: string[]
  solucao: string[]
  conceito: string
}

export const casos: Caso[] = [
  {
    id: 'c1',
    local: 'Indústria · ponte rolante',
    titulo: 'Por que essa ponte rolante usa motor série?',
    situacao: 'Um galpão de estruturas metálicas tem uma ponte rolante antiga com motor CC série no guincho. O gerente quer trocar por um motor shunt “porque é mais controlável”.',
    perguntas: ['O que o motor série oferece que o shunt não oferece?', 'Qual o risco do série nessa aplicação?'],
    diagnostico: ['O guincho precisa arrancar cargas pesadas paradas: o que importa é o torque de partida.', 'No série, τ ∝ Ia². Na partida a corrente é alta e o torque é altíssimo.', 'Com carga pesada ele anda devagar; com carga leve, mais rápido (curva de velocidade “mole”). Isso é bom para guincho.'],
    solucao: ['Manter o série (ou usar inversor + motor de indução moderno, se for reformar tudo).', 'Garantir que o motor nunca opere em vazio: o guincho sempre tem o peso do gancho e do cabo, e o acoplamento é direto (engrenagem), sem correia.'],
    conceito: 'Motor série: φ ∝ Ia → τ ∝ Ia² → alto torque de partida; em vazio dispara.',
  },
  {
    id: 'c2',
    local: 'Oficina · motor que disparou',
    titulo: 'A correia arrebentou e o motor “explodiu”',
    situacao: 'Numa betoneira industrial adaptada, um técnico ligou um motor CC série a uma polia com correia. A correia arrebentou, o motor acelerou com um barulho agudo e as bobinas da armadura se soltaram.',
    perguntas: ['Por que o motor acelerou tanto?', 'O que fazer na próxima instalação?'],
    diagnostico: ['Sem a correia, a carga sumiu: τcarga ≈ 0 → Ia ≈ 0.', 'No série, Ia ≈ 0 significa φ ≈ residual.', 'Para Ea = Kφω chegar perto de VT com φ minúsculo, ω vai lá em cima: disparo. A força centrífuga arrancou as bobinas.'],
    solucao: ['Motor série só com acoplamento direto (eixo, engrenagem), nunca com correia.', 'Se precisar de correia, usar motor shunt ou composto, ou instalar proteção de sobrevelocidade.'],
    conceito: 'Motor série em vazio dispara (vídeo #09A).',
  },
  {
    id: 'c3',
    local: 'Indústria · bobinadeira de papel',
    titulo: 'O cliente quer a máquina mais rápida que a nominal',
    situacao: 'Uma fábrica de embalagens tem uma bobinadeira com motor CC shunt de 1200 rpm nominais. Para um produto novo, o cliente quer 1500 rpm, com pouca carga.',
    perguntas: ['Qual controle você usa: tensão de armadura ou campo?', 'Qual o cuidado?'],
    diagnostico: ['A tensão de armadura já está na nominal; aumentar VT acima dela sobrecarrega o isolamento e o comutador.', 'Acima da nominal o caminho é ENFRAQUECER O CAMPO: aumentar o Rajuste.', 'If ↓ → φ ↓ → Ea ↓ → Ia ↑ → τ ↑ → acelera até equilibrar numa velocidade maior.'],
    solucao: ['Aumentar o reostato de campo até atingir 1500 rpm (estimativa: n2 ≈ n1·φ1/φ2 → φ2 ≈ 0,8·φ1).', 'Cuidado: com φ menor, para o mesmo torque Ia precisa ser maior (τ = KφIa). Conferir a corrente de armadura e o limite mecânico do rotor.', 'Nunca deixar o campo abrir: o motor dispara. Instalar relé de perda de campo.'],
    conceito: 'Controle por enfraquecimento de campo: acima da nominal; controle por VT: abaixo da nominal.',
  },
  {
    id: 'c4',
    local: 'Laboratório · gerador que não gera',
    titulo: 'O gerador shunt gira e a tensão não sobe',
    situacao: 'Na bancada, o gerador shunt é acionado na velocidade nominal, mas o voltímetro mostra só 4 V e fica parado ali.',
    perguntas: ['Quais são as possíveis causas?', 'Como resolver cada uma?'],
    diagnostico: ['4 V é a tensão do magnetismo residual. O processo de escorvamento não está acontecendo.', 'Causa 1: o campo está ligado ao contrário e a If enfraquece o residual.', 'Causa 2: a resistência do campo (reostato todo inserido) está acima da crítica.', 'Causa 3: velocidade baixa (a Rf crítica cai com ω). Causa 4: se a tensão for zero, perdeu o residual.'],
    solucao: ['Inverter os terminais do campo shunt.', 'Tirar resistência do reostato de campo.', 'Conferir a rotação da máquina primária.', 'Sem residual: “escorvar” o campo com uma bateria por alguns segundos (flashing).'],
    conceito: 'As 3 condições do escorvamento + Rf crítica depende da velocidade.',
  },
  {
    id: 'c5',
    local: 'Indústria · laminador',
    titulo: 'Escovas faiscando cada vez mais com a carga',
    situacao: 'Um motor CC grande de laminador começa a faiscar muito no comutador quando a carga aumenta. Com pouca carga, quase não faísca.',
    perguntas: ['Qual fenômeno explica a faísca crescer com a carga?', 'Que soluções existem?'],
    diagnostico: ['Mais carga → mais Ia → campo da armadura mais forte → REAÇÃO DE ARMADURA maior.', 'O plano neutro magnético se desloca e as escovas passam a curto-circuitar bobinas que ainda têm tensão: faísca.', 'Também pode haver escova gasta ou mola fraca, mas o fato de depender da carga aponta para reação de armadura / interpolos.'],
    solucao: ['Verificar os interpolos (ligação em série com a armadura, polaridade, espiras em curto).', 'Em máquina grande, o enrolamento compensador resolve de vez.', 'Ajustar a posição do porta-escovas (resolve só para uma carga).', 'Inspecionar escovas, molas e o estado do comutador.'],
    conceito: 'Reação de armadura: desloca o plano neutro e reduz o fluxo; interpolos e compensador.',
  },
  {
    id: 'c6',
    local: 'Cliente · disjuntor desarmando',
    titulo: 'Toda vez que liga o motor CC, o disjuntor cai',
    situacao: 'Um cliente instalou um motor CC shunt de 250 V (Ra = 0,2 Ω, corrente nominal de 50 A) ligado direto na fonte. O disjuntor desarma na hora da partida.',
    perguntas: ['Quanto vale a corrente na partida?', 'Como resolver?'],
    diagnostico: ['Parado, ω = 0 → Ea = 0. Só Ra limita a corrente.', 'Ia = 250/0,2 = 1250 A: 25 vezes a nominal.'],
    solucao: ['Resistor de partida em série com a armadura para limitar a 2× a nominal: Rp = 250/100 − 0,2 = 2,3 Ω, retirado em degraus conforme Ea cresce.', 'Ou partir com tensão reduzida usando um conversor (retificador controlado) com rampa.'],
    conceito: 'Partida: Ea = 0 → Ia = VT/Ra; Rp = VT/Imax − Ra.',
  },
  {
    id: 'c7',
    local: 'Indústria · posto de combustível / mina',
    titulo: 'Motor CC numa área com vapor inflamável',
    situacao: 'Uma distribuidora de combustível quer reaproveitar um motor CC antigo numa bomba de transferência dentro da área classificada (vapores de gasolina).',
    perguntas: ['Pode? Por quê?', 'O que você recomenda?'],
    diagnostico: ['Motor CC com escovas centelha no comutador o tempo todo.', 'A faísca pode inflamar o vapor: risco de explosão.'],
    solucao: ['Não usar motor CC com escovas na área classificada.', 'Usar motor de indução à prova de explosão (Ex d), com inversor fora da área se precisar de velocidade variável, ou um brushless certificado.'],
    conceito: 'Desvantagem do motor CC: centelhamento → proibido em ambiente explosivo (exceto brushless).',
  },
  {
    id: 'c8',
    local: 'Laboratório · motor sem placa',
    titulo: 'Esse motor é série ou shunt?',
    situacao: 'Você recebe um motor CC sem placa, com 4 bornes: dois da armadura (A, B) e dois do campo (E, F). Precisa ligar.',
    perguntas: ['Como descobrir o tipo de campo só com um multímetro?', 'O que acontece se errar?'],
    diagnostico: ['Meça a resistência da armadura (A-B) e a do campo (E-F).', 'Campo com resistência parecida com a da armadura (poucos ohms ou menos): é SÉRIE (fio grosso, carrega Ia).', 'Campo com resistência muito maior (centenas de ohms; no laboratório do vídeo, 5 Ω × 500 Ω): é SHUNT (fio fino).'],
    solucao: ['Shunt: ligar o campo em paralelo com a armadura (com reostato em série no campo).', 'Série: ligar F no B (campo em série com a armadura), com fonte variável na partida e carga acoplada.', 'Erro grave: campo shunt ligado em série com a armadura fica com corrente pequena demais; campo série ligado em paralelo vira quase um curto na fonte.'],
    conceito: 'Construção: shunt = fio fino e muitas espiras; série = fio grosso e poucas espiras.',
  },
]

export const exemplosRapidos: { pergunta: string; resposta: string }[] = [
  { pergunta: 'Converta 1800 rpm para rad/s.', resposta: 'ω = 2π·1800/60 = 188,5 rad/s' },
  { pergunta: 'Gerador com φ constante: Ea = 240 V a 1200 rpm. Quanto vale a 900 rpm?', resposta: 'Ea2 = 240·900/1200 = 180 V' },
  { pergunta: 'Gerador shunt: VT = 250 V, Rf total = 125 Ω, IL = 60 A. Quanto vale Ia?', resposta: 'If = 250/125 = 2 A → Ia = IL + If = 62 A' },
  { pergunta: 'Motor shunt: VT = 250 V, IL = 62 A, If = 2 A, Ra = 0,25 Ω. Quanto vale Ea?', resposta: 'Ia = 62 − 2 = 60 A → Ea = 250 − 0,25·60 = 235 V' },
  { pergunta: 'Ea = 230 V a ω = 115 rad/s. Qual o torque com Ia = 50 A?', resposta: 'Kφ = 230/115 = 2 V·s/rad → τ = 2·50 = 100 N·m' },
  { pergunta: 'Motor série: a corrente cai pela metade. O que acontece com o torque (sem saturação)?', resposta: 'τ ∝ Ia² → cai para 1/4' },
  { pergunta: 'Motor 220 V, Ra = 0,25 Ω. Corrente na partida direta?', resposta: 'Ia = 220/0,25 = 880 A (Ea = 0 parado)' },
  { pergunta: 'Mesmo motor, nominal de 40 A. Resistor para partir com 2× a nominal?', resposta: 'Rp = 220/80 − 0,25 = 2,5 Ω' },
  { pergunta: 'Motor shunt: Ea = 210 V a 1500 rpm. A carga aumenta e Ea cai para 200 V (φ constante). Nova velocidade?', resposta: 'n2 = 1500·200/210 = 1428,6 rpm' },
  { pergunta: 'Pconv = 12 kW e Prot = 600 W num motor. Qual a saída?', resposta: 'Psaída = 12000 − 600 = 11 400 W' },
]

export const videos: { codigo: string; titulo: string; url: string; resumo: string[]; caiDisso: string }[] = [
  {
    codigo: 'Revisão',
    titulo: 'MOTOR CC: Revisão',
    url: 'https://youtu.be/td-6CcMqPkI',
    resumo: [
      'Funcionamento do motor shunt: aplica VT → If cria o campo e Ia circula pela armadura → força (regra da mão) → torque → acelera.',
      'Girando, aparece a tensão induzida Ea, CONTRÁRIA à aplicada. Ea sobe, Ia cai, o torque cai, mas ainda acelera até τind = τcarga.',
      'Demonstra o torque: φ = B·A (o campo entra a 90° no rotor), F = i·l·B (condutor sempre perpendicular ao campo), τ = r·F → τ = K·φ·Ia.',
      'Controle de velocidade supondo perdas rotacionais nulas (estado final: Ia = 0, Ea = VT): aumentar VT ou aumentar Rajuste → velocidade final maior.',
    ],
    caiDisso: 'Explicar o funcionamento do motor CC e demonstrar τ = KφIa.',
  },
  {
    codigo: '#08a',
    titulo: 'Controle de Velocidade do Motor CC',
    url: 'https://youtu.be/MVkbk2xEYoE',
    resumo: [
      'Mostra a ligação prática do reostato de ajuste: em SÉRIE com o campo shunt, e o conjunto em paralelo com a armadura.',
      'Aumentar Rajuste: If ↓ → φ ↓ → Ea ↓ → Ia ↑ → τ ↑ → acelera → Ea volta a subir até igualar VT. Velocidade final MAIOR. É o controle preferido: simples e barato.',
      'Aumentar VT: no instante t0+ a velocidade é a mesma (o elétrico é mais rápido que o mecânico) → Ia ↑ → τ ↑ → acelera até Ea = VT. Também aumenta φ, mas esse efeito é menor.',
      'Fluxo de potência: Pent = VT·IL → perdas no campo (Rf·If²) e na armadura (Ra·Ia²) → Pconv = Ea·Ia = τind·ω → perdas rotacionais (atrito, ventilação) → Peixo = τeixo·ω, que é o “HP” do motor.',
      'Em vazio o torque induzido não é zero: sustenta as perdas rotacionais.',
    ],
    caiDisso: 'Explicar a cadeia do controle por Rajuste e por VT; desenhar o fluxo de potência.',
  },
  {
    codigo: '#09A',
    titulo: 'MOTOR CC SÉRIE e seu ALTÍSSIMO Torque de Partida',
    url: 'https://youtu.be/5xU3-SNJ9XA',
    resumo: [
      'Mesma construção do shunt, mas o campo vai em SÉRIE com a armadura e tem fio mais grosso e menos espiras (passa a corrente da armadura).',
      'A mesma corrente cria o fluxo e o torque: φ ∝ Ia → τ ∝ Ia². Na partida a corrente é altíssima → torque altíssimo. Usos: guindastes, pontes rolantes, elevadores de carga, tração de locomotivas diesel-elétricas.',
      'Em vazio: τ ≈ 0 → Ia ≈ 0 → φ ≈ residual → para Ea ≈ VT a velocidade sobe sem limite: DISPARA.',
      'Curva torque × velocidade: torque altíssimo em baixa velocidade; aliviando a carga, a velocidade sobe muito.',
      'Na prática: identificar série × shunt pelo ohmímetro (no laboratório: armadura 5 Ω, campo shunt 500 Ω); partir com fonte variável; sempre com carga acoplada e sem polia (se a correia romper, dispara). Com CA ele também gira: é o motor universal.',
    ],
    caiDisso: 'Explicar por que o série tem alto torque de partida e por que dispara em vazio.',
  },
]
