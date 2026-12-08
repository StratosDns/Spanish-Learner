SP.unit({
  id: 'b1u02',
  title: 'Sentimientos: Feelings and reactions',
  time: '12–14 hours over one week',
  goals: [
    'Express feelings about other people\'s actions: *me alegra que, me molesta que, me da miedo que…*',
    'Make value judgements: *es importante que, es normal que, es una pena que…*',
    'Know when to use **infinitive**, **subjunctive** or **indicative** after these expressions (*es verdad que* + indicative!)',
    'Use the **present perfect subjunctive** (*haya hecho*) for recent past events',
    'Describe emotions and changes of mood (*ponerse nervioso, sentirse…*)'
  ],
  culture: {
    title: '«Vergüenza ajena»',
    text: `Spanish has some wonderful words for feelings that English needs whole sentences for:
- **Vergüenza ajena**: the embarrassment you feel *for someone else* (when watching an awkward speech, for example).
- **Morriña / añoranza**: deep nostalgia for home (*morriña* is the Galician word, very popular all over Spain).
- **Estrenar**: to use or wear something for the first time. *¡Hoy estreno zapatos!*
- **Sobremesa**: the time spent chatting at the table after a meal. A Sunday *sobremesa* can last for hours!
- **Tener mal despertar**: to be grumpy when you wake up.`
  },
  vocab: `
# Feelings (nouns)
el sentimiento = feeling
la emoción = emotion
la alegría = joy
la tristeza = sadness
el miedo = fear
la rabia = rage, anger, annoyance
la vergüenza = shame, embarrassment
la sorpresa = surprise
la envidia = envy
los celos = jealousy
el orgullo = pride
la culpa = guilt, fault
la soledad = loneliness
la nostalgia = nostalgia
el agobio = feeling overwhelmed
# Feeling verbs (like gustar)
alegrar = to make happy ; «me alegra que…» = I'm glad that…
molestar = to bother
fastidiar = to annoy
dar rabia = to make angry/annoyed ; «me da rabia que…»
dar miedo = to scare
dar pena = to make sad, to make feel sorry
dar vergüenza = to embarrass
dar igual = not to mind
sorprender = to surprise
preocupar = to worry
encantar = to love
odiar = to hate
poner nervioso/a = to make nervous
poner triste = to make sad
emocionar = to move (emotionally)
# Feeling verbs (reflexive)
alegrarse de = to be glad about
sentirse (e>ie) = to feel
enfadarse = to get angry
ponerse nervioso/a = to get nervous
ponerse rojo/a = to blush
emocionarse = to get emotional
sentir (e>ie) = to be sorry, to regret
estar harto/a de = to be fed up with
tener celos = to be jealous
estar orgulloso/a de = to be proud of
# Value judgements
es normal que = it's normal that
es lógico que = it's logical that
es importante que = it's important that
es necesario que = it's necessary that
es mejor que = it's better that
es una pena que = it's a pity that
es increíble que = it's incredible that
es raro que = it's strange that
es fundamental que = it's essential that
es verdad que = it's true that ; + indicative!
es evidente que = it's obvious that ; + indicative!
está claro que = it's clear that ; + indicative!
# Adjectives
agobiado/a = overwhelmed, stressed
emocionado/a = excited, moved
decepcionado/a = disappointed
celoso/a = jealous
avergonzado/a = embarrassed, ashamed
ilusionado/a = excited, hopeful
`,
  grammar: [
    {
      title: 'Expressing feelings: me alegra que + subjunctive',
      explain: `
When you express a **feeling** about something, the thing that causes the feeling goes in the **subjunctive** (if there is a different subject).

| Structure | Example |
|---|---|
| me/te/le… **gusta / encanta / molesta / preocupa / sorprende que** + subj. | *Me encanta que me **llames**.* |
| me **da** miedo / pena / rabia / vergüenza / igual **que** + subj. | *Me da pena que te **vayas**.* |
| me **pone** nervioso / triste **que** + subj. | *Me pone nerviosa que **hables** tan alto.* |
| **me alegro de que** + subj. | *Me alegro de que **estés** aquí.* |
| **siento que** + subj. | *Siento que no **puedas** venir.* |
| **odio / no soporto que** + subj. | *Odio que la gente **llegue** tarde.* |
| **estoy harto/a de que** + subj. | *Estoy harta de que **hagas** ruido.* |

!> Remember: with *gustar*-type verbs the verb agrees with the **que-clause**, which counts as singular: *Me molesta **que** hagáis ruido* (not ~~me molestan~~).

## Same subject → infinitive
| Same person | Different people |
|---|---|
| Me encanta **bailar**. | Me encanta **que bailes**. |
| Me da miedo **conducir** de noche. | Me da miedo **que conduzcas** de noche. |
| Siento **llegar** tarde. | Siento **que llegues** tarde. |
| Me alegro de **verte**. | Me alegro de **que vengas**. |

>> Me alegro mucho de que hayas aprobado. | I'm really glad you've passed. (perfect subj., next lesson)
>> A mi madre le preocupa que trabaje tanto. | My mother worries that I work so much.
>> Nos sorprende que no sepas nadar. | We're surprised that you can't swim.`,
      ex: [
        'f|Me alegro de que {estés} mejor. (estar)|',
        'f|Me molesta que la gente {fume} en la terraza. (fumar)|',
        'f|Me da miedo que mi hijo {vaya} solo al colegio. (ir)|',
        'f|Siento que no {puedas} venir. (poder, tú)|',
        'f|Me encanta que me {escribas} cartas. (escribir, tú)|',
        'f|A mi padre le preocupa que yo {salga} tan tarde. (salir)|',
        'f|Me pone nerviosa que {hables} tan rápido. (hablar, tú)|',
        'f|Odio que me {digan} lo que tengo que hacer. (decir, ellos)|',
        'f|Estoy harto de que {lleguéis} tarde. (llegar, vosotros)|',
        'f|Me da pena {irme} tan pronto. (irse, yo: same subject)|',
        'f|Me encanta {bailar} salsa. (same subject)|',
        'm|"I\'m glad you\'re here."|*Me alegro de que estés aquí.|Me alegro que estás aquí.|Me alegra estar tú aquí.',
        'm|"It bothers me that you shout."|*Me molesta que grites.|Me molestan que gritas.|Me molesta gritar tú.',
        'm|"I\'m sorry I\'m late."|*Siento llegar tarde.|Siento que llegue tarde yo.|Siento que llego tarde.',
        'm|"It scares me that you drive so fast."|*Me da miedo que conduzcas tan rápido.|Me da miedo que conduces tan rápido.|Me da miedo conducir tú tan rápido.',
        't|I\'m sorry you are ill. (tú)|Siento que estés enfermo.|Siento que estés enferma.',
        't|It surprises me that he doesn\'t know.|Me sorprende que no lo sepa.|Me sorprende que no sepa.',
        't|I hate it when people lie.|Odio que la gente mienta.',
        'c|Me alegro de que vienes a mi fiesta.|Me alegro de que vengas a mi fiesta.',
        'c|Me molestan que mis vecinos hagan ruido.|Me molesta que mis vecinos hagan ruido.'
      ]
    },
    {
      title: 'Value judgements: es importante que… vs es verdad que…',
      explain: `
## Es + adjective/noun + que + SUBJUNCTIVE
When you **evaluate** or comment on something (important, normal, a shame, strange…), use the subjunctive:
| | |
|---|---|
| Es importante / necesario / fundamental que… | *Es importante que **duermas** bien.* |
| Es normal / lógico / natural que… | *Es normal que **estés** nervioso.* |
| Es mejor / peor que… | *Es mejor que **vayamos** en tren.* |
| Es raro / extraño / increíble que… | *Es raro que no **haya** nadie.* |
| Es una pena / una lástima / una vergüenza que… | *Es una pena que **llueva**.* |
| Está bien / mal que… | *Está muy mal que **mientas**.* |
| Me parece bien / mal / injusto que… | *Me parece injusto que **paguen** tan poco.* |

## General statement → infinitive
>> Es importante dormir bien. | It's important to sleep well. (general)
>> Es importante que duermas bien. | It's important that you sleep well. (specific person)

## BUT: certainty → INDICATIVE
Expressions that present something as **true, evident or certain** take the **indicative**:
| | |
|---|---|
| Es verdad / cierto que… | *Es verdad que **hace** frío.* |
| Es evidente / obvio que… | *Es evidente que **está** cansado.* |
| Está claro que… | *Está claro que **tienes** razón.* |
| Es seguro que… | *Es seguro que **vendrá**.* |
!> In the **negative**, they express doubt → subjunctive: *No es verdad que **haga** frío. No está claro que **tengas** razón.*`,
      ex: [
        'f|Es importante que {hagas} ejercicio. (hacer, tú)|',
        'f|Es normal que {estés} nervioso antes del examen. (estar)|',
        'f|Es una pena que no {haya} más trenes. (haber)|',
        'f|Es mejor que {vayamos} en metro. (ir, nosotros)|',
        'f|Es raro que Juan no {conteste}. (contestar)|',
        'f|Me parece injusto que {ganen} tan poco. (ganar, ellos)|',
        'f|Es verdad que el español {es} fácil. (ser)|',
        'f|Está claro que {tienes} razón. (tener, tú)|',
        'f|No es verdad que el español {sea} fácil. (ser)|',
        'f|Es evidente que Ana {está} cansada. (estar)|',
        'f|Es necesario {reciclar}. (general)|',
        'm|"It\'s a pity you can\'t come."|*Es una pena que no puedas venir.|Es una pena que no puedes venir.|Es pena no poder venir tú.',
        'm|"It\'s true that it\'s expensive."|*Es verdad que es caro.|Es verdad que sea caro.',
        'm|"It isn\'t true that it\'s expensive."|*No es verdad que sea caro.|No es verdad que es caro.',
        'm|"It\'s important to drink water." (general)|*Es importante beber agua.|Es importante que beber agua.|Es importante que bebe agua.',
        'm|"It\'s obvious that he likes you."|*Es obvio que le gustas.|Es obvio que le gustes.',
        't|It\'s normal that you are tired. (tú)|Es normal que estés cansado.|Es normal que estés cansada.',
        't|It\'s better that you call her. (tú)|Es mejor que la llames.|Es mejor que le llames.',
        't|It\'s clear that he is right.|Está claro que tiene razón.|Es evidente que tiene razón.',
        'c|Es importante que todos reciclamos.|Es importante que todos reciclemos.',
        'c|Es verdad que tengas razón.|Es verdad que tienes razón.|No es verdad que tengas razón.'
      ]
    },
    {
      title: 'Present perfect subjunctive: haya hecho',
      explain: `
To react to something that **has (just) happened**, use the **pretérito perfecto de subjuntivo**: **haya** + participle.

| | haber (subj.) | participle |
|---|---|---|
| yo | **haya** | aprobado |
| tú | **hayas** | llegado |
| él / usted | **haya** | dicho |
| nosotros | **hayamos** | ganado |
| vosotros | **hayáis** | venido |
| ellos / ustedes | **hayan** | hecho |

## Compare
| Present subj. (now/future) | Perfect subj. (past, recent) |
|---|---|
| *Me alegro de que **vengas**.* (that you're coming) | *Me alegro de que **hayas venido**.* (that you have come) |
| *Espero que **apruebes**.* (that you'll pass) | *Espero que **hayas aprobado**.* (that you have passed) |
| *Ojalá **llegue** pronto.* | *Ojalá **haya llegado** bien.* (I hope he's arrived safely) |

>> ¡Qué bien que hayas venido! | How nice that you've come!
>> Siento mucho que hayas tenido problemas. | I'm really sorry you've had problems.
>> Es increíble que no te hayan llamado. | It's incredible that they haven't called you.
>> Ojalá no se haya perdido. | I hope he hasn't got lost.

## ¡Qué + adjective + que + subjunctive!
A very common reaction:
>> ¡Qué bien que estés aquí! | How great that you're here!
>> ¡Qué pena que te vayas! | What a shame you're leaving!
>> ¡Qué raro que no haya llamado! | How strange that he hasn't called!`,
      ex: [
        'f|Me alegro de que {hayas} aprobado. (haber, tú)|',
        'f|Siento que {hayáis} tenido problemas. (haber, vosotros)|',
        'f|Es increíble que no te {hayan} llamado. (haber, ellos)|',
        'f|Ojalá {haya} llegado bien. (haber, él)|',
        'f|¡Qué bien que hayas {venido}! (venir)|',
        'f|Es raro que no haya {dicho} nada. (decir)|',
        'f|Espero que hayáis {hecho} los deberes. (hacer)|',
        'f|Me sorprende que no hayas {visto} la película. (ver)|',
        'm|"I\'m glad you have come."|*Me alegro de que hayas venido.|Me alegro de que has venido.|Me alegro de que vengas ayer.',
        'm|"I hope she has arrived safely."|*Ojalá haya llegado bien.|Ojalá ha llegado bien.|Ojalá llegue bien ayer.',
        'm|"What a shame you\'re leaving!"|*¡Qué pena que te vayas!|¡Qué pena que te vas!|¡Qué pena irte tú!',
        'm|"It\'s strange that he hasn\'t called."|*Es raro que no haya llamado.|Es raro que no ha llamado.|Es raro no haber llamado él.',
        't|I\'m sorry you have had problems. (tú)|Siento que hayas tenido problemas.',
        't|How great that you are here! (tú)|¡Qué bien que estés aquí!',
        't|I hope you have passed. (tú)|Espero que hayas aprobado.|Ojalá hayas aprobado.',
        'c|Me alegro de que has encontrado trabajo.|Me alegro de que hayas encontrado trabajo.',
        'c|¡Qué pena que no puedes venir!|¡Qué pena que no puedas venir!'
      ]
    }
  ],
  reading: {
    title: 'Lo que me saca de quicio',
    intro: 'An online magazine asked its readers: "What drives you mad?" (*¿Qué te saca de quicio?*). These are some of the answers.',
    text: `MARIBEL, 45, profesora: "Me saca de quicio que los alumnos miren el móvil mientras les explico algo. Es normal que estén un poco distraídos a veces, pero es una falta de respeto. Lo que más me molesta es que me digan que no tienen tiempo para leer... ¡y luego pasen cuatro horas en las redes sociales!"

JORGE, 29, camarero: "Odio que los clientes me llamen chasqueando los dedos o gritando '¡Oye!'. Somos personas, no máquinas. También me da mucha rabia que algunos turistas se vayan sin pagar. Por suerte, la mayoría de la gente es amable. Me encanta que los clientes habituales se acuerden de mi nombre."

LUCÍA, 34, enfermera: "En mi trabajo, lo que peor llevo es que algunos pacientes no se tomen en serio nuestras recomendaciones. Es fundamental que la gente siga el tratamiento completo. Pero lo que más me duele es la soledad de muchas personas mayores. Me da mucha pena que pasen semanas sin recibir visitas de sus familias."

ÓSCAR, 71, jubilado: "Pues a mí lo que me molesta es que todo el mundo tenga tanta prisa. Antes la gente hablaba en el mercado, en la calle, en la escalera. Ahora nadie saluda. Es una pena que los vecinos no se conozcan. Bueno, también me fastidia que mi nieto no me haya enseñado todavía a usar el móvil... ¡y eso que se lo he pedido cien veces!"`,
    gloss: `
sacar de quicio = to drive mad
distraído/a = distracted
la falta de respeto = lack of respect
lo que más me molesta = what bothers me most
chasquear los dedos = to snap one's fingers
irse sin pagar = to leave without paying
habitual = regular
lo que peor llevo = what I find hardest
tomarse en serio = to take seriously
el tratamiento = treatment
lo que más me duele = what hurts me most
tener prisa = to be in a hurry
saludar = to greet, to say hello
y eso que = even though`,
    q: [
      'm|What drives Maribel mad?|*students looking at their phones while she explains|students arriving late|parents\' complaints',
      'm|What contradiction does Maribel point out?|*students say they have no time to read but spend hours on social media|they read but don\'t study|they study but forget',
      'm|What does Jorge hate?|*customers calling him by snapping their fingers or shouting|working at night|low tips',
      'm|What does Jorge like?|*regular customers remembering his name|tourists|working weekends',
      'm|What is "fundamental" for Lucía?|*that patients complete their treatment|that patients visit more|that nurses earn more',
      'm|What makes Lucía sad?|*the loneliness of many elderly people|her salary|long shifts',
      'm|What bothers Óscar?|*everyone is in such a hurry|young people dress badly|the market is closed',
      'tf|Según Óscar, ahora los vecinos se conocen más que antes.|F',
      'm|What has Óscar\'s grandson not done yet?|*taught him how to use his phone|visited him|called him',
      'm|How many times has Óscar asked him (exaggerating)?|*a hundred|two|ten'
    ]
  },
  listening: {
    title: 'Una noticia inesperada',
    intro: 'Carmen calls her friend Begoña with some news.',
    script: `Begoña: ¿Sí? ¡Carmen! ¡Qué alegría que me llames! Hace semanas que no hablamos. | Yes? Carmen! How lovely that you're calling me! We haven't spoken for weeks.
Carmen: Ya, lo siento. He estado muy liada. Oye, tengo que contarte algo. Me han ofrecido un trabajo en Canadá. | I know, sorry. I've been really busy. Listen, I have to tell you something. I've been offered a job in Canada.
Begoña: ¿En Canadá? ¡No me digas! ¡Enhorabuena! Me alegro muchísimo de que te hayan elegido a ti. | In Canada? No way! Congratulations! I'm so glad they chose you.
Carmen: Gracias. Pero estoy hecha un lío. Es una oportunidad increíble, pero me da miedo que sea un error. | Thanks. But I'm all confused. It's an incredible opportunity, but I'm scared it might be a mistake.
Begoña: Es normal que tengas miedo. Es un cambio enorme. ¿Qué dice Jaime? | It's normal that you're scared. It's a huge change. What does Jaime say?
Carmen: Ese es el problema. A él no le hace ninguna gracia que me vaya. Le preocupa que nuestra relación no funcione a distancia. | That's the problem. He's not at all happy about me going. He's worried that our relationship won't work long distance.
Begoña: Bueno, es lógico que esté preocupado. ¿Y no puede ir contigo? | Well, it's logical that he's worried. And can't he go with you?
Carmen: Dice que no, que su trabajo está aquí. Me da mucha pena que lo vea así. | He says no, that his job is here. It makes me really sad that he sees it like that.
Begoña: Mira, Carmen, yo creo que es importante que hables con él con calma. Y es fundamental que tú decidas lo que quieres tú, no lo que quieren los demás. | Look, Carmen, I think it's important that you talk to him calmly. And it's essential that you decide what you want, not what others want.
Carmen: Tienes razón. Es verdad que siempre pienso primero en los demás. | You're right. It's true that I always think of others first.
Begoña: Y una cosa más: si te vas, ¡espero que me invites a visitarte! | And one more thing: if you go, I hope you'll invite me to visit you!
Carmen: ¡Claro que sí! Me encanta que siempre sepas animarme. | Of course! I love that you always know how to cheer me up.`,
    q: [
      'm|What is Carmen\'s news?|*she has been offered a job in Canada|she is getting married|she has lost her job',
      'm|How does Begoña react?|*she congratulates her and is very happy|she is angry|she is sad',
      'm|What is Carmen afraid of?|*that it might be a mistake|flying|the cold',
      'm|Who is Jaime?|*Carmen\'s partner|Carmen\'s boss|Begoña\'s brother',
      'm|What worries Jaime?|*that their relationship won\'t work long distance|the money|the language',
      'm|Why can\'t Jaime go?|*his job is here|he doesn\'t like Canada|he is ill',
      'm|What does Begoña say is essential?|*that Carmen decides what she wants|that Carmen stays|that Jaime goes',
      'tf|Carmen admite que siempre piensa primero en los demás.|T',
      'm|What does Begoña hope?|*that Carmen will invite her to visit|that Carmen stays|that Jaime changes his mind',
      'm|"Estoy hecha un lío" means…|*I\'m all confused|I\'m very busy|I\'m very happy'
    ]
  },
  production: {
    writing: `Answer the magazine question **«¿Qué te saca de quicio y qué te hace feliz?»** (**150–170 words**). Use:
- at least four feeling expressions with **que + subjunctive** (*me molesta que, me da rabia que, me encanta que…*)
- at least three value judgements (*es normal que, es una pena que, es importante que…*) and **one** with certainty + indicative (*es verdad que…*)
- one perfect subjunctive (*me alegro de que haya…*)
- one infinitive with the same subject`,
    words: '150–170',
    model: `A mí me saca de quicio que la gente hable por teléfono en voz alta en el tren. Es normal que tengan que hacer llamadas, pero es una falta de respeto que todo el vagón escuche sus conversaciones. También me da rabia que los conductores no paren en los pasos de peatones. Es importante que todos respetemos las normas.

Pero hay muchas cosas que me hacen feliz. Me encanta que mis amigos me sorprendan con planes improvisados. Me encanta cocinar para ellos los domingos, y me pone muy contenta que les guste lo que preparo. Es verdad que a veces trabajo demasiado, pero me alegro de que este año haya encontrado más tiempo para leer. Es una pena que no podamos hacer siempre lo que nos gusta, pero creo que es fundamental que disfrutemos de las cosas pequeñas.`,
    checklist: ['Feeling verb + *que* + subjunctive (different subject)', 'Infinitive when the subject is the same', '*es verdad / está claro que* + indicative', '*haya* + participle for recent past'],
    speaking: `Talk for two minutes about the things that annoy you at work or school, at home and in your city, and the things that make you happy. Then react aloud to these news headlines with a feeling or value judgement: *Suben los precios del alquiler. Un perro salva a un niño. Cierran la biblioteca de tu barrio. Tu mejor amigo se casa.*`
  }
});
