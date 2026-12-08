SP.unit({
  id: 'b2u02',
  title: 'Hipótesis: Imagining',
  time: '14–16 hours over one week',
  goals: [
    'Build **unreal conditionals** about the present/future: *si* + imperfect subjunctive + conditional',
    'Contrast real (*si tengo*) and unreal (*si tuviera*) conditions',
    'Use *de* + infinitive and other ways to express hypotheses (*en caso de, suponiendo que*)',
    'Discuss hypothetical social and personal scenarios',
    'Avoid the classic errors: no conditional or present subjunctive after *si*'
  ],
  culture: {
    title: '"Si yo fuera rico…"',
    text: `Hypothetical "what if…" questions are a classic of Spanish conversation and of the DELE B2 oral exam: *¿Qué harías si te tocara la lotería? ¿Dónde vivirías si pudieras elegir? ¿Qué cambiarías si fueras presidente?*

The most famous Spanish lottery draw is **El Gordo de Navidad** (22 December), when children from the San Ildefonso school sing the winning numbers on live TV for hours. Groups of friends, colleagues and whole villages share tickets (*participaciones*), so sometimes an entire town wins at once, as happened in **Sodeto** (Huesca) in 2011.

> The traditional question that day: *¿Te ha tocado?* (Did you win?) The traditional answer: *No, pero tenemos salud* (No, but we have our health).`
  },
  vocab: `
# Hypothetical situations
la hipótesis = hypothesis
hipotético/a = hypothetical
el supuesto = assumption, scenario
suponer = to suppose
suponiendo que = supposing that
en caso de (que) = in case (of)
en el caso de que = in the event that
imaginemos que = let's imagine that
pongamos que = let's say that
¿y si…? = what if…?
de + infinitivo = if… (de ser así = if that were the case)
de lo contrario = otherwise
en tal caso = in that case
# Lottery & money
la lotería = lottery
el billete / el décimo = lottery ticket / tenth of a ticket
tocar (la lotería) = to win (the lottery)
el premio gordo = the jackpot
el millonario / la millonaria = millionaire
la herencia = inheritance
heredar = to inherit
invertir (e>ie) = to invest
la inversión = investment
derrochar = to squander, to waste
ahorrar = to save
donar = to donate
la ONG = NGO
la organización benéfica = charity
# Power & society
gobernar (e>ie) = to govern
el poder = power
el presidente / la presidenta = president
el alcalde / la alcaldesa = mayor
la medida = measure
tomar medidas = to take measures
prohibir = to ban
legalizar = to legalise
subir / bajar los impuestos = to raise / lower taxes
la vivienda = housing
la sanidad pública = public healthcare
la educación gratuita = free education
la desigualdad = inequality
el hambre = hunger ; feminine: «el hambre», «mucha hambre»
erradicar = to eradicate
la guerra = war
la paz = peace
# Superpowers & fantasy
volar (o>ue) = to fly
ser invisible = to be invisible
leer la mente = to read minds
viajar en el tiempo = to time travel
la máquina del tiempo = time machine
el superpoder = superpower
la inmortalidad = immortality
inmortal = immortal
`,
  grammar: [
    {
      title: 'Si + imperfect subjunctive + conditional',
      explain: `
Spanish distinguishes **real** and **unreal** conditions, like English.

| Type | Si-clause | Main clause | Meaning |
|---|---|---|---|
| **Real / possible** | si + **present indicative** | present / future / imperative | *Si **tengo** tiempo, te **ayudaré**.* (I may have time) |
| **Unreal / unlikely** (present-future) | si + **imperfect subjunctive** | **conditional** | *Si **tuviera** tiempo, te **ayudaría**.* (I don't have time) |

>> Si fuera rico, viajaría por todo el mundo. | If I were rich, I'd travel all over the world.
>> Si tuviera más tiempo, aprendería a tocar el piano. | If I had more time, I'd learn the piano.
>> Si vivieras más cerca, nos veríamos más. | If you lived closer, we'd see each other more.
>> ¿Qué harías si te tocara la lotería? | What would you do if you won the lottery?
>> Si yo fuera tú, no aceptaría. | If I were you, I wouldn't accept.

The order can be reversed (no comma):
>> Te ayudaría si tuviera tiempo. | I'd help you if I had time.

## NEVER after "si"…
| ✗ | ✓ |
|---|---|
| ~~Si tendría dinero…~~ | Si **tuviera** dinero… |
| ~~Si tenga dinero…~~ | Si **tengo** / **tuviera** dinero… |
> After conditional **si** there is never a conditional, a future or a present subjunctive.

## Real or unreal? It depends on the speaker
>> Si llueve mañana, no iremos. | If it rains tomorrow, we won't go. (it might)
>> Si lloviera mañana, no iríamos. | If it were to rain tomorrow, we wouldn't go. (unlikely: it's summer in Seville!)`,
      ex: [
        'f|Si {tuviera/tuviese} dinero, compraría una casa. (tener, yo)|',
        'f|Si fuera rico, {viajaría} por todo el mundo. (viajar, yo)|',
        'f|Si {supiera/supiese} la respuesta, te la diría. (saber, yo)|',
        'f|Si vivieras más cerca, nos {veríamos} más. (ver, nosotros)|',
        'f|¿Qué {harías} si te tocara la lotería? (hacer, tú)|',
        'f|Si yo {fuera/fuese} tú, no lo haría. (ser)|',
        'f|Si {pudiera/pudiese} volar, iría a Japón ahora mismo. (poder, yo)|',
        'f|Si no {lloviera/lloviese}, iríamos a la playa. (llover)|',
        'f|Te ayudaría si {tuviera/tuviese} tiempo. (tener, yo)|',
        'f|Si mi jefe me {subiera/subiese} el sueldo, me {quedaría} en la empresa. (subir / quedarse)|',
        'f|Si tengo tiempo mañana, te {llamaré/llamo}. (llamar, real)|',
        'm|"If I had a car, I\'d drive to work."|*Si tuviera coche, iría al trabajo en coche.|Si tendría coche, iría al trabajo en coche.|Si tenga coche, iría al trabajo en coche.',
        'm|"If I were you, I\'d say no."|*Si yo fuera tú, diría que no.|Si yo sería tú, diría que no.|Si yo era tú, diría que no.',
        'm|Real condition: "If it rains, we\'ll stay at home."|*Si llueve, nos quedaremos en casa.|Si lloviera, nos quedaremos en casa.|Si lloverá, nos quedamos en casa.',
        'm|Which is NEVER correct after conditional "si"?|*the conditional (tendría)|the present indicative (tengo)|the imperfect subjunctive (tuviera)',
        't|If I won the lottery, I would stop working.|Si me tocara la lotería, dejaría de trabajar.|Si me tocase la lotería, dejaría de trabajar.|Si ganara la lotería, dejaría de trabajar.',
        't|What would you do if you were president? (tú)|¿Qué harías si fueras presidente?|¿Qué harías si fueras presidenta?|¿Qué harías si fueses presidente?',
        't|If I knew, I would tell you. (tú)|Si lo supiera, te lo diría.|Si lo supiese, te lo diría.',
        'c|Si tendría más tiempo, haría deporte.|Si tuviera más tiempo, haría deporte.|Si tuviese más tiempo, haría deporte.',
        'c|Si fuera más joven, estudiaré medicina.|Si fuera más joven, estudiaría medicina.'
      ]
    },
    {
      title: 'Other ways to express hypotheses',
      explain: `
## De + infinitive (= si…)
Elegant and very common in speech and writing:
>> De ser así, cancelaríamos el viaje. | If that were the case, we would cancel the trip.
>> De tener dinero, me compraría un barco. | If I had money, I'd buy a boat.
>> De haberlo sabido, no habría venido. | Had I known, I wouldn't have come. (Unit 3)

## En caso de que / suponiendo que / en el supuesto de que + subjunctive
>> En caso de que no puedas venir, avísame. | In case you can't come, let me know. (present subj.)
>> En caso de que hubiera un incendio, salgan por la escalera B. | In the event of a fire, leave by staircase B. (imperfect subj.)
>> Suponiendo que aceptaras, ¿cuándo podrías empezar? | Supposing you accepted, when could you start?

## En caso de + noun / infinitive
>> En caso de emergencia, llame al 112. | In an emergency, call 112.

## ¿Y si…? (What if…?): suggestions and fears
>> ¿Y si vamos al cine? | What if we go to the cinema? (indicative: suggestion)
>> ¿Y si nos quedáramos en casa? | What if we stayed at home? (imperfect subj.: more tentative)
>> ¿Y si no funciona? | What if it doesn't work?

## Imperfect subjunctive + conditional without "si"
>> Yo que tú / Yo en tu lugar, se lo diría. | If I were you, I'd tell her.
>> Con más dinero, viviría en el centro. | With more money, I'd live in the centre.
>> Sin ti, no lo habría conseguido. | Without you, I wouldn't have managed it.`,
      ex: [
        'f|{De} ser así, cancelaríamos la reunión.|(if that were the case)',
        'f|De {tener} más tiempo, haría un máster.|(de + infinitive)',
        'f|En caso de que no {puedas} venir, llámame. (poder, tú)|',
        'f|En caso de {emergencia}, rompa el cristal.|(emergency)',
        'f|Suponiendo que {aceptaras/aceptases} el trabajo, ¿cuándo empezarías? (aceptar, tú)|',
        'f|¿Y {si} nos vamos de vacaciones a Cuba?|(what if)',
        'f|Yo que tú, se lo {diría}. (decir)|',
        'f|Con más dinero, {viviría} en el campo. (vivir, yo)|',
        'm|"If that were the case…" (de + inf.)|*De ser así…|De fuera así…|De si fuera así…',
        'm|"In case it rains, take an umbrella." (tú)|*En caso de que llueva, lleva paraguas.|En caso de que llueve, lleva paraguas.|En caso que lloverá, lleva paraguas.',
        'm|"What if we stayed at home?" (tentative)|*¿Y si nos quedáramos en casa?|¿Y si nos quedaríamos en casa?|¿Y si nos quedemos en casa?',
        'm|"In an emergency, call 112."|*En caso de emergencia, llame al 112.|Si emergencia, llame al 112.|En emergencia caso, llame al 112.',
        't|If I were you, I would accept. (yo que tú)|Yo que tú, aceptaría.|Yo en tu lugar, aceptaría.|Si yo fuera tú, aceptaría.',
        't|What if it doesn\'t work?|¿Y si no funciona?',
        't|In case you need help, call me. (tú)|En caso de que necesites ayuda, llámame.|Si necesitas ayuda, llámame.',
        'c|De tendría tiempo, te ayudaría.|De tener tiempo, te ayudaría.|Si tuviera tiempo, te ayudaría.'
      ]
    },
    {
      title: 'Discussing hypothetical scenarios',
      explain: `
## Structuring a hypothetical answer (DELE oral style)
>> Si fuera alcalde de mi ciudad, lo primero que haría sería mejorar el transporte público. | If I were mayor of my city, the first thing I'd do would be to improve public transport.
>> Además, si tuviera suficiente presupuesto, construiría más viviendas sociales. | Also, if I had enough budget, I'd build more social housing.
>> Eso sí, no subiría los impuestos, porque si lo hiciera, la gente se enfadaría. | Mind you, I wouldn't raise taxes, because if I did, people would get angry.
>> En resumen, si dependiera de mí, la ciudad sería más verde y más justa. | In short, if it were up to me, the city would be greener and fairer.

## Useful expressions
| | |
|---|---|
| Lo primero que haría sería… | The first thing I'd do would be… |
| Si dependiera de mí… | If it were up to me… |
| Si estuviera en su lugar… | If I were in their place… |
| No sabría qué hacer. | I wouldn't know what to do. |
| Me lo pensaría dos veces. | I'd think twice about it. |
| Sin duda, … | Without a doubt, … |
| Depende de… | It depends on… |
| En ese caso… | In that case… |

## Chain of hypotheses
>> Si no existiera internet, no podríamos teletrabajar. Si no pudiéramos teletrabajar, tendríamos que vivir en las ciudades. Y si todos viviéramos en las ciudades, los pueblos desaparecerían. | If the internet didn't exist, we couldn't work remotely. If we couldn't work remotely, we'd have to live in cities. And if we all lived in cities, villages would disappear.`,
      ex: [
        'f|Si fuera alcalde, lo primero que {haría} sería plantar árboles. (hacer)|',
        'f|Si {dependiera/dependiese} de mí, el transporte público sería gratis. (depender)|',
        'f|Si estuviera en tu lugar, me lo {pensaría} dos veces. (pensar)|',
        'f|No {sabría} qué hacer en esa situación. (saber, yo)|',
        'f|Si no {existiera/existiese} el coche, las ciudades serían más tranquilas. (existir)|',
        'f|Si todos {recicláramos/reciclásemos}, habría menos basura. (reciclar)|',
        'f|Si la gente {leyera/leyese} más, estaría mejor informada. (leer)|',
        'm|"If it were up to me…"|*Si dependiera de mí…|Si dependería de mí…|Si depende de mí sería…',
        'm|"I\'d think twice about it."|*Me lo pensaría dos veces.|Me lo pensaré dos veces si.|Lo pensara dos veces.',
        'm|"I wouldn\'t know what to do."|*No sabría qué hacer.|No supiera qué hacer.|No sabré qué haría.',
        'm|"The first thing I\'d do would be…"|*Lo primero que haría sería…|Lo primero que hiciera fuera…|El primero que haría será…',
        't|If it were up to me, education would be free.|Si dependiera de mí, la educación sería gratuita.|Si dependiese de mí, la educación sería gratuita.|Si dependiera de mí, la educación sería gratis.',
        't|If we didn\'t have phones, we would talk more.|Si no tuviéramos móviles, hablaríamos más.|Si no tuviésemos móviles, hablaríamos más.',
        't|I would think twice about it.|Me lo pensaría dos veces.',
        'c|Si todos usaríamos el transporte público, habría menos tráfico.|Si todos usáramos el transporte público, habría menos tráfico.|Si todos usásemos el transporte público, habría menos tráfico.'
      ]
    }
  ],
  reading: {
    title: 'El pueblo al que le tocó el Gordo',
    intro: 'A feature article about what happened in a small village after it won the Christmas lottery jackpot.',
    text: `Hace unos años, un pequeño pueblo de Aragón de doscientos cincuenta habitantes se hizo famoso en toda España: casi todos sus vecinos habían comprado participaciones del mismo número de la lotería de Navidad, y ese número fue el Gordo. De repente, decenas de familias de agricultores se encontraron con cientos de miles de euros cada una.

Los periodistas llegaron en masa y todos hacían la misma pregunta: "¿Qué hará con el dinero?". Las respuestas fueron sorprendentemente sencillas. "Si me lo gastara todo en caprichos, mi padre se levantaría de la tumba", bromeaba un agricultor de sesenta años. "Pagaré la hipoteca y arreglaré el tejado del granero". Una joven madre explicaba: "Si no fuera por este premio, tendríamos que irnos a la ciudad a buscar trabajo. Ahora podremos quedarnos".

Diez años después, una periodista volvió al pueblo para comprobar qué había pasado. Algunos vecinos habían invertido en sus granjas y habían modernizado la maquinaria. Otros habían ayudado a sus hijos a estudiar en la universidad. Casi nadie se había comprado un coche de lujo. "Si nos hubiéramos vuelto locos, ahora estaríamos arruinados, como pasa en otros sitios", comentaba el alcalde.

Sin embargo, no todo fue positivo. Hubo envidias entre los que habían ganado y los pocos que no habían comprado el número. "Si pudiera volver atrás, habría comprado diez participaciones", reconocía con una sonrisa triste un vecino. "Pero, ¿sabe qué? Si me tocara ahora, no sé si cambiaría nada. Aquí lo importante sigue siendo lo mismo: la cosecha, la familia y el bar de la plaza".`,
    gloss: `
la participación = share of a lottery ticket
en masa = en masse
los caprichos = whims, luxuries
levantarse de la tumba = to rise from the grave
el tejado = roof
el granero = barn
si no fuera por = if it weren't for
comprobar = to check
la granja = farm
la maquinaria = machinery
de lujo = luxury
volverse loco = to go mad
arruinado/a = broke, ruined
la envidia = envy
la cosecha = harvest`,
    q: [
      'm|How many people lived in the village?|*250|2,500|25',
      'm|What happened?|*almost all the villagers won the Christmas jackpot together|the village was sold|a company bought the land',
      'm|What would happen if the farmer spent everything on luxuries?|*his father would rise from the grave (joke)|he would be happy|he would leave',
      'm|What did the farmer plan to do?|*pay the mortgage and fix the barn roof|buy a car|travel',
      'm|What would have happened to the young mother without the prize?|*they would have had to move to the city|nothing|they would have sold the farm',
      'm|What did a journalist find ten years later?|*people had invested in farms and education|everybody was broke|the village was empty',
      'tf|Muchos vecinos se compraron coches de lujo.|F',
      'm|What negative consequence was there?|*envy between winners and non-winners|crime|pollution',
      'm|What does the vecino who didn\'t win say about the past?|*he would have bought ten shares|he is happy anyway|he left the village',
      'm|What is still important in the village?|*the harvest, family and the bar in the square|money|tourism'
    ]
  },
  listening: {
    title: 'La pregunta del examen oral',
    intro: 'A DELE B2 oral exam simulation. The examiner asks the candidate, Oliver, a hypothetical question.',
    script: `Examinadora: Muy bien, Oliver. Ahora imagine esta situación: le ofrecen un trabajo muy bien pagado en una isla pequeña y aislada, durante dos años. ¿Lo aceptaría? | Very good, Oliver. Now imagine this situation: you're offered a very well-paid job on a small, isolated island for two years. Would you accept it?
Oliver: Uf, es una pregunta difícil. Depende de varias cosas. Si estuviera soltero, probablemente lo aceptaría, porque me encantan la naturaleza y la tranquilidad. | Phew, it's a difficult question. It depends on several things. If I were single, I'd probably accept it, because I love nature and peace and quiet.
Examinadora: ¿Y en su situación actual? | And in your current situation?
Oliver: Bueno, tengo pareja y ella trabaja en Madrid. Si me fuera dos años, sería muy duro para los dos. Así que solo lo aceptaría si ella pudiera venir conmigo y trabajar a distancia. | Well, I have a partner and she works in Madrid. If I went away for two years, it would be very hard for both of us. So I'd only accept if she could come with me and work remotely.
Examinadora: ¿Qué echaría de menos? | What would you miss?
Oliver: Sin duda, a mis amigos y la vida cultural: los conciertos, los museos... Y si no hubiera buena conexión a internet, me volvería loco. | Without a doubt, my friends and cultural life: concerts, museums... And if there wasn't a good internet connection, I'd go mad.
Examinadora: ¿Y qué haría con el dinero? | And what would you do with the money?
Oliver: Lo primero que haría sería ahorrar para comprar un piso. En Madrid los precios son altísimos, y con dos años de buen sueldo, podría dar la entrada. | The first thing I'd do would be to save to buy a flat. In Madrid prices are sky-high, and with two years of good salary I could pay the deposit.
Examinadora: ¿Conoce a alguien que haya vivido una experiencia similar? | Do you know anyone who has had a similar experience?
Oliver: Sí, un amigo trabajó en una plataforma petrolífera. Dice que si tuviera que repetirlo, no lo haría: la soledad era horrible. | Yes, a friend worked on an oil platform. He says that if he had to do it again, he wouldn't: the loneliness was horrible.
Examinadora: Muy bien. Muchas gracias, Oliver. | Very good. Thank you very much, Oliver.`,
    q: [
      'm|What is the hypothetical job offer?|*a well-paid job on a small isolated island for two years|a job abroad in a big city|a job on a ship',
      'm|What would Oliver do if he were single?|*probably accept it|refuse it|ask for more money',
      'm|Why is it difficult for him now?|*his partner works in Madrid|he has children|he is studying',
      'm|What is his condition for accepting?|*that his partner could come and work remotely|a higher salary|a shorter contract',
      'm|What would he miss?|*his friends and cultural life|his family|the food',
      'm|What would drive him mad?|*not having a good internet connection|the weather|the silence',
      'm|What would he do with the money?|*save for a deposit on a flat in Madrid|travel|invest in a business',
      'm|Where did his friend work?|*on an oil platform|on an island|in a lighthouse',
      'tf|Su amigo repetiría la experiencia.|F'
    ]
  },
  production: {
    writing: `Write an opinion text (**200–230 words**) answering **one** question: *¿Qué cambiarías si fueras presidente/a de tu país por un día?* · *¿Cómo sería el mundo si no existiera internet?* · *¿Qué harías si te tocaran diez millones de euros?* Use:
- at least six unreal conditionals (*si* + imperfect subjunctive + conditional), including one chain of hypotheses
- one real conditional for contrast
- at least three other hypothetical structures (*de + inf., en caso de que, yo que tú, si dependiera de mí, lo primero que haría…*)
- connectors (*además, sin embargo, en resumen…*)`,
    words: '200–230',
    model: `¿Cómo sería el mundo si no existiera internet? Es difícil imaginarlo, porque hoy lo usamos para casi todo.

En primer lugar, si no hubiera internet, nuestra forma de trabajar cambiaría por completo. Millones de personas no podrían teletrabajar y tendrían que ir a la oficina todos los días. Si todos tuviéramos que desplazarnos, habría más tráfico, y si hubiera más tráfico, la contaminación aumentaría.

Además, nos comunicaríamos de otra manera. Si quisiéramos hablar con un amigo en otro país, le escribiríamos cartas o llamaríamos por teléfono, como hacían nuestros padres. De ser así, quizá cuidaríamos más nuestras palabras.

Sin embargo, no todo sería negativo. Si no tuviéramos redes sociales, pasaríamos menos tiempo mirando pantallas y más tiempo hablando cara a cara. Los niños jugarían más en la calle y leerían más libros.

Personalmente, si dependiera de mí, no eliminaría internet, pero sí cambiaría la forma en que lo usamos. Lo primero que haría sería enseñar en los colegios a distinguir las noticias falsas. En caso de que los jóvenes aprendieran a usar la tecnología de forma crítica, internet sería una herramienta mucho más positiva.

En resumen, un mundo sin internet sería más lento y más incómodo, pero quizá un poco más humano. Y si mañana se cayera internet durante un día, ¡creo que muchos lo disfrutaríamos!`,
    checklist: ['*si* + imperfect subjunctive → conditional (never conditional after *si*)', 'At least one real condition (*si* + present)', 'Alternative hypothesis structures', 'A clear opinion and conclusion'],
    speaking: `Practise DELE-style: answer each question for **one minute** without stopping: *¿Qué harías si pudieras vivir en cualquier país? ¿Qué superpoder elegirías y por qué? ¿Qué pasaría si se prohibieran los coches? ¿Cómo sería tu vida si hubieras nacido cien años antes?* (the last one is a preview of Unit 3!)`
  }
});
