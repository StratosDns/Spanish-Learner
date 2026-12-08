SP.unit({
  id: 'b2u08',
  title: 'Fue construido: Formal register',
  time: '14–16 hours over one week',
  goals: [
    'Form and use the **passive voice** with *ser* + participle (*fue construido por…*)',
    'Choose between *ser* passive, *estar* + participle (result) and **passive se**',
    'Use other impersonal structures typical of formal texts: *se considera que, cabe destacar, resulta evidente…*',
    'Recognise and use **formal register**: nominalisation, formal connectors and vocabulary',
    'Understand and write formal texts: reports, institutional information, history'
  ],
  culture: {
    title: 'La Sagrada Familia: a very long construction',
    text: `The **Basílica de la Sagrada Familia** in Barcelona **was begun** in 1882 and **was taken over** by Antoni Gaudí in 1883. Gaudí devoted the last 43 years of his life to it, knowing he would never see it finished: *"Mi cliente no tiene prisa"* ("My client is in no hurry"), he reportedly said, referring to God.

The building **has been financed** entirely by private donations and tickets. It **was declared** a UNESCO World Heritage Site (partially) in 2005 and **was consecrated** by Pope Benedict XVI in 2010. Its central tower, dedicated to Jesus, is expected to make it the tallest church in the world.

> Notice how guidebooks and encyclopedias love the passive voice: *fue diseñada, fue declarada, será terminada…*`
  },
  vocab: `
# Construction & heritage
construir = to build
la construcción = construction
diseñar = to design
el diseño = design
el arquitecto / la arquitecta = architect
la obra = work; building site
la obra maestra = masterpiece
el monumento = monument
el edificio = building
la fachada = façade
la torre = tower
la cúpula = dome
el patrimonio = heritage
declarar Patrimonio de la Humanidad = to declare a World Heritage Site
restaurar = to restore
la restauración = restoration
conservar = to preserve
derribar = to demolish
inaugurar = to inaugurate
fundar = to found
financiar = to finance
encargar = to commission
el encargo = commission
# Formal register: verbs
llevar a cabo = to carry out
realizar = to carry out, to make
efectuar = to carry out (formal)
abordar = to tackle, to address
constatar = to note, to verify
señalar = to point out
cabe destacar que = it should be noted that
cabe señalar que = it is worth pointing out that
resulta evidente que = it is evident that
se considera que = it is considered that
según se ha informado = as has been reported
proceder a = to proceed to
disponer de = to have (available)
contar con = to have, to count on
# Formal connectors
asimismo = likewise, also
por consiguiente = consequently
no obstante = nevertheless
en lo que respecta a = as regards
en cuanto a = as for
con respecto a = with regard to
a raíz de = as a result of
dado que = given that
debido a = due to
mediante = by means of
a través de = through
# Nouns (nominalisation)
la realización = carrying out
la elaboración = preparation, production
la aprobación = approval
la implantación = implementation
el aumento = increase
la disminución = decrease
el descenso = fall, decline
`,
  grammar: [
    {
      title: 'The passive voice: ser + participle',
      explain: `
The **passive voice** focuses on the **object** (what was done) rather than the agent (who did it).

| Active | Passive |
|---|---|
| *Gaudí **diseñó** la Sagrada Familia.* | *La Sagrada Familia **fue diseñada** por Gaudí.* |
| *El alcalde **inaugurará** el puente.* | *El puente **será inaugurado** por el alcalde.* |

## Form: ser (any tense) + participle (agreeing in gender and number) + (por + agent)
| Tense | Example |
|---|---|
| present | *El museo **es visitado** por miles de turistas.* |
| indefinido | *La catedral **fue construida** en el siglo XIII.* |
| imperfecto | *Los libros **eran copiados** a mano.* |
| perfecto | *El acusado **ha sido detenido**.* |
| futuro | *Los resultados **serán publicados** mañana.* |
| subjunctive | *Es necesario que el proyecto **sea aprobado**.* |
!> The participle **agrees** with the subject: *La torre fue construid**a**. Los puentes fueron construid**os**.*

## When is it used?
The *ser* passive is typical of **formal writing**: news, history, encyclopedias, legal and academic texts. In everyday speech, Spanish prefers **passive se** or the **active** voice.
>> El Quijote fue escrito por Cervantes. (formal) | Don Quixote was written by Cervantes.
>> Cervantes escribió el Quijote. (neutral) | Cervantes wrote Don Quixote.

!> Spanish does **not** use the passive with indirect objects like English *"I was given a book"*. Say: ***Me dieron** un libro* (active, 3rd plural).`,
      ex: [
        'f|La Alhambra fue {construida} en los siglos XIII y XIV. (construir)|',
        'f|El Guernica fue {pintado} por Picasso en 1937. (pintar)|',
        'f|Los resultados {serán} publicados mañana. (ser, future)|',
        'f|El ladrón ha {sido} detenido por la policía.|',
        'f|Estas novelas {fueron} escritas en el siglo XIX. (ser)|',
        'f|El museo es {visitado} por millones de personas cada año. (visitar)|',
        'f|La ley fue {aprobada} por el Parlamento. (aprobar)|',
        'f|Los edificios fueron {destruidos} durante la guerra. (destruir)|',
        'f|Es necesario que el proyecto {sea} aprobado este mes. (ser, subjunctive)|',
        'm|"The bridge was inaugurated in 1990."|*El puente fue inaugurado en 1990.|El puente fue inaugurada en 1990.|El puente era inaugurado en 1990 por.',
        'm|"The paintings have been restored."|*Los cuadros han sido restaurados.|Los cuadros han sido restaurado.|Los cuadros han estado restaurados por.',
        'm|"I was given a prize." (natural Spanish)|*Me dieron un premio.|Yo fui dado un premio.|Fui dado un premio.',
        'm|The passive with "ser" is typical of…|*formal written texts|everyday conversation|text messages',
        't|The house was built in 1920.|La casa fue construida en 1920.|La casa se construyó en 1920.',
        't|The book was written by a famous writer.|El libro fue escrito por un escritor famoso.|El libro fue escrito por una escritora famosa.',
        't|The thieves have been arrested.|Los ladrones han sido detenidos.|Han detenido a los ladrones.',
        'c|La catedral fue construido en el siglo XII.|La catedral fue construida en el siglo XII.',
        'c|Yo fui dicho que esperara.|Me dijeron que esperara.|Me dijeron que esperase.'
      ]
    },
    {
      title: 'Ser passive, estar + participle, or passive se?',
      explain: `
| Structure | Meaning | Example |
|---|---|---|
| **ser** + participle | the **action** (process), often with an agent | *La puerta **fue cerrada** por el portero a las diez.* |
| **estar** + participle | the **resulting state** | *La puerta **está cerrada**.* |
| **se** + verb (3rd person) | the action, **no agent**; very common in all registers | ***Se cerró** la puerta a las diez.* |

>> El museo fue inaugurado por la reina en 1992. | The museum was inaugurated by the queen in 1992. (action + agent)
>> El museo está cerrado los lunes. | The museum is closed on Mondays. (state)
>> El museo se inauguró en 1992. | The museum was inaugurated in 1992. (action, no agent)

## Passive se: rules
- Verb agrees with the noun: ***Se construyeron** dos puentes.*
- **No agent** with *por* (don't say ~~se construyó por Gaudí~~; use the *ser* passive instead).
- With people + *a*, the verb stays singular: ***Se detuvo a** tres sospechosos.*

## Which one should I use?
| Context | Most natural |
|---|---|
| conversation, no agent | **se** or 3rd person plural (*Han robado mi bici*) |
| news / history, with agent | **ser** passive (*fue detenido por la policía*) |
| describing a state | **estar** + participle |

> In headlines, the auxiliary is often dropped: *Detenido un hombre por…* = *Ha sido detenido un hombre…*`,
      ex: [
        'f|El banco {está} cerrado los domingos.|(state)',
        'f|El banco {fue} atracado por dos hombres en 2010.|(action + agent)',
        'f|Se {construyeron} tres hoteles nuevos el año pasado. (construir)|',
        'f|Se {vendió} el cuadro por un millón de euros. (vender)|',
        'f|La carta ya {está} escrita; solo falta firmarla.|(state)',
        'f|Se {detuvo} a dos sospechosos. (detener)|',
        'f|Las obras {fueron} terminadas por una empresa alemana.|',
        'm|"The shop is closed." (state)|*La tienda está cerrada.|La tienda es cerrada.|La tienda se cierra cerrada.',
        'm|"The cathedral was designed by Gaudí."|*La catedral fue diseñada por Gaudí.|La catedral se diseñó por Gaudí.|La catedral estuvo diseñada por Gaudí.',
        'm|"Two new schools were built." (no agent, neutral)|*Se construyeron dos colegios nuevos.|Se construyó dos colegios nuevos.|Fueron construidos dos colegios nuevos por.',
        'm|"Three people were rescued."|*Se rescató a tres personas.|Se rescataron a tres personas.|Se rescató tres personas a.',
        'm|Headline style: "Man arrested in Madrid"|*Detenido un hombre en Madrid|Detiene un hombre en Madrid|Detenía un hombre en Madrid',
        't|The window is broken.|La ventana está rota.',
        't|The window was broken by the children.|La ventana fue rota por los niños.|Los niños rompieron la ventana.',
        't|The bridge was built in 1900. (passive se)|El puente se construyó en 1900.|Se construyó el puente en 1900.',
        'c|El edificio se diseñó por un arquitecto japonés.|El edificio fue diseñado por un arquitecto japonés.'
      ]
    },
    {
      title: 'Formal register: impersonal expressions and nominalisation',
      explain: `
Formal Spanish (reports, academic writing, institutional texts) avoids personal pronouns and prefers impersonal and nominal structures.

## Impersonal expressions
| | |
|---|---|
| **Se considera / se cree / se estima que…** | It is considered / believed / estimated that… |
| **Cabe destacar / señalar / mencionar que…** | It should be noted that… |
| **Resulta evidente / necesario que…** | It is evident / necessary that… (necessary + subj.) |
| **Conviene recordar que…** | It is worth remembering that… |
| **Es preciso que** + subj. | It is necessary that… |
| **Hay que tener en cuenta que…** | One must bear in mind that… |

## Nominalisation: verb → noun
| Informal (verbs) | Formal (nouns) |
|---|---|
| *Cuando aprobaron la ley…* | *Tras **la aprobación** de la ley…* |
| *Porque los precios subieron…* | *Debido al **aumento** de los precios…* |
| *Para mejorar el servicio…* | *Con vistas a **la mejora** del servicio…* |
| *Si construyen el puente…* | ***La construcción** del puente…* |

## Formal vocabulary
| Neutral | Formal |
|---|---|
| hacer | realizar, llevar a cabo, efectuar |
| tener | disponer de, contar con |
| decir | señalar, afirmar, indicar |
| empezar | iniciar, comenzar |
| terminar | finalizar, concluir |
| pedir | solicitar |
| dar | proporcionar, facilitar |
| también | asimismo, igualmente |
| por eso | por consiguiente, por ello |

>> Cabe destacar que el estudio se llevó a cabo durante tres años. | It should be noted that the study was carried out over three years.
>> Tras la finalización de las obras, el edificio dispondrá de cien plazas de aparcamiento. | After the completion of the works, the building will have a hundred parking spaces.`,
      ex: [
        'f|{Cabe} destacar que el proyecto fue financiado por la UE.|(It is worth pointing out)',
        'f|Se {estima} que la obra costará diez millones.|(it is estimated)',
        'f|Resulta necesario que todos los empleados {asistan} a la reunión. (asistir)|',
        'f|Tras la {aprobación} de la ley, los precios bajaron. (aprobar → noun)|',
        'f|Debido al {aumento} de la demanda, se contrataron más trabajadores. (aumentar → noun)|',
        'f|El hotel {dispone} de piscina y gimnasio.|(formal: tiene)',
        'f|El estudio se llevó a {cabo} en 2023.|(was carried out)',
        'f|{Asimismo}, se recomienda reservar con antelación.|(formal: también)',
        'm|Formal equivalent of "hacer una encuesta":|*realizar una encuesta|hacer de una encuesta|tener una encuesta',
        'm|Formal equivalent of "pedir una beca":|*solicitar una beca|rogar una beca|exigir de una beca',
        'm|Formal equivalent of "por eso":|*por consiguiente|y ya está|o sea',
        'm|Formal: "After the works are completed…"|*Tras la finalización de las obras…|Cuando acaban las obras, tío…|Después de que acabaron obras…',
        'm|"It is worth remembering that…"|*Conviene recordar que…|Conviene de recordar que…|Es conveniente recordando que…',
        't|It is estimated that the population will increase.|Se estima que la población aumentará.|Se estima que aumentará la población.',
        't|The hotel has a swimming pool. (formal)|El hotel dispone de piscina.|El hotel cuenta con piscina.|El hotel dispone de una piscina.',
        't|It should be noted that the results are positive.|Cabe destacar que los resultados son positivos.|Cabe señalar que los resultados son positivos.'
      ]
    }
  ],
  reading: {
    title: 'La Alhambra de Granada',
    intro: 'Text from an official cultural heritage website.',
    text: `La Alhambra es un complejo monumental situado sobre la colina de la Sabika, en Granada. Fue construida principalmente entre los siglos XIII y XIV por la dinastía nazarí, la última dinastía musulmana de la península ibérica, que convirtió el antiguo recinto militar en una ciudad palatina. Su nombre procede del árabe *al-Qal'a al-hamra*, que significa "el castillo rojo", debido al color de sus muros.

El conjunto está formado por varios palacios, jardines, torres y una fortaleza, la Alcazaba. Cabe destacar los Palacios Nazaríes, considerados una de las obras maestras del arte islámico en el mundo, y el famoso Patio de los Leones, cuya fuente fue restaurada entre 2002 y 2012. Asimismo, el Generalife, la antigua residencia de verano de los sultanes, dispone de unos jardines de extraordinaria belleza.

Tras la conquista de Granada por los Reyes Católicos en 1492, la Alhambra se convirtió en residencia real cristiana. En el siglo XVI, el emperador Carlos V mandó construir en su interior un palacio renacentista que nunca llegó a finalizarse por completo. Durante los siglos XVIII y XIX, el conjunto fue abandonado y sufrió graves daños, debido en parte a la ocupación de las tropas francesas, que llegaron a volar varias torres.

Su recuperación comenzó en el siglo XIX, gracias en gran medida al interés de escritores románticos como el estadounidense Washington Irving, cuyos *Cuentos de la Alhambra* despertaron la curiosidad internacional. En 1984, la Alhambra y el Generalife fueron declarados Patrimonio de la Humanidad por la UNESCO.

En la actualidad, el monumento es visitado por más de dos millones de personas al año. Dado que el número de visitantes diarios está limitado, se recomienda adquirir las entradas con varias semanas de antelación.`,
    gloss: `
la colina = hill
la dinastía nazarí = Nasrid dynasty
el recinto = enclosure, site
palatino/a = palace (adj.)
proceder de = to come from
el muro = wall
la fortaleza = fortress
cuyo/a = whose
la fuente = fountain
renacentista = Renaissance (adj.)
llegar a + inf. = to come to, to end up
las tropas = troops
volar = to blow up
en gran medida = to a large extent
despertar = to awaken
adquirir = to acquire, to buy
con antelación = in advance`,
    q: [
      'm|When was the Alhambra mainly built?|*13th–14th centuries|in 1492|in the 16th century',
      'm|Who built it?|*the Nasrid dynasty|the Catholic Monarchs|Carlos V',
      'm|What does its name mean?|*the red castle|the green hill|the lion palace',
      'm|What was the Generalife?|*the sultans\' summer residence|a fortress|a church',
      'm|When was the fountain of the Patio de los Leones restored?|*2002–2012|in 1492|in the 19th century',
      'm|What did Carlos V order to be built?|*a Renaissance palace|a mosque|a tower',
      'm|What caused serious damage in the 18th–19th centuries?|*abandonment and French troops|an earthquake|a fire',
      'm|Who helped spark international interest?|*Washington Irving|Carlos V|UNESCO',
      'm|When was it declared a World Heritage Site?|*1984|1492|2012',
      'tf|Se pueden comprar entradas sin límite el mismo día.|F'
    ]
  },
  listening: {
    voices: { 'Guía': 'f', 'Turista': 'm' }, // speaker genders for text-to-speech
    title: 'La visita guiada',
    intro: 'A tour guide shows a group around the old town of Toledo.',
    script: `Guía: Buenos días a todos y bienvenidos a Toledo, la ciudad de las tres culturas. Les pido que se acerquen un poco, por favor. | Good morning, everyone, and welcome to Toledo, the city of three cultures. Please come a little closer.
Guía: Estamos delante de la catedral de Santa María. Su construcción fue iniciada en 1226 y no fue terminada hasta 1493, es decir, más de doscientos cincuenta años después. | We're in front of the cathedral of Santa María. Its construction was begun in 1226 and not finished until 1493, that is, more than two hundred and fifty years later.
Turista: ¿Por qué se tardó tanto? | Why did it take so long?
Guía: Buena pregunta. Las obras fueron interrumpidas varias veces por falta de dinero y por guerras. Además, cabe señalar que en aquella época todo se hacía a mano. | Good question. The works were interrupted several times due to lack of money and wars. Also, it's worth pointing out that in those days everything was done by hand.
Guía: Si miran hacia arriba, verán la torre. Mide noventa y dos metros. En cambio, la segunda torre nunca llegó a construirse; en su lugar se levantó una cúpula. | If you look up, you'll see the tower. It's ninety-two metres high. On the other hand, the second tower was never built; a dome was built in its place.
Turista: ¿Y se puede subir? | And can you go up?
Guía: Sí, pero la entrada a la torre está limitada a grupos de veinte personas, y hoy ya está completa, lo siento. | Yes, but entry to the tower is limited to groups of twenty, and today it's already full, sorry.
Guía: Dentro de la catedral se conservan obras de El Greco, Goya y Caravaggio. El Greco, por cierto, vivió en Toledo casi cuarenta años, y muchos de sus cuadros fueron pintados aquí. | Inside the cathedral there are works by El Greco, Goya and Caravaggio. El Greco, by the way, lived in Toledo for almost forty years, and many of his paintings were painted here.
Guía: A continuación visitaremos la sinagoga del Tránsito, que fue construida en el siglo XIV y que hoy alberga el Museo Sefardí. Les recuerdo que está prohibido hacer fotos con flash. | Next we'll visit the Synagogue of El Tránsito, which was built in the 14th century and today houses the Sephardic Museum. I remind you that flash photography is forbidden.
Turista: ¿Cuánto dura la visita completa? | How long does the full visit last?
Guía: Unas tres horas. Y al final, si les apetece, les recomiendo probar el mazapán de Toledo, que se elabora en los conventos desde hace siglos. | About three hours. And at the end, if you feel like it, I recommend trying Toledo marzipan, which has been made in the convents for centuries.`,
    q: [
      'm|What is Toledo called?|*the city of three cultures|the imperial city of gold|the red city',
      'm|When was the cathedral\'s construction begun?|*1226|1493|1326',
      'm|Why did it take so long?|*lack of money and wars|bad weather|lack of architects',
      'm|How tall is the tower?|*92 metres|29 metres|120 metres',
      'm|What was built instead of the second tower?|*a dome|a chapel|nothing',
      'tf|Hoy se puede subir a la torre.|F',
      'm|Which painter lived in Toledo for almost forty years?|*El Greco|Goya|Caravaggio',
      'm|What does the Synagogue of El Tránsito house today?|*the Sephardic Museum|a church|a library',
      'm|How long does the complete visit last?|*about three hours|one hour|all day',
      'm|What does the guide recommend at the end?|*trying Toledo marzipan|visiting the river|buying a sword'
    ]
  },
  production: {
    writing: `Write a formal text (**230–260 words**) for a tourist information website about a monument, building or historical place in your country or city. Include:
- at least five *ser* passives in different tenses (with agents where relevant)
- at least two passive *se* and one *estar* + participle
- at least three formal impersonal expressions (*cabe destacar, se estima, conviene recordar…*)
- at least four formal connectors (*asimismo, no obstante, dado que, tras…*) and two nominalisations`,
    words: '230–260',
    model: `EL PUENTE DE LA TORRE DE LONDRES (TOWER BRIDGE)

El Tower Bridge es uno de los símbolos más reconocibles de Londres. Fue diseñado por el arquitecto Horace Jones y el ingeniero John Wolfe Barry, y su construcción fue llevada a cabo entre 1886 y 1894. Se estima que en las obras participaron unos cuatrocientos trabajadores.

Cabe destacar que el puente fue concebido para permitir el paso de los grandes barcos que llegaban al puerto de Londres. Por ello, dispone de dos plataformas basculantes que pueden levantarse en pocos minutos. En la actualidad, el puente se abre unas ochocientas veces al año, y el horario de apertura es publicado con antelación en su página web.

Tras su inauguración, que fue presidida por el príncipe de Gales en 1894, el puente recibió duras críticas por su estilo neogótico. No obstante, con el paso del tiempo se convirtió en uno de los monumentos más queridos de la ciudad.

Asimismo, conviene recordar que las pasarelas superiores, que estuvieron cerradas al público durante décadas, fueron reabiertas en 1982. Desde 2014, disponen de un suelo de cristal desde el que se puede contemplar el tráfico a cuarenta y dos metros de altura.

Dado que el número de visitantes es muy elevado durante el verano, se recomienda la adquisición de entradas por internet. Actualmente, el puente está completamente restaurado y es visitado por cientos de miles de personas cada año.`,
    checklist: ['*ser* passive: participle agrees with the subject', 'Passive *se* without *por* + agent', '*estar* + participle for states', 'Formal vocabulary and connectors; no colloquialisms'],
    speaking: `Prepare a 3-minute guided tour of a place you know well, in a formal, informative style, using passives (*fue construido, fue destruido, ha sido restaurado*) and impersonal expressions. Then explain the same information informally to a friend, and notice the change of register.`
  }
});
