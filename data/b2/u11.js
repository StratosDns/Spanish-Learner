SP.unit({
  id: 'b2u11',
  title: 'Cuyo, el cual…: Precision',
  time: '14 hours over one week',
  goals: [
    'Use advanced relatives: *el cual / la cual / los cuales*, *cuyo/a/os/as*, *quien(es)*, *lo cual*',
    'Use relatives after prepositions (*en el que, con quien, por lo cual, gracias a la cual*)',
    'Distinguish **defining** and **non-defining** relative clauses (with commas)',
    'Use the neuter **lo**: *lo + adjective* (*lo bueno, lo mejor*), *lo que*, *lo + adj. + que* (*lo difícil que es*)',
    'Write precise, elegant sentences in formal and literary styles'
  ],
  culture: {
    title: 'Jorge Luis Borges and precision',
    text: `The Argentinian writer **Jorge Luis Borges** (1899–1986) is famous for his intellectual, precise prose and his labyrinths, mirrors and infinite libraries. His stories, such as *El Aleph* or *La biblioteca de Babel*, are full of complex sentences with relatives:

*La Biblioteca es una esfera **cuyo** centro cabal es cualquier hexágono, **cuya** circunferencia es inaccesible.*

Borges, **cuya** obra fue traducida a decenas de idiomas, never won the Nobel Prize, **lo cual** is still considered one of the great injustices in literary history.

> Notice: *cuyo* agrees with what is **possessed** (*centro*, *circunferencia*), not with the owner.`
  },
  vocab: `
# Relatives
que = that, which, who
quien / quienes = who, whom
el cual / la cual = which, who (formal)
los cuales / las cuales = which, who (formal, pl.)
lo cual = which (referring to a whole idea)
lo que = what; which (whole idea)
cuyo / cuya = whose
cuyos / cuyas = whose (pl.)
donde = where
en el que / en la que = in which
cuando = when
como = how, the way in which
cuanto = all that, as much as (formal)
# Neuter lo
lo bueno = the good thing
lo malo = the bad thing
lo mejor = the best thing
lo peor = the worst thing
lo importante = the important thing
lo curioso = the curious thing
lo raro = the strange thing
lo de… = the business about…, the matter of…
lo difícil que es = how difficult it is
a lo largo de = throughout
por lo menos = at least
a lo mejor = maybe
por lo visto = apparently
# Literature & ideas
el laberinto = labyrinth
el espejo = mirror
el relato = short story
la metáfora = metaphor
el símbolo = symbol
el personaje = character
el argumento = plot
el ensayo = essay
la obra = work
el autor / la autora = author
traducir = to translate
la traducción = translation
la injusticia = injustice
inaccesible = inaccessible
infinito/a = infinite
el hallazgo = discovery, find
el descubrimiento = discovery
el yacimiento = (archaeological) site
la excavación = excavation
el/la arqueólogo/a = archaeologist
el investigador / la investigadora = researcher
la hipótesis = hypothesis
demostrar (o>ue) = to prove
`,
  grammar: [
    {
      title: 'Defining and non-defining relatives; el cual, quien',
      explain: `
## Defining vs non-defining (explicativas)
| Defining (no commas) | Non-defining (with commas) |
|---|---|
| identifies **which** one | adds extra information |
| *Los alumnos **que** aprobaron recibirán el título.* (only those who passed) | *Los alumnos, **que** aprobaron, recibirán el título.* (all of them passed) |
| *quien* **not** possible without a preposition | *quien* possible: *Mi hermana, **quien** vive en Roma, …* |

## El cual / la cual / los cuales / las cuales
More formal than *el que*. Used:
- in **non-defining** clauses: *Visitamos la catedral, **la cual** fue construida en el siglo XII.*
- after **prepositions**, especially long ones: *el proyecto **gracias al cual**…, la razón **por la cual**…, el edificio **delante del cual**…*
!> *el cual* is **not** used in defining clauses without a preposition: ~~El libro el cual leí~~ → *El libro **que** leí.*

## Preposition + relative
| | |
|---|---|
| short prepositions (a, de, en, con, por) | *el que / el cual / quien (people)*: *la chica **con la que** / **con quien** hablé* |
| long prepositions (gracias a, a través de, delante de, según…) | usually *el cual*: *la beca **gracias a la cual** estudié* |
| place | *la casa **en la que** / **donde** nací* |

>> Esta es la razón por la cual dimití. | This is the reason why I resigned.
>> La empresa para la que trabajo es japonesa. | The company I work for is Japanese.
>> Los compañeros con quienes viajé eran muy simpáticos. | The colleagues I travelled with were very nice.

## Lo que / lo cual: referring to a whole idea
>> Llegó tarde otra vez, lo que / lo cual molestó al jefe. | He was late again, which annoyed the boss.
>> No entiendo lo que dices. (only *lo que* = "what") | I don't understand what you're saying.`,
      ex: [
        'f|Visitamos la catedral, {la} {cual} fue construida en el siglo XII.|',
        'f|Esta es la razón por la {cual} no vine.|',
        'f|La empresa para la {que} trabajo es japonesa.|',
        'f|Mis primos, {quienes/que} viven en Chile, vendrán en Navidad.|',
        'f|La chica con {quien} hablaba es mi vecina.|',
        'f|Consiguió una beca gracias a la {cual} pudo estudiar en Oxford.|',
        'f|No llamó, {lo} {cual/que} me preocupó mucho.|',
        'f|No entiendo {lo} {que} quieres decir.|',
        'f|La casa en la {que} nací ya no existe.|',
        'm|"The reason why I left"|*la razón por la cual me fui|la razón la cual me fui|la razón por cual me fui',
        'm|"He failed, which surprised everyone."|*Suspendió, lo cual sorprendió a todos.|Suspendió, el cual sorprendió a todos.|Suspendió, que lo sorprendió a todos.',
        'm|"The book I read" (defining)|*el libro que leí|el libro el cual leí|el libro quien leí',
        'm|"The students who passed (only those) will get the diploma."|*Los alumnos que aprobaron recibirán el diploma.|Los alumnos, que aprobaron, recibirán el diploma.',
        'm|"the colleagues I worked with"|*los compañeros con quienes trabajé|los compañeros quienes trabajé con|los compañeros con que quienes trabajé',
        't|This is the reason why I came.|Esta es la razón por la que vine.|Esta es la razón por la cual vine.',
        't|The company I work for is small.|La empresa para la que trabajo es pequeña.|La empresa para la cual trabajo es pequeña.',
        't|He didn\'t call, which worried me.|No llamó, lo cual me preocupó.|No llamó, lo que me preocupó.',
        'c|El hombre quien vive aquí es médico.|El hombre que vive aquí es médico.',
        'c|Perdió el tren, el cual le hizo llegar tarde.|Perdió el tren, lo cual le hizo llegar tarde.|Perdió el tren, lo que le hizo llegar tarde.'
      ]
    },
    {
      title: 'Cuyo: whose',
      explain: `
**Cuyo** means **whose**. It is a relative **adjective**: it goes before the noun and **agrees with the thing possessed**, not with the owner.

| | Possessed thing | Example |
|---|---|---|
| **cuyo** | masc. sing. | *el escritor **cuyo libro** leí* |
| **cuya** | fem. sing. | *la empresa **cuya sede** está en París* |
| **cuyos** | masc. pl. | *la mujer **cuyos hijos** viven aquí* |
| **cuyas** | fem. pl. | *el pueblo **cuyas casas** son blancas* |

>> Es un autor cuyas novelas se han traducido a treinta idiomas. | He is an author whose novels have been translated into thirty languages.
>> Conocí a una chica cuyo padre es astronauta. | I met a girl whose father is an astronaut.
>> El pueblo, cuyo nombre no recuerdo, estaba en la montaña. | The village, whose name I can't remember, was in the mountains.

## With prepositions
>> La profesora, de cuya clase guardo buenos recuerdos, se jubila. | The teacher, of whose class I have good memories, is retiring.
>> Es una ONG a cuyos voluntarios admiro mucho. | It's an NGO whose volunteers I really admire.

## Cuyo is formal
In everyday speech people often avoid it: *Conocí a una chica **que su padre** es astronauta* is very common, but it is considered **incorrect** in careful writing. Use *cuyo* in exams and formal texts!

!> **¿De quién?** (not *cuyo*) is used in **questions**: *¿**De quién** es este libro?* (Whose book is this?)`,
      ex: [
        'f|Es un escritor {cuyas} novelas son muy famosas.|',
        'f|Conocí a una chica {cuyo} padre es piloto.|',
        'f|La empresa, {cuya} sede está en Madrid, tiene mil empleados.|',
        'f|Es una ciudad {cuyos} habitantes son muy amables.|',
        'f|El pueblo, {cuyo} nombre no recuerdo, era precioso.|',
        'f|Hay estudiantes {cuyas} familias no pueden pagar la universidad.|',
        'f|¿De {quién} es este paraguas?|(question)',
        'm|"the man whose car was stolen"|*el hombre cuyo coche fue robado|el hombre cuyo el coche fue robado|el hombre que su coche fue robado (formal writing)',
        'm|"a writer whose books I love"|*un escritor cuyos libros me encantan|un escritor cuyo libros me encantan|un escritor cuyas libros me encantan',
        'm|Cuyo agrees with…|*the thing possessed|the owner|neither',
        'm|"Whose is this?" (question)|*¿De quién es esto?|¿Cuyo es esto?|¿Cúyo es esto?',
        'm|Which is correct in formal writing?|*Es una mujer cuya hija es médica.|Es una mujer que su hija es médica.|Es una mujer cuyo hija es médica.',
        't|She is a singer whose songs I know by heart.|Es una cantante cuyas canciones me sé de memoria.|Es una cantante cuyas canciones conozco de memoria.',
        't|I have a friend whose mother is a judge.|Tengo un amigo cuya madre es jueza.|Tengo una amiga cuya madre es jueza.|Tengo un amigo cuya madre es juez.',
        't|Whose car is it?|¿De quién es el coche?',
        'c|Es un país cuya los paisajes son increíbles.|Es un país cuyos paisajes son increíbles.',
        'c|Conocí a un hombre que su hijo vive en Perú.|Conocí a un hombre cuyo hijo vive en Perú.'
      ]
    },
    {
      title: 'The neuter "lo"',
      explain: `
**Lo** (neuter) turns adjectives, adverbs and clauses into abstract nouns.

## Lo + adjective = "the … thing / part"
>> Lo bueno de vivir aquí es el clima. | The good thing about living here is the climate.
>> Lo malo es que no hay trabajo. | The bad thing is that there's no work.
>> Lo mejor / lo peor fue el final. | The best / worst part was the ending.
>> Lo curioso es que nadie lo vio. | The curious thing is that nobody saw it.
>> Lo importante es participar. | The important thing is to take part.

## Lo + adjective/adverb + que = "how" (degree)
The adjective agrees with the noun!
>> No sabes lo difícil que es. | You don't know how difficult it is.
>> Me sorprendió lo bien que habla español. | I was surprised by how well he speaks Spanish.
>> ¿Has visto lo grandes que están tus hijos? | Have you seen how big your children have got?
>> Ya verás lo rápido que aprendes. | You'll see how quickly you learn.

## Lo que = what, the thing that
>> Lo que más me gusta es leer. | What I like most is reading.
>> Haz lo que quieras. | Do whatever you want.

## Lo de + noun / infinitive = the matter of…
>> ¿Te has enterado de lo de Juan? | Have you heard about Juan? (the thing that happened)
>> Lo de mudarnos me parece buena idea. | The idea of moving seems a good one to me.

## Fixed expressions
*a lo mejor* (maybe), *por lo menos* (at least), *por lo visto* (apparently), *a lo largo de* (throughout), *a lo lejos* (in the distance), *lo antes posible* (as soon as possible).`,
      ex: [
        'f|{Lo} bueno de esta ciudad es la comida.|(The good thing)',
        'f|Lo {peor} del viaje fue el vuelo.|(the worst)',
        'f|No sabes lo {difícil} que es encontrar piso.|(how difficult)',
        'f|Me sorprendió lo {bien} que cocina.|(how well)',
        'f|¡Mira lo {altas} que están tus hijas! (alto)|',
        'f|Lo {que} más me molesta es la impuntualidad.|',
        'f|¿Te has enterado de {lo} de Marta?|',
        'f|Por lo {visto}, van a cerrar la fábrica.|(apparently)',
        'f|Llámame lo antes {posible}.|(as soon as possible)',
        'm|"The important thing is to be healthy."|*Lo importante es tener salud.|El importante es tener salud.|La importante es tener salud.',
        'm|"You don\'t know how tired I am." (f.)|*No sabes lo cansada que estoy.|No sabes lo cansado que estoy yo misma.|No sabes cómo cansada estoy.',
        'm|"Have you heard about Pedro?" (what happened)|*¿Te has enterado de lo de Pedro?|¿Te has enterado del Pedro?|¿Te has enterado de que Pedro?',
        'm|"At least"|*por lo menos|a lo menos que|en lo menos',
        'm|"Apparently"|*por lo visto|a lo visto|lo de visto',
        't|The bad thing is that it\'s expensive.|Lo malo es que es caro.',
        't|You can\'t imagine how beautiful it is.|No te imaginas lo bonito que es.|No te puedes imaginar lo bonito que es.|No te imaginas lo bonita que es.',
        't|What I need is time.|Lo que necesito es tiempo.',
        'c|El mejor de la película es la música.|Lo mejor de la película es la música.',
        'c|No sabes lo difíciles que es este trabajo.|No sabes lo difícil que es este trabajo.'
      ]
    }
  ],
  reading: {
    title: 'El hallazgo de Atapuerca',
    intro: 'A popular science article about one of Europe\'s most important archaeological sites.',
    text: `La sierra de Atapuerca, situada a unos quince kilómetros de Burgos, es uno de los yacimientos arqueológicos más importantes del mundo, lo cual le valió la declaración de Patrimonio de la Humanidad por la UNESCO en el año 2000. Lo curioso es que fue descubierto casi por casualidad: a finales del siglo XIX, una compañía minera construyó un ferrocarril cuyas obras atravesaron la montaña y dejaron al descubierto varias cuevas llenas de fósiles.

Durante décadas, nadie se dio cuenta de lo extraordinario que era el lugar. No fue hasta 1978 cuando un equipo de investigadores, entre los cuales se encontraban los paleontólogos que hoy dirigen las excavaciones, empezó a trabajar allí de forma sistemática.

Lo que encontraron cambió la historia de la evolución humana en Europa. En la llamada Sima de los Huesos, un pozo de trece metros de profundidad, aparecieron los restos de casi treinta individuos de hace unos 430.000 años, lo que la convierte en la mayor acumulación de fósiles humanos de ese periodo en el mundo. Pero el hallazgo por el cual Atapuerca se hizo mundialmente famosa llegó en 1994: los restos de una especie hasta entonces desconocida, el *Homo antecessor*, cuya antigüedad supera los 800.000 años.

En 2007 se descubrió en la Sima del Elefante una mandíbula de hace 1,2 millones de años, gracias a la cual se sabe que los primeros europeos llegaron mucho antes de lo que se pensaba.

Hoy, los investigadores, cuyo trabajo continúa cada verano, siguen sorprendiéndose de lo mucho que queda por descubrir. Lo mejor, dicen, es que probablemente lo más importante todavía está bajo tierra.`,
    gloss: `
la sierra = mountain range
valer = to earn, to win
la compañía minera = mining company
el ferrocarril = railway
atravesar (e>ie) = to cross, to cut through
dejar al descubierto = to expose
el fósil = fossil
el/la paleontólogo/a = palaeontologist
la sima = chasm, pit
el pozo = shaft, well
los restos = remains
la acumulación = accumulation
la antigüedad = age, antiquity
la mandíbula = jaw
lo mucho que queda = how much remains`,
    q: [
      'm|Where is Atapuerca?|*about 15 km from Burgos|in Madrid|in the Pyrenees',
      'm|When was it declared a World Heritage Site?|*2000|1978|1994',
      'm|How was it discovered?|*by chance, when railway works exposed caves|by archaeologists in 1978|by tourists',
      'm|When did systematic excavations begin?|*1978|the late 19th century|2007',
      'm|How deep is the Sima de los Huesos?|*13 metres|30 metres|430 metres',
      'm|How old are the remains in the Sima de los Huesos?|*about 430,000 years|1.2 million years|800,000 years',
      'm|What was discovered in 1994?|*a previously unknown species, Homo antecessor|a jaw|a railway',
      'm|What did the 2007 jaw show?|*the first Europeans arrived much earlier than thought|Neanderthals lived there|nothing new',
      'tf|Los investigadores creen que ya se ha descubierto todo.|F',
      'm|In "una especie… cuya antigüedad supera los 800.000 años", "cuya" refers to…|*the species\' age|the researchers|the cave'
    ]
  },
  listening: {
    title: 'Lo bueno y lo malo de vivir en el extranjero',
    intro: 'A podcast episode in which Lena, a German who has lived in Mexico City for six years, is interviewed.',
    script: `Presentador: Hoy hablamos con Lena, una alemana que vive en Ciudad de México desde hace seis años. Lena, ¿qué es lo mejor de vivir aquí? | Today we're talking to Lena, a German woman who has lived in Mexico City for six years. Lena, what's the best thing about living here?
Lena: Sin duda, la gente. Lo que más me sorprendió al llegar fue lo amables que son todos. Mis vecinos, a quienes no conocía de nada, me invitaron a comer el primer domingo. | Without a doubt, the people. What surprised me most when I arrived was how kind everyone is. My neighbours, whom I didn't know at all, invited me for lunch on the first Sunday.
Presentador: ¿Y lo peor? | And the worst thing?
Lena: El tráfico, claro. No te imaginas lo largo que puede ser un trayecto de diez kilómetros en hora punta. Y lo de la contaminación también es un problema, sobre todo en primavera. | The traffic, of course. You can't imagine how long a ten-kilometre journey can be at rush hour. And the pollution thing is a problem too, especially in spring.
Presentador: ¿Cómo aprendiste español? | How did you learn Spanish?
Lena: Empecé con una profesora cuyo método era muy curioso: solo me dejaba hablar de comida. Por lo visto, decía que en México todo empieza en la mesa, lo cual, ahora lo sé, es completamente cierto. | I started with a teacher whose method was very unusual: she only let me talk about food. Apparently, she said that in Mexico everything starts at the table, which, I now know, is completely true.
Presentador: ¿Hay algo que todavía te cueste? | Is there anything you still find hard?
Lena: Lo de la puntualidad. En Alemania, si quedas a las ocho, llegas a las ocho menos cinco. Aquí, a las ocho y media, si tienes suerte. Al principio me ponía nerviosísima, pero lo importante es adaptarse. | The punctuality thing. In Germany, if you arrange to meet at eight, you arrive at five to eight. Here, at half past eight, if you're lucky. At first I got really nervous, but the important thing is to adapt.
Presentador: ¿Volverías a Alemania? | Would you go back to Germany?
Lena: A lo mejor algún día, por mis padres, con quienes hablo todos los días por videollamada. Pero de momento, lo que tengo claro es que este es mi hogar. | Maybe some day, for my parents, whom I talk to every day by video call. But for now, what I'm sure about is that this is my home.`,
    q: [
      'm|How long has Lena lived in Mexico City?|*six years|six months|sixteen years',
      'm|What is the best thing about living there, according to Lena?|*the people|the food|the weather',
      'm|What did her neighbours do?|*invited her for lunch on the first Sunday|helped her find a job|taught her Spanish',
      'm|What is the worst thing?|*the traffic|the people|the noise',
      'm|When is pollution a particular problem?|*especially in spring|in winter|at night',
      'm|What was unusual about her teacher\'s method?|*she only let her talk about food|she only used songs|she never corrected her',
      'm|What does Lena still find hard?|*punctuality|the food|the language',
      'm|What does she say is the important thing?|*to adapt|to be on time|to speak perfectly',
      'm|How often does she talk to her parents?|*every day by video call|once a week|rarely',
      'tf|Lena tiene claro que quiere volver a Alemania pronto.|F'
    ]
  },
  production: {
    writing: `Choose **one** (**230–260 words**):
- **A.** Write an encyclopedia-style text about a person, place or discovery you find fascinating.
- **B.** Write a blog post: *Lo bueno y lo malo de…* (living abroad, working from home, being an only child…).
Use at least: three *cuyo/a/os/as*, three *preposition + el que / el cual*, two *lo cual / lo que* referring to a whole idea, two non-defining clauses with commas, and five uses of neuter *lo* (*lo bueno, lo difícil que…, lo de…*).`,
    words: '230–260',
    model: `Lo bueno y lo malo de ser hija única

Soy hija única, lo cual, durante mi infancia, me parecía una gran injusticia. Mis amigos, cuyas casas estaban siempre llenas de hermanos, ruido y peleas, me parecían los niños más afortunados del mundo. Hoy, con treinta y cinco años, veo las cosas de otra manera.

Lo bueno de ser hija única es evidente: nunca tuve que compartir mi habitación, mis juguetes ni la atención de mis padres, con quienes siempre he tenido una relación muy cercana. Además, aprendí a estar sola y a disfrutar de mi propia compañía, lo que me ha ayudado mucho en la vida adulta. No te imaginas lo tranquilos que eran los domingos en mi casa.

Lo malo, sin embargo, también existe. Lo más difícil llega ahora, cuando mis padres se hacen mayores y todas las decisiones dependen de mí. Mi madre, cuya salud ha empeorado este año, vive a trescientos kilómetros, razón por la cual paso muchos fines de semana en la carretera. Envidio a mis amigas, cuyos hermanos se reparten esas responsabilidades.

Lo curioso es que, gracias a esa soledad, construí amistades muy fuertes. Mi mejor amiga, a la cual conozco desde los seis años, es para mí como la hermana que no tuve. Y lo de ser hija única, del cual tanto me quejaba de niña, me ha convertido en una persona independiente.

En resumen, lo importante no es cuántos hermanos tienes, sino las personas de las que te rodeas.`,
    checklist: ['*cuyo* agrees with the thing possessed', 'Preposition before the relative (*con quien, por la cual*)', '*lo cual / lo que* for whole ideas; *lo* + adj. + *que*', 'Commas around non-defining clauses'],
    speaking: `Talk for two minutes about *Lo bueno y lo malo de…* your job, your city and learning Spanish. Then describe five people you know using *cuyo*: *Tengo un vecino cuyo perro…, una amiga cuyos padres…*`
  }
});
