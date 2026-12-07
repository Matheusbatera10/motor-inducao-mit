// Macetes, apostas para a prova e situações práticas do motor monofásico.

export const naoEsqueca: { titulo: string; itens: string[] }[] = [
  {
    titulo: 'As 10 frases que salvam a discursiva',
    itens: [
      'Uma fase só → campo PULSANTE (fixo no espaço, módulo variável), não girante.',
      'Pulsante = dois girantes de METADE da amplitude (Bm/2), em sentidos OPOSTOS.',
      'Parado: s = 1 para os dois campos → torques iguais e opostos → torque líquido ZERO.',
      'Empurrado para qualquer lado, ele gira para esse lado.',
      'Campo girante exige: bobinas a 90° no ESPAÇO + correntes defasadas no TEMPO (vira um bifásico).',
      'Tp ∝ IM·IA·sen α → capacitor leva α para ~90° → torque de partida máximo.',
      'Principal: 2/3 das ranhuras, fio grosso, R baixo, X alto, regime contínuo.',
      'Auxiliar: 1/3 das ranhuras, fio fino, R alto, X baixo, intermitente, sai pela chave centrífuga a ~75% de ns.',
      'Polo sombreado: anel em curto + Lei de Lenz → fluxo varre da parte livre para a sombreada → sentido fixo e baixo η.',
      'Circuito equivalente: R1 + jX1 + 0,5ZF (com R2/s) + 0,5ZB (com R2/(2−s)).',
    ],
  },
  {
    titulo: 'Macetes de memória',
    itens: [
      '“Pulsa, não gira, não parte.” Uma fase = luz piscando no mesmo lugar.',
      '“Metade pra lá, metade pra cá.” É a teoria do campo duplo em uma frase.',
      'Escorregamento inverso: some 1 + 1 e tire s → sb = 2 − s.',
      'Auxiliar é o “arranque do carro”: só funciona na partida e sai a 75%.',
      'Fio FINO = R alto (auxiliar). Fio GROSSO = R baixo (principal).',
      'Ordem do torque de partida: Capacitor de partida > Dois capacitores > Fase dividida > Permanente > Polos sombreados.',
      'PSC = Permanente, Silencioso, Sem chave… e Sem força na partida.',
      'Polos sombreados = “sombra atrasa”: a parte com anel atrasa, o fluxo anda para lá.',
      'Inverter monofásico: troca o AUXILIAR. Trocar a tomada não muda nada.',
      'Tudo do rotor leva 0,5, porque cada campo tem metade da amplitude.',
    ],
  },
  {
    titulo: 'Erros que tiram ponto',
    itens: [
      'Esquecer o DESENHO quando a questão diz “esquematize”. Circuito e curva valem muito.',
      'Escrever só a ideia do campo duplo quando ele pede “demonstre matematicamente”. Tem que ter a identidade trigonométrica.',
      'Usar √3 ou 3 na potência. Monofásico é Pent = V·I·cos θ.',
      'Esquecer de subtrair o campo inverso: PAG = PAG,F − PAG,B.',
      'Usar s em vez de 2 − s na metade inversa.',
      'Esquecer de tirar perdas no núcleo e atrito no fim: Psaída = Pconv − Pnúcleo − Patrito.',
      'Ângulo da corrente com sinal errado: I1 tem o ângulo de Zin com sinal trocado (atrasado).',
      'Colocar o capacitor de partida no circuito equivalente com o motor girando: a chave já abriu.',
      'Dizer que o polo sombreado tem enrolamento auxiliar ou capacitor. Não tem: só o anel.',
    ],
  },
  {
    titulo: 'Na hora do cálculo',
    itens: [
      'Calcule 0,5R2/s e 0,5R2/(2−s) primeiro e anote.',
      'Paralelo: Z = (Za·Zb)/(Za + Zb). Faça em retangular, depois passe para polar.',
      'Some tudo em retangular: Zin = R1 + jX1 + 0,5ZF + 0,5ZB.',
      'I1 = V/Zin em polar: divide módulos, subtrai ângulos.',
      'FP = cos(ângulo de Zin), “atrasado”.',
      'PAG,F = I²·(parte real de 0,5ZF). PAG,B = I²·(parte real de 0,5ZB).',
      'Confira: VF deve ser bem maior que VB, e VF + VB + I1·(R1 + jX1) = V.',
      'Rendimento de monofásico fica entre ~50% e ~80%. Se der 95% ou 20%, confira.',
    ],
  },
]

export interface Aposta {
  tema: string
  chance: 'Muito alta' | 'Alta' | 'Média'
  porque: string
  comoCai: string
}

export const apostas: Aposta[] = [
  { tema: 'Cálculo pelo circuito equivalente (I, FP, VF/VB, Psaída, η)', chance: 'Muito alta', porque: 'Valeu 3,0 na P2 e é a aplicação direta do capítulo.', comoCai: 'Mesmo roteiro com outros números; pode pedir também torque (τ = PAG/ωs), velocidade ou perdas no cobre.' },
  { tema: 'Teoria do campo girante duplo com demonstração', chance: 'Muito alta', porque: 'É o coração da teoria e ele sublinhou “demonstre” na P2.', comoCai: 'Explicar e demonstrar b = Bm·sen ωt·cos α = (Bm/2)sen(ωt−α) + (Bm/2)sen(ωt+α); desenhar as curvas Tf, Tb e resultante.' },
  { tema: 'Por que não parte sozinho', chance: 'Muito alta', porque: 'É a pergunta básica de todo o assunto.', comoCai: 'Discursiva curta, ou junto com o campo duplo.' },
  { tema: 'Tipos de partida com circuito e curva', chance: 'Alta', porque: 'Caiu na P2 (Q1e) e dá para cobrar de várias formas.', comoCai: 'Esquematizar 1 ou mais tipos, comparar capacitor de partida × permanente, escolher motor para uma aplicação.' },
  { tema: 'Principal × auxiliar e chave centrífuga', chance: 'Alta', porque: 'Caiu na P2 (Q1c, Q1d).', comoCai: 'Diferença construtiva/elétrica, função da chave, o que acontece se ela falhar.' },
  { tema: 'Polos sombreados', chance: 'Alta', porque: 'Caiu como questão contextualizada (exaustão doméstica).', comoCai: 'Lei de Lenz no anel, sentido fixo, baixo rendimento, aplicações.' },
  { tema: 'Monofásico × trifásico', chance: 'Média', porque: 'Abertura clássica de prova.', comoCai: '“Cite 4 diferenças.”' },
  { tema: 'Inversão do sentido de rotação', chance: 'Média', porque: 'Ótima para situação prática.', comoCai: 'Como inverter fase dividida, PSC e polos sombreados.' },
  { tema: 'Fluxo de potência', chance: 'Média', porque: 'Liga teoria e cálculo.', comoCai: 'Desenhar o diagrama ou explicar por que o η é menor.' },
  { tema: 'Ensaios (rotor bloqueado e vazio)', chance: 'Média', porque: 'Está no Cap. 9-6 e liga com o trifásico.', comoCai: 'Para que serve cada ensaio e o que se obtém (rotor bloqueado → R e X de dispersão; vazio → Xm e perdas rotacionais).' },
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
    id: 'geladeira',
    local: 'Residência · cliente',
    titulo: 'A geladeira faz “tec-tec” e não liga o compressor',
    situacao:
      'A cliente liga dizendo que a geladeira está quente. Você ouve o compressor zumbir por alguns segundos, o protetor térmico desarma (“tec”) e o ciclo se repete. O compressor usa um motor monofásico com capacitor de partida e um relé de partida.',
    perguntas: ['Por que o motor zumbe mas não gira?', 'Quais componentes você testa primeiro?'],
    diagnostico: [
      'Zumbir sem girar é o sintoma clássico de motor monofásico sem campo girante: só o principal está energizado, então o campo é pulsante e o torque de partida é zero.',
      'Corrente alta (rotor bloqueado) faz o protetor térmico desarmar.',
      'Suspeitos, na ordem: capacitor de partida estufado ou aberto, relé/chave de partida que não fecha o auxiliar, enrolamento auxiliar interrompido.',
    ],
    solucao: [
      'Medir o capacitor com o capacímetro (valor fora de ±10% ou estufado = trocar pelo mesmo µF e tensão igual ou maior).',
      'Testar a continuidade do relé de partida e do enrolamento auxiliar (o auxiliar tem resistência MAIOR que o principal).',
      'Trocar a peça defeituosa e medir a corrente de partida e a de regime.',
    ],
    conceito: 'Sem auxiliar, não há campo girante: Tp = 0. Tp ∝ IM·IA·sen α.',
  },
  {
    id: 'ventilador-ao-contrario',
    local: 'Comércio · instalação',
    titulo: 'O exaustor novo está jogando ar para dentro',
    situacao:
      'Um restaurante instalou um exaustor com motor de capacitor permanente (PSC). Ele funciona, mas puxa a fumaça para dentro da cozinha. O eletricista anterior já trocou os fios fase e neutro na tomada, e nada mudou.',
    perguntas: ['Por que trocar fase e neutro não resolveu?', 'Como inverter o sentido?'],
    diagnostico: [
      'Trocar a alimentação inverte a corrente nos DOIS enrolamentos ao mesmo tempo. A defasagem entre eles não muda e o campo continua girando no mesmo sentido.',
      'Para inverter é preciso inverter a defasagem relativa: trocar o enrolamento que fica em série com o capacitor.',
    ],
    solucao: [
      'No PSC os dois enrolamentos são iguais: basta passar o capacitor de um enrolamento para o outro (é por isso que muitos têm 3 fios e chave de reversão).',
      'Em motor de fase dividida ou capacitor de partida: com o motor parado, inverter os terminais do auxiliar em relação ao principal.',
      'Se fosse polos sombreados, não haveria ligação para trocar: seria preciso virar o estator ou trocar o motor.',
    ],
    conceito: 'O sentido do campo girante depende de qual corrente está adiantada (auxiliar × principal).',
  },
  {
    id: 'chave-presa',
    local: 'Oficina · manutenção',
    titulo: 'A bomba d’água queima o auxiliar toda semana',
    situacao:
      'Num sítio, a bomba d’água de 1/2 cv (motor de fase dividida) volta para a oficina com o enrolamento auxiliar queimado, pela terceira vez. O principal está bom. O dono diz que ela “esquenta e tem um cheiro de queimado depois de uns minutos”.',
    perguntas: ['Qual é a causa provável?', 'Por que o auxiliar queima e o principal não?'],
    diagnostico: [
      'O auxiliar é de fio fino e projetado para serviço INTERMITENTE, só na partida.',
      'Se a chave centrífuga ficar presa fechada (molas fracas, contatos colados, sujeira), o auxiliar continua ligado em regime e superaquece.',
      'Outra possibilidade: tensão baixa no sítio (cabo longo). O motor não chega a 75% de ns e a chave nunca abre.',
    ],
    solucao: [
      'Trocar ou limpar a chave centrífuga e conferir se ela abre ao girar o eixo com a mão.',
      'Medir a tensão na bomba durante a partida: se cair muito, aumentar a bitola do cabo.',
      'Rebobinar o auxiliar só depois de resolver a causa, senão queima de novo.',
    ],
    conceito: 'Auxiliar: R alto, fio fino, regime intermitente; chave centrífuga abre a ~75% de ns.',
  },
  {
    id: 'escolha-industria',
    local: 'Indústria · projeto',
    titulo: 'Qual motor monofásico comprar para cada máquina?',
    situacao:
      'Uma pequena fábrica de alimentos só tem rede monofásica 220 V. O gerente pede sua indicação de motor para quatro máquinas: (1) compressor de ar que parte com o tanque cheio; (2) ventilador de teto do escritório, onde o silêncio importa; (3) micro-ventilador que resfria um painel eletrônico, de 10 W; (4) esteira leve, que parte sem carga.',
    perguntas: ['Qual tipo para cada uma? Justifique pelo torque de partida, ruído e custo.'],
    diagnostico: [
      'Compressor com carga: precisa de torque de partida muito alto.',
      'Ventilador de escritório: precisa de funcionamento suave e silencioso; o torque de partida pode ser baixo (carga cresce com a velocidade).',
      'Micro-ventilador de 10 W: potência abaixo de 1/20 HP, prioridade é robustez e custo.',
      'Esteira leve sem carga: torque de partida médio basta; prioridade é custo.',
    ],
    solucao: [
      '(1) Capacitor de partida (até ~400% de Tp), ou dois capacitores se for grande e funcionar muito tempo.',
      '(2) Capacitor permanente (PSC): campo quase circular, silencioso, sem chave.',
      '(3) Polos sombreados: barato e robusto, sem chave; o baixo rendimento não pesa em 10 W.',
      '(4) Fase dividida: o mais barato com torque de partida médio.',
    ],
    conceito: 'Tabela 9.1 do Del Toro: torque de partida, custo e aplicação de cada tipo.',
  },
  {
    id: 'capacitor-errado',
    local: 'Assistência técnica',
    titulo: 'Trocaram o capacitor e o motor ficou fraco',
    situacao:
      'Um cliente trocou sozinho o capacitor do motor de um portão. No lugar de um capacitor de partida de 150 µF ele colocou um de 15 µF, “porque era o que tinha”. Agora o portão às vezes não começa a abrir, principalmente no frio.',
    perguntas: ['Por que o motor perdeu força na partida?'],
    diagnostico: [
      'Com capacitância menor, a reatância capacitiva Xc = 1/(2πfC) fica 10 vezes maior. A corrente do auxiliar cai, e a defasagem α entre IA e IM se afasta dos 90°.',
      'Como Tp ∝ IM·IA·sen α, caem IA e sen α juntos, e o torque de partida despenca.',
    ],
    solucao: [
      'Instalar um capacitor com o MESMO µF da placa e tensão nominal igual ou maior.',
      'Capacitor de partida é eletrolítico (intermitente). Não usar um de partida no lugar de um permanente, nem o contrário.',
    ],
    conceito: 'Tp ∝ IM·IA·sen α. O capacitor é escolhido para levar α para perto de 90°.',
  },
  {
    id: 'exaustor-quente',
    local: 'Residência · orçamento',
    titulo: '“Esse exaustor esquenta demais, está com defeito?”',
    situacao:
      'O cliente reclama que o exaustor do banheiro (motor de polos sombreados, 25 W) fica bem quente mesmo funcionando bem, e quer saber se deve trocar por um “mais eficiente”.',
    perguntas: ['O aquecimento é normal? Explique ao cliente.'],
    diagnostico: [
      'É normal para esse tipo. O anel de cobre fica em curto o tempo todo e dissipa perdas I²R contínuas.',
      'O campo é fraco e muito elíptico, com campo inverso forte, que só gera perdas no rotor. O rendimento fica tipicamente entre 20% e 30%.',
    ],
    solucao: [
      'Verificar se o eixo gira livre (mancal travado aumenta muito o aquecimento) e se a ventilação está desobstruída.',
      'Se ele quiser economia e silêncio, um exaustor com motor PSC ou EC (eletrônico) é mais eficiente, mas mais caro. Para 25 W, a economia é pequena.',
    ],
    conceito: 'Polo sombreado: robusto e barato, mas baixo rendimento e sentido fixo.',
  },
  {
    id: 'empurrao',
    local: 'Campo · improviso',
    titulo: 'O motor parte se der um empurrão no eixo',
    situacao:
      'Um operador conta que a betoneira só começa a girar se ele der um tranco na polia. Depois disso funciona normal, com a força de sempre.',
    perguntas: ['O que esse sintoma revela? O motor está em risco?'],
    diagnostico: [
      'Isso confirma a teoria do campo duplo: com o rotor parado, Tf = Tb e o torque líquido é zero. Empurrado, o campo daquele sentido passa a dominar e o motor acelera.',
      'Se funciona normal depois, o principal está bom: o problema está no circuito de partida (capacitor, chave centrífuga ou auxiliar aberto).',
    ],
    solucao: [
      'Não continuar partindo no tranco: é perigoso (dedos, polia), e enquanto não parte o motor fica com corrente de rotor bloqueado e aquece.',
      'Testar o capacitor, a chave centrífuga e a continuidade do auxiliar.',
      'Atenção: no tranco ele gira para o lado empurrado. Se empurrar ao contrário, gira ao contrário.',
    ],
    conceito: 'Parado: s = sb = 1 → T = 0. Girando: sb = 2 − s, o campo direto domina.',
  },
  {
    id: 'orcamento-tri',
    local: 'Indústria · consultoria',
    titulo: 'Vale a pena levar rede trifásica para a oficina?',
    situacao:
      'Uma marcenaria usa três motores monofásicos de 3 cv (serra, desempenadeira e exaustor). Os motores esquentam, fazem barulho e a conta de energia é alta. O dono pergunta se compensa pedir rede trifásica à concessionária.',
    perguntas: ['Quais argumentos técnicos você daria a favor do trifásico?'],
    diagnostico: [
      'Motor monofásico tem campo inverso, que só gera perdas: rendimento e FP menores que os do trifásico de mesma potência.',
      'O torque do monofásico pulsa a 120 Hz: mais vibração e ruído.',
      'Monofásico é maior, mais caro por cv e precisa de capacitor e chave (mais manutenção).',
    ],
    solucao: [
      'Para essas potências, o trifásico tende a ser mais barato, mais leve, mais eficiente e sem capacitor nem chave centrífuga.',
      'Se a concessionária não atender, há a opção do inversor de frequência com entrada monofásica e saída trifásica (para motores até alguns cv).',
    ],
    conceito: 'Diferenças mono × tri: campo, partida, η, FP, torque pulsante, custo.',
  },
]

export interface ExemploRapido {
  pergunta: string
  resposta: string
}

export const exemplosRapidos: ExemploRapido[] = [
  { pergunta: 'Motor de 4 polos, 60 Hz, girando a 1710 rpm. Calcule s e sb.', resposta: 'ns = 120·60/4 = 1800 rpm. s = (1800 − 1710)/1800 = 0,05 = 5%. sb = 2 − 0,05 = 1,95.' },
  { pergunta: 'Na P2 (6 polos, 60 Hz, s = 6,5%), qual a velocidade do rotor?', resposta: 'ns = 120·60/6 = 1200 rpm. n = (1 − 0,065)·1200 = 1122 rpm.' },
  { pergunta: 'Com R2 = 1,47 Ω e s = 0,065, quanto valem 0,5R2/s e 0,5R2/(2−s)?', resposta: '0,5·1,47/0,065 = 11,31 Ω (direta). 0,5·1,47/1,935 = 0,380 Ω (inversa). A direta é ~30 vezes maior.' },
  { pergunta: 'PAG,F = 858 W, PAG,B = 28,9 W, s = 6,5%. Calcule PAG e Pconv.', resposta: 'PAG = 858 − 28,9 = 829,1 W. Pconv = (1 − 0,065)·829,1 = 775,2 W.' },
  { pergunta: 'Pconv = 775,2 W, núcleo 57 W, atrito 17,7 W, Pent = 968,8 W. Psaída e η?', resposta: 'Psaída = 775,2 − 57 − 17,7 = 700,5 W. η = 700,5/968,8 = 72,3%.' },
  { pergunta: 'Torque induzido com PAG = 829,1 W e ns = 1200 rpm?', resposta: 'ωs = 2π·1200/60 = 125,7 rad/s. τ = 829,1/125,7 = 6,60 N·m.' },
  { pergunta: 'Um capacitor de 100 µF em 60 Hz: qual a reatância?', resposta: 'Xc = 1/(2π·60·100×10⁻⁶) = 26,5 Ω.' },
  { pergunta: 'Defasagem entre IA e IM de 30° (fase dividida) e de 85° (capacitor). Quantas vezes o Tp aumenta, para as mesmas correntes?', resposta: 'sen 85°/sen 30° = 0,996/0,5 ≈ 2 vezes. Por isso o capacitor dobra (ou mais) o torque de partida.' },
]
