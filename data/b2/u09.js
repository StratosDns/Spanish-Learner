SP.unit({
  id: 'b2u09',
  title: 'Se volvió loco: Change',
  time: '14 hours over one week',
  goals: [
    'Use the **verbs of change**: *ponerse, volverse, hacerse, quedarse, convertirse en, llegar a ser*',
    'Choose the right verb according to the type of change (sudden, permanent, voluntary, result…)',
    'Use pronominal verbs of emotion (*enfadarse, alegrarse, preocuparse*) and *ponerse* + adjective',
    'Describe personal transformations, social changes and how places have changed',
    'Use expressions like *cada vez más*, *seguir* + gerund, *ir* + gerund for gradual change'
  ],
  culture: {
    title: 'Spain: a country transformed',
    text: `Few countries have changed as quickly as Spain in the last 50 years:
- From a **dictatorship** (until 1975) to a democracy with a new Constitution in **1978**.
- From an emigrant country to one that **receives** millions of immigrants: around 18% of residents were born abroad.
- From a mostly rural, Catholic society to one of the most **secular and progressive** in Europe: Spain was the third country in the world to legalise same-sex marriage (**2005**).
- From a poor economy to the world's **second most-visited country** by tourists.

> In Spanish you could say: *España **se ha convertido en** un país moderno; **se ha vuelto** más tolerante; **se ha hecho** rica… pero también **se ha quedado** sin jóvenes en muchos pueblos.*`
  },
  vocab: `
# Verbs of change
ponerse + adj. = to become (sudden, temporary: mood, appearance)
volverse + adj. = to become (lasting change in character)
hacerse + noun/adj. = to become (gradual, often voluntary: profession, religion, wealth)
quedarse + adj. = to be left, to end up (result, often negative)
convertirse en + noun = to turn into, to become
llegar a ser = to (eventually) become (after effort)
transformarse en = to be transformed into
pasar a ser = to become (change of category)
cambiar = to change
evolucionar = to evolve
crecer = to grow
envejecer = to grow old
madurar = to mature
mejorar = to improve
empeorar = to get worse
# Emotions (pronominal)
enfadarse = to get angry
enojarse = to get angry (Latin America)
alegrarse = to become happy
entristecerse = to become sad
preocuparse = to get worried
asustarse = to get scared
aburrirse = to get bored
cansarse = to get tired
enamorarse de = to fall in love with
emocionarse = to get emotional
avergonzarse (o>ue) = to feel ashamed
sorprenderse = to be surprised
ponerse rojo = to blush
ponerse pálido = to go pale
ponerse nervioso = to get nervous
ponerse de mal humor = to get in a bad mood
# Results
quedarse sordo / ciego = to go deaf / blind
quedarse calvo = to go bald
quedarse viudo/a = to be widowed
quedarse embarazada = to get pregnant
quedarse sin trabajo = to lose one's job
quedarse dormido/a = to fall asleep; to oversleep
quedarse de piedra = to be stunned
quedarse en blanco = to go blank
# Gradual change
cada vez más / menos = more and more / less and less
poco a poco = little by little
ir + gerundio = to gradually …
seguir + gerundio = to keep on …
a medida que = as (progressively)
el cambio = change
la transformación = transformation
la evolución = evolution
el proceso = process
`,
  grammar: [
    {
      title: 'Ponerse, volverse, quedarse',
      explain: `
English uses "become / get / go / turn" for many changes. Spanish chooses the verb according to **the type of change**.

## Ponerse + adjective: sudden, temporary change (mood, physical state, appearance)
>> Se puso rojo cuando lo vio. | He went red when he saw her.
>> Me pongo nerviosa antes de los exámenes. | I get nervous before exams.
>> Cuando le dieron la noticia, se puso muy contenta. | When they gave her the news, she became very happy.
>> El cielo se puso negro. | The sky turned black.

## Volverse + adjective: deep, lasting change in personality or character (often negative or surprising)
>> Desde que es famoso, se ha vuelto muy arrogante. | Since he became famous, he's become very arrogant.
>> Con los años se volvió más tolerante. | Over the years she became more tolerant.
>> ¿Te has vuelto loco? | Have you gone mad?

## Quedarse + adjective: result of a process or event (often negative, involuntary)
>> Se quedó ciego a los cincuenta años. | He went blind at fifty.
>> Mi tía se quedó viuda muy joven. | My aunt was widowed very young.
>> Me quedé sin trabajo en 2020. | I lost my job in 2020.
>> Se quedó dormido en el sofá. | He fell asleep on the sofa.
>> Nos quedamos de piedra. | We were stunned.

## Many emotions have their own pronominal verb
*enfadarse* (= ponerse enfadado), *alegrarse, preocuparse, asustarse, cansarse, aburrirse, enamorarse…*
>> Se enfadó muchísimo. | She got really angry.`,
      ex: [
        'f|Cuando la vio, se {puso} rojo. (ponerse, past)|',
        'f|Siempre me {pongo} nervioso en las entrevistas. (ponerse)|',
        'f|Desde que ganó la lotería, se ha {vuelto} muy egoísta. (volverse)|',
        'f|¿Te has {vuelto} loco? ¡No puedes hacer eso! (volverse)|',
        'f|Mi abuelo se {quedó} sordo a los ochenta años. (quedarse, past)|',
        'f|Con la crisis, muchas personas se {quedaron} sin trabajo. (quedarse)|',
        'f|Me {quedé} dormido y llegué tarde. (quedarse, yo, past)|',
        'f|Al oír la noticia, se {puso} pálida. (ponerse)|',
        'f|Con la edad, mi padre se ha {vuelto} más tranquilo. (volverse)|',
        'm|"She got very nervous." (temporary)|*Se puso muy nerviosa.|Se volvió muy nerviosa.|Se quedó muy nerviosa.',
        'm|"He has become very bitter." (personality)|*Se ha vuelto muy amargado.|Se ha puesto muy amargado.|Se ha hecho muy amargado.',
        'm|"She was widowed at forty."|*Se quedó viuda a los cuarenta.|Se puso viuda a los cuarenta.|Se volvió viuda a los cuarenta.',
        'm|"I went blank in the exam."|*Me quedé en blanco en el examen.|Me puse en blanco en el examen.|Me volví blanco en el examen.',
        'm|"We were stunned."|*Nos quedamos de piedra.|Nos pusimos de piedra.|Nos volvimos piedras.',
        't|He went red.|Se puso rojo.',
        't|She has become very selfish.|Se ha vuelto muy egoísta.',
        't|I fell asleep on the sofa.|Me quedé dormido en el sofá.|Me quedé dormida en el sofá.',
        'c|Cuando lo vio, se volvió muy contento. (temporary)|Cuando lo vio, se puso muy contento.',
        'c|Mi vecino se puso calvo muy joven.|Mi vecino se quedó calvo muy joven.'
      ]
    },
    {
      title: 'Hacerse, convertirse en, llegar a ser',
      explain: `
## Hacerse + noun/adjective: gradual change, often voluntary or through effort
| | |
|---|---|
| profession | *Se hizo **médico** después de muchos años de estudio.* |
| religion, ideology | *Se hizo **budista** / **vegetariana** / **socialista**.* |
| wealth, fame | *Se hizo **rico** / **famoso** con su primera novela.* |
| age, time | *Se está haciendo **mayor**. Se hace **tarde**.* |
| friendship | *Nos hicimos **amigos** en la universidad.* |

## Convertirse en + noun: transformation (radical change, often unexpected)
>> El pequeño pueblo se convirtió en un destino turístico. | The small village turned into a tourist destination.
>> La rana se convirtió en príncipe. | The frog turned into a prince.
>> Con los años, su hobby se convirtió en su profesión. | Over the years, her hobby became her profession.
!> *Convertirse* always takes **en** + **noun** (not an adjective): ~~se convirtió famoso~~ → *se hizo famoso* / *se convirtió **en** un actor famoso*.

## Llegar a ser + noun/adjective: to (eventually) become, after a long process or effort
>> Empezó como camarero y llegó a ser director del hotel. | He started as a waiter and eventually became the hotel's director.
>> Llegó a ser una de las científicas más importantes del país. | She went on to become one of the most important scientists in the country.

## Summary
| Verb | Type of change | Example |
|---|---|---|
| ponerse | sudden, temporary | *se puso triste* |
| volverse | deep, lasting (character) | *se volvió desconfiado* |
| quedarse | result, often involuntary | *se quedó sin casa* |
| hacerse | gradual, voluntary, effort | *se hizo abogada* |
| convertirse en | transformation (+ noun) | *se convirtió en una estrella* |
| llegar a ser | culmination of a process | *llegó a ser presidente* |`,
      ex: [
        'f|Después de estudiar Derecho, se {hizo} abogada. (hacerse, past)|',
        'f|Se {hizo} rico vendiendo coches. (hacerse, past)|',
        'f|Nos {hicimos} amigos en el colegio. (hacerse, nosotros)|',
        'f|El pueblo se {convirtió} en un centro turístico. (convertirse)|',
        'f|Su hobby se ha convertido {en} su trabajo.|',
        'f|Empezó como becaria y {llegó} a ser directora de la empresa. (llegar, past)|',
        'f|Se está {haciendo} tarde; deberíamos irnos. (hacerse)|',
        'f|Hace dos años se {hizo} vegetariano. (hacerse)|',
        'm|"She became famous with her first film."|*Se hizo famosa con su primera película.|Se convirtió famosa con su primera película.|Se puso famosa con su primera película.',
        'm|"The caterpillar turned into a butterfly."|*La oruga se convirtió en mariposa.|La oruga se hizo mariposa en.|La oruga se puso mariposa.',
        'm|"He became a doctor." (profession, effort)|*Se hizo médico.|Se puso médico.|Se quedó médico.',
        'm|"He eventually became president."|*Llegó a ser presidente.|Se puso presidente.|Se quedó presidente.',
        'm|"It\'s getting late."|*Se hace tarde.|Se pone tarde.|Se vuelve tarde.',
        't|We became friends at university.|Nos hicimos amigos en la universidad.|Nos hicimos amigas en la universidad.',
        't|The city has become a cultural centre.|La ciudad se ha convertido en un centro cultural.',
        't|She became rich.|Se hizo rica.',
        'c|Se convirtió muy famoso.|Se hizo muy famoso.|Se convirtió en un hombre muy famoso.',
        'c|Mi hermano se puso abogado.|Mi hermano se hizo abogado.'
      ]
    },
    {
      title: 'Gradual change: cada vez más, ir + gerund, a medida que',
      explain: `
## Cada vez más / menos (more and more / less and less)
>> Cada vez hay más coches eléctricos. | There are more and more electric cars.
>> Mi abuela oye cada vez peor. | My grandmother hears worse and worse.
>> La gente lee cada vez menos periódicos en papel. | People read fewer and fewer paper newspapers.

## Ir + gerund: progressive, gradual development
>> Poco a poco voy entendiendo mejor el español. | Little by little I'm understanding Spanish better.
>> La situación se fue complicando. | The situation gradually got more complicated.
>> Los invitados iban llegando. | The guests were arriving one by one.

## Seguir / continuar + gerund: continuation
>> La población sigue creciendo. | The population keeps growing.
>> Continúa lloviendo. | It's still raining.

## A medida que (as, progressively) + indicative / subjunctive (future)
>> A medida que pasan los años, me parezco más a mi madre. | As the years go by, I look more and more like my mother.
>> A medida que avances, el curso será más difícil. | As you progress, the course will get harder. (future → subjunctive)

## Other change verbs
*aumentar / crecer / subir* (increase), *disminuir / bajar / descender* (decrease), *mejorar* (improve), *empeorar* (get worse), *envejecer* (age), *madurar* (mature), *rejuvenecer* (get younger).
>> El paro ha disminuido, pero los precios siguen subiendo. | Unemployment has fallen, but prices keep rising.`,
      ex: [
        'f|Cada {vez} hay más turistas en la ciudad.|(more and more)',
        'f|Mi abuelo ve cada vez {peor}.|(worse)',
        'f|Poco a poco {voy} entendiendo la gramática. (ir, yo)|',
        'f|La situación se fue {complicando}. (complicar)|',
        'f|La población {sigue} creciendo. (seguir)|',
        'f|A {medida} que pasan los años, soy más paciente.|(as the years go by)',
        'f|A medida que {avances}, será más fácil. (avanzar, tú: future)|',
        'f|Los precios han {subido} mucho este año. (subir)|',
        'm|"More and more people work from home."|*Cada vez más gente trabaja desde casa.|Más y más gente trabaja desde casa cada.|Cada vez gente más trabaja desde casa.',
        'm|"The guests gradually arrived."|*Los invitados fueron llegando.|Los invitados se pusieron llegando.|Los invitados volvieron a llegando.',
        'm|"It keeps raining."|*Sigue lloviendo.|Sigue llover.|Sigue a llover.',
        'm|"As you grow up, you\'ll understand." (future)|*A medida que crezcas, lo entenderás.|A medida que creces, lo entenderás mañana.|A medida que crecerás, lo entenderás.',
        'm|Opposite of "mejorar":|*empeorar|aumentar|madurar',
        't|There are fewer and fewer bookshops.|Cada vez hay menos librerías.|Hay cada vez menos librerías.',
        't|Little by little I\'m improving.|Poco a poco voy mejorando.|Poco a poco estoy mejorando.',
        't|Prices keep rising.|Los precios siguen subiendo.',
        'c|Cada vez más hay coches en la ciudad.|Cada vez hay más coches en la ciudad.'
      ]
    }
  ],
  reading: {
    title: 'Benidorm: de pueblo de pescadores a ciudad de rascacielos',
    intro: 'An article from a travel and urban planning magazine.',
    text: `En los años cincuenta, Benidorm era un pequeño pueblo de pescadores de la costa alicantina, con unos tres mil habitantes, calles de tierra y casas blancas. Sus vecinos vivían de la pesca del atún y de la agricultura. Nadie imaginaba entonces que, en pocas décadas, se convertiría en uno de los destinos turísticos más famosos de Europa.

Todo cambió gracias a la visión de su alcalde, Pedro Zaragoza. En 1956 aprobó un plan urbanístico revolucionario que permitía construir edificios muy altos para que todos tuvieran vistas al mar y para dejar más espacio libre en la playa. Además, se hizo famoso por una anécdota: según cuenta la leyenda, viajó en Vespa hasta Madrid para convencer al dictador Franco de que permitiera el uso del biquini en sus playas, prohibido entonces en el resto de España.

A medida que llegaban los turistas del norte de Europa, sobre todo británicos, el pueblo se fue transformando. Los pescadores se hicieron camareros, cocineros y propietarios de hoteles. Muchos se hicieron ricos vendiendo sus terrenos. Hoy Benidorm tiene unos setenta mil habitantes censados, pero en verano llega a superar los cuatrocientos mil, y tiene más rascacielos por habitante que Nueva York.

No a todos les gusta el resultado. Algunos críticos dicen que la ciudad se ha vuelto un símbolo del turismo de masas y que ha perdido su identidad. Otros, en cambio, defienden que el modelo vertical es más sostenible que las urbanizaciones de casas que ocupan kilómetros de costa en otras zonas. Sea como sea, Benidorm sigue reinventándose: cada vez recibe más turistas jóvenes, familias y personas que trabajan a distancia.

Los vecinos más mayores todavía se emocionan cuando recuerdan el pueblo de su infancia. "Me quedo de piedra cuando miro las fotos antiguas", dice Josefa, de ochenta y siete años. "Pero no me quejo: gracias al turismo, mis hijos pudieron estudiar."`,
    gloss: `
el pescador = fisherman
de tierra = unpaved
la pesca del atún = tuna fishing
la visión = vision, foresight
el plan urbanístico = urban development plan
convencer = to convince
el biquini = bikini
el terreno = plot of land
censado/a = registered (in the census)
el rascacielos = skyscraper
el turismo de masas = mass tourism
sostenible = sustainable
la urbanización = housing estate
reinventarse = to reinvent oneself`,
    q: [
      'm|What was Benidorm like in the 1950s?|*a small fishing village with about 3,000 inhabitants|a big city|a tourist resort',
      'm|What did the locals live on?|*tuna fishing and farming|tourism|industry',
      'm|Why did the 1956 plan allow tall buildings?|*so everyone had sea views and the beach had more space|to save money|for the government',
      'm|According to legend, why did the mayor go to Madrid by Vespa?|*to convince Franco to allow bikinis|to ask for money|to meet tourists',
      'm|Where did most of the early tourists come from?|*northern Europe, especially Britain|Madrid|America',
      'm|What did many fishermen become?|*waiters, cooks and hotel owners|farmers|builders',
      'm|How many people can be in Benidorm in summer?|*more than 400,000|70,000|3,000',
      'm|What do critics say?|*it has become a symbol of mass tourism and lost its identity|it is too small|it is dirty',
      'm|What do defenders of the vertical model argue?|*it is more sustainable than sprawling housing estates|it is cheaper|it is prettier',
      'tf|Josefa está enfadada porque el pueblo ha cambiado.|F'
    ]
  },
  listening: {
    title: '¡Cómo has cambiado!',
    intro: 'Two old school friends, Roberto and Alicia, meet again after twenty years at a reunion.',
    script: `Alicia: ¿Roberto? ¿Eres tú? ¡No te había reconocido! | Roberto? Is that you? I hadn't recognised you!
Roberto: ¡Alicia! Sí, ya lo sé. Me he quedado calvo y me he puesto un poco gordo. ¡El tiempo no perdona! | Alicia! Yes, I know. I've gone bald and put on a bit of weight. Time doesn't forgive!
Alicia: ¡Qué va! Estás muy bien. ¿Y a qué te dedicas ahora? En el instituto querías ser futbolista. | Not at all! You look great. And what do you do now? In secondary school you wanted to be a footballer.
Roberto: Ja, ja. Pues me hice profesor de Educación Física. Lo más cerca del fútbol que pude llegar. ¿Y tú? | Ha ha. Well, I became a PE teacher. The closest to football I could get. And you?
Alicia: Yo estudié Biología y después me fui a vivir a Noruega. Llegué a ser directora de un laboratorio en Oslo. | I studied Biology and then went to live in Norway. I eventually became director of a laboratory in Oslo.
Roberto: ¡Qué éxito! Siempre fuiste la más lista de la clase. Oye, ¿te acuerdas de Marcos, el tímido que se ponía rojo cada vez que la profesora le preguntaba? | What a success! You were always the cleverest in the class. Hey, do you remember Marcos, the shy guy who went red every time the teacher asked him something?
Alicia: ¡Claro! ¿Qué ha sido de él? | Of course! What's become of him?
Roberto: Pues ahora es actor de teatro. Se ha vuelto el más extrovertido de todos. ¡Nadie se lo cree! | Well, now he's a stage actor. He's become the most outgoing of all. Nobody can believe it!
Alicia: ¡No me digas! ¿Y Carmen? Era muy divertida. | No way! And Carmen? She was so funny.
Roberto: Carmen... se quedó viuda hace dos años. Lo pasó muy mal, pero poco a poco va recuperándose. Ahora se ha hecho voluntaria en una ONG. | Carmen... she was widowed two years ago. She had a very hard time, but little by little she's recovering. Now she has become a volunteer at an NGO.
Alicia: Qué pena. Tengo que escribirle. Bueno, ¿y el instituto? ¡Está irreconocible! | What a shame. I must write to her. Well, and the school? It's unrecognisable!
Roberto: Sí, lo han renovado entero. La vieja biblioteca se ha convertido en una sala de informática. | Yes, they've completely renovated it. The old library has been turned into a computer room.
Alicia: Cada vez se lee menos, ¿no? Bueno, ¡me alegro muchísimo de verte! | People read less and less, don't they? Well, I'm so glad to see you!`,
    q: [
      'm|How has Roberto changed physically?|*he has gone bald and put on weight|he has lost weight|he has grown a beard',
      'm|What did Roberto want to be at school?|*a footballer|a teacher|an actor',
      'm|What did he become?|*a PE teacher|a footballer|a coach',
      'm|Where does Alicia live?|*Norway|Spain|Sweden',
      'm|What did Alicia eventually become?|*director of a laboratory|a biology teacher|a doctor',
      'm|What was Marcos like at school?|*very shy|very outgoing|very clever',
      'm|What is Marcos now?|*a stage actor|a teacher|a scientist',
      'm|What happened to Carmen?|*she was widowed two years ago|she moved abroad|she got rich',
      'm|What has Carmen become?|*a volunteer at an NGO|an actress|a nurse',
      'm|What has the old library become?|*a computer room|a gym|a classroom'
    ]
  },
  production: {
    writing: `Choose **one** (**230–260 words**):
- **A.** Describe how **you** have changed in the last ten or fifteen years (appearance, personality, profession, beliefs, habits).
- **B.** Describe how your **city, town or country** has changed in your lifetime.
Use at least **eight** verbs of change (all six types: *ponerse, volverse, quedarse, hacerse, convertirse en, llegar a ser*), plus *cada vez más/menos*, *ir* + gerund and *a medida que*.`,
    words: '230–260',
    model: `Cuando miro fotos de hace quince años, casi no me reconozco. Entonces tenía veinte años, el pelo largo y una timidez enorme: me ponía rojo cada vez que tenía que hablar en público. Hoy me he quedado un poco calvo, llevo barba y, lo más sorprendente, doy clases a doscientos estudiantes cada semana.

El cambio no fue repentino. A medida que fui ganando experiencia en el trabajo, me fui sintiendo más seguro. Empecé como becario en una universidad y, después de muchos años de esfuerzo, llegué a ser profesor titular. Mi madre todavía no se lo cree: ¡su hijo, el que se quedaba en blanco en los exámenes orales!

También mi carácter ha cambiado. De joven era bastante impaciente y me enfadaba por cualquier cosa. Con los años me he vuelto mucho más tranquilo, quizá porque me hice padre a los treinta. Tener hijos te obliga a relativizar los problemas. Además, hace cinco años me hice vegetariano, y desde entonces cada vez me preocupo más por el medio ambiente.

Mi relación con la tecnología es otra historia. Antes era un fanático de los videojuegos, pero poco a poco he ido perdiendo el interés. Ahora prefiero leer, y la lectura se ha convertido en mi gran pasión.

Lo único que no ha cambiado es que todavía me pongo nervioso antes de cada clase. Quizás eso no cambie nunca. Y, la verdad, espero que siga así: los nervios me recuerdan que lo que hago me importa.`,
    checklist: ['*ponerse* (temporary) vs *volverse* (character) vs *quedarse* (result)', '*hacerse* + profession/religion; *convertirse en* + noun', '*llegar a ser* for the culmination of an effort', 'Gradual change: *cada vez más, ir + gerundio, a medida que*'],
    speaking: `Look at an old photo of yourself, your family or your town and talk for 2–3 minutes about the changes, using the verbs of change. Then describe the "transformation" of a famous person (a singer, actor, politician…) without saying their name, and let someone guess.`
  }
});
