// Questões e fórmulas da máquina de corrente contínua (Cap. V da apostila + slides do Prof. Kaisson + vídeos).

export type DesenhoCC =
  | 'comutador'
  | 'circuitos-gerador'
  | 'circuitos-motor'
  | 'escorvamento'
  | 'terminal'
  | 'curva-motores'
  | 'reacao'
  | 'potencia-motor'
  | 'potencia-gerador'

export interface DiscursivaCC {
  id: string
  pergunta: string
  resposta: string[]
  pontos: string[]
  desenhe?: DesenhoCC[]
  video?: boolean
}

export const discursivasCC: DiscursivaCC[] = [
  {
    id: 'd-motor-funciona',
    video: true,
    pergunta: 'Explique o princípio de funcionamento do motor de corrente contínua, desde o instante em que se aplica a tensão até a velocidade ficar constante.',
    resposta: [
      'Aplica-se a tensão contínua VT. O campo (estator) é excitado e cria o fluxo φ. Na armadura (rotor) circula a corrente Ia, que entra por uma escova e sai pela outra.',
      'Condutor com corrente dentro de um campo magnético sofre força (F = i·l·B). Essas forças são tangentes ao rotor e produzem o torque induzido τ = K·φ·Ia. Havendo torque, o rotor acelera.',
      'Com o rotor girando, os condutores cortam o campo e aparece neles uma tensão induzida Ea = K·φ·ω, CONTRÁRIA à tensão aplicada (força contraeletromotriz).',
      'Como Ia = (VT − Ea)/Ra, à medida que a velocidade sobe, Ea sobe e Ia DIMINUI. Com Ia menor, o torque diminui, mas enquanto o torque induzido for maior que o da carga a máquina continua acelerando.',
      'O equilíbrio chega quando τ induzido = τ carga + perdas rotacionais: força resultante zero, aceleração zero, velocidade constante. Em vazio ideal (sem perdas), isso acontece com Ia ≈ 0 e Ea ≈ VT.',
    ],
    pontos: ['VT → φ e Ia', 'F = i·l·B → τ = KφIa', 'Ea = Kφω contrária a VT', 'Ia = (VT − Ea)/Ra cai', 'Equilíbrio τind = τcarga', 'Vazio ideal: Ea = VT, Ia = 0'],
    desenhe: ['circuitos-motor'],
  },
  {
    id: 'd-controle-rf',
    video: true,
    pergunta: 'Num motor CC shunt operando em regime, o reostato de campo (Rajuste) é aumentado. Explique, passo a passo, o que acontece com If, φ, Ea, Ia, o torque e a velocidade.',
    resposta: [
      'Aumentando Rajuste com VT constante, a corrente de campo cai: If = VT/(Rf + Raj) ↓. Com If menor, o fluxo φ diminui.',
      'No primeiro instante a velocidade ainda não mudou (inércia). Como Ea = K·φ·ω, com φ menor Ea DIMINUI.',
      'Pela malha da armadura, Ia = (VT − Ea)/Ra. Ra é muito pequeno, então uma pequena queda de Ea faz Ia SUBIR muito.',
      'O torque τ = K·φ·Ia aumenta (o aumento de Ia é proporcionalmente bem maior que a queda de φ). Com torque maior que o da carga, o motor ACELERA.',
      'Acelerando, Ea volta a subir, Ia volta a cair, até o novo equilíbrio (τind = τcarga). Resultado: a velocidade final é MAIOR que a anterior.',
      'Conclusão: aumentar a resistência de campo enfraquece o campo e AUMENTA a velocidade. É o controle mais simples e barato (mexe numa corrente pequena) e serve para velocidades ACIMA da nominal. Cuidado: campo fraco demais (ou aberto) faz o motor disparar.',
    ],
    pontos: ['If ↓ → φ ↓', 'ω não muda na hora (inércia)', 'Ea = Kφω ↓', 'Ia = (VT − Ea)/Ra ↑↑', 'τ ↑ → acelera', 'Novo equilíbrio com ω MAIOR', 'Acima da nominal'],
    desenhe: ['circuitos-motor'],
  },
  {
    id: 'd-controle-vt',
    video: true,
    pergunta: 'Explique o controle de velocidade do motor CC pela variação da tensão de armadura (VT). O que acontece quando VT aumenta?',
    resposta: [
      'O elétrico é mais rápido que o mecânico: no instante em que VT aumenta, a velocidade (e portanto Ea = Kφω) ainda é a mesma.',
      'Pela malha, Ia = (VT − Ea)/Ra AUMENTA. Com Ia maior, o torque τ = KφIa aumenta e a máquina acelera.',
      'Com a velocidade subindo, Ea cresce até voltar a equilibrar VT (Ia volta ao valor exigido pela carga). A nova velocidade é MAIOR.',
      'Num motor shunt o aumento de VT também aumenta If e φ (o que puxaria a velocidade para baixo), mas esse efeito é bem menor que o do aumento de VT. Por isso a velocidade sobe. No motor com excitação independente o fluxo fica constante e o efeito é direto: ω ≈ VT/Kφ.',
      'É o controle usado ABAIXO da nominal (de zero até a nominal) e mantém o torque disponível, porque o fluxo não é enfraquecido. Na prática é feito com retificador controlado (conversor CA/CC); em laboratório, com variador de tensão.',
    ],
    pontos: ['Elétrico mais rápido que mecânico', 'Ia = (VT − Ea)/Ra ↑', 'τ ↑ → acelera', 'Ea cresce até equilibrar', 'ω final maior', 'Abaixo da nominal, torque constante'],
  },
  {
    id: 'd-serie',
    video: true,
    pergunta: 'Por que o motor CC série tem altíssimo torque de partida? E por que ele NUNCA pode operar em vazio?',
    resposta: [
      'No motor série o campo está em SÉRIE com a armadura: a MESMA corrente Ia produz o fluxo e o torque. Desprezando a saturação, φ = c·Ia.',
      'Então τ = K·φ·Ia = K·c·Ia² → o torque varia com o QUADRADO da corrente. Na partida (ω = 0, Ea = 0) a corrente é muito alta, e o torque é altíssimo. Por isso é usado em guindastes, pontes rolantes, elevadores de carga e tração de locomotivas diesel-elétricas: tirar grandes cargas da inércia.',
      'Em vazio o torque de carga é quase zero, então Ia ≈ 0 (só sustenta as perdas rotacionais). Mas Ia ≈ 0 significa fluxo ≈ apenas o RESIDUAL, que é muito pequeno.',
      'Para Ea = K·φres·ω ficar perto de VT com um fluxo tão pequeno, ω tem que ficar enorme: a velocidade sobe sem limite e a máquina DISPARA (risco de destruir o rotor).',
      'Por isso ele já parte acoplado à carga e não se usa polia/correia: se a correia romper, o motor dispara. Na partida também é preciso limitar a corrente (fonte variável ou resistor de partida).',
    ],
    pontos: ['Campo em série: mesma Ia', 'φ ∝ Ia', 'τ ∝ Ia²', 'Partida: Ea = 0 → Ia alta → τ altíssimo', 'Vazio: Ia ≈ 0 → φ residual', 'ω dispara', 'Sem correia, sempre com carga'],
    desenhe: ['curva-motores'],
  },
  {
    id: 'd-comutador',
    pergunta: 'Explique a função do comutador e por que a tensão nos terminais de uma máquina CC é contínua, se a tensão induzida em cada espira é alternada.',
    resposta: [
      'Ao girar dentro do campo dos polos N e S, cada lado de uma espira passa alternadamente debaixo de um polo norte e de um polo sul. A tensão induzida (e = 2·v·B·l) troca de sinal a cada meia volta: dentro da máquina a tensão é ALTERNADA.',
      'O comutador é um anel de lâminas de cobre isoladas entre si por mica, preso ao eixo. As escovas (de carvão) ficam fixas no estator e encostam nas lâminas.',
      'A cada meia volta, exatamente quando a tensão da espira inverte, a espira troca de lâmina embaixo das escovas. Assim a ligação com o circuito externo é invertida junto com a tensão, e a polaridade nos terminais fica sempre a mesma: é um retificador mecânico.',
      'Com poucas espiras a tensão sai pulsante; com muitas bobinas em série e muitas lâminas, a ondulação praticamente some e a tensão fica contínua. No motor, o comutador faz o inverso: inverte a corrente na espira na hora certa para o torque ser sempre no mesmo sentido.',
    ],
    pontos: ['Tensão interna é alternada', 'Lâminas de cobre isoladas por mica', 'Escovas fixas', 'Inverte a ligação a cada meia volta', 'Retificador mecânico', 'Mais lâminas → menos ondulação', 'No motor: torque sempre no mesmo sentido'],
    desenhe: ['comutador'],
  },
  {
    id: 'd-partes',
    pergunta: 'Descreva as partes construtivas do estator e do rotor de uma máquina CC e a função de cada uma.',
    resposta: [
      'ESTATOR: carcaça (sustenta tudo e conduz o fluxo de um polo ao outro); polos principais com sapatas polares (chapas laminadas, produzem o fluxo); enrolamento de campo (bobinado nos polos, alimentado em CC, cria o campo constante); interpolos ou polos de comutação (entre os polos, em série com a armadura, facilitam a comutação e evitam faíscas); enrolamento compensador (nas sapatas, anula a reação de armadura, usado em máquinas grandes); porta-escovas e escovas (ligam o circuito externo à armadura).',
      'ROTOR (ARMADURA): núcleo magnético de chapas laminadas com ranhuras; enrolamento de armadura (muitas espiras em série ligadas ao comutador, onde é induzida a tensão); comutador (lâminas de cobre isoladas por mica, transforma a tensão alternada em contínua); eixo (transmite a potência mecânica).',
      'Diferença importante em relação ao motor de indução: na máquina CC o CAMPO está no ESTATOR e a ARMADURA está no ROTOR.',
    ],
    pontos: ['Campo no estator, armadura no rotor', 'Carcaça', 'Polos e sapatas', 'Interpolos (em série com Ia)', 'Enrolamento compensador', 'Escovas', 'Comutador com mica', 'Núcleo laminado'],
  },
  {
    id: 'd-espira',
    pergunta: 'Demonstre a tensão induzida numa espira que gira entre as faces polares e, a partir dela, chegue às equações Ea = Kφω e τ = KφIa.',
    resposta: [
      'Pela Equação e = (v × B)·l, analisa-se cada segmento. Nos lados ab e cd (debaixo dos polos), v é perpendicular a B e v × B é paralelo a l: e_ab = e_cd = v·B·l. Nos lados bc e da, v × B é perpendicular a l: e = 0.',
      'Somando: e_ind = 2·v·B·l (debaixo das faces polares) e 0 fora delas.',
      'Com v = r·ω: e = 2·r·l·B·ω. A área debaixo de um polo é Ap ≈ π·r·l (metade da superfície do rotor), e o fluxo é φ = B·Ap. Então e = (2/π)·φ·ω.',
      'Torque: cada lado com corrente sofre F = i·l·B, tangente ao rotor, com braço r. τ = 2·r·i·l·B = (2/π)·φ·i.',
      'Numa máquina real com Z condutores, p polos e a caminhos paralelos, as constantes se juntam em K = Z·p/(2π·a): Ea = K·φ·ω e τ = K·φ·Ia. Em rpm: Ea = (p·Z/60a)·φ·n.',
    ],
    pontos: ['e = (v × B)·l', 'Lados ativos: vBl cada', 'Lados de cabeça: 0', 'e = 2vBl', 'v = rω e φ = B·πrl', 'e = (2/π)φω', 'K = Zp/(2πa)'],
  },
  {
    id: 'd-tipos-gerador',
    pergunta: 'Classifique os geradores CC quanto à excitação e esquematize cada um, com as equações de corrente e tensão.',
    resposta: [
      'Excitação independente: o campo é alimentado por uma fonte externa. Ia = IL; VT = Ea − Ra·Ia.',
      'Autoexcitados (a corrente de campo vem do próprio gerador):',
      '• Shunt (derivação): campo em paralelo com a armadura. Ia = IL + If; VT = Ea − Ra·Ia; If = VT/(Rf + Raj).',
      '• Série: campo em série com a armadura e a carga. Ia = Is = IL; VT = Ea − (Ra + Rs)·Ia.',
      '• Composto: tem os dois campos. Longo: o shunt fica nos terminais e o série carrega Ia (VT = Ea − (Ra + Rs)·Ia; Ia = IL + If). Curto: o shunt fica direto na armadura e o série carrega IL. Cumulativo (os fluxos se somam) ou diferencial (se subtraem).',
    ],
    pontos: ['Independente: Ia = IL', 'Shunt: Ia = IL + If', 'Série: Ia = IL', 'Composto longo e curto', 'Cumulativo × diferencial', 'Desenhar os 4 circuitos'],
    desenhe: ['circuitos-gerador'],
  },
  {
    id: 'd-escorvamento',
    pergunta: 'Explique o processo de autoexcitação (escorvamento) do gerador shunt e cite as três condições para que ele ocorra. O que é resistência de campo crítica?',
    resposta: [
      'O gerador gira e, mesmo sem corrente de campo, existe um MAGNETISMO RESIDUAL nos polos que induz uma pequena tensão Ea,res.',
      'Essa tensão faz circular uma pequena If pelo campo. Se ela reforça o residual, o fluxo aumenta, Ea aumenta, If aumenta… e o processo vai “subindo a escada” entre a curva de magnetização e a reta do campo (VT = Rf·If).',
      'Para no ponto onde a reta de resistência do campo cruza a curva de magnetização: essa é a tensão em vazio. Quem limita é a SATURAÇÃO do ferro.',
      'Condições: (1) existir magnetismo residual; (2) o campo criado pela If ajudar o residual (ligação do campo no sentido certo); (3) a resistência total do campo ser MENOR que a crítica.',
      'Resistência crítica: valor de Rf cuja reta coincide com o trecho linear (inicial) da curva de magnetização. Acima dela as curvas não se cruzam num ponto útil e a tensão não sobe. Ela depende da velocidade: girando mais devagar, a curva abaixa e a Rf crítica diminui.',
    ],
    pontos: ['Magnetismo residual', 'Realimentação If ↔ Ea', 'Para na intersecção (saturação)', '3 condições', 'Rf < Rf crítica', 'Rf crítica = reta tangente ao trecho linear', 'Depende de ω'],
    desenhe: ['escorvamento'],
  },
  {
    id: 'd-reacao',
    pergunta: 'O que é reação de armadura, quais problemas ela causa e como pode ser reduzida?',
    resposta: [
      'Com carga, circula corrente na armadura, e ela cria um campo magnético próprio que DISTORCE o campo dos polos. Essa distorção é a reação de armadura.',
      'Problema 1: o plano neutro magnético se DESLOCA (no gerador, no sentido de rotação; no motor, contra). As escovas ficam comutando bobinas com tensão: aumenta o FAISCAMENTO no comutador.',
      'Problema 2: numa metade da sapata o fluxo soma e satura o ferro; na outra subtrai. O resultado líquido é uma REDUÇÃO do fluxo (efeito desmagnetizante): no gerador cai a tensão; no motor sobe a velocidade.',
      'Soluções: deslocar as escovas (só serve para uma carga), INTERPOLOS (polos de comutação entre os polos principais, em série com a armadura, anulam a tensão nas bobinas em comutação) e ENROLAMENTO COMPENSADOR (nas sapatas, em série com a armadura, anula o campo da armadura; caro, usado em máquinas grandes).',
    ],
    pontos: ['Campo da armadura distorce o dos polos', 'Desloca o plano neutro', 'Faiscamento', 'Redução do fluxo líquido', 'Interpolos', 'Enrolamento compensador', 'Deslocar escovas'],
    desenhe: ['reacao'],
  },
  {
    id: 'd-terminal',
    pergunta: 'Explique por que a tensão terminal do gerador shunt cai mais com a carga do que a do gerador com excitação independente. Esboce as curvas VT × IL, incluindo os compostos.',
    resposta: [
      'Independente: ao aumentar IL, Ia aumenta e VT = Ea − Ra·Ia cai por dois motivos: a queda Ra·Ia e a reação de armadura (que reduz o fluxo e Ea).',
      'Shunt: há os mesmos dois motivos e mais um TERCEIRO: como o campo é alimentado pela própria VT, quando VT cai a If = VT/Rf também cai, o fluxo enfraquece, Ea cai mais, e VT cai ainda mais. Por isso a curva do shunt cai mais rápido.',
      'Composto (cumulativo): o campo série, percorrido pela corrente de carga, REFORÇA o fluxo quando a carga aumenta e compensa as quedas. Com o número certo de espiras série: composto PLANO (VT em plena carga = VT em vazio). Com menos espiras: SUBCOMPOSTO. Com mais: SUPERCOMPOSTO (VT sobe com a carga, útil para compensar a queda nos cabos de linhas longas).',
    ],
    pontos: ['Queda RaIa', 'Reação de armadura', 'Shunt: If cai junto com VT', 'Composto compensa', 'Plano, sub e supercomposto', 'Desenhar as curvas'],
    desenhe: ['terminal'],
  },
  {
    id: 'd-potencia',
    pergunta: 'Desenhe o fluxo de potência do motor CC shunt, indicando as perdas, e diferencie potência convertida, torque induzido e torque no eixo.',
    resposta: [
      'Entrada elétrica: Pent = VT·IL.',
      'Perdas no cobre: no campo (Rf·If² = VT·If) e na armadura (Ra·Ia²).',
      'O que sobra chega ao rotor: Pconv = Ea·Ia = τind·ω. É a potência convertida de elétrica para mecânica.',
      'Perdas rotacionais: mecânicas (atrito nos mancais e nas escovas, ventilação) e no núcleo (histerese e Foucault).',
      'Saída: Psaída = Pconv − Prot = τeixo·ω. É o “HP do motor”, o que vai para a carga. Rendimento η = Psaída/Pent.',
      'O torque induzido sustenta a carga E as perdas rotacionais. Por isso, mesmo em vazio (Psaída = 0), existe um pequeno τind e uma pequena Ia.',
    ],
    pontos: ['Pent = VT·IL', 'Cobre: RaIa² e VT·If', 'Pconv = Ea·Ia = τind·ω', 'Rotacionais: mecânicas + núcleo', 'Psaída = τeixo·ω', 'Em vazio τind ≠ 0'],
    desenhe: ['potencia-motor', 'potencia-gerador'],
  },
  {
    id: 'd-partida',
    pergunta: 'Por que um motor CC precisa de dispositivo de partida? Como se dimensiona o resistor de partida?',
    resposta: [
      'Parado, ω = 0 e portanto Ea = Kφω = 0. Não há força contraeletromotriz limitando a corrente: Ia = VT/Ra. Como Ra é muito pequena (décimos de ohm), a corrente seria dezenas de vezes a nominal, queimando o comutador e as escovas e desarmando a proteção.',
      'Solução: colocar uma resistência em série com a armadura na partida, ou partir com tensão reduzida (conversor). Com a resistência: Ia,partida = VT/(Ra + Rp) → Rp = VT/Ia,max − Ra (normalmente Ia,max ≈ 1,5 a 2 × nominal).',
      'À medida que o motor acelera, Ea cresce e a resistência vai sendo retirada em degraus até ficar em curto.',
    ],
    pontos: ['Partida: Ea = 0', 'Ia = VT/Ra enorme', 'Resistor em série com a armadura', 'Rp = VT/Imax − Ra', 'Retirada em degraus'],
  },
  {
    id: 'd-campo-aberto',
    pergunta: 'O que acontece se o circuito de campo de um motor CC shunt for aberto com o motor em funcionamento?',
    resposta: [
      'If vai a zero e o fluxo cai para o residual. Ea = Kφω despenca, e a corrente de armadura Ia = (VT − Ea)/Ra dispara.',
      'Como a velocidade em regime é ω ≈ (VT − RaIa)/(Kφ), com φ quase zero a velocidade tende a valores muito altos: o motor DISPARA (se a carga for leve), ou a corrente fica altíssima (se a carga for pesada). Em ambos os casos há risco de destruir a máquina.',
      'Por isso se usa relé de perda de campo e nunca se coloca fusível ou chave só no circuito de campo. É o mesmo raciocínio do controle por Rajuste, levado ao extremo.',
    ],
    pontos: ['If = 0 → φ residual', 'Ea despenca', 'Ia dispara', 'ω dispara', 'Relé de perda de campo'],
  },
  {
    id: 'd-vantagens',
    pergunta: 'Cite vantagens e desvantagens do motor CC em relação ao motor de indução, e aplicações em que ele ainda é a melhor opção.',
    resposta: [
      'Vantagens: controle de velocidade simples e numa faixa ampla (acima e abaixo da nominal); alto torque de partida; acelera, freia e inverte rápido; modelo elétrico simples; não consome reativo nem gera harmônicos; pode variar a velocidade mantendo o torque.',
      'Desvantagens: manutenção intensa (escovas e comutador se desgastam); centelhamento impede uso em ambientes explosivos ou poluídos (exceto brushless); mais caro e maior que o de indução da mesma potência (relação peso/volume por potência alta); precisa de fonte retificadora.',
      'Aplicações: máquinas de papel, bobinadeiras e desbobinadeiras, laminadores, impressoras industriais, extrusoras, prensas, elevadores, pontes rolantes, moinhos de rolos, indústria de borracha, tração (locomotivas diesel-elétricas) e bancadas de teste de motores.',
      'Hoje muitos foram trocados por motor de indução com inversor de frequência, mais barato e com menos manutenção.',
    ],
    pontos: ['Controle de velocidade amplo', 'Torque de partida alto', 'Manutenção de escovas', 'Ambiente explosivo não', 'Mais caro e maior', 'Aplicações', 'Inversor substituindo'],
  },
]

export interface MarcarCC {
  id: string
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

export const marcarCC: MarcarCC[] = [
  { id: 'm1', pergunta: 'Na máquina CC, onde ficam o enrolamento de campo e o de armadura?', opcoes: ['Campo no rotor, armadura no estator', 'Campo no estator, armadura no rotor', 'Os dois no estator', 'Os dois no rotor'], correta: 1, explicacao: 'Campo no estator (polos) e armadura no rotor, ligada ao comutador. É o contrário do que se costuma imaginar.' },
  { id: 'm2', pergunta: 'A função do comutador é:', opcoes: ['Aumentar o fluxo', 'Reduzir as perdas no ferro', 'Retificar mecanicamente a tensão alternada induzida na armadura', 'Limitar a corrente de partida'], correta: 2, explicacao: 'A tensão em cada espira é alternada. O comutador inverte a ligação a cada meia volta e a tensão nos terminais fica contínua.' },
  { id: 'm3', pergunta: 'As lâminas do comutador são isoladas entre si por:', opcoes: ['Carvão', 'Mica', 'Verniz de cobre', 'Ar'], correta: 1, explicacao: 'Lâminas de cobre isoladas por mica. As escovas é que são de carvão (grafite).' },
  { id: 'm4', pergunta: 'A tensão induzida na armadura é dada por:', opcoes: ['Ea = K·φ·Ia', 'Ea = K·φ·ω', 'Ea = VT·Ia', 'Ea = K·Ia²'], correta: 1, explicacao: 'Ea = Kφω (tensão depende de fluxo e velocidade). O torque é que é τ = KφIa.' },
  { id: 'm5', pergunta: 'No motor CC shunt, a corrente de armadura é:', opcoes: ['Ia = IL + If', 'Ia = IL − If', 'Ia = IL', 'Ia = If'], correta: 1, explicacao: 'No MOTOR a corrente entra pela linha e se divide: IL = Ia + If → Ia = IL − If. No GERADOR shunt é Ia = IL + If.' },
  { id: 'm6', pergunta: 'No gerador CC, a tensão terminal é:', opcoes: ['VT = Ea + RaIa', 'VT = Ea − RaIa', 'VT = Ea', 'VT = RaIa'], correta: 1, explicacao: 'Gerador: a queda em Ra é perdida, VT = Ea − RaIa (Ea > VT). Motor: VT = Ea + RaIa (VT > Ea).' },
  { id: 'm7', pergunta: 'Aumentando a resistência do reostato de campo de um motor shunt, a velocidade:', opcoes: ['Diminui', 'Aumenta', 'Não se altera', 'Vai a zero'], correta: 1, explicacao: 'If ↓ → φ ↓ → Ea ↓ → Ia ↑ → τ ↑ → acelera até Ea voltar a equilibrar. Campo mais fraco = velocidade maior.' },
  { id: 'm8', pergunta: 'O controle de velocidade pela tensão de armadura é indicado para:', opcoes: ['Velocidades acima da nominal', 'Velocidades abaixo da nominal', 'Somente para frenagem', 'Motores série apenas'], correta: 1, explicacao: 'Reduzir VT dá velocidades de zero até a nominal, mantendo o fluxo (e o torque disponível). Acima da nominal usa-se enfraquecimento de campo.' },
  { id: 'm9', pergunta: 'No motor CC série, desprezando a saturação, o torque é proporcional a:', opcoes: ['Ia', 'Ia²', '√Ia', '1/Ia'], correta: 1, explicacao: 'φ ∝ Ia (mesma corrente no campo) → τ = KφIa ∝ Ia².' },
  { id: 'm10', pergunta: 'O motor CC série operando em vazio:', opcoes: ['Para', 'Fica na velocidade nominal', 'Dispara', 'Inverte o sentido'], correta: 2, explicacao: 'Ia ≈ 0 → φ ≈ residual → ω = Ea/(Kφ) fica enorme. Por isso não se usa correia/polia nele.' },
  { id: 'm11', pergunta: 'Qual aplicação é típica do motor CC série?', opcoes: ['Ventilador de velocidade constante', 'Ponte rolante e tração ferroviária', 'Relógio síncrono', 'Bomba com correia em vazio'], correta: 1, explicacao: 'Alto torque de partida: guindastes, pontes rolantes, elevadores de carga, locomotivas diesel-elétricas.' },
  { id: 'm12', pergunta: 'Qual NÃO é condição para o escorvamento do gerador shunt?', opcoes: ['Existir magnetismo residual', 'O campo ajudar o residual', 'Resistência de campo menor que a crítica', 'Resistência de campo maior que a crítica'], correta: 3, explicacao: 'Precisa ser MENOR que a crítica. Com Rf acima da crítica a tensão não sobe.' },
  { id: 'm13', pergunta: 'A resistência de campo crítica é aquela cuja reta:', opcoes: ['Passa pelo joelho da curva', 'Coincide com o trecho linear da curva de magnetização', 'É horizontal', 'Passa pela tensão nominal'], correta: 1, explicacao: 'É a reta tangente ao trecho linear inicial. Qualquer Rf maior não cruza a curva num ponto útil.' },
  { id: 'm14', pergunta: 'Se o gerador shunt girar mais devagar, a resistência de campo crítica:', opcoes: ['Aumenta', 'Diminui', 'Não muda', 'Vira infinita'], correta: 1, explicacao: 'A curva Ea × If abaixa com ω (Ea ∝ ω), a inclinação do trecho linear diminui e a Rf crítica diminui.' },
  { id: 'm15', pergunta: 'A reação de armadura provoca:', opcoes: ['Aumento do fluxo e menos faíscas', 'Deslocamento do plano neutro e redução do fluxo líquido', 'Somente aquecimento do campo', 'Inversão do sentido de rotação'], correta: 1, explicacao: 'O campo da armadura distorce o dos polos: o plano neutro se desloca (faíscas) e o fluxo líquido cai (efeito desmagnetizante).' },
  { id: 'm16', pergunta: 'Os interpolos (polos de comutação) são ligados:', opcoes: ['Em paralelo com o campo', 'Em série com a armadura', 'Em série com o campo shunt', 'Em curto'], correta: 1, explicacao: 'Em série com a armadura: o campo deles acompanha a carga e anula a tensão nas bobinas em comutação.' },
  { id: 'm17', pergunta: 'Por que a tensão do gerador shunt cai mais com a carga do que a do gerador independente?', opcoes: ['Porque Ra é maior', 'Porque a queda de VT também reduz If e o fluxo', 'Porque não tem reação de armadura', 'Porque gira mais devagar'], correta: 1, explicacao: 'Terceiro efeito: o campo é alimentado pela própria VT. VT cai → If cai → φ cai → VT cai mais.' },
  { id: 'm18', pergunta: 'Um gerador composto cuja tensão em plena carga é igual à de vazio é chamado de:', opcoes: ['Supercomposto', 'Subcomposto', 'Composto plano', 'Diferencial'], correta: 2, explicacao: 'Plano: o campo série compensa exatamente as quedas. Com mais espiras série, supercomposto; com menos, subcomposto.' },
  { id: 'm19', pergunta: 'Na partida de um motor CC (ω = 0), a corrente de armadura sem resistor de partida vale:', opcoes: ['Zero', 'VT/Ra', '(VT − Ea)/Rf', 'A nominal'], correta: 1, explicacao: 'Parado, Ea = 0 → Ia = VT/Ra, muitas vezes a nominal. Por isso se usa resistor de partida ou tensão reduzida.' },
  { id: 'm20', pergunta: 'A potência convertida (eletromecânica) é:', opcoes: ['VT·IL', 'Ea·Ia', 'Ra·Ia²', 'VT·If'], correta: 1, explicacao: 'Pconv = Ea·Ia = τind·ω. VT·IL é a entrada do motor (ou a saída do gerador).' },
  { id: 'm21', pergunta: 'São perdas rotacionais:', opcoes: ['Ra·Ia² e Rf·If²', 'Atrito, ventilação, histerese e Foucault', 'Somente a queda nas escovas', 'Somente o atrito'], correta: 1, explicacao: 'Rotacionais = mecânicas (atrito e ventilação) + núcleo (histerese e correntes parasitas). As de cobre são elétricas.' },
  { id: 'm22', pergunta: 'Mantendo o fluxo, se a velocidade de um gerador cai de 1000 para 800 rpm, Ea:', opcoes: ['Fica igual', 'Cai para 80%', 'Cai para 64%', 'Sobe 20%'], correta: 1, explicacao: 'Ea = Kφω: com φ constante, Ea é proporcional à velocidade. Ea2 = 0,8·Ea1.' },
  { id: 'm23', pergunta: 'Com o ohmímetro, como saber se o campo de um motor é série ou shunt?', opcoes: ['O série tem resistência alta', 'O shunt tem resistência bem maior que a da armadura; o série, parecida com a da armadura', 'Os dois têm a mesma', 'Não dá para saber'], correta: 1, explicacao: 'Shunt: fio fino, muitas espiras, centenas de ohms. Série: fio grosso, poucas espiras (carrega Ia), resistência baixa, perto da armadura.' },
  { id: 'm24', pergunta: 'Motores CC com escovas não são indicados para ambientes explosivos porque:', opcoes: ['Esquentam pouco', 'Há centelhamento entre escovas e comutador', 'Não têm torque', 'Consomem reativo'], correta: 1, explicacao: 'A faísca no comutador pode iniciar uma explosão. Exceção: brushless.' },
]

export const formulasCC: { titulo: string; itens: { nome: string; expr: string; obs: string }[] }[] = [
  {
    titulo: 'As duas equações que resolvem tudo',
    itens: [
      { nome: 'Tensão induzida (força contraeletromotriz no motor)', expr: 'Ea = K·φ·ω = (p·Z / 60·a)·φ·n', obs: 'Depende do fluxo e da VELOCIDADE. Com φ constante: Ea2/Ea1 = n2/n1.' },
      { nome: 'Torque induzido', expr: 'τind = K·φ·Ia', obs: 'Depende do fluxo e da CORRENTE de armadura.' },
      { nome: 'Constante da máquina', expr: 'K = Z·p / (2π·a)', obs: 'Z = condutores da armadura, p = polos, a = caminhos paralelos. É construtiva (não muda).' },
      { nome: 'Velocidade', expr: 'ω = 2π·n / 60   (n em rpm)', obs: '1000 rpm = 104,72 rad/s · 800 rpm = 83,78 rad/s · 1200 rpm = 125,66 rad/s.' },
      { nome: 'Uma espira (demonstração)', expr: 'e = 2·v·B·l = (2/π)·φ·ω  ·  τ = (2/π)·φ·i', obs: 'v = r·ω e φ = B·π·r·l (área debaixo do polo ≈ metade da superfície do rotor).' },
      { nome: 'Proporção com fluxo e velocidade', expr: 'Ea2 / Ea1 = (φ2·n2) / (φ1·n1)', obs: 'A mais usada nos exercícios de “mudou a velocidade” ou “mudou o campo”.' },
    ],
  },
  {
    titulo: 'Gerador (Ea > VT)',
    itens: [
      { nome: 'Independente', expr: 'Ia = IL  ·  VT = Ea − Ra·Ia', obs: 'Campo com fonte própria: Vf = (Raj + Rf)·If.' },
      { nome: 'Shunt (derivação)', expr: 'Ia = IL + If  ·  VT = Ea − Ra·Ia  ·  If = VT / (Rf + Raj)', obs: 'A armadura alimenta a carga E o campo.' },
      { nome: 'Série', expr: 'Ia = Is = IL  ·  VT = Ea − (Ra + Rs)·Ia', obs: 'Uma corrente só.' },
      { nome: 'Composto longo', expr: 'Ia = IL + If = Is  ·  VT = Ea − (Ra + Rs)·Ia', obs: 'Com desviador (Rd) em paralelo com o série: Is + Id = Ia e Rs·Is = Rd·Id.' },
      { nome: 'Em vazio (escorvamento)', expr: 'VT ≈ Ea  e  VT = Rf·If', obs: 'Ponto de operação = cruzamento da reta Rf·If com a curva Ea(If).' },
    ],
  },
  {
    titulo: 'Motor (VT > Ea)',
    itens: [
      { nome: 'Shunt (derivação)', expr: 'Ia = IL − If  ·  VT = Ea + Ra·Ia  ·  If = VT / (Rf + Raj)', obs: 'A linha alimenta a armadura E o campo.' },
      { nome: 'Série', expr: 'Ia = IL = Is  ·  VT = Ea + (Ra + Rs)·Ia  ·  τ ∝ Ia²', obs: 'φ ∝ Ia (sem saturação).' },
      { nome: 'Velocidade do motor', expr: 'ω = (VT − Ra·Ia) / (K·φ)', obs: 'Sobe com VT, cai com a carga, sobe quando φ diminui. φ → 0: dispara.' },
      { nome: 'Corrente de partida', expr: 'Ia,partida = VT / Ra   (Ea = 0)', obs: 'Com resistor: Rp = VT / Ia,max − Ra.' },
      { nome: 'Queda nas escovas (se der)', expr: 'VT = Ea + Ra·Ia + ΔVesc', obs: 'Normalmente ~2 V. Se a questão não der, despreze.' },
    ],
  },
  {
    titulo: 'Potências, perdas e rendimento',
    itens: [
      { nome: 'Potência convertida', expr: 'Pconv = Ea·Ia = τind·ω', obs: 'É a ponte entre o elétrico e o mecânico, para motor e gerador.' },
      { nome: 'Motor', expr: 'Pent = VT·IL  →  Pconv = Pent − Ra·Ia² − VT·If  →  Psaída = Pconv − Prot', obs: 'Psaída = τeixo·ω. Rendimento η = Psaída / Pent.' },
      { nome: 'Gerador', expr: 'Pent = Pconv + Prot = τap·ω  →  Psaída = VT·IL', obs: 'Psaída = Pconv − Ra·Ia² − VT·If. Torque na máquina primária: τ = Pent / ω.' },
      { nome: 'Perdas no cobre', expr: 'Ra·Ia²  ·  Rf·If² (= VT·If no shunt)  ·  Rs·Is²', obs: 'Elétricas.' },
      { nome: 'Perdas rotacionais', expr: 'Prot = atrito + ventilação + histerese + Foucault', obs: 'Mecânicas + núcleo. Quase constantes com a carga.' },
      { nome: 'Rendimento', expr: 'η = Psaída / Pent × 100%', obs: 'Máquinas CC dos exercícios: 84% a 90%.' },
    ],
  },
]
