SP.unit({
  id: 'a2u01',
  title: '¿Alguna vez…? Experiences',
  time: '10–11 hours over one week',
  goals: [
    'Form the **pretérito perfecto** (*he hablado, has comido…*) and irregular participles',
    'Talk about life experiences (*¿Alguna vez has…?*)',
    'Talk about what you have done today, this week, this year',
    'Use *ya*, *todavía no*, *nunca*, *alguna vez*, *varias veces*',
    'Place object and reflexive pronouns correctly with compound tenses'
  ],
  culture: {
    title: 'Spain vs Latin America: two ways to talk about the recent past',
    text: `In **Spain** (especially the centre and north), the **pretérito perfecto** is used for anything that happened *today*, *this week*, *this year*, or in a period that hasn't finished: *Esta mañana **he desayunado** café.*

In most of **Latin America** (and the Canary Islands and parts of north-west Spain), people prefer the simple past (*pretérito indefinido*, Unit 2) even for today: *Esta mañana **desayuné** café.* The pretérito perfecto is used more for experiences and things that continue into the present.

> Both are correct. This course teaches the Spain-standard use, and you will recognise the other immediately.`
  },
  vocab: `
# Experiences
alguna vez = ever
nunca = never
una vez = once
dos veces = twice
varias veces = several times
muchas veces = many times
ya = already, yet (questions)
todavía no = not yet
aún no = not yet
hace poco = recently, a short time ago
últimamente = lately
# Time expressions (unfinished periods)
hoy = today
esta mañana = this morning
esta semana = this week
este mes = this month
este año = this year
este verano = this summer
hasta ahora = until now
en mi vida = in my life
# Adventures & activities
probar (o>ue) = to try, to taste
conocer a alguien = to meet someone (for the first time)
ganar = to win; to earn
perder (e>ie) = to lose; to miss (a train)
romper = to break
romperse (un brazo) = to break (an arm)
saltar = to jump
subir a = to climb, to go up
bucear = to scuba dive
hacer paracaidismo = to go skydiving
montar a caballo = to ride a horse
hacer un crucero = to go on a cruise
dar la vuelta al mundo = to travel around the world
hacer autostop = to hitchhike
dormir al aire libre = to sleep outdoors
acampar = to camp
cantar en público = to sing in public
salir en la tele = to be on TV
ver un eclipse = to see an eclipse
el premio = prize
el récord = record
el famoso / la famosa = celebrity
el extranjero = abroad; foreigner
la aventura = adventure
la experiencia = experience
increíble = incredible
inolvidable = unforgettable
emocionante = exciting
peligroso/a = dangerous
asustado/a = scared
# Irregular participles
hecho = done, made (hacer)
dicho = said (decir)
visto = seen (ver)
escrito = written (escribir)
vuelto = returned (volver)
puesto = put (poner)
abierto = opened (abrir)
roto = broken (romper)
muerto = died, dead (morir)
descubierto = discovered (descubrir)
`,
  grammar: [
    {
      title: 'The pretérito perfecto: form',
      explain: `
The **pretérito perfecto** = present of **haber** + **past participle**. It is the equivalent of the English present perfect (*I have spoken*).

| | haber | + participle |
|---|---|---|
| yo | **he** | hablado |
| tú | **has** | comido |
| él / ella / usted | **ha** | vivido |
| nosotros/as | **hemos** | viajado |
| vosotros/as | **habéis** | bebido |
| ellos / ellas / ustedes | **han** | salido |

## Regular participles
| -ar → **-ado** | -er / -ir → **-ido** |
|---|---|
| hablar → habl**ado** | comer → com**ido**, vivir → viv**ido** |
> The participle **never changes** in compound tenses: *Ella ha comido, ellas han comido* (not ~~comidas~~).
> **leer → leído, oír → oído, traer → traído**: an accent is needed on the í.

## Irregular participles (learn by heart!)
| Infinitive | Participle | Infinitive | Participle |
|---|---|---|---|
| hacer | **hecho** | abrir | **abierto** |
| decir | **dicho** | escribir | **escrito** |
| ver | **visto** | romper | **roto** |
| poner | **puesto** | morir | **muerto** |
| volver | **vuelto** | descubrir | **descubierto** |
| resolver | **resuelto** | ir | ido (regular!) |
Compounds keep the irregularity: *devolver → devuelto, describir → descrito, deshacer → deshecho*.

## Word order
**Nothing** goes between *haber* and the participle. Pronouns and *no* go **before** *haber*:
>> No he visto la película. | I haven't seen the film.
>> ¿Lo has leído? | Have you read it?
>> Me he levantado tarde. | I got up late (today).
>> Todavía no se han despertado. | They haven't woken up yet.`,
      ex: [
        'f|Yo {he} trabajado mucho hoy.|(haber)',
        'f|¿Tú {has} estado en Perú?|(haber)',
        'f|Nosotros {hemos} comido paella.|(haber)',
        'f|Mis padres {han} viajado a China.|(haber)',
        'f|¿Vosotros {habéis} terminado?|(haber)',
        'f|Ana ha {hablado} con el jefe.|(hablar)',
        'f|Hemos {vivido} en tres países.|(vivir)',
        'f|¿Has {leído} este libro?|(leer)',
        'f|¿Qué has {hecho} hoy?|(hacer)',
        'f|Nunca he {visto} el mar.|(ver)',
        'f|Mi hijo ha {escrito} un cuento.|(escribir)',
        'f|¿Dónde has {puesto} mis llaves?|(poner)',
        'f|Los niños han {roto} la ventana.|(romper)',
        'f|¿Ya han {vuelto} tus padres?|(volver)',
        'f|Me han {dicho} que hay huelga.|(decir)',
        'f|¿Quién ha {abierto} la puerta?|(abrir)',
        'm|Which is correct?|*No lo he visto.|No he lo visto.|He no lo visto.',
        'm|Which is correct?|*Ellas han llegado.|Ellas han llegadas.|Ellas son llegado.',
        'm|Which is correct?|*Me he duchado.|He me duchado.|He duchádome.',
        't|I have eaten.|He comido.|Yo he comido.',
        't|Have you seen my phone? (informal)|¿Has visto mi móvil?|¿Has visto mi celular?',
        't|We haven\'t done the homework.|No hemos hecho los deberes.',
        'c|He escribido una carta.|He escrito una carta.',
        'c|Hemos volvido a casa.|Hemos vuelto a casa.'
      ]
    },
    {
      title: 'Uses: experiences and the recent past',
      explain: `
## 1. Life experiences (without saying when)
>> ¿Alguna vez has estado en México? | Have you ever been to Mexico?
>> He probado el sushi varias veces. | I've tried sushi several times.
>> Nunca he montado a caballo. | I've never ridden a horse.
>> Mi abuela ha viajado por todo el mundo. | My grandmother has travelled all over the world.

## 2. Actions in a time period that hasn't finished
With **hoy, esta mañana, esta semana, este mes, este año, este verano, últimamente, hasta ahora…**
>> Esta semana he trabajado mucho. | This week I've worked a lot.
>> Hoy me he levantado a las seis. | Today I got up at six.
>> Este año hemos ido dos veces a la playa. | This year we've been to the beach twice.

## 3. Very recent actions (Spain)
>> ¿Qué ha pasado? —Se ha roto el vaso. | What's happened? The glass has broken.
>> Hace poco he visto a tu hermano. | I saw your brother recently.

## Answering "¿Alguna vez…?"
| | |
|---|---|
| Sí, una vez / dos veces / muchas veces. | Yes, once / twice / many times. |
| No, nunca. / No, nunca he… | No, never. / No, I've never… |
| No, todavía no. (but I want to) | No, not yet. |

!> English often uses the simple past where Spanish (Spain) uses the perfecto: *I got up late today* = **Hoy me he levantado tarde**. If the time period includes *now* (today, this week…), use the perfecto.`,
      ex: [
        'f|¿Alguna vez {has} {estado} en Argentina?|(estar, tú)',
        'f|Nunca {he} {probado} el pulpo.|(probar, yo)',
        'f|Esta mañana {he} {ido} al médico.|(ir, yo)',
        'f|Este año mis hijos {han} {aprendido} a nadar.|(aprender)',
        'f|Hoy nosotros {hemos} {comido} en un restaurante.|(comer)',
        'f|¿Qué te {ha} {pasado}?|(pasar)',
        'f|Últimamente {he} {dormido} muy mal.|(dormir, yo)',
        'm|—¿Has hecho paracaidismo alguna vez? —No, ___.|*nunca|ya|siempre',
        'm|"Have you ever…?"|*¿Alguna vez has…?|¿Nunca has…?|¿Ya vez has…?',
        'm|Which time expression goes with the pretérito perfecto?|*esta semana|ayer|el año pasado',
        'm|"Today I got up at seven." (Spain)|*Hoy me he levantado a las siete.|Hoy me levanto a las siete.|Hoy he me levantado a las siete.',
        'm|—¿Has estado en Cuba? —Sí, ___.|*dos veces|nunca|todavía no',
        't|Have you ever been to Spain? (informal)|¿Alguna vez has estado en España?|¿Has estado alguna vez en España?|¿Has estado en España alguna vez?',
        't|I have never ridden a horse.|Nunca he montado a caballo.|No he montado nunca a caballo.|No he montado a caballo nunca.',
        't|This week we have worked a lot.|Esta semana hemos trabajado mucho.',
        't|What has happened?|¿Qué ha pasado?',
        'o|Mi hermano ha visitado Japón tres veces.|My brother has visited Japan three times.',
        'c|Esta mañana he levantado tarde.|Esta mañana me he levantado tarde.'
      ]
    },
    {
      title: 'Ya, todavía no, aún',
      explain: `
## Ya: already / yet (in questions)
>> Ya he comido. | I've already eaten.
>> ¿Ya has terminado? | Have you finished yet? / Have you already finished?

## Todavía no / aún no: not yet
>> —¿Has hecho la maleta? —Todavía no. | Have you packed your suitcase? Not yet.
>> Aún no he visto la nueva serie. | I haven't seen the new series yet.

## Position
**Ya** and **todavía no** usually go **before** the verb group. They can also go at the end:
>> Todavía no he llamado a mi madre. = No he llamado a mi madre todavía. | I haven't called my mother yet.

## A to-do list
| ✓ Ya he… | ✗ Todavía no he… |
|---|---|
| Ya he comprado los billetes. | Todavía no he reservado el hotel. |
| Ya he hecho la maleta. | Todavía no he cambiado dinero. |
| Ya he imprimido / impreso la tarjeta de embarque. | Todavía no he cerrado las ventanas. |

> **todavía** alone (positive) means *still*: *Todavía vivo con mis padres* = I still live with my parents.`,
      ex: [
        'm|"I\'ve already done it."|*Ya lo he hecho.|Todavía lo he hecho.|Lo he ya hecho.',
        'm|"Not yet."|*Todavía no.|Ya no.|Nunca.',
        'm|"Have you called yet?"|*¿Ya has llamado?|¿Todavía has llamado?|¿Has ya llamado?',
        'm|"I still live in London."|*Todavía vivo en Londres.|Ya vivo en Londres.|Todavía no vivo en Londres.',
        'm|"Ya no" means…|*not any more|not yet|already',
        'f|—¿Has comprado el pan? —Sí, {ya} lo he comprado.|',
        'f|—¿Has visto la película? —No, {todavía} no.|',
        'f|{Aún} no he terminado el informe.|',
        'f|¿{Ya} habéis cenado?|',
        't|I haven\'t finished yet.|Todavía no he terminado.|Aún no he terminado.|No he terminado todavía.',
        't|We\'ve already bought the tickets.|Ya hemos comprado los billetes.|Ya hemos comprado las entradas.',
        't|Have you packed your suitcase yet? (informal)|¿Ya has hecho la maleta?|¿Has hecho la maleta ya?',
        'o|Todavía no he reservado el hotel.|I haven\'t booked the hotel yet.',
        'c|He ya comido.|Ya he comido.'
      ]
    }
  ],
  reading: {
    title: '«Nunca es tarde»: la abuela aventurera',
    intro: 'A local newspaper interviews Dolores, an 82-year-old woman who is famous on social media for her adventures.',
    text: `Dolores Gil tiene ochenta y dos años, vive en un pueblo de Cuenca y tiene más de doscientos mil seguidores en las redes sociales. ¿Por qué? Porque en los últimos cinco años ha hecho cosas increíbles.

"Toda mi vida he trabajado mucho: en el campo, en casa, con mis cinco hijos... Nunca he tenido tiempo para mí", explica. "Cuando murió mi marido, mi nieta me dijo: 'Abuela, ¿qué quieres hacer?'. Y yo hice una lista".

Desde entonces, Dolores ha saltado en paracaídas, ha montado en globo en Turquía y ha buceado en el mar Caribe. También ha aprendido a usar el ordenador y ha escrito un pequeño libro con sus recetas. "Mi nieta lo ha publicado en internet y ¡lo han leído miles de personas!".

Este año ha sido especial: ha viajado por primera vez a América. "He visitado Nueva York y he visto la Estatua de la Libertad. ¡Qué emoción!". ¿Y qué no ha hecho todavía? "Todavía no he visto la nieve de cerca, de verdad. Y nunca he cantado en público. Quiero hacer las dos cosas antes de los noventa".

¿Su consejo para los jóvenes? "La vida es corta. No hay que esperar. ¡Nunca es tarde!".`,
    gloss: `
el seguidor = follower
las redes sociales = social networks
el campo = countryside; farm work
cuando murió = when … died (past)
me dijo = told me (past)
hice = I made (past)
desde entonces = since then
saltar en paracaídas = to skydive
montar en globo = to ride in a hot-air balloon
la receta = recipe
publicar = to publish
por primera vez = for the first time
de cerca = close up
el consejo = advice
corto/a = short`,
    q: [
      'm|How old is Dolores?|*82|90|72',
      'm|Why is she famous?|*for her adventures on social media|she wrote a famous novel|she is a TV presenter',
      'm|Why has she never had time for herself?|*she has always worked a lot, in the fields, at home and with her children|she was ill|she lived abroad',
      'm|Who helped her start her list?|*her granddaughter|her husband|her son',
      'm|Where did she ride in a hot-air balloon?|*Turkey|the Caribbean|New York',
      'tf|Dolores ha escrito un libro de recetas.|T',
      'm|What has been special this year?|*she has travelled to America for the first time|she has learned to swim|she has sung in public',
      'm|What hasn\'t she done yet?|*seen snow close up and sung in public|been skydiving|used a computer',
      'm|What is her advice?|*Life is short; don\'t wait|Work hard|Travel with your family',
      'tf|Dolores ya ha cantado en público.|F'
    ]
  },
  listening: {
    title: 'El juego de "¿Alguna vez…?"',
    intro: 'Three friends play a game: they take turns asking "Have you ever…?" questions.',
    script: `Irene: Bueno, empiezo yo. Marcos, ¿alguna vez has comido insectos? | OK, I'll start. Marcos, have you ever eaten insects?
Marcos: Sí, una vez, en México. He probado los chapulines: son saltamontes fritos con limón y chile. | Yes, once, in Mexico. I've tried chapulines: they're fried grasshoppers with lime and chilli.
Irene: ¡Qué asco! ¿Y te han gustado? | Gross! And did you like them?
Marcos: Pues sí, están muy ricos. Ahora pregunto yo. Celia, ¿alguna vez te has roto un hueso? | Actually yes, they're really tasty. Now it's my turn. Celia, have you ever broken a bone?
Celia: Sí, dos veces. Me he roto el brazo esquiando y una pierna jugando al baloncesto. | Yes, twice. I've broken my arm skiing and a leg playing basketball.
Marcos: ¡Pobrecita! | Poor thing!
Celia: Ahora yo. Irene, ¿has salido alguna vez en la tele? | Now me. Irene, have you ever been on TV?
Irene: Sí, ¡en un concurso de cocina! Pero no he ganado. He perdido en la final. | Yes, on a cooking competition! But I didn't win. I lost in the final.
Celia: ¡No me digas! ¿Y por qué no nos has dicho nada? | No way! And why haven't you told us anything?
Irene: Porque me da vergüenza. Marcos, ¿alguna vez has dormido en un aeropuerto? | Because I'm embarrassed. Marcos, have you ever slept in an airport?
Marcos: Muchas veces. He perdido muchos vuelos en mi vida. | Many times. I've missed lots of flights in my life.
Celia: Típico de Marcos. Y una más: ¿quién ha visto la aurora boreal? | Typical Marcos. And one more: who has seen the northern lights?
Irene: Yo todavía no, pero quiero ir a Noruega este invierno. | Not yet, but I want to go to Norway this winter.
Marcos: Yo tampoco la he visto. ¿Vamos juntos? | I haven't seen them either. Shall we go together?`,
    q: [
      'm|Where did Marcos eat insects?|*Mexico|Spain|Peru',
      'm|What are "chapulines"?|*fried grasshoppers|a type of chilli|small fish',
      'tf|A Marcos no le han gustado los chapulines.|F',
      'm|How many times has Celia broken a bone?|*twice|once|never',
      'm|How did Celia break her leg?|*playing basketball|skiing|running',
      'm|What TV programme was Irene on?|*a cooking competition|the news|a quiz show',
      'tf|Irene ha ganado el concurso.|F',
      'm|Why has Marcos slept in airports many times?|*he has missed many flights|he likes it|he works there',
      'm|Who has seen the northern lights?|*nobody|Irene|Marcos',
      'm|Where does Irene want to go this winter?|*Norway|Mexico|Iceland'
    ]
  },
  production: {
    writing: `Write a blog post called **"Mi lista de experiencias"** (**80–100 words**):
- three exciting things you have done in your life (with how many times)
- two things you have never done and don't want to do (*Nunca he… y no quiero…*)
- two things you haven't done yet but want to do (*Todavía no he…*)
- what you have done this week (at least three verbs, one irregular participle)`,
    words: '80–100',
    model: `En mi vida he hecho cosas muy emocionantes. He buceado en Egipto dos veces, he dormido en el desierto y he cantado en un concierto de mi pueblo. Nunca he hecho paracaidismo y no quiero hacerlo: ¡es muy peligroso! Tampoco he comido insectos. Todavía no he visitado Sudamérica, pero quiero ir a Perú. Y todavía no he visto un eclipse. Esta semana he trabajado mucho, he leído una novela y he escrito muchos correos. ¡Ah! Y hoy he probado una receta nueva.`,
    checklist: ['haber + participle; participle never changes', 'Irregular participles (*hecho, visto, escrito…*)', 'Pronouns before *haber* (*lo he visto, me he duchado*)', '*ya / todavía no / nunca / alguna vez* used correctly'],
    speaking: `Play "¿Alguna vez…?" alone: write ten questions on cards, pick one at a time and answer aloud with details (*Sí, una vez, en…*). Then describe everything you have done today from the moment you woke up, using only the pretérito perfecto.`
  }
});
