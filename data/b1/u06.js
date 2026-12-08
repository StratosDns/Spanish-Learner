SP.unit({
  id: 'b1u06',
  title: '¿Qué harías? Hypotheses and politeness',
  time: '12 hours over one week',
  goals: [
    'Master all uses of the **conditional**: hypotheses, advice, politeness, wishes',
    'Express **probability in the past** with the conditional (*serían las diez* = it was probably ten)',
    'Talk about imaginary situations (*¿Qué harías si…?* preview of B2)',
    'Use the conditional to report the future from the past (*dijo que vendría*)',
    'Make very polite requests and suggestions in formal contexts'
  ],
  culture: {
    title: 'Politeness Spanish style: usted, tú and indirectness',
    text: `Spanish politeness works differently from English. In Spain, direct imperatives with a friendly tone are often perfectly polite: *Ponme un café.* English speakers sometimes find this abrupt, while Spaniards sometimes find English "would you mind possibly…" excessive.

But in formal situations (with a boss you don't know well, customer service, official letters) Spanish uses the **conditional** and **usted**: *¿Podría indicarme…? Le agradecería que… Me gustaría saber si…*

In much of **Latin America**, especially Colombia, Mexico and Central America, speakers are generally more indirect and formal than in Spain, and *usted* is used much more, even between friends or family in some regions (for example in parts of Colombia).`
  },
  vocab: `
# Hypotheses & imagination
la hipótesis = hypothesis
imaginar = to imagine
suponer = to suppose
en tu lugar = in your place
en ese caso = in that case
de lo contrario = otherwise
en cualquier caso = in any case
la lotería = lottery
tocar la lotería = to win the lottery
el millonario / la millonaria = millionaire
invertir (e>ie) = to invest
donar = to donate
la isla desierta = desert island
la máquina del tiempo = time machine
volverse invisible = to become invisible
tener superpoderes = to have superpowers
cambiar el mundo = to change the world
ser presidente/a = to be president
dejar el trabajo = to quit one's job
dar la vuelta al mundo = to travel around the world
# Politeness
la cortesía = politeness
educado/a = polite
maleducado/a = rude
agradecer = to thank, to be grateful for
le agradecería que = I would be grateful if
¿le importaría…? = would you mind…?
¿sería tan amable de…? = would you be so kind as to…?
disculpe = excuse me (formal)
perdone la molestia = sorry to bother you
con mucho gusto = with pleasure
indicar = to show, to indicate
facilitar = to provide
solicitar = to request, to apply for
la información = information
el formulario = form
la reclamación = complaint, claim
atender (e>ie) = to attend to, to serve
el servicio de atención al cliente = customer service
# Probability in the past
tal vez = perhaps
seguramente = probably
estaría = would be / was probably
tendría = would have / probably had
serían las… = it was probably… (time)
# Moral dilemmas
el dilema = dilemma
la decisión = decision
decidir = to decide
elegir (e>i) = to choose
mentir (e>ie) = to lie
devolver (o>ue) = to give back
denunciar = to report (to police)
la cartera perdida = lost wallet
honrado/a = honest
la conciencia = conscience
`,
  grammar: [
    {
      title: 'Uses of the conditional: review and expansion',
      explain: `
You learnt the form of the conditional in A2 (*hablaría, tendría, haría…*). Here are all its uses.

| Use | Example |
|---|---|
| **1. Hypothesis** (imaginary situation) | *Con más dinero, viajaría más.* — With more money, I'd travel more. |
| **2. Advice** | *Deberías descansar. Yo que tú, se lo diría.* |
| **3. Politeness** | *¿Podría ayudarme? Me gustaría hablar con el director.* |
| **4. Wishes** | *¡Me encantaría vivir en Roma!* |
| **5. Probability in the past** | *Serían las tres cuando llegó.* — It must have been about three when he arrived. |
| **6. Future in the past** (reported speech) | *Dijo que vendría.* — He said he would come. |

## Hypothesis without "si"
Before learning full *si* conditionals (B2), you can make hypotheses with:
>> Yo, en tu lugar, aceptaría el trabajo. | If I were you, I'd accept the job.
>> Con un millón de euros, me compraría una casa en la playa. | With a million euros, I'd buy a house on the beach.
>> Sin internet, no podría trabajar. | Without the internet, I couldn't work.
>> De ser posible, preferiría el lunes. | If possible, I'd prefer Monday.

## ¿Qué harías…? (preview)
>> ¿Qué harías con un millón de euros? —Lo primero, dejaría el trabajo. | What would you do with a million euros? First, I'd quit my job.
>> ¿Qué harías en una isla desierta? | What would you do on a desert island?
> The full structure *Si tuviera un millón, dejaría el trabajo* uses the imperfect subjunctive (B2 Unit 1–2). For now, recognise it.`,
      ex: [
        'f|Con más tiempo, {aprendería} a tocar el piano. (aprender, yo)|',
        'f|Yo, en tu lugar, no {diría} nada. (decir)|',
        'f|Sin mi móvil no {podría} vivir. (poder, yo)|',
        'f|Me {encantaría} visitar Machu Picchu. (encantar)|',
        'f|Con un millón de euros, {daríamos} la vuelta al mundo. (dar, nosotros)|',
        'f|¿Qué {harías} en una isla desierta? (hacer, tú)|',
        'f|Yo que tú, {saldría} antes para evitar el tráfico. (salir)|',
        'f|Me dijo que {vendría} a las ocho. (venir, él)|',
        'f|Prometieron que nos {llamarían}. (llamar, ellos)|',
        'f|¿{Tendrías} tiempo para ayudarme mañana? (tener, tú)|',
        'm|"He said he would come."|*Dijo que vendría.|Dijo que vendrá ayer.|Dijo que venía mañana seguro.',
        'm|"In your place, I would accept."|*En tu lugar, aceptaría.|En tu lugar, acepto.|En tu lugar, aceptara.',
        'm|"I would love to…"|*Me encantaría…|Me encantara…|Me encantaré…',
        'm|Which sentence expresses a hypothesis?|*Con más dinero, viajaría más.|Ayer viajé mucho.|Mañana viajaré.',
        't|What would you do with a million euros? (tú)|¿Qué harías con un millón de euros?',
        't|Without you, I couldn\'t do it. (tú)|Sin ti, no podría hacerlo.|Sin ti no podría hacerlo.|Sin ti no lo podría hacer.',
        't|She said she would call.|Dijo que llamaría.|Ella dijo que llamaría.',
        'c|Con más dinero, compraré una casa más grande.|Con más dinero, compraría una casa más grande.',
        'c|Me dijo que llegará tarde ayer.|Me dijo que llegaría tarde.|Me dijo ayer que llegaría tarde.|Ayer me dijo que llegaría tarde.'
      ]
    },
    {
      title: 'Probability: future and conditional of conjecture',
      explain: `
Spanish uses the **future** and the **conditional** to make **guesses** (conjectures) without saying "probably".

| Time of the guess | Tense | Example | Meaning |
|---|---|---|---|
| about the **present** | **futuro** | *¿Dónde está Ana? —**Estará** en casa.* | She's probably at home. |
| about the **recent past** (perfect) | **futuro perfecto** | ***Habrá salido**.* | She has probably gone out. (Unit 7) |
| about the **past** | **condicional** | *¿Por qué no vino ayer? —**Estaría** enferma.* | She was probably ill. |

>> —¿Qué hora es? —No sé, serán las cinco. | What time is it? I don't know, it must be about five.
>> —¿Qué hora era cuando llegaste? —Serían las tres. | What time was it when you got home? It must have been about three.
>> —¿Cuántos años tiene su novio? —Tendrá unos treinta. | How old is her boyfriend? He's probably about thirty.
>> Cuando la conocí, tendría unos veinte años. | When I met her, she must have been about twenty.
>> ¿Quién llamaría tan tarde? | Who could have called so late?

## In questions: wondering
>> ¿Dónde estará mi móvil? | Where can my phone be?
>> ¿Qué querría decir con eso? | What could he have meant by that?

> Compare: *Está en casa* (I know) vs *Estará en casa* (I suppose) vs *Estaba en casa* (I know, past) vs *Estaría en casa* (I suppose, past).`,
      ex: [
        'f|—¿Dónde está Luis? —No sé, {estará} en el gimnasio. (present guess)|',
        'f|—¿Qué hora es? —{Serán} las seis. (present guess)|',
        'f|—¿Por qué no vino ayer? —{Estaría} cansado. (past guess)|',
        'f|—¿Qué hora era? —{Serían} las doce. (past guess)|',
        'f|Cuando se casó, {tendría} unos veinticinco años. (past guess)|',
        'f|—¿Cuántos años tiene el profesor? —{Tendrá} unos cuarenta. (present guess)|',
        'f|¿Dónde {estarán} mis llaves? (wondering, present)|',
        'f|¿Quién {llamaría} anoche a las tres? (wondering, past)|',
        'm|"She\'s probably at work." (now)|*Estará en el trabajo.|Estaría en el trabajo.|Estuvo en el trabajo.',
        'm|"It was probably midnight."|*Sería medianoche.|Será medianoche.|Era medianoche seguro.',
        'm|"I wonder where Pedro is."|*¿Dónde estará Pedro?|¿Dónde estaría Pedro ahora?|¿Dónde está Pedro seguro?',
        'm|"He must have been about 18 then."|*Tendría unos dieciocho años.|Tendrá unos dieciocho años entonces.|Tenía seguro dieciocho años.',
        't|It must be about ten. (now)|Serán las diez.',
        't|She was probably tired. (yesterday)|Estaría cansada.',
        't|Where can my glasses be?|¿Dónde estarán mis gafas?',
        'c|—¿Por qué no contestó ayer? —Estará dormido.|Estaría dormido.'
      ]
    },
    {
      title: 'Formal politeness: requests, complaints and suggestions',
      explain: `
## Graded requests (from casual to very formal)
| | |
|---|---|
| ¿Me pasas la sal? | casual |
| ¿Puedes pasarme la sal? | neutral |
| ¿Podrías pasarme la sal? | polite |
| ¿Te importaría pasarme la sal? | very polite |
| ¿Sería usted tan amable de…? | very formal |
| Le agradecería que me + **subj.** | formal writing |

>> ¿Podría indicarme dónde está la salida? | Could you tell me where the exit is?
>> ¿Le importaría hablar un poco más bajo? | Would you mind speaking a bit more quietly?
>> Le agradecería que me enviara la información. | I'd be grateful if you sent me the information. (*enviara* = imperfect subjunctive, B2)
>> Me gustaría saber si tienen habitaciones libres. | I'd like to know if you have any rooms available.
>> Querría / Quería hacer una reclamación. | I'd like to make a complaint.

## Softened suggestions
>> ¿No sería mejor salir más temprano? | Wouldn't it be better to leave earlier?
>> Podríamos ir al cine, ¿no? | We could go to the cinema, couldn't we?
>> Convendría revisar el contrato. | It would be advisable to review the contract.

## Polite answers
>> Con mucho gusto. / Por supuesto. / Faltaría más. | With pleasure. / Of course. / Of course, it's no trouble.
>> Lo siento, pero me temo que no va a ser posible. | I'm sorry, but I'm afraid that won't be possible.`,
      ex: [
        'm|Most polite:|*¿Le importaría cerrar la ventana?|¡Cierra la ventana!|¿Cierras la ventana?',
        'm|Formal email: "I would like to know…"|*Me gustaría saber…|Quiero saber ya…|Dime…',
        'm|Polite suggestion:|*¿No sería mejor esperar?|Espera.|Tienes que esperar.',
        'm|Polite answer to a request:|*Con mucho gusto.|Vale, tío.|¿Y qué?',
        'm|"I\'m afraid it won\'t be possible."|*Me temo que no va a ser posible.|Tengo miedo que no es posible.|Temo no posible.',
        'f|¿{Podría} indicarme dónde está el baño? (poder, usted)|',
        'f|¿Le {importaría} esperar un momento? (importar)|',
        'f|Me {gustaría} hacer una reclamación. (gustar)|',
        'f|¿Sería tan {amable} de ayudarme?|(Would you be so kind…?)',
        'f|{Podríamos} cenar fuera esta noche, ¿no? (poder, nosotros)|',
        'f|{Convendría} llegar con tiempo. (convenir)|',
        't|Could you help me? (usted)|¿Podría ayudarme?|¿Me podría ayudar?',
        't|Would you mind waiting? (usted)|¿Le importaría esperar?',
        't|I would like to speak with the manager.|Me gustaría hablar con el director.|Me gustaría hablar con el gerente.|Quería hablar con el director.|Querría hablar con el director.',
        'c|¿Puede usted me ayudar, por favor?|¿Puede usted ayudarme, por favor?|¿Podría ayudarme, por favor?'
      ]
    }
  ],
  reading: {
    title: '¿Qué harías tú? Cinco dilemas morales',
    intro: 'A magazine quiz. Readers answered five moral dilemmas. Read the dilemmas and some of the answers.',
    text: `DILEMA 1. Encuentras en la calle una cartera con 500 euros y el carné de identidad de su dueño. Nadie te ha visto. ¿Qué harías?
"Yo la llevaría a la policía con todo el dinero. Imagínate que es el sueldo de una persona que lo necesita", responde Ana, 34 años. "Yo buscaría al dueño en las redes sociales. Seguramente me daría una recompensa", dice Marcos, 22.

DILEMA 2. Tu mejor amiga te pregunta qué opinas de su nuevo novio. A ti te parece antipático y aburrido. ¿Se lo dirías?
"Le diría la verdad, pero con mucho tacto", opina Lucía, 41. "Yo no le diría nada. Si es feliz, ¿para qué? Además, a lo mejor él es tímido y simplemente no lo conozco bien", responde Javier, 29.

DILEMA 3. Te ofrecen el trabajo de tus sueños en otro país, pero tus padres son mayores y te necesitan. ¿Lo aceptarías?
"Lo aceptaría por un tiempo limitado y volvería a casa a menudo. Mis padres querrían que yo fuera feliz", piensa Carmen, 37.

DILEMA 4. En un examen muy importante, ves que tu compañero está copiando. ¿Qué harías?
"No haría nada. No soy policía", dice Pablo, 19. "Yo hablaría con él después, en privado. Denunciarlo me parecería demasiado", añade Sara, 20.

DILEMA 5. Un genio te concede un deseo, pero solo uno, y no puede ser para ti. ¿Qué pedirías?
"Pediría que no hubiera más guerras", dice la mayoría de los lectores. Pero Jorge, 8 años, tiene otra idea: "Yo pediría que mi perro pudiera hablar. Así le preguntaría qué piensa de nosotros".`,
    gloss: `
el dueño = owner
la recompensa = reward
con tacto = tactfully
¿para qué? = what's the point?
limitado/a = limited
querrían que yo fuera feliz = would want me to be happy (imperf. subj.)
copiar = to cheat (in an exam)
en privado = privately
añadir = to add
el genio = genie
conceder = to grant
que no hubiera = that there were no (imperf. subj.)
la guerra = war
que pudiera = that it could (imperf. subj.)`,
    q: [
      'm|What would Ana do with the wallet?|*take it to the police with all the money|keep the money|look for the owner online',
      'm|Why would Marcos look for the owner on social media?|*he would probably get a reward|it\'s faster|he doesn\'t trust the police',
      'm|What would Lucía tell her friend?|*the truth, but tactfully|nothing|that the boyfriend is perfect',
      'm|Why wouldn\'t Javier say anything?|*if she is happy, there\'s no point|he is afraid|he likes the boyfriend',
      'm|What would Carmen do with the dream job?|*accept it for a limited time and visit home often|reject it|take her parents with her',
      'm|What would Sara do if she saw a classmate cheating?|*talk to him privately afterwards|tell the teacher|copy too',
      'tf|Pablo denunciaría al compañero.|F',
      'm|What did most readers wish for?|*no more wars|money for their family|to be famous',
      'm|What would Jorge wish for?|*that his dog could talk|more toys|to fly',
      'm|Why does Jorge want that?|*to ask the dog what it thinks of them|to have fun|to teach it tricks'
    ]
  },
  listening: {
    title: 'Una reclamación por teléfono',
    intro: 'Mrs Delgado calls her internet provider\'s customer service.',
    script: `Operador: Buenas tardes, le atiende Raúl. ¿En qué puedo ayudarle? | Good afternoon, this is Raúl. How can I help you?
Sra. Delgado: Buenas tardes. Llamo porque llevo una semana sin internet y me gustaría saber cuándo lo van a solucionar. | Good afternoon. I'm calling because I've been without internet for a week and I'd like to know when you're going to fix it.
Operador: Lo siento mucho. ¿Sería tan amable de darme su número de cliente? | I'm very sorry. Would you be so kind as to give me your customer number?
Sra. Delgado: Sí, es el cuatro, siete, ocho, dos, nueve. | Yes, it's 4-7-8-2-9.
Operador: Gracias. Veo que hay una avería en su zona. Los técnicos están trabajando en ello. | Thank you. I can see there's a fault in your area. The technicians are working on it.
Sra. Delgado: Eso me dijeron el lunes. Me prometieron que estaría solucionado en veinticuatro horas. | That's what they told me on Monday. They promised me it would be fixed in twenty-four hours.
Operador: Tiene toda la razón. Seguramente habría un problema con el material. Le pido disculpas. | You're absolutely right. There was probably a problem with the equipment. I apologise.
Sra. Delgado: Mire, yo trabajo desde casa. Sin internet no puedo trabajar. ¿Me podría decir una fecha concreta? | Look, I work from home. Without internet I can't work. Could you give me a specific date?
Operador: Me temo que no puedo darle una fecha exacta, pero podría enviarle un técnico mañana por la mañana para revisarlo. | I'm afraid I can't give you an exact date, but I could send you a technician tomorrow morning to check it.
Sra. Delgado: Muy bien. Y otra cosa: me gustaría que me descontaran esta semana de la factura. | Very well. And another thing: I'd like you to deduct this week from my bill.
Operador: Por supuesto. Le aplicaré un descuento del cincuenta por ciento en la próxima factura. ¿Le parece bien? | Of course. I'll apply a fifty percent discount on your next bill. Is that all right?
Sra. Delgado: Me parece justo. Muchas gracias por su ayuda. | That seems fair. Thank you very much for your help.
Operador: A usted. Que tenga un buen día. | Thank you. Have a nice day.`,
    q: [
      'm|How long has Mrs Delgado been without internet?|*a week|a day|a month',
      'm|What does the operator ask for first?|*her customer number|her address|her name',
      'm|What is the cause of the problem?|*a fault in her area|an unpaid bill|her router',
      'm|What had they promised her on Monday?|*it would be fixed in 24 hours|a new router|a discount',
      'm|What does the operator guess happened?|*there was probably a problem with the equipment|the technicians forgot|she gave the wrong address',
      'm|Why is internet so important for her?|*she works from home|she studies online|her children need it',
      'm|What does the operator offer?|*a technician tomorrow morning|a new contract|a refund today',
      'm|What compensation does she get?|*a 50% discount on the next bill|a free month|nothing',
      'tf|La señora Delgado se queda insatisfecha.|F'
    ]
  },
  production: {
    writing: `Choose **one** (**170–190 words**):
- **A.** Answer the five dilemmas of the reading with your own opinions, using the conditional and giving reasons.
- **B.** Write a formal email of complaint to a company (hotel, airline, shop): explain what happened, what they had promised, and what you would like them to do. Use at least six conditionals, including *me gustaría, le agradecería, podría, debería*, and one probability in the past (*sería, habría…*).`,
    words: '170–190',
    model: `Estimados señores:

Me pongo en contacto con ustedes para presentar una reclamación sobre mi estancia en su hotel del 3 al 7 de mayo.

Cuando hice la reserva, me prometieron que la habitación tendría vistas al mar y que el desayuno estaría incluido. Sin embargo, al llegar, me dieron una habitación interior junto al ascensor, muy ruidosa. Además, el primer día me cobraron el desayuno. El recepcionista me explicó que habría un error en el sistema, pero no me ofreció ninguna solución.

Entiendo que en temporada alta habría mucho trabajo, pero creo que un hotel de cuatro estrellas debería ofrecer el servicio que promete. En mi opinión, ustedes deberían revisar su sistema de reservas.

Por todo ello, me gustaría recibir la devolución de los desayunos cobrados y le agradecería que me ofrecieran un descuento en una próxima estancia. ¿Podrían responderme antes del final de mes?

Quedo a la espera de su respuesta.

Atentamente,
Elena Martín`,
    checklist: ['Conditional for politeness (*me gustaría, podrían*)', 'Future in the past (*prometieron que tendría*)', 'Probability in the past (*habría un error*)', 'Formal greetings and closing'],
    speaking: `Answer aloud, giving reasons: *¿Qué harías con un millón de euros? ¿Qué harías si fueras invisible un día? ¿A quién invitarías a cenar (vivo o muerto)? ¿Qué cambiarías de tu ciudad?* Then role-play a phone complaint (both roles), using the most polite forms you know.`
  }
});
