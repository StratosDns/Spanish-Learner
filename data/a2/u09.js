SP.unit({
  id: 'a2u09',
  title: 'El futuro: Plans and predictions',
  time: '10 hours over one week',
  goals: [
    'Form the **futuro simple** (*hablaré, comeré, viviré*) and its 12 irregular verbs',
    'Make predictions and promises',
    'Express real conditions: **si** + present, future/imperative',
    'Choose between the present, *ir a* + infinitive and the future',
    'Talk about the world of the future: technology, cities, work'
  ],
  culture: {
    title: 'New Year\'s Eve: las doce uvas',
    text: `On **Nochevieja** (31 December), Spaniards eat **twelve grapes**, one on each stroke of midnight, for twelve months of good luck. Millions watch the clock of the *Puerta del Sol* in Madrid on TV. It is harder than it sounds: you have about three seconds per grape!

Other New Year traditions in the Spanish-speaking world:
- **Mexico and Colombia**: walking around the block with an empty suitcase to have a year full of travel.
- **Ecuador**: burning *años viejos* (life-size dolls representing the old year).
- Many people wear **red underwear** (*ropa interior roja*) for love, or **yellow** in Latin America for money.

And of course, New Year's resolutions: *Este año **dejaré** de fumar, **haré** deporte y **aprenderé** español.*`
  },
  vocab: `
# Future time expressions
mañana = tomorrow
pasado mañana = the day after tomorrow
dentro de dos días = in two days' time
dentro de un año = in a year's time
la semana que viene = next week
el mes que viene = next month
el año que viene = next year
el próximo verano = next summer
en el futuro = in the future
algún día = some day
pronto = soon
dentro de poco = soon, shortly
en 2050 = in 2050
a largo plazo = in the long term
# Predictions & certainty
seguro que… = I'm sure that…
seguramente = most likely
probablemente = probably
quizás / tal vez = perhaps, maybe
es posible = it's possible
creo que… = I think that…
estoy seguro/a de que… = I'm sure that…
predecir (e>i) = to predict
la predicción = prediction
el horóscopo = horoscope
la suerte = luck
el destino = fate, destiny
la bola de cristal = crystal ball
el propósito = resolution, purpose
prometer = to promise
la promesa = promise
# The world of the future
la tecnología = technology
el robot = robot
la inteligencia artificial = artificial intelligence
el coche eléctrico = electric car
el coche autónomo = self-driving car
la energía solar = solar energy
el planeta = planet
el espacio = (outer) space
viajar a Marte = to travel to Mars
la nave espacial = spaceship
el invento = invention
inventar = to invent
desaparecer = to disappear
existir = to exist
sustituir = to replace
teletrabajar = to work from home
la realidad virtual = virtual reality
la población = population
la esperanza de vida = life expectancy
vivir más años = to live longer
# Life plans
el plan = plan
el proyecto = project
el sueño = dream
cumplir un sueño = to fulfil a dream
ahorrar = to save (money)
dejar de fumar = to stop smoking
ponerse en forma = to get fit
aprobar (o>ue) = to pass (an exam)
suspender = to fail (an exam)
`,
  grammar: [
    {
      title: 'Futuro simple: regular and irregular forms',
      explain: `
The future is very easy to form: add the endings to the **whole infinitive**. All three verb groups share the same endings!

| | hablar | comer | vivir |
|---|---|---|---|
| yo | hablar**é** | comer**é** | vivir**é** |
| tú | hablar**ás** | comer**ás** | vivir**ás** |
| él / usted | hablar**á** | comer**á** | vivir**á** |
| nosotros | hablar**emos** | comer**emos** | vivir**emos** |
| vosotros | hablar**éis** | comer**éis** | vivir**éis** |
| ellos / ustedes | hablar**án** | comer**án** | vivir**án** |
> Every form has a written accent except *nosotros*.

## Twelve irregular verbs: the stem changes, the endings don't
| Type | Infinitive → stem | Example |
|---|---|---|
| lose the **e** | poder → **podr-** | podré |
| | saber → **sabr-** | sabré |
| | querer → **querr-** | querré |
| | haber → **habr-** | habrá (there will be) |
| **e/i** → **d** | tener → **tendr-** | tendré |
| | poner → **pondr-** | pondré |
| | salir → **saldr-** | saldré |
| | venir → **vendr-** | vendré |
| | valer → **valdr-** | valdrá |
| completely irregular | hacer → **har-** | haré |
| | decir → **dir-** | diré |
Compounds follow the same pattern: *proponer → propondré, deshacer → desharé*.

>> El año que viene viviré en Barcelona. | Next year I'll live in Barcelona.
>> Mañana hará sol. | Tomorrow it will be sunny.
>> ¿Vendrás a mi boda? | Will you come to my wedding?
>> En el futuro habrá coches voladores. | In the future there will be flying cars.
>> Te lo diré mañana. | I'll tell you tomorrow.`,
      ex: [
        'f|Mañana yo {trabajaré} en casa.|(trabajar)',
        'f|¿{Comerás} con nosotros el domingo?|(comer, tú)',
        'f|El año que viene mis padres {vivirán} en el campo.|(vivir)',
        'f|Nosotros {viajaremos} a Japón.|(viajar)',
        'f|Yo te {ayudaré} con la mudanza.|(ayudar)',
        'f|Mañana {tendré} más tiempo.|(tener, yo)',
        'f|¿{Podrás} venir a la fiesta?|(poder, tú)',
        'f|Ellos {saldrán} a las ocho.|(salir)',
        'f|¿Qué {harás} este verano?|(hacer, tú)',
        'f|Te lo {diré} mañana.|(decir, yo)',
        'f|En 2050 {habrá} más robots que personas.|(haber)',
        'f|Mis primos {vendrán} en Navidad.|(venir)',
        'f|Nunca {sabremos} la verdad.|(saber)',
        'f|¿Dónde {pondréis} el sofá?|(poner, vosotros)',
        'f|Ella no {querrá} venir.|(querer)',
        'm|The future of "hacer" (yo):|*haré|haceré|hagaré',
        'm|The future of "salir" (ellos):|*saldrán|salirán|salderán',
        'm|"There will be"|*habrá|hayrá|haberá',
        't|I will call you tomorrow. (informal)|Te llamaré mañana.|Mañana te llamaré.',
        't|It will rain on Sunday.|Lloverá el domingo.|El domingo lloverá.',
        't|We will have a party.|Tendremos una fiesta.|Haremos una fiesta.',
        'c|Mañana teneré mucho trabajo.|Mañana tendré mucho trabajo.',
        'c|El año que viene yo podré venir y ellos poderán venir también.|El año que viene yo podré venir y ellos podrán venir también.'
      ]
    },
    {
      title: 'Uses of the future; present vs ir a vs future',
      explain: `
## Three ways to talk about the future
| Form | Use | Example |
|---|---|---|
| **Present** | fixed arrangements, timetables | *Mañana **salgo** a las ocho. El tren **llega** a las tres.* |
| **ir a** + infinitive | plans, intentions; evident predictions | ***Voy a estudiar** medicina. Mira esas nubes: **va a llover**.* |
| **Futuro simple** | predictions, promises, decisions made now, distant future, uncertainty | *En 2050 **habrá** coches autónomos. Te lo **prometo**: **llegaré** a tiempo.* |

> In everyday speech, *ir a* is used more than the future, especially in Latin America. The future is typical of predictions, promises and formal or written language.

## Typical uses of the futuro simple
**Predictions:**
>> Creo que ganará el Real Madrid. | I think Real Madrid will win.
>> Según el horóscopo, tendrás mucha suerte en el amor. | According to the horoscope, you'll be lucky in love.

**Promises:**
>> Te prometo que no volveré a llegar tarde. | I promise I won't be late again.

**Resolutions:**
>> Este año haré más deporte y comeré mejor. | This year I'll do more sport and eat better.

**Uncertain future, with *seguramente, probablemente, quizás, creo que*:**
>> Seguramente iremos a la playa en agosto. | We'll most likely go to the beach in August.`,
      ex: [
        'm|The train ___ at 6:15. (timetable)|*sale|saldrá|va a salir',
        'm|Look at those black clouds! It ___ rain!|*va a llover|lloverá algún día|llueva',
        'm|Fortune teller: "You ___ a tall, dark stranger."|*conocerás|conoces|vas a conoces',
        'm|Promise: "I\'ll call you every day."|*Te llamaré todos los días.|Te llamo ayer.|Te he llamado todos los días.',
        'm|"In 2100 people ___ on Mars." (prediction)|*vivirán|viven|vivían',
        'm|Which is a resolution?|*Este año dejaré de fumar.|Ayer dejé de fumar.|Dejaba de fumar.',
        'f|Te {prometo} que {estudiaré} más.|(prometer / estudiar)',
        'f|Seguramente {iremos} a la playa en agosto.|(ir, nosotros)',
        'f|Creo que mañana {hará} buen tiempo.|(hacer)',
        'f|Este año {aprenderé} a nadar.|(aprender, yo)',
        'f|¿Crees que {aprobaremos} el examen?|(aprobar, nosotros)',
        't|I promise I will come.|Te prometo que vendré.|Prometo que vendré.',
        't|I think it will be sunny tomorrow.|Creo que mañana hará sol.|Creo que hará sol mañana.',
        't|In the future there will be more robots.|En el futuro habrá más robots.',
        'o|Seguramente viviremos más años en el futuro.|We will probably live longer in the future.'
      ]
    },
    {
      title: 'Real conditions: si + present → future / imperative',
      explain: `
To talk about **real, possible** conditions in the future:

| SI + present | → main clause |
|---|---|
| Si **llueve**, | **nos quedaremos** en casa. (future) |
| Si **llueve**, | **vamos a quedarnos** en casa. (*ir a*) |
| Si **llueve**, | **nos quedamos** en casa. (present: very colloquial) |
| Si **tienes** tiempo, | **llámame**. (imperative) |

!> **Never** use the future after *si* (if): ~~Si lloverá…~~ ✗ → **Si llueve…** ✓. This is the same as in English (*If it rains*, not *If it will rain*).

The clauses can go in either order (no comma when *si* comes second):
>> Iremos a la playa si hace buen tiempo. | We'll go to the beach if the weather is good.
>> Si estudias, aprobarás. | If you study, you'll pass.
>> Si vienes a Madrid, te enseñaré la ciudad. | If you come to Madrid, I'll show you the city.
>> Si no te gusta, devuélvelo. | If you don't like it, return it.
>> Si no salimos ahora, perderemos el tren. | If we don't leave now, we'll miss the train.

> Unreal conditions (*If I were rich…*) need the subjunctive and conditional (B2, Unit 2).`,
      ex: [
        'f|Si {llueve}, no iremos a la playa.|(llover)',
        'f|Si {tengo} tiempo, te {llamaré}.|(tener / llamar)',
        'f|Si {estudias}, {aprobarás}.|(estudiar / aprobar)',
        'f|Si mañana {hace} sol, {iremos} al parque.|(hacer / ir)',
        'f|Si no {comes}, tendrás hambre.|(comer, tú)',
        'f|Si {vienes} a Lima, te {enseñaré} la ciudad.|(venir / enseñar)',
        'f|Si os {gusta} el libro, {compradlo}.|(gustar / comprar, vosotros, imperative + lo)',
        'f|Si no {salimos} ya, {perderemos} el avión.|(salir / perder)',
        'm|"If it rains tomorrow…"|*Si llueve mañana…|Si lloverá mañana…|Si llovía mañana…',
        'm|"If you see Ana, tell her." (tú)|*Si ves a Ana, díselo.|Si verás a Ana, díselo.|Si ves a Ana, le dirás lo.',
        'm|"We\'ll go if we can."|*Iremos si podemos.|Iremos si podremos.|Vamos si podríamos.',
        't|If I have money, I will travel.|Si tengo dinero, viajaré.|Si tengo dinero, voy a viajar.',
        't|If you are tired, rest. (tú)|Si estás cansado, descansa.|Si estás cansada, descansa.',
        't|If it\'s sunny, we\'ll go to the beach.|Si hace sol, iremos a la playa.|Si hace sol, vamos a ir a la playa.',
        'c|Si tendré tiempo, iré al gimnasio.|Si tengo tiempo, iré al gimnasio.',
        'c|Si vendrás, cocinaré paella.|Si vienes, cocinaré paella.'
      ]
    }
  ],
  reading: {
    title: '¿Cómo será la vida en 2050?',
    intro: 'A popular science magazine asks three experts for their predictions about the world in 2050.',
    text: `LA CIUDAD (Elena Ruiz, arquitecta): "En 2050, casi el setenta por ciento de la población mundial vivirá en ciudades. Por eso, las ciudades tendrán que cambiar mucho. Habrá menos coches privados y más bicicletas, tranvías y coches eléctricos autónomos. Los edificios producirán su propia energía con paneles solares y tendrán jardines en los tejados. Si las ciudades no se adaptan al cambio climático, en verano será muy difícil vivir en ellas."

EL TRABAJO (Marcos Gil, economista): "La inteligencia artificial sustituirá muchos trabajos repetitivos, pero también creará profesiones nuevas que hoy no podemos imaginar. Mucha gente teletrabajará desde casa o desde cualquier lugar del mundo. Seguramente trabajaremos menos horas: quizás la semana laboral será de cuatro días. Lo más importante será saber adaptarse y aprender durante toda la vida."

LA SALUD (Laura Pons, médica): "Viviremos más años: la esperanza de vida en España superará los noventa años. Los médicos usarán la inteligencia artificial para hacer diagnósticos más rápidos y precisos. Además, gracias a la genética, podremos prevenir muchas enfermedades antes de que aparezcan. Pero ojo: si no hacemos deporte y no comemos bien, la tecnología no podrá hacer milagros."

¿Y tú? ¿Qué opinas? ¿Serán más felices las personas en 2050? Escríbenos y danos tu opinión.`,
    gloss: `
la arquitecta = architect (f.)
por eso = that's why
propio/a = own
el panel solar = solar panel
el tejado = roof
adaptarse = to adapt
el cambio climático = climate change
repetitivo/a = repetitive
crear = to create
cualquier lugar = anywhere
la semana laboral = working week
durante toda la vida = throughout life
superar = to exceed
preciso/a = accurate, precise
prevenir = to prevent
antes de que aparezcan = before they appear
el milagro = miracle`,
    q: [
      'm|According to Elena, what percentage of people will live in cities?|*almost 70%|50%|90%',
      'm|What will buildings do?|*produce their own energy and have roof gardens|be taller|be made of glass',
      'm|What will happen if cities don\'t adapt to climate change?|*summers will be very hard to live in|there will be more cars|people will move to Mars',
      'm|What will artificial intelligence do, according to Marcos?|*replace repetitive jobs and create new professions|destroy all jobs|only help doctors',
      'm|What might the working week be like?|*four days|six days|the same',
      'm|What will be most important for workers?|*knowing how to adapt and learning throughout life|having a university degree|working more hours',
      'm|What will life expectancy in Spain be, according to Laura?|*over 90 years|over 100 years|around 80 years',
      'm|What will doctors use AI for?|*faster and more accurate diagnoses|surgery only|paperwork',
      'tf|Según Laura, la tecnología resolverá todos los problemas de salud.|F',
      'm|What does the magazine ask readers to do?|*send their opinion|buy the next issue|answer a survey online'
    ]
  },
  listening: {
    title: 'La adivina',
    intro: 'Javier, sceptical, visits a fortune teller (*una adivina*) at a fair to please his girlfriend.',
    script: `Adivina: Bienvenido, joven. Siéntese. Deme su mano izquierda. | Welcome, young man. Sit down. Give me your left hand.
Javier: Vale... pero le advierto que yo no creo en estas cosas. | OK... but I warn you that I don't believe in these things.
Adivina: Ya lo veo. Mmm... Veo un viaje. Muy pronto viajará a un país lejano. | I can see that. Hmm... I see a journey. Very soon you will travel to a distant country.
Javier: Bueno, en julio voy a Tailandia. Ya tengo los billetes. | Well, in July I'm going to Thailand. I already have the tickets.
Adivina: ¿Lo ve? Y allí conocerá a una persona muy importante para su futuro. | You see? And there you will meet a person who will be very important for your future.
Javier: ¿Una persona? Pero si voy con mi novia... | A person? But I'm going with my girlfriend...
Adivina: Tranquilo. No es amor. Es trabajo. Esa persona le ofrecerá un trabajo nuevo. | Relax. It's not love. It's work. That person will offer you a new job.
Javier: ¡Ojalá! Odio mi trabajo actual. | I hope so! I hate my current job.
Adivina: También veo... dinero. Si es paciente, ganará mucho dinero. Pero tendrá que trabajar mucho. | I also see... money. If you are patient, you will earn a lot of money. But you will have to work hard.
Javier: Eso lo dice a todo el mundo, ¿no? | You say that to everyone, don't you?
Adivina: Y veo una boda. Dentro de dos años se casará. | And I see a wedding. In two years you will get married.
Javier: ¿Dos años? ¡Mi novia se pondrá muy contenta! | Two years? My girlfriend will be very happy!
Adivina: Y tendrá tres hijos. | And you will have three children.
Javier: ¡¿Tres?! Bueno, ¿cuánto le debo? | Three?! Well, how much do I owe you?
Adivina: Veinte euros. Y un último consejo: si su novia le pregunta, dígale que fue idea suya venir aquí. | Twenty euros. And one last piece of advice: if your girlfriend asks you, tell her that coming here was your idea.`,
    q: [
      'm|Does Javier believe in fortune telling?|*no|yes|a little',
      'm|Where is Javier going in July?|*Thailand|Japan|Mexico',
      'm|Who will he meet there, according to the fortune teller?|*someone who will offer him a new job|a new love|an old friend',
      'm|How does Javier feel about his current job?|*he hates it|he loves it|it\'s OK',
      'm|What is the condition for earning a lot of money?|*being patient and working hard|moving abroad|getting married',
      'm|When will he get married, according to her?|*in two years|next year|in July',
      'm|How many children will he have?|*three|two|one',
      'm|How much does the reading cost?|*€20|€10|€30',
      'tf|La adivina le aconseja decir a su novia que fue idea de él venir.|T'
    ]
  },
  production: {
    writing: `Write **(A)** your plans and predictions for the next five years, **or** **(B)** a horoscope for a friend (**100–120 words**). Include:
- at least six verbs in the future, with at least four irregular ones (*tendré, haré, podré, saldré…*)
- at least two conditional sentences with **si** + present
- one plan with *ir a* and one fixed arrangement in the present
- time expressions (*dentro de…, el año que viene…*) and certainty markers (*seguramente, quizás…*)`,
    words: '100–120',
    model: `El mes que viene empiezo un trabajo nuevo en una empresa de diseño y estoy muy contenta. Voy a ahorrar dinero porque dentro de dos años quiero comprar un piso pequeño. Si todo va bien, el año que viene haré un viaje largo por Latinoamérica: visitaré México, Colombia y Perú, y por fin podré practicar mi español. Seguramente tendré un perro, porque me encantan los animales. Quizás volveré a estudiar: si tengo tiempo, haré un máster de fotografía. Dentro de cinco años, creo que viviré en una ciudad más pequeña, cerca del mar. Y si no hablo español perfectamente, ¡seguiré estudiando!`,
    checklist: ['Future endings with accents (*-é, -ás, -á, -éis, -án*)', 'Irregular stems (*tendr-, har-, podr-, saldr-, dir-, habr-*)', '*si* + present (never future)', 'At least one *ir a* and one present for arrangements'],
    speaking: `Make three lists aloud: your New Year's resolutions (*Este año…*), your predictions for the world in 2050, and five promises to someone you love (*Te prometo que…*). Then play "consequences": start with *Si mañana llueve…* and continue each consequence: *…me quedaré en casa. Si me quedo en casa, veré una serie. Si veo una serie…*`
  }
});
