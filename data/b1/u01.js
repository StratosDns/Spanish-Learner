SP.unit({
  id: 'b1u01',
  title: 'Deseos: Wishes and hopes',
  time: '12–14 hours over one week',
  goals: [
    'Form the **present subjunctive** of regular, stem-changing and irregular verbs',
    'Understand **why** Spanish uses the subjunctive: wishes and influence over another subject',
    'Express wishes with *ojalá*, *espero que*, *quiero que*, *deseo que*',
    'Use set phrases for good wishes: *¡Que tengas suerte! ¡Que aproveche! ¡Que te mejores!*',
    'Choose between infinitive (same subject) and *que* + subjunctive (different subject)'
  ],
  culture: {
    title: 'Ojalá: a word from Arabic',
    text: `**Ojalá** comes from the Arabic *law šá lláh* ("if God wills"), a trace of almost **eight centuries** (711–1492) of Muslim presence in the Iberian Peninsula. About **4,000 Spanish words** have Arabic origins, many beginning with **al-** (the Arabic article): *almohada* (pillow), *aceite* (oil), *azúcar* (sugar), *alcalde* (mayor), *ajedrez* (chess), *azul*, *hasta*…

Spanish speakers use many formulas to wish things to others, all with **que + subjunctive**:
- *¡Que aproveche!* — Enjoy your meal!
- *¡Que te diviertas!* — Have fun!
- *¡Que tengas buen viaje!* — Have a good trip!
- *¡Que cumplas muchos más!* — Many happy returns!
- *¡Que descanses!* — Sleep well / Rest well!`
  },
  vocab: `
# Wishes & hopes
el deseo = wish
desear = to wish, to desire
esperar = to hope; to wait; to expect
ojalá = I hope, if only
la esperanza = hope
el sueño = dream
soñar con (o>ue) = to dream of
la ilusión = hope, excitement ; «me hace ilusión» = I'm looking forward to it
hacer ilusión = to excite, to look forward to
el propósito = purpose, resolution
la meta = goal
el objetivo = objective, aim
conseguir (e>i) = to achieve, to get
lograr = to achieve, to manage
cumplirse = to come true
la suerte = luck
la felicidad = happiness
la salud = health
el éxito = success
el amor = love
la paz = peace
# Influence
querer que = to want (someone) to
pedir que (e>i) = to ask (someone) to
necesitar que = to need (someone) to
preferir que (e>ie) = to prefer (someone) to
permitir que = to allow (someone) to
prohibir que = to forbid (someone) to
aconsejar que = to advise (someone) to
recomendar que (e>ie) = to recommend that
exigir que = to demand that
dejar que = to let (someone)
# Good wishes
¡que aproveche! = enjoy your meal!
¡que te diviertas! = have fun!
¡que tengas suerte! = good luck!
¡que te vaya bien! = all the best!
¡que te mejores! = get well soon!
¡que descanses! = rest well! sleep well!
¡que cumplas muchos más! = many happy returns!
¡que sean muy felices! = may you be very happy!
¡felicidades! = congratulations! happy birthday!
¡enhorabuena! = congratulations (on an achievement)!
el brindis = toast
brindar por = to toast to
# Life events
graduarse = to graduate
el nacimiento = birth
la jubilación = retirement
la mudanza = house move
el aniversario = anniversary
la despedida = farewell, goodbye party
`,
  grammar: [
    {
      title: 'Present subjunctive: forms',
      explain: `
The **subjunctive** (*subjuntivo*) is a verb **mood** used for things that are **not presented as facts**: wishes, influence, feelings, doubts, unreal or future situations. You have already seen its forms in the *usted* imperative!

## Regular verbs: the "opposite vowel"
Take the **yo** form of the present, remove **-o**, and add the opposite vowel endings: **-ar → e**, **-er/-ir → a**.

| | hablar (hablo) | comer (como) | vivir (vivo) |
|---|---|---|---|
| yo | habl**e** | com**a** | viv**a** |
| tú | habl**es** | com**as** | viv**as** |
| él / usted | habl**e** | com**a** | viv**a** |
| nosotros | habl**emos** | com**amos** | viv**amos** |
| vosotros | habl**éis** | com**áis** | viv**áis** |
| ellos / ustedes | habl**en** | com**an** | viv**an** |

## Irregular yo → irregular in all persons
| yo (present) | subjunctive |
|---|---|
| tengo | **teng**a, tengas, tenga… |
| hago | **hag**a… |
| pongo, salgo, vengo, digo | **pong**a, **salg**a, **veng**a, **dig**a… |
| conozco, conduzco | **conozc**a, **conduzc**a… |
| veo | **ve**a… |

## Stem-changing verbs
- **-ar / -er**: same pattern as the present (no change in *nosotros/vosotros*): *piense, pensemos; vuelva, volvamos*.
- **-ir**: change in all persons, with **e→i / o→u** in *nosotros/vosotros*: *pida, pidamos; duerma, durmamos; sienta, sintamos*.

## Spelling changes
*buscar → busque, llegar → llegue, empezar → empiece, coger → coja.*

## Six totally irregular verbs
| ser | estar | ir | haber | saber | dar |
|---|---|---|---|---|---|
| sea | esté | vaya | haya | sepa | dé |
| seas | estés | vayas | hayas | sepas | des |
| sea | esté | vaya | haya | sepa | dé |
| seamos | estemos | vayamos | hayamos | sepamos | demos |
| seáis | estéis | vayáis | hayáis | sepáis | deis |
| sean | estén | vayan | hayan | sepan | den |
> Mnemonic: **DISHES**: **D**ar, **I**r, **S**er, **H**aber, **E**star, **S**aber.`,
      ex: [
        'f|Espero que {hables} con él. (hablar, tú)|',
        'f|Quiero que {comamos} juntos. (comer, nosotros)|',
        'f|Ojalá {vivan} cerca. (vivir, ellos)|',
        'f|Ojalá {tengas} suerte. (tener, tú)|',
        'f|Espero que {hagáis} los deberes. (hacer, vosotros)|',
        'f|Quiero que {vengas} a la fiesta. (venir, tú)|',
        'f|Ojalá {conozca} a alguien interesante. (conocer, yo)|',
        'f|Espero que {vuelvas} pronto. (volver, tú)|',
        'f|Ojalá {durmamos} bien esta noche. (dormir, nosotros)|',
        'f|Quiere que le {pidamos} perdón. (pedir, nosotros)|',
        'f|Espero que {llegues} a tiempo. (llegar, tú)|',
        'f|Ojalá {sea} verdad. (ser)|',
        'f|Espero que {estés} bien. (estar, tú)|',
        'f|Ojalá {vayamos} a México este año. (ir, nosotros)|',
        'f|Espero que no {haya} mucho tráfico. (haber)|',
        'f|Quiero que lo {sepas}. (saber, tú)|',
        'f|Espero que me {den} el trabajo. (dar, ellos)|',
        'm|Subjunctive of "empezar" (él):|*empiece|empieza|empeze',
        'm|Subjunctive of "pedir" (nosotros):|*pidamos|pedamos|pidimos',
        'm|Subjunctive of "ver" (yo):|*vea|va|veya',
        'c|Ojalá que tiene suerte.|Ojalá que tenga suerte.|Ojalá tenga suerte.',
        'c|Espero que estas bien.|Espero que estés bien.'
      ]
    },
    {
      title: 'Wishes: ojalá, espero que, quiero que',
      explain: `
## The key rule: same subject → infinitive; different subject → que + subjunctive
| Same subject | Different subject |
|---|---|
| **Quiero** viajar. (I want to travel) | **Quiero que** (tú) **viajes**. (I want you to travel) |
| **Espero** aprobar. (I hope I pass) | **Espero que** (tú) **apruebes**. (I hope you pass) |
| **Prefiero** quedarme. | **Prefiero que** te **quedes**. |
!> English says "I want **you to** come"; Spanish says "I want **that you come**": *Quiero que vengas*. Never ~~Quiero tú venir~~.

## Ojalá (que) + subjunctive
**Ojalá** = "I hope" / "let's hope" / "if only". It **always** takes the subjunctive (the *que* is optional).
>> Ojalá haga buen tiempo mañana. | I hope the weather's nice tomorrow.
>> ¡Ojalá (que) me toque la lotería! | I hope I win the lottery!
>> —¿Vendrá Marta? —¡Ojalá! | Will Marta come? I hope so!

## Other verbs of wishing
| | |
|---|---|
| **Espero que** + subj. | I hope that… |
| **Deseo que** + subj. (formal) | I wish that… |
| **Quiero que** + subj. | I want (someone) to… |
| **Prefiero que** + subj. | I'd rather (someone)… |
| **Me gustaría que** + **imperfect subj.** | I'd like (someone) to… (B2) |

>> Espero que te guste el regalo. | I hope you like the present.
>> Mis padres quieren que estudie medicina. | My parents want me to study medicine.
>> Deseamos que tengáis un feliz año. | We wish you a happy year.

## Que + subjunctive alone: good wishes
>> ¡Que tengas un buen día! | Have a nice day!
>> ¡Que os vaya muy bien! | All the best (to you all)!
>> ¡Que se mejore! | Get well soon! (usted)`,
      ex: [
        'f|Ojalá {apruebe} el examen. (aprobar, yo)|',
        'f|Espero que te {guste} la película. (gustar)|',
        'f|Mis padres quieren que {estudie} Derecho. (estudiar, yo)|',
        'f|Quiero {estudiar} Derecho. (same subject)|',
        'f|¡Que {tengas} un buen viaje! (tener)|',
        'f|¡Que te {diviertas}! (divertirse)|',
        'f|¡Que os {vaya} bien! (ir)|',
        'f|Prefiero que me {llames} por la tarde. (llamar, tú)|',
        'f|Espero {llegar} pronto. (same subject, yo)|',
        'f|Ojalá no {llueva} el sábado. (llover)|',
        'm|"I want you to come."|*Quiero que vengas.|Quiero que vienes.|Quiero tú venir.',
        'm|"I hope to see you soon."|*Espero verte pronto.|Espero que te vea pronto yo.|Espero que verte pronto.',
        'm|"I hope it\'s not true."|*Ojalá no sea verdad.|Ojalá no es verdad.|Ojalá no será verdad.',
        'm|Someone is going to sleep. You say:|*¡Que descanses!|¡Que aproveche!|¡Que te mejores!',
        'm|Someone is about to eat. You say:|*¡Que aproveche!|¡Que descanses!|¡Que cumplas muchos más!',
        't|I hope you are well. (tú)|Espero que estés bien.',
        't|I want you to listen to me. (tú)|Quiero que me escuches.',
        't|I hope so!|¡Ojalá!',
        't|Have fun! (tú)|¡Que te diviertas!|¡Que lo pases bien!',
        'c|Quiero que tú vas al médico.|Quiero que vayas al médico.|Quiero que tú vayas al médico.',
        'c|Espero que aprobar el examen.|Espero aprobar el examen.'
      ]
    },
    {
      title: 'Influence: pedir, aconsejar, permitir, prohibir + que',
      explain: `
When one person tries to **influence** another's actions (asking, advising, allowing, forbidding, demanding), Spanish uses **que + subjunctive**.

| Verb | Example |
|---|---|
| **pedir que** | *Te pido que me ayudes.* — I'm asking you to help me. |
| **decir que** (= order) | *Mi madre me dice que ordene mi cuarto.* — My mother tells me to tidy my room. |
| **aconsejar / recomendar que** | *Te recomiendo que pruebes el pulpo.* — I recommend you try the octopus. |
| **necesitar que** | *Necesito que me escuches.* — I need you to listen to me. |
| **permitir / dejar que** | *Mis padres no dejan que salga entre semana.* — My parents don't let me go out on weekdays. |
| **prohibir que** | *El médico me prohíbe que fume.* — The doctor forbids me to smoke. |
| **exigir que** | *El jefe exige que lleguemos a las ocho.* — The boss demands that we arrive at eight. |

## Decir: information or order?
| Information → indicative | Order → subjunctive |
|---|---|
| *Dice que **viene** mañana.* (He says he's coming.) | *Dice que **vengas** mañana.* (He says you should come.) |

## Influence verbs + infinitive
With **permitir, prohibir, aconsejar, recomendar, dejar** you can also use an object pronoun + infinitive:
>> Te recomiendo probar el pulpo. = Te recomiendo que pruebes el pulpo. | I recommend you try the octopus.
>> No me dejan salir. = No dejan que salga. | They don't let me go out.

## The present subjunctive refers to now or the future
>> Te pido que vengas mañana. | I'm asking you to come tomorrow.`,
      ex: [
        'f|Te pido que me {ayudes}. (ayudar)|',
        'f|El médico me recomienda que {haga} deporte. (hacer, yo)|',
        'f|Necesito que me {escuches}. (escuchar, tú)|',
        'f|Mis padres no dejan que {salga} por la noche. (salir, yo)|',
        'f|El profesor prohíbe que {usemos} el móvil en clase. (usar)|',
        'f|Te aconsejo que {duermas} más. (dormir, tú)|',
        'f|El jefe exige que {seamos} puntuales. (ser, nosotros)|',
        'f|Mi madre me dice que {ordene} mi habitación. (order: ordenar, yo)|',
        'f|Mi madre me dice que {está} cansada. (information: estar)|',
        'm|"He says you should call him." (order)|*Dice que lo llames.|Dice que lo llamas.|Dice llamarlo tú.',
        'm|"He says he is tired." (information)|*Dice que está cansado.|Dice que esté cansado.',
        'm|"They don\'t let me smoke."|*No me dejan fumar.|No me dejan fumo.|No dejan que fumo.',
        'm|"I recommend you visit the museum." (tú)|*Te recomiendo que visites el museo.|Te recomiendo que visitas el museo.|Te recomiendo visitas el museo.',
        't|I need you to help me. (tú)|Necesito que me ayudes.',
        't|I\'m asking you to be patient. (tú)|Te pido que tengas paciencia.|Te pido que seas paciente.',
        't|The doctor forbids me to drink alcohol.|El médico me prohíbe que beba alcohol.|El médico me prohíbe beber alcohol.',
        'c|Te pido que me llamas mañana.|Te pido que me llames mañana.',
        'c|Te recomiendo que vas a Sevilla en primavera.|Te recomiendo que vayas a Sevilla en primavera.'
      ]
    }
  ],
  reading: {
    title: 'Cartas al futuro',
    intro: 'A school in Zaragoza asked parents to write a letter to their children, to be opened on their 18th birthday. Here are extracts from two letters.',
    text: `Querida Alba:

Cuando leas esta carta tendrás dieciocho años y yo tendré... bueno, eso no importa. Hoy tienes siete años y acabas de perder tu primer diente. Te escribo porque quiero que sepas algunas cosas.

Primero, espero que seas feliz. No me importa que seas médica, artista o mecánica: solo quiero que hagas algo que te guste de verdad. No dejes que nadie decida por ti. Segundo, ojalá sigas siendo tan curiosa como ahora: me preguntas cien cosas al día y me encanta. Te pido que nunca dejes de preguntar.

También deseo que tengas buenos amigos, que viajes mucho y que conozcas otras culturas. Y, sobre todo, espero que seas buena persona. Ojalá el mundo sea un poco mejor cuando leas esto. Si no lo es, te pido que ayudes a cambiarlo.

Te quiere, mamá.

Querido Leo:

Hoy es un día lluvioso de noviembre y estás jugando con tus coches en el suelo del salón. Tu padre y yo queremos que sepas lo orgullosos que estamos de ti. Te aconsejamos que cuides a tus amigos y a tu familia, que leas mucho y que no tengas miedo de equivocarte: los errores también enseñan.

Ah, y tu abuela me pide que te diga una cosa: que no te olvides de llamarla. ¡Que tengas un cumpleaños increíble, campeón!`,
    gloss: `
cuando leas = when you read (future; subjunctive)
perder un diente = to lose a tooth
no me importa = I don't mind
de verdad = really
decidir = to decide
seguir siendo = to go on being
curioso/a = curious
sobre todo = above all
lluvioso/a = rainy
el suelo = floor
lo orgullosos que estamos = how proud we are
cuidar = to take care of
equivocarse = to make a mistake
el error = mistake
olvidarse de = to forget
el campeón = champion (affectionate)`,
    q: [
      'm|How old is Alba when her mother writes the letter?|*seven|eighteen|ten',
      'm|What has just happened to Alba?|*she has lost her first tooth|she has started school|it\'s her birthday',
      'm|What profession does the mother want Alba to have?|*it doesn\'t matter, as long as she likes it|doctor|artist',
      'm|What quality of Alba\'s does the mother love?|*her curiosity|her patience|her humour',
      'm|What does the mother ask Alba to do if the world is not better?|*help to change it|move to another country|write a letter',
      'm|What is the weather like when Leo\'s letter is written?|*rainy|sunny|snowy',
      'm|What is Leo doing?|*playing with his cars on the living-room floor|sleeping|reading',
      'm|What advice do the parents give about mistakes?|*don\'t be afraid of them; they also teach|avoid them|hide them',
      'm|What does the grandmother want Leo to do?|*not forget to call her|visit her|write to her',
      'tf|Los padres de Leo quieren que lea mucho.|T'
    ]
  },
  listening: {
    voices: { 'Daniel': 'm', 'Todos': 'f' }, // speaker genders for text-to-speech
    title: 'El brindis',
    intro: 'At Pablo and Irene\'s wedding, the bride\'s brother, Daniel, gives a toast.',
    script: `Daniel: Buenas noches a todos. Bueno, me han pedido que diga unas palabras, así que voy a intentarlo. | Good evening, everyone. Well, they've asked me to say a few words, so I'm going to try.
Daniel: Primero, quiero que sepáis que estoy nerviosísimo. ¡No es fácil hablar delante de doscientas personas! | First, I want you to know that I'm super nervous. It's not easy to speak in front of two hundred people!
Daniel: Irene es mi hermana pequeña. De niña me seguía a todas partes y quería que la llevara conmigo a todos los sitios. Ahora es ella la que me da consejos a mí. | Irene is my little sister. As a child she followed me everywhere and wanted me to take her with me everywhere. Now she's the one giving me advice.
Daniel: Pablo, cuando te conocí, hace cinco años, pensé: "este chico es demasiado tranquilo para mi hermana". Y tenía razón: ¡eres el único que consigue que Irene llegue a tiempo a algún sitio! | Pablo, when I met you, five years ago, I thought: "this guy is too calm for my sister". And I was right: you're the only one who manages to get Irene somewhere on time!
Daniel: Irene, Pablo: os deseo muchas cosas. Espero que viajéis mucho, que os riais todos los días y que nunca os vayáis a dormir enfadados. | Irene, Pablo: I wish you many things. I hope you travel a lot, that you laugh every day and that you never go to bed angry.
Daniel: Ojalá tengáis una casa llena de amigos, de música y, si queréis, de niños. | I hope you have a house full of friends, music and, if you want, children.
Daniel: Y Pablo, te pido una cosa: que cuides a mi hermana. Y a ti, Irene, te pido que no le dejes elegir la música en el coche. | And Pablo, I'm asking you one thing: look after my sister. And you, Irene, I'm asking you not to let him choose the music in the car.
Daniel: Así que, por favor, levantad las copas. ¡Por Irene y Pablo! ¡Que seáis muy felices! | So, please, raise your glasses. To Irene and Pablo! May you be very happy!
Todos: ¡Por Irene y Pablo! ¡Vivan los novios! | To Irene and Pablo! Long live the bride and groom!`,
    q: [
      'm|Who is Daniel?|*the bride\'s brother|the groom\'s brother|a friend of Pablo',
      'm|How many guests are there?|*about two hundred|about fifty|about five hundred',
      'm|What did Irene do as a child?|*followed Daniel everywhere|gave him advice|played the piano',
      'm|When did Daniel meet Pablo?|*five years ago|at university|last year',
      'm|What did Daniel think of Pablo at first?|*that he was too calm for Irene|that he was very funny|that he was too young',
      'm|What is Pablo the only one able to do?|*get Irene somewhere on time|cook for Irene|make Irene laugh',
      'm|Which of these does Daniel NOT wish them?|*a big house in the country|to travel a lot|to laugh every day',
      'm|What does Daniel ask Irene?|*not to let Pablo choose the music in the car|to visit him often|to call their parents',
      'm|What does "¡Que seáis muy felices!" mean?|*May you be very happy!|You are very happy!|Were you happy?',
      'tf|Daniel dice que no está nada nervioso.|F'
    ]
  },
  production: {
    writing: `Write a letter to someone you love, to be opened in ten years' time (**140–160 words**). Use:
- *Ojalá…*, *Espero que…*, *Deseo que…*, *Quiero que…* (at least six subjunctives, including three irregular: *sea, vaya, tenga, haga, sepa…*)
- at least two influence verbs (*te pido que, te aconsejo que, no dejes que…*)
- at least one infinitive with the same subject (*espero estar…*)
- a final good wish with *¡Que…!*`,
    words: '140–160',
    model: `Querido Tom:

Cuando leas esta carta, tendrás veinte años. Hoy tienes diez y estás en tu habitación haciendo un puzle enorme. Te escribo porque quiero que sepas cuánto te quiero.

Espero que estés bien y que sigas siendo tan generoso como ahora. Ojalá hayas encontrado algo que te apasione: la música, la ciencia, el fútbol... ¡lo que sea! No me importa qué estudies; solo deseo que seas feliz y que tengas amigos de verdad.

Te pido que cuides a tu hermana y que llames a tus abuelos a menudo. Te aconsejo que viajes y que aprendas idiomas: abren muchas puertas. Y no dejes que el miedo decida por ti.

Yo espero estar a tu lado muchos años más, para verte crecer.

¡Que tengas una vida llena de aventuras!

Un abrazo enorme,
papá`,
    checklist: ['Same subject → infinitive; different subject → *que* + subjunctive', 'DISHES irregulars correct (*dé, vaya, sea, haya, esté, sepa*)', '*ojalá* always + subjunctive', 'Order vs information with *decir*'],
    speaking: `Give a toast aloud (1–2 minutes) for an imaginary wedding, retirement or birthday, wishing at least six things (*Espero que…, Ojalá…, ¡Que…!*). Then say aloud what your family, your boss and your teacher want you to do (*Mi madre quiere que…, Mi jefe me pide que…*).`
  }
});
