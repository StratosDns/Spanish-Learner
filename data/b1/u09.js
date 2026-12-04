SP.unit({
  id: 'b1u09',
  title: 'Cuando tenga tiempo: Time and the future',
  time: '12 hours over one week',
  goals: [
    'Use **cuando + subjunctive** for future actions and **cuando + indicative** for habits and the past',
    'Use other temporal connectors: *en cuanto, hasta que, mientras, después de que, antes de que*',
    'Know that **antes de que** always takes the subjunctive',
    'Talk about life plans, conditions and sequences of future events'
  ],
  culture: {
    title: 'Life milestones in Spain',
    text: `Spain has some of the latest life milestones in Europe:
- Young people leave home (*se emancipan*) at an average age of about **30**, compared with about 21 in Sweden.
- The average age of first-time mothers is over **32**, among the highest in the world.
- Spain has one of the **lowest birth rates** in Europe (about 1.1–1.2 children per woman).

The reasons usually given: expensive housing, temporary contracts and low starting salaries. That is why you often hear young Spaniards say: *Cuando **tenga** un trabajo fijo, **me independizaré**. Cuando **me independice**, ya **pensaré** en tener hijos.*`
  },
  vocab: `
# Temporal connectors
cuando = when
en cuanto = as soon as
tan pronto como = as soon as
nada más + inf. = as soon as …ing
hasta que = until
mientras = while
mientras que = whereas
antes de (que) = before
después de (que) = after
desde que = since
cada vez que = every time that
siempre que = whenever
una vez que = once
# Life plans
independizarse = to leave home, become independent
emanciparse = to become independent
el trabajo fijo = permanent job
el contrato temporal = temporary contract
la hipoteca = mortgage
pedir una hipoteca = to get a mortgage
ahorrar = to save
los ahorros = savings
casarse = to get married
tener hijos = to have children
formar una familia = to start a family
jubilarse = to retire
la jubilación = retirement
la pensión = pension
sacarse el carné = to get one's driving licence
terminar la carrera = to finish one's degree
hacer un máster = to do a master's
cambiar de trabajo = to change jobs
montar un negocio = to set up a business
mudarse = to move house
establecerse = to settle down
# Expressions
de momento = for the moment
por ahora = for now
a corto / largo plazo = in the short / long term
algún día = some day
tarde o temprano = sooner or later
ya veremos = we'll see
paso a paso = step by step
con calma = calmly, without rushing
tener prisa = to be in a hurry
la etapa = stage (of life)
la madurez = maturity
la vejez = old age
`,
  grammar: [
    {
      title: 'Cuando + indicative or subjunctive',
      explain: `
**Cuando** takes:
| Time | Mood | Example |
|---|---|---|
| **future** | **subjunctive** | *Cuando **tenga** tiempo, te llamaré.* |
| **present habit** | indicative | *Cuando **tengo** tiempo, leo.* |
| **past** | indicative | *Cuando **tenía** tiempo, leía.* / *Cuando **llegué**, cenamos.* |

>> Cuando llegue a casa, te escribo. | When I get home, I'll text you.
>> Cuando sea mayor, quiero ser astronauta. | When I grow up, I want to be an astronaut.
>> Cuando termine la carrera, haré un máster. | When I finish my degree, I'll do a master's.
>> Cuando llego a casa, siempre me ducho. | When I get home, I always have a shower. (habit)

!> **NEVER** use the future after *cuando* in a time clause: ~~Cuando tendré tiempo…~~ ✗ → **Cuando tenga tiempo…** ✓ (Like English: *When I have time*, not *When I will have time*.)

## Questions with ¿cuándo? → indicative / future
In **questions**, *cuándo* takes the normal tense:
>> ¿Cuándo vendrás? —Cuando pueda. | When will you come? When I can.

## Typical structure
| cuando + subjunctive | main clause |
|---|---|
| Cuando **tenga** dinero, | **viajaré** / **voy a viajar** / **viajo** (future meaning) |
| Cuando **llegues**, | **llámame** (imperative) |`,
      ex: [
        'f|Cuando {tenga} tiempo, te llamaré. (tener, yo)|',
        'f|Cuando {llegues} a casa, escríbeme. (llegar, tú)|',
        'f|Cuando {sea} mayor, quiero ser médica. (ser, yo)|',
        'f|Cuando {termine} la carrera, buscaré trabajo. (terminar, yo)|',
        'f|Cuando {llego} a casa, siempre me ducho. (habit: llegar, yo)|',
        'f|Cuando {era} pequeño, vivía en Toledo. (past: ser)|',
        'f|Cuando {vengas} a Madrid, te enseñaré la ciudad. (venir, tú)|',
        'f|Cuando {terminé} la carrera, me fui a Londres. (past: terminar, yo)|',
        'f|Cuando {podáis}, venid a vernos. (poder, vosotros)|',
        'f|—¿Cuándo {vendrás}? —Cuando {pueda}. (venir / poder)|',
        'm|"When I retire, I\'ll live by the sea."|*Cuando me jubile, viviré junto al mar.|Cuando me jubilaré, viviré junto al mar.|Cuando me jubilo, viviré junto al mar.',
        'm|"When I was a child, I played in the street."|*Cuando era niño, jugaba en la calle.|Cuando sea niño, jugaba en la calle.',
        'm|"Every time I see her, she smiles." (habit)|*Cuando la veo, sonríe.|Cuando la vea, sonríe.',
        'm|"When are you going to call me?"|*¿Cuándo me vas a llamar?|¿Cuándo me vayas a llamar?|¿Cuándo me llames?',
        't|When I have money, I will buy a car.|Cuando tenga dinero, compraré un coche.|Cuando tenga dinero, voy a comprar un coche.',
        't|Call me when you arrive. (tú)|Llámame cuando llegues.',
        't|When I get up, I drink coffee. (habit)|Cuando me levanto, bebo café.|Cuando me levanto, tomo café.',
        'c|Cuando tendré vacaciones, iré a Perú.|Cuando tenga vacaciones, iré a Perú.',
        'c|Cuando llegarás, avísame.|Cuando llegues, avísame.'
      ]
    },
    {
      title: 'Other temporal connectors: en cuanto, hasta que, mientras, después de que',
      explain: `
All these work **exactly like cuando**: subjunctive for the future, indicative for habits and the past.

| Connector | Future (subj.) | Habit/past (ind.) |
|---|---|---|
| **en cuanto / tan pronto como** (as soon as) | *En cuanto **llegue**, te aviso.* | *En cuanto **llegué**, te avisé.* |
| **hasta que** (until) | *No me iré hasta que **termines**.* | *Esperé hasta que **terminaste**.* |
| **mientras** (while; as long as) | *Mientras **estés** aquí, no te preocupes.* | *Mientras **cocinaba**, escuchaba la radio.* |
| **después de que** (after) | *Después de que **se vayan**, limpiaremos.* | *Después de que **se fueron**, limpiamos.* |
| **cada vez que / siempre que** (every time) | *Cada vez que **vengas**, te invitaré.* | *Cada vez que **viene**, trae flores.* |
| **una vez que** (once) | *Una vez que **firmes**, no hay vuelta atrás.* | |

## Same subject: infinitive
With **antes de, después de, hasta** + same subject → **infinitive**:
>> Después de comer, daremos un paseo. | After eating, we'll go for a walk.
>> No me iré hasta terminar. | I won't leave until I finish.

## Mientras + subjunctive = "as long as"
>> Mientras tengas salud, lo demás no importa. | As long as you're healthy, the rest doesn't matter.`,
      ex: [
        'f|En cuanto {sepa} algo, te llamo. (saber, yo)|',
        'f|En cuanto {llegó}, se fue a dormir. (past: llegar)|',
        'f|No saldremos hasta que {deje} de llover. (dejar)|',
        'f|Esperamos hasta que {dejó} de llover. (past: dejar)|',
        'f|Mientras {vivas} en esta casa, cumplirás las normas. (vivir, tú)|',
        'f|Mientras yo {cocinaba}, mis hijos ponían la mesa. (past: cocinar)|',
        'f|Después de que {se vayan} los invitados, recogeremos. (irse)|',
        'f|Cada vez que {voy} a Sevilla, como en ese bar. (habit: ir, yo)|',
        'f|Tan pronto como {termines}, avísame. (terminar, tú)|',
        'f|Después de {comer}, dormiré la siesta. (same subject)|',
        'm|"As soon as I know, I\'ll tell you."|*En cuanto lo sepa, te lo diré.|En cuanto lo sé, te lo diré.|En cuanto lo sabré, te lo diré.',
        'm|"I\'ll wait until you come."|*Esperaré hasta que vengas.|Esperaré hasta que vienes.|Esperaré hasta vengas.',
        'm|"As long as you\'re happy…"|*Mientras seas feliz…|Mientras eres feliz siempre…|Mientras serás feliz…',
        'm|"After having dinner, we\'ll go out." (same subject)|*Después de cenar, saldremos.|Después de que cenemos nosotros, saldremos nosotros.|Después cenar, saldremos.',
        't|As soon as I arrive, I\'ll call you. (tú)|En cuanto llegue, te llamo.|En cuanto llegue, te llamaré.|Tan pronto como llegue, te llamaré.',
        't|I won\'t leave until you finish. (tú)|No me iré hasta que termines.|No me voy hasta que termines.',
        't|Every time she comes, she brings a cake.|Cada vez que viene, trae un pastel.|Cada vez que viene, trae una tarta.',
        'c|En cuanto tendré noticias, te escribo.|En cuanto tenga noticias, te escribo.',
        'c|No me voy hasta que me pagas.|No me voy hasta que me pagues.'
      ]
    },
    {
      title: 'Antes de que: always subjunctive',
      explain: `
**Antes de que** (before someone does something) is special: it **always** takes the subjunctive, even when talking about the past. Why? Because at the moment of the main action, the second action **had not happened yet**.

| Present/future | Past (B2: imperfect subjunctive) |
|---|---|
| *Vete antes de que **llegue** mi padre.* | *Me fui antes de que **llegara** mi padre.* |
| *Lo terminaré antes de que **vuelvas**.* | *Lo terminé antes de que **volvieras**.* |

>> Limpia la cocina antes de que vuelvan tus padres. | Clean the kitchen before your parents come back.
>> Tenemos que salir antes de que empiece a llover. | We have to leave before it starts raining.
>> Quiero viajar por el mundo antes de que sea demasiado tarde. | I want to travel the world before it's too late.

## Same subject → antes de + infinitive
>> Antes de salir, apaga la luz. | Before leaving, turn off the light.
>> Quiero viajar antes de tener hijos. | I want to travel before having children.

## Summary table
| | Future | Habit / past | Same subject |
|---|---|---|---|
| cuando, en cuanto, hasta que, mientras, después de que | **subjunctive** | indicative | (después de / hasta + inf.) |
| **antes de que** | **subjunctive** | **subjunctive** | antes de + inf. |`,
      ex: [
        'f|Vámonos antes de que {empiece} a llover. (empezar)|',
        'f|Quiero terminar antes de que {lleguen} los invitados. (llegar)|',
        'f|Llámame antes de que {salga} el avión. (salir)|',
        'f|Antes de {salir}, cierra las ventanas. (same subject)|',
        'f|Quiero ver Japón antes de {cumplir} cuarenta años. (same subject)|',
        'f|Guárdalo antes de que lo {vea} tu hermano. (ver)|',
        'f|Siempre me despierto antes de que {suene} el despertador. (sonar)|',
        'm|"Before it gets dark"|*antes de que oscurezca|antes de que oscurece|antes de oscurece',
        'm|"Before leaving" (same subject)|*antes de salir|antes de que salir|antes que salgo',
        'm|"I always leave before my boss arrives."|*Siempre salgo antes de que llegue mi jefe.|Siempre salgo antes de que llega mi jefe.|Siempre salgo antes que llega mi jefe.',
        'm|Which connector ALWAYS takes the subjunctive (with a different subject)?|*antes de que|cuando|mientras',
        't|Let\'s go before it rains.|Vámonos antes de que llueva.|Vamos antes de que llueva.',
        't|Before having dinner, I always have a shower.|Antes de cenar, siempre me ducho.|Siempre me ducho antes de cenar.',
        't|Finish it before your mother arrives. (tú)|Termínalo antes de que llegue tu madre.|Acábalo antes de que llegue tu madre.',
        'c|Siempre ceno antes de que llega mi marido.|Siempre ceno antes de que llegue mi marido.'
      ]
    }
  ],
  reading: {
    title: '"Cuando sea mayor…": cartas de jóvenes',
    intro: 'A radio station asked young people about their plans. Here are three of the messages they received.',
    text: `IRENE, 17 años, Murcia: "Este año hago la selectividad. En cuanto termine los exámenes, me iré de viaje con mis amigas a Portugal: lo tenemos planeado desde hace meses. Cuando empiece la universidad, quiero estudiar Biología Marina, aunque mis padres prefieren que estudie algo con más salidas. Mi sueño es trabajar en un barco de investigación. Mientras pueda estar cerca del mar, seré feliz."

SAMUEL, 24 años, Valladolid: "Acabo de terminar Ingeniería y tengo un contrato de prácticas de seis meses. Sigo viviendo con mis padres, como casi todos mis amigos. Cuando tenga un contrato fijo, me independizaré, pero no sé cuándo será. Con los precios de los alquileres, no creo que me vaya de casa antes de que cumpla los treinta. Mientras tanto, ahorro todo lo que puedo. Lo que tengo claro es que, antes de establecerme, quiero vivir un par de años en el extranjero."

DANIELA, 29 años, Barcelona: "Mi pareja y yo llevamos cinco años juntos. Muchas veces nos preguntan: '¿Y cuándo os casáis? ¿Y los niños, para cuándo?'. Pues cuando queramos, ¡no hay prisa! De momento, tenemos otros planes: el año que viene vamos a montar una pequeña librería-café. Cuando el negocio funcione, ya pensaremos en lo demás. Mi abuela siempre dice: 'Hasta que no lo veas, no lo creas'. Así que paso a paso."`,
    gloss: `
la selectividad = university entrance exams (Spain)
planeado/a = planned
con más salidas = with more job prospects
el barco de investigación = research vessel
el contrato de prácticas = internship contract
un par de = a couple of
el extranjero = abroad
¿para cuándo? = when will it be?
la librería-café = bookshop café
lo demás = the rest
hasta que no lo veas, no lo creas = don't believe it until you see it`,
    q: [
      'm|What will Irene do as soon as she finishes her exams?|*go on a trip to Portugal with her friends|start working|go to university',
      'm|What does Irene want to study?|*Marine Biology|Medicine|Engineering',
      'm|What do her parents prefer?|*that she studies something with more job prospects|that she travels|that she works',
      'm|What is Irene\'s condition for being happy?|*being near the sea|having money|living with her parents',
      'm|What kind of contract does Samuel have?|*a six-month internship contract|a permanent contract|no contract',
      'm|When will Samuel leave home?|*when he has a permanent contract|next month|when he turns 25',
      'm|What does Samuel want to do before settling down?|*live abroad for a couple of years|buy a car|get married',
      'm|How long have Daniela and her partner been together?|*five years|two years|ten years',
      'm|What are they going to open?|*a bookshop café|a restaurant|a shop',
      'tf|Daniela tiene mucha prisa por casarse.|F'
    ]
  },
  listening: {
    title: 'Planes de jubilación',
    intro: 'Antonio, 64, is about to retire. He talks with his daughter Carolina.',
    script: `Carolina: Papá, ¡solo te quedan tres meses para jubilarte! ¿Ya sabes qué vas a hacer? | Dad, you've only got three months until you retire! Do you know what you're going to do yet?
Antonio: Uf, tengo mil planes. Lo primero, en cuanto me jubile, voy a dormir hasta tarde una semana entera. | Phew, I've got a thousand plans. First, as soon as I retire, I'm going to sleep in for a whole week.
Carolina: ¡Ja, ja! Te lo mereces. ¿Y después? | Ha ha! You deserve it. And then?
Antonio: Después tu madre y yo queremos hacer el Camino de Santiago, antes de que nos fallen las rodillas. | Then your mother and I want to do the Camino de Santiago, before our knees give out.
Carolina: ¡Qué buena idea! ¿Cuándo? | What a good idea! When?
Antonio: Cuando haga menos calor, en septiembre. Y cuando volvamos, quiero apuntarme a clases de pintura. Siempre me ha gustado pintar y nunca he tenido tiempo. | When it's less hot, in September. And when we come back, I want to sign up for painting classes. I've always liked painting and never had time.
Carolina: ¿Y mamá? ¿Ella también se jubila? | And Mum? Is she retiring too?
Antonio: No, ella sigue trabajando hasta que cumpla sesenta y cinco. Le quedan dos años. Mientras ella trabaje, yo cocinaré. | No, she'll keep working until she turns sixty-five. She has two years left. As long as she's working, I'll cook.
Carolina: ¿Tú? ¿Cocinar? ¡Pero si no sabes ni freír un huevo! | You? Cook? But you can't even fry an egg!
Antonio: Por eso. Antes de que empiece a cocinar, haré un curso. Ya me he informado. | That's why. Before I start cooking, I'll do a course. I've already looked into it.
Carolina: Bueno, y cuando tengáis tiempo, podríais cuidar a vuestro nieto de vez en cuando... | Well, and when you have time, you could look after your grandson now and then...
Antonio: ¡Claro! Cada vez que nos lo pidas. Pero no los martes, que tendré pintura. | Of course! Every time you ask us. But not on Tuesdays, I'll have painting.`,
    q: [
      'm|How long until Antonio retires?|*three months|three years|a week',
      'm|What will he do first?|*sleep in for a whole week|travel|start painting',
      'm|Why do they want to do the Camino now?|*before their knees give out|because it\'s cheap|their friends are going',
      'm|When will they do the Camino?|*in September, when it\'s less hot|in summer|next spring',
      'm|What will Antonio do when they come back?|*sign up for painting classes|start a business|move house',
      'm|Until when will his wife keep working?|*until she turns 65, in two years|until next year|she is retiring too',
      'm|What will Antonio do while his wife works?|*cook|clean|look after the garden',
      'm|Why will he do a course first?|*he can\'t even fry an egg|he wants to be a chef|his wife asked him',
      'tf|Antonio no puede cuidar a su nieto los martes.|T'
    ]
  },
  production: {
    writing: `Write about your plans for the next stages of your life (**170–190 words**). Like the messages in the reading, include:
- at least six temporal clauses about the future with the subjunctive (*cuando, en cuanto, hasta que, mientras, después de que, antes de que*)
- at least one with *cuando* + indicative about a habit, and one about the past
- at least two infinitive structures (*antes de / después de* + inf.)
- expressions such as *de momento, tarde o temprano, ya veremos, paso a paso*`,
    words: '170–190',
    model: `De momento estoy contenta con mi vida, pero tengo bastantes planes. Ahora trabajo en un hotel y, cada vez que llegan clientes españoles, practico con ellos. Cuando empecé a estudiar español, hace dos años, no entendía nada; ahora puedo tener conversaciones largas.

Mi próximo objetivo es aprobar el examen DELE B2. En cuanto lo apruebe, buscaré trabajo en un hotel de Málaga o de Valencia. Mientras no tenga un contrato, seguiré viviendo en Londres, porque no quiero arriesgarme. Antes de mudarme, quiero ahorrar dinero para los primeros meses.

Cuando viva en España, me gustaría aprender a bailar flamenco y hacer amigos españoles. Mi novio dice que vendrá conmigo, pero no antes de que yo tenga trabajo. No pensamos casarnos hasta que estemos los dos bien establecidos.

Después de vivir unos años en España, quizás volveremos a Inglaterra, o quizás no. Ya veremos. Tarde o temprano, todo llega. ¡Paso a paso!`,
    checklist: ['*cuando / en cuanto / hasta que* + subjunctive for the future', 'Indicative for habits and the past', '*antes de que* + subjunctive (always)', 'No future after *cuando*'],
    speaking: `Answer aloud, using a time clause each time: *¿Qué harás cuando termines este curso? ¿Qué harás en cuanto llegues a casa hoy? ¿Qué harás cuando te jubiles? ¿Qué quieres hacer antes de cumplir… años?* Then describe your morning routine (*cuando me levanto…*) and a past moment (*cuando era…*), contrasting the moods.`
  }
});
