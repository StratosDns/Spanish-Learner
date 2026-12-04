SP.unit({
  id: 'b1u11',
  title: 'Dice que…: Reporting',
  time: '12 hours over one week',
  goals: [
    'Report statements in the present: *Dice que…, Comenta que…, Explica que…*',
    'Report questions: *Pregunta si…, Quiere saber dónde/cuándo/qué…*',
    'Report orders and requests: *Dice que + subjunctive, Te pide que…*',
    'Make all the necessary changes: pronouns, possessives, *aquí/allí*, *venir/ir*, *traer/llevar*',
    'Use a variety of reporting verbs (*explicar, contar, comentar, asegurar, proponer…*)'
  ],
  culture: {
    title: 'WhatsApp and voice messages',
    text: `In Spain and Latin America, **audios** (voice messages on WhatsApp) are extremely popular, sometimes several minutes long! A very common situation: someone listens to an audio and reports it to the people around them:

*—¿Qué dice Marta? —**Dice que** llega tarde, **que** hay mucho tráfico y **que** empecemos a cenar sin ella.*

Notice how *que* is repeated before each new piece of information, a typical feature of spoken Spanish. And in family groups (*el grupo de la familia*), messages are constantly forwarded: *Mamá **dice que** os pongáis abrigo, que va a hacer frío.*`
  },
  vocab: `
# Reporting verbs
decir (e>i) = to say, to tell
contar (o>ue) = to tell (a story, news)
explicar = to explain
comentar = to comment, to mention
contestar / responder = to answer
preguntar = to ask (a question)
pedir (e>i) = to ask for, to request
afirmar = to state, to claim
asegurar = to assure, to insist
añadir = to add
repetir (e>i) = to repeat
insistir en = to insist on
recordar (o>ue) = to remind
avisar = to warn, to let know
advertir (e>ie) = to warn
proponer = to propose, to suggest
sugerir (e>ie) = to suggest
recomendar (e>ie) = to recommend
aconsejar = to advise
ordenar = to order
prometer = to promise
negar (e>ie) = to deny
reconocer = to admit
quejarse de = to complain about
invitar a = to invite to
felicitar = to congratulate
saludar = to greet
dar las gracias = to thank
despedirse (e>i) = to say goodbye
# Communication
el mensaje = message
el audio / la nota de voz = voice message
el correo (electrónico) = email
la llamada = call
el recado = message (left for someone)
dejar un recado = to leave a message
el chisme / el cotilleo = gossip
cotillear = to gossip
el rumor = rumour
la noticia = piece of news
enterarse de = to find out about
reenviar = to forward
# Changes in reported speech
aquí → allí = here → there
este → ese / aquel = this → that
venir → ir = to come → to go
traer → llevar = to bring → to take
hoy → ese día = today → that day
mañana → al día siguiente = tomorrow → the next day
ahora → en ese momento = now → at that moment
# Others
el/la portavoz = spokesperson
la rueda de prensa = press conference
el comunicado = statement
la entrevista = interview
`,
  grammar: [
    {
      title: 'Reporting statements and questions (present)',
      explain: `
When the reporting verb is in the **present** (*dice, explica, pregunta*), the **tenses do not change**. But pronouns, possessives and other words change to the new point of view.

## Statements: dice que + same tense
| Direct speech | Reported speech |
|---|---|
| Ana: "**Estoy** cansada." | Ana dice **que está** cansada. |
| Ana: "**He perdido** **mi** móvil." | Ana dice que **ha perdido su** móvil. |
| Ana: "Mañana **iré** a **tu** casa." | Ana dice que mañana **vendrá** a **mi** casa. |
| Ana: "**Os** quiero mucho." | Ana dice que **nos** quiere mucho. |

## Yes/no questions: pregunta si…
>> "¿Vienes a la fiesta?" → Pregunta **si** vas a la fiesta. | He's asking if you're going to the party.

## Wh- questions: pregunta + question word (with accent)
>> "¿Dónde vives?" → Pregunta **dónde** vives. | He's asking where you live.
>> "¿Cuándo llega el tren?" → Quiere saber **cuándo** llega el tren. | She wants to know when the train arrives.
>> "¿Qué hora es?" → Pregunta **qué** hora es.

## Spoken Spanish: repeating "que"
>> Dice que no puede venir, que está enfermo y que lo siente mucho. | He says he can't come, he's ill and he's very sorry.
> In colloquial speech, people often start a report with just **que**: *—¿Qué dice? —**Que** no puede venir.*

## Typical changes
| | |
|---|---|
| yo → él/ella; mi → su; me → le/se | pronouns and possessives shift to the 3rd person |
| tú → yo; tu → mi; te → me | if the message was for you |
| venir ↔ ir; traer ↔ llevar | depending on where the speaker is |`,
      ex: [
        'f|Ana: "Estoy cansada." → Ana dice que {está} cansada.|',
        'f|Luis: "Tengo hambre." → Luis dice que {tiene} hambre.|',
        'f|Pedro: "He perdido mis llaves." → Pedro dice que ha perdido {sus} llaves.|',
        'f|Mamá: "Os quiero." → Mamá dice que {nos} quiere.|',
        'f|Carlos: "¿Vienes a cenar?" → Carlos pregunta {si} vas a cenar.|',
        'f|Elena: "¿Dónde vives?" → Elena pregunta {dónde} vives.|',
        'f|El jefe: "¿Cuándo terminas?" → El jefe quiere saber {cuándo} terminas.|',
        'f|Laura (to me): "Mañana iré a tu casa." → Laura dice que mañana {vendrá} a {mi} casa.|',
        'f|Juan: "Llegaré tarde." → Juan dice que {llegará} tarde.|',
        'm|María: "¿Tienes tiempo?" → María pregunta ___ tienes tiempo.|*si|que|qué',
        'm|Tomás: "¿Qué quieres?" → Tomás pregunta ___ quieres.|*qué|que|si',
        'm|Ana: "Mi hermano vive en Lima." → Ana dice que ___ hermano vive en Lima.|*su|mi|tu',
        'm|—¿Qué dice Pablo? —___ no puede venir. (colloquial)|*Que|Si|Qué',
        't|She says she is tired.|Dice que está cansada.',
        't|He is asking if you are coming. (tú)|Pregunta si vienes.|Pregunta si vas.',
        't|They want to know where we live.|Quieren saber dónde vivimos.',
        'c|Pregunta que si tienes coche.|Pregunta si tienes coche.',
        'c|Dice que su hermano está enfermo y que mi madre está con ella. (Juan: "Mi hermano está enfermo y mi madre está con él.")|Dice que su hermano está enfermo y que su madre está con él.'
      ]
    },
    {
      title: 'Reporting orders and requests: dice que + subjunctive',
      explain: `
When the original message is an **order, request, piece of advice or instruction** (often an imperative), the report uses **que + present subjunctive**.

| Direct speech (imperative) | Reported (present) |
|---|---|
| Mamá: "**Ponte** el abrigo." | Mamá dice **que te pongas** el abrigo. |
| Jefe: "**Venid** a mi despacho." | El jefe dice **que vayamos** a su despacho. |
| Médico: "**No fume**." | El médico dice **que no fume**. |
| Ana: "¿**Me ayudas**?" (request) | Ana **pide que** la **ayudes**. / Ana **te pide que** la ayudes. |

## Information vs order with "decir"
| | |
|---|---|
| Dice que **viene** a las ocho. | He says he's coming at eight. (information → indicative) |
| Dice que **vengas** a las ocho. | He says you should come at eight. (order → subjunctive) |

## Other reporting verbs for orders and advice
*pedir que, recomendar que, aconsejar que, sugerir que, proponer que, insistir en que, recordar que* + **subjunctive**.
>> Te recuerda que lleves el pasaporte. | She's reminding you to bring your passport.
>> El profesor insiste en que hablemos en español. | The teacher insists that we speak Spanish.
>> Propone que cenemos juntos. | He suggests we have dinner together.`,
      ex: [
        'f|Mamá: "Haz los deberes." → Mamá dice que {hagas} los deberes.|',
        'f|El médico: "Descanse." → El médico dice que {descanse}.|',
        'f|Profesor: "Abrid los libros." → El profesor dice que {abramos} los libros.|',
        'f|Ana: "No me llames tarde." → Ana dice que no la {llames} tarde.|',
        'f|Jefe: "Venid a las nueve." → El jefe dice que {vayamos} a las nueve.|',
        'f|Laura: "¿Me traes un café?" → Laura te pide que le {lleves} un café.|',
        'f|Papá: "Llamadme al llegar." → Papá dice que lo {llamemos} al llegar.|',
        'f|Elena: "Vengo a las ocho." → Elena dice que {viene} a las ocho.|(information)',
        'm|Pedro: "Cierra la ventana." → Pedro dice que…|*cierres la ventana.|cierras la ventana.|cierra la ventana.',
        'm|Pedro: "Cierro la ventana." → Pedro dice que…|*cierra la ventana.|cierre la ventana.|cierres la ventana.',
        'm|The guide: "No toquéis nada." → La guía dice que…|*no toquemos nada.|no tocamos nada.|no toquéis nada.',
        'm|Your friend asks you to help her: "Mi amiga ___ que la ayude."|*me pide|me pregunta|me dice si',
        't|My mother says I should wear a coat.|Mi madre dice que me ponga el abrigo.|Mi madre dice que me ponga un abrigo.|Mi madre dice que lleve abrigo.',
        't|The doctor says I should rest.|El médico dice que descanse.|La médica dice que descanse.',
        't|She is asking you to call her. (tú)|Te pide que la llames.',
        'c|El profesor dice que hablamos más alto. (Profesor: "¡Hablad más alto!")|El profesor dice que hablemos más alto.',
        'c|Mi jefe me pregunta que le envíe el informe.|Mi jefe me pide que le envíe el informe.'
      ]
    },
    {
      title: 'Reporting verbs and point-of-view changes',
      explain: `
## Choose a more precise verb than "decir"
| Verb | Use | Example |
|---|---|---|
| **explicar** | explanation | *Explica que el tren se ha retrasado por la nieve.* |
| **comentar** | casual remark | *Comenta que el restaurante es caro.* |
| **contar** | news, story | *Cuenta que se ha mudado a Roma.* |
| **asegurar / afirmar** | strong claim | *Asegura que no sabía nada.* |
| **reconocer / admitir** | admit | *Reconoce que se equivocó.* |
| **negar** + **que** + subj. | deny | *Niega que **sea** culpable.* |
| **prometer** | promise | *Promete que no volverá a pasar.* |
| **avisar / advertir** | warn | *Avisa que llegará tarde.* |
| **quejarse de que** | complain | *Se queja de que hay mucho ruido.* |
| **añadir** | add | *Añade que está muy contento.* |

!> **negar que** takes the subjunctive: *Niega que **haya** robado el dinero.*

## Speech acts that don't need "que"
Sometimes we just name the act:
>> Te manda saludos / besos / recuerdos. | He sends you his regards / love.
>> Me ha dado las gracias por la cena. | She thanked me for the dinner.
>> Os felicita por la boda. | He congratulates you on the wedding.
>> Se ha despedido de todos. | She said goodbye to everybody.

## Place and movement
If the speaker is somewhere else, *aquí/venir/traer* may change to *allí/ir/llevar*:
>> Marta (en Roma): "Aquí hace mucho calor. Ven a verme." → Marta dice que **allí** hace mucho calor y que **vayas** a verla.`,
      ex: [
        'f|Juan {reconoce} que se equivocó.|(admits)',
        'f|El ministro {niega} que haya problemas.|(denies)',
        'f|El acusado niega que {sea} culpable. (ser)|',
        'f|Tu madre te {manda} besos.|(sends you love)',
        'f|Los vecinos se {quejan} de que hay mucho ruido.|(complain)',
        'f|Marta (en Roma): "Aquí llueve." → Marta dice que {allí} llueve.|',
        'f|Marta (en Roma): "Ven a verme." → Marta dice que {vayas} a verla.|',
        'f|Él {promete} que no volverá a pasar.|(promises)',
        'm|To report a promise:|*Promete que llegará a tiempo.|Pregunta que llegará a tiempo.|Pide si llegará a tiempo.',
        'm|"He denies that it\'s true."|*Niega que sea verdad.|Niega que es verdad seguro.|Niega si es verdad.',
        'm|"She sends you her regards."|*Te manda saludos.|Te dice que saludos.|Te pide saludos.',
        'm|"He admits he made a mistake."|*Reconoce que se equivocó.|Reconoce que se equivoque.|Reconoce si se equivocó.',
        't|She explains that the train is late.|Explica que el tren llega tarde.|Explica que el tren se ha retrasado.|Explica que el tren viene con retraso.',
        't|He denies that he knows her.|Niega que la conozca.',
        't|My father sends you his regards. (tú)|Mi padre te manda saludos.|Mi padre te manda recuerdos.',
        'c|Niega que es el ladrón.|Niega que sea el ladrón.'
      ]
    }
  ],
  reading: {
    title: 'El grupo de WhatsApp de la familia',
    intro: 'Pablo, who lives in Berlin, doesn\'t read the family WhatsApp group. His sister Lucía calls him to summarise the messages.',
    text: `—Pablo, ¿has leído el grupo de la familia? —No, tengo como trescientos mensajes sin leer. ¿Pasa algo? —A ver, te resumo, que si no, no te enteras de nada.

—Primero, la abuela. Dice que está muy bien de salud, que el médico le ha dicho que tiene la tensión perfecta y que te manda muchos besos. Pregunta cuándo vas a venir a verla, porque dice que hace un año que no te ve. Ah, y quiere saber si todavía tienes novia o si "ya la has dejado como a todas". Palabras textuales.

—¡Qué graciosa! ¿Y mamá?

—Mamá dice que el veinte de diciembre es la cena de Navidad en su casa y que tenemos que estar todos. Insiste en que llegues el día antes, porque necesita que la ayudes a cocinar. También te recuerda que traigas el turrón de chocolate que tanto le gusta, el de la tienda de Berlín.

—Vale, vale. ¿Algo más?

—Sí. El tío Paco cuenta que se ha comprado una moto y que ha tenido un pequeño accidente, pero asegura que no le ha pasado nada grave. La tía Carmen se queja de que nadie contesta sus mensajes. Y papá propone que este año hagamos el amigo invisible, para que no gastemos tanto dinero en regalos.

—Me parece bien. Oye, ¿y tú no dices nada?

—Yo digo que leas el grupo de vez en cuando, ¡que no soy tu secretaria!`,
    gloss: `
resumir = to summarise
enterarse = to find out, to know what's going on
la tensión = blood pressure
palabras textuales = word for word
el turrón = nougat (Christmas sweet)
el amigo invisible = Secret Santa
gastar = to spend
la secretaria = secretary`,
    q: [
      'm|Why doesn\'t Pablo know the family news?|*he has about 300 unread messages|he left the group|his phone is broken',
      'm|What did the doctor tell the grandmother?|*her blood pressure is perfect|she must rest|she should travel',
      'm|What does the grandmother want to know?|*when Pablo will visit and if he still has a girlfriend|where he lives|if he is working',
      'm|When is the Christmas dinner?|*20 December|24 December|25 December',
      'm|Why must Pablo arrive the day before?|*his mother needs help cooking|to buy presents|to pick up his grandmother',
      'm|What must Pablo bring?|*chocolate turrón from a Berlin shop|wine|presents for everyone',
      'm|What happened to Uncle Paco?|*he bought a motorbike and had a minor accident|he moved house|he got married',
      'm|What does Aunt Carmen complain about?|*nobody answers her messages|the food|the noise',
      'm|What does Dad propose?|*doing Secret Santa to spend less|not giving presents|eating out',
      'tf|Lucía le pide a Pablo que lea el grupo de vez en cuando.|T'
    ]
  },
  listening: {
    title: 'Un mensaje de voz',
    intro: 'Javi listens to a voice message from his friend Bea and reports it to his flatmate Óscar.',
    script: `Bea (audio): Hola, Javi, soy Bea. Oye, que el sábado hago una fiesta en mi casa nueva para celebrar la mudanza. ¿Venís Óscar y tú? Empieza a las nueve. Traed algo de beber, que yo pongo la comida. Ah, y no traigáis a Toby, que mi compañera tiene alergia a los perros. ¡Un beso! | Hi Javi, it's Bea. Listen, on Saturday I'm having a party at my new place to celebrate the move. Are you and Óscar coming? It starts at nine. Bring something to drink, I'll do the food. Oh, and don't bring Toby, my flatmate is allergic to dogs. Love!
Óscar: ¿Quién era? | Who was that?
Javi: Bea. Dice que el sábado hace una fiesta en su casa nueva para celebrar la mudanza. | Bea. She says she's having a party at her new place on Saturday to celebrate the move.
Óscar: ¡Genial! ¿Y a qué hora? | Great! And what time?
Javi: Dice que empieza a las nueve. Y pregunta si vamos los dos. | She says it starts at nine. And she's asking if we're both going.
Óscar: Claro que sí. ¿Hay que llevar algo? | Of course. Do we have to bring anything?
Javi: Sí, dice que llevemos algo de beber, que ella pone la comida. | Yes, she says we should bring something to drink, she'll provide the food.
Óscar: Vale. ¿Y Toby puede venir? Le encantan las fiestas. | OK. And can Toby come? He loves parties.
Javi: No, dice que no lo llevemos porque su compañera tiene alergia a los perros. | No, she says not to take him because her flatmate is allergic to dogs.
Óscar: Pobre Toby. Bueno, contéstale que vamos y pregúntale si quiere que llevemos también hielo. | Poor Toby. Well, answer her that we're coming and ask her if she wants us to take ice too.
Javi: Vale. (grabando) Hola, Bea. Óscar dice que vamos los dos, que muchas gracias por la invitación y pregunta si quieres que llevemos hielo. Toby se queda en casa, pero dice que te manda un lametón. | OK. (recording) Hi Bea. Óscar says we're both coming, thank you very much for the invitation, and he's asking if you want us to bring ice. Toby is staying at home, but he says he sends you a lick.`,
    q: [
      'm|Why is Bea having a party?|*to celebrate moving to a new place|it\'s her birthday|it\'s Christmas',
      'm|When is the party?|*Saturday at nine|Friday at nine|Saturday at seven',
      'm|What does Bea ask them to bring?|*something to drink|food|music',
      'm|Who is Toby?|*Javi and Óscar\'s dog|Bea\'s flatmate|a friend',
      'm|Why can\'t Toby go?|*Bea\'s flatmate is allergic to dogs|Bea doesn\'t like dogs|the flat is too small',
      'm|How does Javi report "Traed algo de beber"?|*Dice que llevemos algo de beber.|Dice que traemos algo de beber.|Pregunta si traemos algo de beber.',
      'm|What does Óscar want to offer?|*to bring ice|to bring food|to help clean',
      'tf|Javi y Óscar van a ir a la fiesta.|T',
      'm|What does Javi jokingly say Toby sends?|*a lick|a kiss|a present'
    ]
  },
  production: {
    writing: `You are the family "secretary". Summarise a family or friends' group chat for someone who hasn't read it (**170–190 words**), as in the reading. Report at least:
- four statements (*dice que…, cuenta que…, explica que…*)
- two questions (*pregunta si…, quiere saber cuándo…*)
- three orders or requests (*dice que + subjunctive, te pide que…, insiste en que…*)
- three different "speech acts" (*te manda saludos, se queja de que…, niega que…*)
Make all the necessary changes of person, possessive and place.`,
    words: '170–190',
    model: `Mira, te resumo lo que ha pasado en el grupo de clase esta semana.

Primero, la profesora dice que el examen final es el 15 de junio y que tenemos que repasar las unidades 9 a 12. Insiste en que hagamos todos los ejercicios del libro y nos recuerda que llevemos el diccionario. También pregunta si alguien puede traer un altavoz para la fiesta de fin de curso.

Después, Marco cuenta que ha encontrado trabajo en un restaurante italiano y que por eso a veces llegará tarde a clase. Pide que no le guardemos sitio. Yuki explica que se va a Japón en julio y quiere saber si alguien quiere comprar su bicicleta. Dice que la vende por cincuenta euros y que está casi nueva.

Por último, Sam se queja de que nadie le contesta cuando propone salir los viernes, pero Ana niega que sea verdad. ¡Ah! Y todos te mandan saludos y preguntan cuándo vuelves. Dicen que te echan de menos y que vengas a la fiesta.`,
    checklist: ['Information → indicative, orders/requests → subjunctive', '*preguntar si / qué / dónde…* (no *que* before *si*)', 'Pronouns and possessives changed', 'Precise reporting verbs, not only *decir*'],
    speaking: `Listen to (or invent) three voice messages and report each one aloud to a "flatmate". Then play telephone: read a short news item aloud, then retell it from memory using *dice que, explica que, según…*`
  }
});
