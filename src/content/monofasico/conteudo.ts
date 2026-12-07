// Motor de indução monofásico: conteúdo de revisão baseado no Cap. 9 do Del Toro
// (Fundamentos de Máquinas Elétricas) e no formato da P2 de 24/11/2026.

export type Desenho = 'campo' | 'curva-duplo' | 'circuito-eq' | 'fase-dividida' | 'cap-partida' | 'cap-permanente' | 'dois-cap' | 'polos' | 'tipos'

export interface DiscursivaMono {
  id: string
  pergunta: string
  /** Questão da P2 que ela espelha, se houver. */
  p2?: string
  resposta: string[]
  pontos: string[]
  desenhe?: Desenho[]
}

export interface MarcarMono {
  id: string
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

// ---------------- Discursivas ----------------

export const discursivasMono: DiscursivaMono[] = [
  {
    id: 'd-dif',
    p2: 'Q1a',
    pergunta: 'Cite no mínimo 04 características que diferenciam o motor monofásico do motor de indução trifásico.',
    resposta: [
      '1. Campo magnético: no trifásico, três enrolamentos defasados de 120° produzem um campo girante de amplitude constante. No monofásico, um único enrolamento produz um campo pulsante, fixo no espaço e de amplitude variável.',
      '2. Partida: o trifásico parte sozinho. O monofásico tem torque de partida nulo e precisa de um enrolamento auxiliar (com resistência alta ou capacitor) e normalmente de uma chave centrífuga.',
      '3. Sentido de rotação: o monofásico gira para o lado em que for acionado na partida. Para inverter, trocam-se os terminais do enrolamento auxiliar, e não duas fases como no trifásico.',
      '4. Potência: o monofásico é construído principalmente em potências fracionárias (frações de HP), para uso residencial, comercial e rural, onde só há rede monofásica.',
      '5. Desempenho: o monofásico tem fator de potência e rendimento menores, porque o campo inverso causa perdas adicionais no cobre do rotor e reduz o torque líquido.',
      '6. Torque pulsante: o torque instantâneo do monofásico pulsa com o dobro da frequência da rede (120 Hz), o que causa mais ruído e vibração. No trifásico o torque é praticamente constante.',
      '7. Tamanho e custo: para a mesma potência, o monofásico é maior, mais pesado e mais caro que o trifásico.',
    ],
    pontos: ['Campo pulsante × girante', 'Sem torque de partida → auxiliar', 'Inversão pelo auxiliar', 'Potência fracionária', 'FP e η menores', 'Torque pulsante em 2f, ruído'],
  },
  {
    id: 'd-partida',
    p2: 'Q1b',
    pergunta: 'Por que um motor de indução monofásico não é capaz de dar partida por si próprio sem o uso de enrolamentos auxiliares especiais?',
    resposta: [
      'Com uma única bobina alimentada por corrente alternada, o fluxo no entreferro fica fixo no espaço e só varia de módulo: é um campo pulsante, B = Bm·sen ωt·cos α. Ele cresce, zera e inverte sempre na mesma direção, sem girar.',
      'Com o rotor parado, o estator age como o primário de um transformador. A tensão induzida no rotor gera correntes que se opõem ao fluxo, e a distribuição ampère-condutor do rotor fica defasada de 90° no espaço em relação ao fluxo. Debaixo de cada polo há tantos condutores produzindo torque num sentido quanto no outro, então o torque líquido é zero.',
      'Pela teoria do campo girante duplo, o campo pulsante equivale a dois campos girantes de metade da amplitude, em sentidos opostos. Parado, o escorregamento é s = 1 para os dois. Os torques são iguais e opostos e se anulam.',
      'Se o rotor for empurrado para qualquer lado, o campo que gira nesse sentido passa a produzir mais torque que o outro, e o motor acelera. Por isso ele precisa de um meio de partida: um enrolamento auxiliar que, junto com o principal, crie um campo girante.',
    ],
    pontos: ['Campo pulsante, fixo no espaço', 'Age como transformador parado', 'Dois campos iguais e opostos → torques se anulam (s = 1)', 'Empurrado, ele gira para qualquer lado'],
    desenhe: ['campo', 'curva-duplo'],
  },
  {
    id: 'd-enrol',
    p2: 'Q1c',
    pergunta: 'Qual é a diferença construtiva e elétrica entre o enrolamento principal e o enrolamento auxiliar? Esquematize o circuito do motor.',
    resposta: [
      'Construtiva: os dois ficam no estator, deslocados de 90° elétricos no espaço. O principal ocupa cerca de dois terços das ranhuras, com fio grosso e muitas espiras. O auxiliar ocupa o terço restante, com fio fino e menos espiras.',
      'Elétrica: o principal tem resistência baixa e reatância (indutância) alta, então sua corrente IM fica bem atrasada da tensão. O auxiliar tem resistência alta e reatância baixa (ou um capacitor em série), então sua corrente IA fica mais em fase com a tensão, ou até adiantada. Isso cria a defasagem no tempo entre IA e IM, cerca de 25° a 45° na fase dividida e perto de 90° com capacitor.',
      'Regime: o principal é de serviço contínuo e fica ligado sempre. O auxiliar é de serviço intermitente, só para a partida, e é desligado pela chave centrífuga em cerca de 75% da velocidade síncrona. Se ficar ligado, queima, porque é dimensionado para pouco tempo (exceto no capacitor permanente, em que ele é projetado para regime contínuo).',
      'Esquema: a fonte alimenta o enrolamento principal. Em paralelo com ele fica o ramo auxiliar: enrolamento auxiliar em série com a chave centrífuga (e com o capacitor, se houver). O rotor é de gaiola.',
    ],
    pontos: ['90° elétricos no espaço', 'Principal: 2/3 das ranhuras, R baixo, X alto', 'Auxiliar: 1/3, fio fino, R alto, X baixo', 'Correntes defasadas no tempo', 'Auxiliar intermitente, chave centrífuga em ~75% ns', 'DESENHAR o circuito'],
    desenhe: ['fase-dividida'],
  },
  {
    id: 'd-auxtorque',
    p2: 'Q1d',
    pergunta: 'Como o enrolamento auxiliar propicia um torque de partida para os motores de indução monofásicos?',
    resposta: [
      'O motor passa a funcionar na partida como um motor bifásico. Para ter campo girante são necessárias duas condições: duas bobinas com eixos deslocados no espaço (90° elétricos) e correntes defasadas no tempo.',
      'O auxiliar está a 90° no espaço do principal. Como tem relação R/X diferente (ou um capacitor em série), sua corrente IA fica defasada de IM no tempo. A soma dos dois campos pulsantes dá um campo que gira.',
      'Se a defasagem for exatamente 90° e as fmm forem iguais, o campo é circular, de amplitude constante. Se for menor que 90° ou as fmm forem diferentes, o campo é elíptico. Ainda gira e ainda dá partida, só que com desempenho pior.',
      'O torque de partida é proporcional aos módulos das correntes e ao seno do ângulo entre elas: Tp ∝ IM·IA·sen α. Por isso o capacitor, que leva α para perto de 90°, dá muito mais torque de partida que a fase dividida por resistência.',
    ],
    pontos: ['Vira um bifásico na partida', 'Duas condições: 90° no espaço + defasagem no tempo', 'Campo girante (elíptico se ≠ 90°)', 'Tp ∝ IM·IA·sen α'],
    desenhe: ['campo'],
  },
  {
    id: 'd-tipos',
    p2: 'Q1e',
    pergunta: 'Classifique os motores monofásicos com relação ao seu tipo de partida. Esquematize o circuito e a curva torque versus velocidade de cada tipo.',
    resposta: [
      'Fase dividida (partida por resistência): auxiliar de fio fino com R alto e X baixo, mais chave centrífuga. Defasagem de cerca de 45°. Torque de partida médio (≈ 90% a 200% do nominal). Usado em ventiladores, bombas e máquinas de lavar.',
      'Capacitor de partida: capacitor (eletrolítico, ~100 µF) em série com o auxiliar, mais chave centrífuga. Defasagem perto de 90°. Torque de partida muito elevado (até ≈ 400%). Usado em compressores, bombas e cargas de partida pesada.',
      'Capacitor permanente (PSC): capacitor a óleo sempre ligado, sem chave. O auxiliar é igual ao principal e de regime contínuo. Funciona como um bifásico equilibrado perto da carga nominal: suave, silencioso, com FP e η melhores, mas torque de partida baixo (60% a 75%). Fácil de inverter. Usado em ventiladores e exaustores.',
      'Dois capacitores (dois valores): C1 permanente (regime) mais C2 de partida em paralelo, que sai pela chave centrífuga. Junta o alto torque de partida do capacitor de partida com a boa operação do permanente. Usado em compressores grandes.',
      'Polos sombreados (campo distorcido): sem auxiliar e sem chave. Um anel de cobre em curto em parte de cada polo cria o deslocamento do fluxo. Torque de partida e máximo baixos (≈ 50%), rendimento baixo, para potências abaixo de 1/20 HP.',
      'Em cada curva: com chave, o torque segue a curva "com auxiliar" até cerca de 75% de ns e depois salta para a curva "só principal".',
    ],
    pontos: ['Fase dividida', 'Capacitor de partida', 'Capacitor permanente', 'Dois capacitores', 'Polos sombreados', 'Circuito + curva de CADA um (ver a aba Aprender)'],
    desenhe: ['tipos'],
  },
  {
    id: 'd-duplo',
    p2: 'Q2',
    pergunta: 'Em que consiste a teoria do campo girante duplo? Demonstre matematicamente a sua explicação.',
    resposta: [
      'Ideia: o campo pulsante produzido pelo enrolamento principal pode ser substituído por dois campos girantes de amplitude igual à metade da amplitude do campo pulsante, girando na velocidade síncrona em sentidos opostos (direto e inverso).',
      'Demonstração: o campo de um enrolamento monofásico distribuído é b(α, t) = Bm·sen ωt·cos α, em que α é a posição no espaço medida a partir do eixo do enrolamento.',
      'Usando a identidade sen x·cos y = ½·sen(x − y) + ½·sen(x + y):',
      'b(α, t) = (Bm/2)·sen(ωt − α) + (Bm/2)·sen(ωt + α)',
      'O termo (Bm/2)·sen(ωt − α) tem máximo onde α = ωt − 90°. Esse ponto se move no sentido positivo de α com velocidade ω: é o campo girante direto (sequência positiva). O termo (Bm/2)·sen(ωt + α) tem máximo em α = 90° − ωt e se move no sentido negativo: é o campo girante inverso (sequência negativa). Os dois têm amplitude Bm/2.',
      'Escorregamentos: em relação ao campo direto, s = (ns − n)/ns. Em relação ao inverso, sb = (ns + n)/ns = 2 − s.',
      'Consequências: parado, n = 0 e s = sb = 1. Os torques são iguais e opostos e o torque líquido é zero. Girando no sentido direto, s é pequeno e sb ≈ 2. O campo direto domina e o torque resultante é Tf − Tb, não nulo.',
      'Isso leva ao circuito equivalente: o rotor é dividido em duas metades em série, uma com 0,5R2/s (campo direto) e outra com 0,5R2/(2 − s) (campo inverso), cada uma em paralelo com j0,5Xm.',
    ],
    pontos: ['Pulsante = dois girantes de Bm/2 em sentidos opostos', 'b = Bm·sen ωt·cos α', 'Identidade trigonométrica', 'Resultado com (ωt − α) e (ωt + α)', 'sb = 2 − s', 'Parado: T = 0; girando: Tf > Tb', 'Curva + circuito equivalente'],
    desenhe: ['campo', 'curva-duplo', 'circuito-eq'],
  },
  {
    id: 'd-polos',
    p2: 'Q3',
    pergunta:
      'Explique como a espira de cobre em curto-circuito (anel de sombra) altera a distribuição do fluxo magnético na face polar para gerar conjugado de partida, justificando por que esse motor possui sentido de rotação fixo e baixo rendimento.',
    resposta: [
      'Construção: estator de polos salientes com uma bobina concentrada e rotor de gaiola. Uma parte de cada polo (cerca de um terço) é abraçada por uma espira de cobre em curto, o anel de sombra. Não há auxiliar, capacitor nem chave centrífuga.',
      'Funcionamento, pela Lei de Lenz: o anel se opõe a qualquer variação do fluxo que o atravessa. (1) Quando a corrente da bobina cresce, o fluxo tenta crescer. O anel induz uma corrente que impede esse aumento na parte sombreada, e o fluxo se concentra na parte sem anel. (2) Perto do pico da corrente, dφ/dt ≈ 0, a corrente no anel some e o fluxo se distribui por igual na face polar. (3) Quando a corrente diminui, o anel impede a redução, e o fluxo se concentra na parte sombreada.',
      'Resultado: o fluxo da parte sombreada fica atrasado no tempo em relação ao da parte livre, e as duas partes estão deslocadas no espaço. O centro do fluxo "varre" a face polar da parte livre para a parte sombreada. Esse campo que se desloca induz correntes no rotor e produz torque de partida.',
      'Sentido fixo: o fluxo sempre anda da parte sem anel para a parte com anel, e a posição do anel é construtiva. Não há terminal para trocar como no auxiliar. Para inverter, é preciso desmontar e virar o estator (ou ter dois jogos de anéis).',
      'Baixo rendimento: (1) o anel fica em curto o tempo todo e dissipa perdas I²R contínuas; (2) o campo é muito elíptico e fraco, com forte campo inverso, o que aumenta as perdas no rotor e reduz o torque; (3) há grande dispersão e entreferro desigual nos polos salientes; (4) o escorregamento é alto. Rendimento típico de 20% a 30%, torque de partida baixo (≈ 50% do nominal).',
      'Aplicação: por ser robusto, barato e sem peças de contato, é usado abaixo de 1/20 HP: exaustores domésticos, microventiladores, secadores e pequenas bombas.',
    ],
    pontos: ['Anel em curto em parte do polo', 'Lei de Lenz: se opõe à variação de fluxo', 'Fluxo sombreado atrasado no tempo', 'Fluxo varre do lado livre → sombreado', 'Sentido fixo: posição do anel é construtiva', 'Baixo η: perda I²R contínua no anel + campo elíptico/inverso'],
    desenhe: ['polos'],
  },
  {
    id: 'd-circuito',
    p2: 'Q4a',
    pergunta: 'Represente o circuito equivalente do motor monofásico em funcionamento (só com o enrolamento principal) e explique cada elemento.',
    resposta: [
      'O circuito é o do motor parado, como um transformador, com o rotor dividido em duas metades em série, uma para cada campo girante (teoria do campo duplo).',
      'R1 e jX1: resistência e reatância de dispersão do enrolamento principal do estator.',
      'Metade direta (0,5ZF): j0,5Xm em paralelo com (0,5R2/s + j0,5X2). Representa o campo que gira no mesmo sentido do rotor, com escorregamento s.',
      'Metade inversa (0,5ZB): j0,5Xm em paralelo com (0,5R2/(2 − s) + j0,5X2). Representa o campo que gira contra o rotor, com escorregamento 2 − s.',
      'O fator 0,5 aparece porque cada campo girante tem metade da amplitude do campo pulsante.',
      'Em operação normal (s pequeno), 0,5R2/s é grande e ZF ≫ ZB. A tensão quase toda cai na metade direta (VF ≫ VB), e o fluxo direto é muito maior que o inverso.',
      'A resistência de perdas no núcleo (Rc) normalmente é omitida: as perdas no núcleo entram no fim, junto com as rotacionais.',
    ],
    pontos: ['R1 + jX1 em série', '0,5ZF: j0,5Xm ∥ (0,5R2/s + j0,5X2)', '0,5ZB: com 0,5R2/(2 − s)', 'Fator 0,5 = metade da amplitude', 'ZF ≫ ZB em operação'],
    desenhe: ['circuito-eq'],
  },
  {
    id: 'd-fluxo',
    pergunta: 'Descreva o fluxo de potência do motor de indução monofásico, da rede até o eixo.',
    resposta: [
      'A potência de entrada é Pent = V·I·cos θ. Dela saem as perdas no cobre do estator (I²R1). O restante atravessa o entreferro.',
      'A potência no entreferro tem duas partes: a do campo direto, PAG,F = I²·0,5RF, e a do campo inverso, PAG,B = I²·0,5RB, em que RF e RB são as partes reais de ZF e ZB.',
      'A potência no entreferro líquida é PAG = PAG,F − PAG,B, e o torque induzido é τ = PAG/ωs.',
      'As perdas no cobre do rotor são PRCL = s·PAG,F + (2 − s)·PAG,B. A parte inversa é totalmente perdida.',
      'A potência convertida é Pconv = (1 − s)·PAG. Tirando as perdas rotacionais (núcleo, atrito, ventilação e suplementares), sobra a potência de saída Psaída.',
      'Rendimento: η = Psaída/Pent. Ele é menor que o do trifásico, porque o campo inverso só gera perdas.',
    ],
    pontos: ['Pent = V·I·cos θ', 'PAG,F e PAG,B', 'PAG = PAG,F − PAG,B', 'Pconv = (1 − s)·PAG', 'Psaída = Pconv − Prot', 'Campo inverso só gera perdas'],
  },
  {
    id: 'd-cap-perm',
    pergunta: 'Compare os motores com capacitor de partida e com capacitor permanente. Por que o permanente tem torque de partida menor?',
    resposta: [
      'O de capacitor de partida usa um capacitor eletrolítico grande, de serviço intermitente, que sai pela chave centrífuga. Na partida, a defasagem fica perto de 90° e o torque de partida é muito alto (até ≈ 400%). Depois funciona como um monofásico comum, com campo elíptico.',
      'O de capacitor permanente usa um capacitor a óleo menor, sempre ligado, sem chave. O auxiliar é de regime contínuo. O capacitor é escolhido para dar um campo girante quase circular perto da carga nominal: funcionamento suave e silencioso, FP e rendimento melhores, sem chave para dar defeito e inversão fácil.',
      'O torque de partida é menor (60% a 75%) porque o capacitor ideal para a operação normal é muito diferente do necessário na partida. A impedância do motor parado é muito menor que em carga, então com o mesmo capacitor a defasagem e as correntes na partida ficam longe do ideal.',
      'O de dois capacitores junta as duas vantagens: C1 (regime) mais C2 (partida, retirado pela chave).',
    ],
    pontos: ['Partida: eletrolítico, chave, ~90°, Tp muito alto', 'Permanente: óleo, sem chave, campo quase circular em carga', 'C ótimo para regime ≠ C ótimo para partida', 'Dois capacitores juntam as vantagens'],
    desenhe: ['cap-partida', 'cap-permanente'],
  },
  {
    id: 'd-inverter',
    pergunta: 'Como se inverte o sentido de rotação de um motor monofásico de fase dividida? E de um de polos sombreados?',
    resposta: [
      'Fase dividida ou capacitor: com o motor parado, invertem-se as ligações do enrolamento auxiliar em relação ao principal (ou do principal, mas não dos dois). Isso inverte a defasagem relativa e, com ela, o sentido do campo girante.',
      'Inverter a alimentação da rede não adianta, porque os dois enrolamentos invertem juntos.',
      'O de capacitor permanente é o mais fácil de inverter: o auxiliar e o principal são iguais, então basta passar o capacitor de um enrolamento para o outro com uma chave.',
      'Polos sombreados: não há terminal para isso. O sentido é dado pela posição dos anéis (da parte livre para a sombreada). É preciso inverter mecanicamente o estator.',
    ],
    pontos: ['Inverter terminais do auxiliar (ou do principal, não dos dois)', 'Trocar a rede não adianta', 'PSC: trocar o capacitor de enrolamento', 'Polos sombreados: só mecanicamente'],
  },
  {
    id: 'd-chave',
    pergunta: 'Qual é a função da chave centrífuga? O que acontece se ela falhar fechada ou aberta?',
    resposta: [
      'Ela desliga o enrolamento auxiliar (e o capacitor de partida) quando o motor atinge cerca de 75% da velocidade síncrona. A partir daí o motor funciona só com o principal.',
      'Se falhar fechada (auxiliar não sai): o auxiliar e o capacitor eletrolítico, dimensionados para serviço intermitente, ficam ligados, superaquecem e queimam em pouco tempo.',
      'Se falhar aberta (auxiliar não entra): o motor não parte. Fica parado zumbindo, com corrente alta, e aquece. Mas se for empurrado com a mão, ele gira, porque depois de girando não precisa do auxiliar.',
    ],
    pontos: ['Desliga o auxiliar a ~75% ns', 'Presa fechada → queima o auxiliar/capacitor', 'Presa aberta → não parte, zumbe, aquece'],
  },
  {
    id: 'd-resist-rotor',
    pergunta: 'Qual é o efeito do aumento da resistência do rotor na curva torque × velocidade do motor monofásico?',
    resposta: [
      'No trifásico, aumentar R2 desloca o torque máximo para escorregamentos maiores sem mudar seu valor. No monofásico, além de deslocar, o aumento de R2 reduz o pico do torque máximo e achata a curva.',
      'Isso acontece porque, com R2 maior, o torque do campo inverso também cresce e é subtraído do direto.',
      'Por isso não se usa resistência externa no rotor para controlar a velocidade do motor monofásico.',
    ],
    pontos: ['Desloca o Tmáx para s maior', 'Reduz o pico (diferente do trifásico)', 'Torque inverso cresce com R2'],
  },
]

// ---------------- De marcar ----------------

export const marcarMono: MarcarMono[] = [
  { id: 'm1', pergunta: 'O campo magnético produzido apenas pelo enrolamento principal de um motor monofásico é:', opcoes: ['Girante de amplitude constante', 'Pulsante, fixo no espaço', 'Contínuo e constante', 'Girante elíptico'], correta: 1, explicacao: 'Uma bobina só gera um campo que cresce, zera e inverte na mesma direção.' },
  { id: 'm2', pergunta: 'Pela teoria do campo girante duplo, cada campo girante tem amplitude igual a:', opcoes: ['Bm', '2·Bm', 'Bm/2', 'Bm/√2'], correta: 2, explicacao: 'b = (Bm/2)·sen(ωt − α) + (Bm/2)·sen(ωt + α).' },
  { id: 'm3', pergunta: 'Se o escorregamento em relação ao campo direto é s, em relação ao campo inverso ele vale:', opcoes: ['s', '1 − s', '2 − s', '1 + s'], correta: 2, explicacao: 'sb = (ns + n)/ns = 1 + (1 − s) = 2 − s.' },
  { id: 'm4', pergunta: 'Com o rotor parado e só o principal energizado, o torque líquido é zero porque:', opcoes: ['A corrente é nula', 'Os torques dos campos direto e inverso são iguais e opostos', 'O fluxo é nulo', 'O rotor está em curto'], correta: 1, explicacao: 'Parado, s = sb = 1 para os dois campos, então Tf = Tb.' },
  { id: 'm5', pergunta: 'Para obter campo girante com dois enrolamentos, é necessário que eles estejam:', opcoes: ['Em série e no mesmo eixo', 'Deslocados no espaço e com correntes defasadas no tempo', 'Em paralelo e com correntes em fase', 'Com o mesmo número de espiras e em fase'], correta: 1, explicacao: 'As duas condições do bifásico: 90° no espaço e defasagem no tempo.' },
  { id: 'm6', pergunta: 'Em relação ao principal, o enrolamento auxiliar do motor de fase dividida tem:', opcoes: ['R baixo e X alto', 'R alto e X baixo', 'R e X iguais', 'Fio mais grosso'], correta: 1, explicacao: 'Fio fino e menos espiras: R alto, X baixo, corrente mais em fase com a tensão.' },
  { id: 'm7', pergunta: 'A chave centrífuga desliga o auxiliar aproximadamente em:', opcoes: ['25% de ns', '50% de ns', '75% de ns', '100% de ns'], correta: 2, explicacao: 'Del Toro: quando o motor ultrapassa 75% da velocidade síncrona.' },
  { id: 'm8', pergunta: 'O torque de partida do motor com enrolamento auxiliar é proporcional a:', opcoes: ['IM + IA', 'IM·IA·cos α', 'IM·IA·sen α', 'IM/IA'], correta: 2, explicacao: 'Máximo quando α = 90°, por isso o capacitor melhora tanto a partida.' },
  { id: 'm9', pergunta: 'Qual tipo de motor monofásico tem o MAIOR torque de partida?', opcoes: ['Polos sombreados', 'Capacitor permanente', 'Capacitor de partida', 'Fase dividida'], correta: 2, explicacao: 'Defasagem perto de 90°: até ≈ 400% do torque nominal (Tabela 9.1).' },
  { id: 'm10', pergunta: 'O motor de capacitor permanente (PSC):', opcoes: ['Tem chave centrífuga', 'Tem torque de partida muito alto', 'Não tem chave e opera suave e silencioso', 'Usa capacitor eletrolítico intermitente'], correta: 2, explicacao: 'Capacitor a óleo sempre ligado; Tp baixo (60% a 75%).' },
  { id: 'm11', pergunta: 'No motor de dois capacitores, a chave centrífuga retira:', opcoes: ['Os dois capacitores', 'Só o capacitor de partida (C2)', 'Só o capacitor de regime (C1)', 'O enrolamento principal'], correta: 1, explicacao: 'C1 fica sempre; C2 é só da partida.' },
  { id: 'm12', pergunta: 'No motor de polos sombreados, o fluxo se desloca:', opcoes: ['Da parte sombreada para a livre', 'Da parte livre para a sombreada', 'Nos dois sentidos, alternadamente', 'Não se desloca'], correta: 1, explicacao: 'O anel atrasa o fluxo da parte sombreada; o motor gira no sentido livre → sombreado.' },
  { id: 'm13', pergunta: 'O princípio físico do anel de sombra é:', opcoes: ['Lei de Coulomb', 'Lei de Lenz (oposição à variação do fluxo)', 'Efeito Joule apenas', 'Efeito Hall'], correta: 1, explicacao: 'A corrente induzida no anel se opõe à variação do fluxo que o atravessa.' },
  { id: 'm14', pergunta: 'Motores de polos sombreados são usados tipicamente em potências:', opcoes: ['Acima de 1 HP', 'Entre 1/4 e 3/4 HP', 'Abaixo de 1/20 HP', 'Acima de 10 HP'], correta: 2, explicacao: 'Del Toro: para menos de 1/20 HP o campo distorcido é praticamente o único usado.' },
  { id: 'm15', pergunta: 'Para inverter um motor de fase dividida, deve-se:', opcoes: ['Trocar os fios da tomada', 'Inverter os terminais do enrolamento auxiliar', 'Trocar o capacitor', 'Aumentar a tensão'], correta: 1, explicacao: 'Trocar a rede inverte os dois enrolamentos juntos e nada muda.' },
  { id: 'm16', pergunta: 'No circuito equivalente, a metade do rotor associada ao campo inverso tem resistência:', opcoes: ['0,5R2/s', '0,5R2/(2 − s)', 'R2/s', '0,5R2·s'], correta: 1, explicacao: 'Usa o escorregamento inverso 2 − s.' },
  { id: 'm17', pergunta: 'Em operação normal (s pequeno):', opcoes: ['ZF ≪ ZB', 'ZF ≈ ZB', 'ZF ≫ ZB', 'ZF = 0'], correta: 2, explicacao: '0,5R2/s é grande; quase toda a tensão cai na metade direta.' },
  { id: 'm18', pergunta: 'A potência no entreferro líquida do monofásico é:', opcoes: ['PAG,F + PAG,B', 'PAG,F − PAG,B', 'PAG,F·PAG,B', 'Só PAG,F'], correta: 1, explicacao: 'O campo inverso produz torque contrário: τ = (PAG,F − PAG,B)/ωs.' },
  { id: 'm19', pergunta: 'O torque instantâneo do motor monofásico pulsa com frequência de:', opcoes: ['f', '2f', 'f/2', '3f'], correta: 1, explicacao: 'Pulsa a 120 Hz numa rede de 60 Hz: ruído e vibração.' },
  { id: 'm20', pergunta: 'O fator de potência do motor monofásico, comparado ao do trifásico, é geralmente:', opcoes: ['Maior', 'Igual', 'Menor', 'Sempre unitário'], correta: 2, explicacao: 'Del Toro, Ex. 9-1: FP = 0,525, "típico da operação do motor monofásico".' },
  { id: 'm21', pergunta: 'Aumentar a resistência do rotor do monofásico faz o torque máximo:', opcoes: ['Aumentar', 'Ficar igual, só deslocar', 'Diminuir e a curva achatar', 'Zerar'], correta: 2, explicacao: 'Diferente do trifásico: no monofásico o pico cai (Fig. 9.14).' },
  { id: 'm22', pergunta: 'Se a chave centrífuga ficar presa aberta, o motor:', opcoes: ['Parte normalmente', 'Não parte, zumbe e aquece', 'Gira ao contrário', 'Dispara'], correta: 1, explicacao: 'Sem auxiliar não há campo girante na partida.' },
  { id: 'm23', pergunta: 'No motor de fase dividida por resistência, a defasagem entre IA e IM na partida fica em torno de:', opcoes: ['0°', '25° a 45°', '90°', '180°'], correta: 1, explicacao: 'Del Toro, Fig. 9.3: cerca de 45°. Com capacitor chega perto de 90°.' },
]

// ---------------- Fórmulas ----------------

export interface FormulaMono {
  nome: string
  expr: string
  obs: string
}

export const formulasMono: { titulo: string; itens: FormulaMono[] }[] = [
  {
    titulo: 'Velocidade e escorregamento',
    itens: [
      { nome: 'Velocidade síncrona', expr: 'ns = 120·f / p', obs: 'p = número de polos. 6 polos, 60 Hz → 1200 rpm.' },
      { nome: 'Escorregamento direto', expr: 's = (ns − n) / ns', obs: 'Em relação ao campo que gira junto com o rotor.' },
      { nome: 'Escorregamento inverso', expr: 'sb = (ns + n) / ns = 2 − s', obs: 'Em relação ao campo que gira contra o rotor.' },
    ],
  },
  {
    titulo: 'Campo girante duplo',
    itens: [
      { nome: 'Campo pulsante', expr: 'b(α,t) = Bm·sen ωt·cos α', obs: 'Uma bobina só: fixo no espaço, módulo variando.' },
      { nome: 'Identidade usada', expr: 'sen x·cos y = ½·sen(x − y) + ½·sen(x + y)', obs: 'É o passo da demonstração.' },
      { nome: 'Dois campos girantes', expr: 'b = (Bm/2)·sen(ωt − α) + (Bm/2)·sen(ωt + α)', obs: '1º termo: direto (+α). 2º termo: inverso (−α).' },
      { nome: 'Torque de partida', expr: 'Tp ∝ IM·IA·sen α', obs: 'α = ângulo entre as correntes do principal e do auxiliar.' },
    ],
  },
  {
    titulo: 'Circuito equivalente',
    itens: [
      { nome: 'Metade direta', expr: '0,5ZF = (j0,5Xm)·(0,5R2/s + j0,5X2) / [0,5R2/s + j0,5(X2 + Xm)]', obs: 'Paralelo de j0,5Xm com o ramo do rotor.' },
      { nome: 'Metade inversa', expr: '0,5ZB = (j0,5Xm)·(0,5R2/(2−s) + j0,5X2) / [0,5R2/(2−s) + j0,5(X2 + Xm)]', obs: 'Igual, trocando s por 2 − s.' },
      { nome: 'Impedância de entrada', expr: 'Zin = R1 + jX1 + 0,5ZF + 0,5ZB', obs: 'Tudo em série.' },
      { nome: 'Corrente de estator', expr: 'I1 = V / Zin', obs: 'Ângulo de I1 = −(ângulo de Zin).' },
      { nome: 'Fator de potência', expr: 'FP = cos θ  (θ = ângulo de Zin)', obs: 'Atrasado (indutivo).' },
      { nome: 'Quedas de tensão', expr: 'VF = I1·0,5ZF   ·   VB = I1·0,5ZB', obs: 'Sequência positiva e negativa. VF ≫ VB em operação.' },
    ],
  },
  {
    titulo: 'Potência, torque e rendimento',
    itens: [
      { nome: 'Potência de entrada', expr: 'Pent = V·I1·cos θ', obs: 'Monofásico: sem √3 e sem 3.' },
      { nome: 'Entreferro direto e inverso', expr: 'PAG,F = I1²·0,5RF   ·   PAG,B = I1²·0,5RB', obs: '0,5RF e 0,5RB = partes reais de 0,5ZF e 0,5ZB.' },
      { nome: 'Entreferro líquido', expr: 'PAG = PAG,F − PAG,B', obs: 'O campo inverso puxa para trás.' },
      { nome: 'Torque induzido', expr: 'τind = PAG / ωs   (ωs = 2π·ns/60)', obs: 'Em N·m.' },
      { nome: 'Perdas no cobre do rotor', expr: 'PRCL = s·PAG,F + (2 − s)·PAG,B', obs: 'A parte inversa é toda perdida.' },
      { nome: 'Potência convertida', expr: 'Pconv = (1 − s)·PAG', obs: 'Potência mecânica desenvolvida.' },
      { nome: 'Potência de saída', expr: 'Psaída = Pconv − Pnúcleo − Patrito+vent', obs: 'Tira as perdas rotacionais no fim.' },
      { nome: 'Rendimento', expr: 'η = Psaída / Pent', obs: 'Em %. Monofásico: ~50% a 75%.' },
    ],
  },
]
