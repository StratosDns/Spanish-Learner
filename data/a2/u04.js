SP.unit({
  id: 'a2u04',
  title: 'Cuando era niño: Childhood memories',
  time: '10–11 hours over one week',
  goals: [
    'Form the **pretérito imperfecto** (*hablaba, comía, vivía*) and its three irregular verbs',
    'Describe how people, places and things **were** in the past',
    'Talk about past habits (*Siempre jugábamos…*, *Solía…*)',
    'Compare the past and the present (*antes… ahora…*)'
  ],
  culture: {
    title: 'Childhood in Spain in the 1980s',
    text: `Ask a Spaniard over 40 about their childhood and you will hear about: playing in the street until dinner (*jugar en la calle*), games like *la comba* (skipping rope), *las canicas* (marbles) and *el escondite* (hide-and-seek), Saturday-morning cartoons on the only two TV channels, buying *chucherías* (sweets) at the *kiosco* for a few pesetas, and long summers at the grandparents' village (*el pueblo*).

> Before the euro (2002), Spain used the **peseta**. Older people still sometimes convert prices: *¡Eso son mil pesetas!*`
  },
  vocab: `
# Childhood
la infancia = childhood
de niño / de niña = as a child
de pequeño/a = when I was little
de joven = when I was young
el niño / la niña = child, boy / girl
el colegio = (primary) school
el instituto = secondary school
el maestro / la maestra = primary school teacher
el compañero de clase = classmate
el recreo = break time (at school)
el juguete = toy
la muñeca = doll
la pelota = ball
el patio = playground, courtyard
la bicicleta = bicycle
el columpio = swing
los dibujos animados = cartoons
las chucherías = sweets ; Latin America: los dulces
el cumpleaños = birthday
las travesuras = mischief, pranks
jugar al escondite = to play hide-and-seek
saltar a la comba = to skip (rope)
trepar a los árboles = to climb trees
coleccionar = to collect
pelearse = to fight, to argue
portarse bien / mal = to behave well / badly
castigar = to punish
el castigo = punishment
# Describing the past
soler (o>ue) + inf. = to usually do (habit)
antes = before, in the past
ahora = now
en aquella época = at that time
entonces = then, at that time
cada verano = every summer
a menudo = often
travieso/a = naughty
obediente = obedient
tímido/a = shy
mimado/a = spoilt
el pueblo = village, hometown
el barrio = neighbourhood
el carácter = personality
# Then and now
el teléfono fijo = landline phone
la cabina de teléfono = phone box
la carta = letter
la máquina de escribir = typewriter
el disco = record
la cinta = cassette tape
el tocadiscos = record player
la peseta = peseta (old Spanish currency)
la tecnología = technology
la costumbre = custom, habit
cambiar = to change
echar de menos = to miss (someone/something) ; Latin America: extrañar
acordarse de (o>ue) = to remember
el recuerdo = memory
`,
  grammar: [
    {
      title: 'The pretérito imperfecto: form',
      explain: `
The **imperfecto** is the easiest past tense: there are only **three irregular verbs**!

| | habl**ar** | com**er** | viv**ir** |
|---|---|---|---|
| yo | habl**aba** | com**ía** | viv**ía** |
| tú | habl**abas** | com**ías** | viv**ías** |
| él / ella / usted | habl**aba** | com**ía** | viv**ía** |
| nosotros/as | habl**ábamos** | com**íamos** | viv**íamos** |
| vosotros/as | habl**abais** | com**íais** | viv**íais** |
| ellos / ustedes | habl**aban** | com**ían** | viv**ían** |

- **-er** and **-ir** verbs share the same endings (-ía…).
- The **yo** and **él** forms are identical: add the subject if it is not clear.
- Only *nosotros* -ar has a written accent: **-ábamos**. All **-ía** forms have one.

## The only three irregular verbs
| | ser | ir | ver |
|---|---|---|---|
| yo | **era** | **iba** | **veía** |
| tú | eras | ibas | veías |
| él | era | iba | veía |
| nosotros | **éramos** | **íbamos** | veíamos |
| vosotros | erais | ibais | veíais |
| ellos | eran | iban | veían |

> Stem-changing verbs are **regular** in the imperfecto: *jugaba, quería, dormía, podía*.
> **hay → había** (there was / there were).

>> De niño vivía en un pueblo. | As a child I lived in a village.
>> Mi abuela era muy cariñosa. | My grandmother was very affectionate.
>> Todos los veranos íbamos a la playa. | Every summer we used to go to the beach.
>> En mi calle había una panadería. | There was a bakery in my street.`,
      ex: [
        'f|De pequeño yo {jugaba} en el parque.|(jugar)',
        'f|Mi madre {trabajaba} en un hospital.|(trabajar)',
        'f|Nosotros {vivíamos} en Sevilla.|(vivir)',
        'f|¿Tú {comías} verdura de niño?|(comer)',
        'f|Mis hermanos {tenían} un perro.|(tener)',
        'f|Antes yo {quería} ser astronauta.|(querer)',
        'f|Mi abuelo {era} muy alto.|(ser)',
        'f|Nosotros {éramos} muy traviesos.|(ser)',
        'f|Los domingos {íbamos} a casa de los abuelos.|(ir, nosotros)',
        'f|¿Adónde {ibas} de vacaciones?|(ir, tú)',
        'f|Yo {veía} los dibujos animados por la mañana.|(ver)',
        'f|En mi pueblo {había} un río.|(haber: there was)',
        'f|¿Vosotros {estudiabais} inglés en el colegio?|(estudiar)',
        'f|Mis padres no {podían} viajar mucho.|(poder)',
        'm|Which verb is irregular in the imperfecto?|*ser|tener|hacer',
        'm|"There were many trees."|*Había muchos árboles.|Habían muchos árboles.|Hubo muchos árboles.',
        'm|Which is correct?|*nosotros hablábamos|nosotros hablabamos|nosotros hablábemos',
        't|When I was a child, I lived in Dublin.|De niño vivía en Dublín.|De niña vivía en Dublín.|Cuando era niño vivía en Dublín.|Cuando era niña vivía en Dublín.',
        't|My grandmother was very kind.|Mi abuela era muy amable.|Mi abuela era muy cariñosa.',
        't|We used to go to the beach.|Íbamos a la playa.',
        'c|Mi padre trabajó en un banco cuando yo era pequeño y siempre llegaba tarde.|Mi padre trabajaba en un banco cuando yo era pequeño y siempre llegaba tarde.',
        'c|En mi colegio habían muchos niños.|En mi colegio había muchos niños.'
      ]
    },
    {
      title: 'Uses: description and habits in the past; soler',
      explain: `
The imperfecto paints the **background**: what things were like and what used to happen. It does not focus on the beginning or end of an action.

## 1. Descriptions of people, places, things and situations
>> Mi colegio era pequeño y tenía un patio enorme. | My school was small and had a huge playground.
>> Mi primera profesora se llamaba Rosa. Era muy simpática. | My first teacher was called Rosa. She was very nice.
>> Hacía mucho calor y estábamos cansados. | It was very hot and we were tired.
>> Eran las diez de la noche. | It was ten at night.

## 2. Habits and repeated actions (= "used to" / "would")
>> Todos los sábados mi padre nos llevaba al parque. | Every Saturday my father would take us to the park.
>> Nunca comía verdura. | I never used to eat vegetables.
>> Siempre me peleaba con mi hermano. | I was always fighting with my brother.
Typical markers: *siempre, normalmente, a menudo, todos los días, cada verano, a veces, nunca, de niño, antes, en aquella época.*

## 3. Soler + infinitive (to usually do)
**Soler** (o→ue) is used in the present and the imperfecto to talk about habits:
>> De niño solía ir al pueblo en verano. | As a child I usually went to the village in summer.
>> Los domingos solíamos comer paella. | On Sundays we used to have paella.
>> Suelo levantarme a las siete. (present) | I usually get up at seven.

## 4. Antes vs ahora
>> Antes la gente escribía cartas; ahora escribe mensajes. | People used to write letters; now they write messages.
>> Antes no me gustaba el café, pero ahora me encanta. | I didn't use to like coffee, but now I love it.`,
      ex: [
        'f|Mi casa {era} pequeña pero {tenía} un jardín.|(ser, tener)',
        'f|Cuando {era} niña, {coleccionaba} sellos.|(ser, coleccionar)',
        'f|Todos los veranos {íbamos} al pueblo.|(ir)',
        'f|Mi madre siempre {cantaba} en la cocina.|(cantar)',
        'f|{Hacía} frío y {llovía}.|(hacer, llover)',
        'f|De pequeño {solía} jugar en la calle.|(soler, yo)',
        'f|Los domingos {solíamos} visitar a los abuelos.|(soler)',
        'f|Antes {fumaba}, pero ahora no fumo.|(fumar, yo)',
        'f|Ahora {suelo} acostarme tarde.|(soler, present, yo)',
        'm|Which sentence describes a past habit?|*De niño jugaba al fútbol todos los días.|Ayer jugué al fútbol.|He jugado al fútbol hoy.',
        'm|"I used to live in Rome."|*Vivía en Roma.|Viví en Roma ayer.|He vivido en Roma.',
        'm|"Solía" means…|*I/he used to (usually)|I am alone|I was sad',
        'm|"It was 8 o\'clock."|*Eran las ocho.|Fueron las ocho.|Estaban las ocho.',
        't|I didn\'t use to like fish.|Antes no me gustaba el pescado.|No me gustaba el pescado.',
        't|We used to play in the street.|Jugábamos en la calle.|Solíamos jugar en la calle.',
        't|My teacher was very strict.|Mi profesor era muy estricto.|Mi profesora era muy estricta.|Mi maestra era muy estricta.|Mi maestro era muy estricto.',
        'o|Antes la gente escribía cartas y ahora escribe correos.|People used to write letters and now they write emails.',
        'c|De niña yo suelo ir a la playa.|De niña yo solía ir a la playa.'
      ]
    },
    {
      title: 'Talking about memories: acordarse, echar de menos, ya no, todavía',
      explain: `
## Acordarse de (o→ue): to remember
>> ¿Te acuerdas de tu primer día de colegio? | Do you remember your first day at school?
>> No me acuerdo de su nombre. | I don't remember his name.
>> Me acuerdo de que siempre llovía. | I remember that it always rained.
> **Recordar** (o→ue) also means *to remember*, without *de*: *Recuerdo su casa.*

## Echar de menos: to miss
>> Echo de menos a mis abuelos. | I miss my grandparents.
>> ¿Echas de menos tu país? | Do you miss your country?
> In Latin America: **extrañar**: *Extraño a mi familia.*

## Ya no: not any more / no longer
>> Ya no vivo con mis padres. | I don't live with my parents any more.
>> Antes jugaba al tenis, pero ya no juego. | I used to play tennis, but I don't any more.

## Todavía / aún: still
>> Todavía tengo mis juguetes de niño. | I still have my childhood toys.
>> Mi abuela aún vive en el pueblo. | My grandmother still lives in the village.

## Useful expressions for memories
| | |
|---|---|
| Cuando era pequeño/a… | When I was little… |
| En aquella época… | At that time… |
| Recuerdo que… | I remember that… |
| ¡Qué tiempos! | Those were the days! |`,
      ex: [
        'f|¿Te {acuerdas} de tu primera maestra?|(acordarse, tú)',
        'f|No me {acuerdo} de su número.|(acordarse, yo)',
        'f|Echo de {menos} a mis amigos.|(I miss my friends)',
        'f|{Ya} no vivo en Madrid.|(not any more)',
        'f|Mi tía {todavía} vive en la misma casa.|(still)',
        'f|Nos acordamos {de} aquel verano.|(we remember)',
        'm|"I miss my family." (Spain)|*Echo de menos a mi familia.|Pierdo a mi familia.|Echo menos mi familia.',
        'm|"I don\'t smoke any more."|*Ya no fumo.|Todavía no fumo.|No fumo ya nunca más ahora.',
        'm|"I still remember it."|*Todavía me acuerdo.|Ya no me acuerdo.|Todavía no me acuerdo.',
        'm|In Latin America "to miss someone" is usually…|*extrañar|echar|faltar de menos',
        'm|"Do you remember…?"|*¿Te acuerdas de…?|¿Acuerdas de…?|¿Te acuerdas…que?',
        't|I don\'t remember.|No me acuerdo.|No recuerdo.|No lo recuerdo.',
        't|Do you miss Spain? (informal)|¿Echas de menos España?|¿Extrañas España?',
        't|She doesn\'t work here any more.|Ya no trabaja aquí.|Ella ya no trabaja aquí.',
        'c|No me acuerdo su nombre.|No me acuerdo de su nombre.'
      ]
    }
  ],
  reading: {
    title: 'Los veranos en el pueblo',
    intro: 'A short memoir written for a newspaper competition: "Un recuerdo de mi infancia".',
    text: `Cuando era niño, mi familia vivía en Madrid, en un piso pequeño y oscuro del centro. Pero cada verano, el uno de julio, mis padres nos llevaban a mi hermana y a mí al pueblo de mis abuelos, en Asturias. Para mí, aquellos dos meses eran el paraíso.

La casa de mis abuelos era de piedra y tenía un jardín enorme con árboles frutales. Mi abuelo se levantaba a las seis para trabajar en el huerto y yo solía ir con él. Me enseñaba los nombres de las plantas y de los pájaros. Mi abuela, mientras tanto, preparaba el desayuno: pan casero, leche de la vaca de los vecinos y mermelada de moras. Todavía me acuerdo de aquel olor.

Por las tardes, todos los niños del pueblo nos reuníamos en la plaza. Éramos unos quince. Jugábamos al escondite, montábamos en bici y nos bañábamos en el río, aunque el agua estaba helada. No había móviles ni internet, y en casa de mis abuelos la televisión solo tenía dos canales. ¡Pero nunca nos aburríamos!

Por las noches, después de cenar, mi abuelo contaba historias de lobos y de fantasmas. Mi hermana y yo teníamos miedo, pero siempre queríamos escuchar una más.

Mis abuelos ya no viven y la casa ahora es de otra familia. Pero cuando cierro los ojos, todavía veo aquel jardín. Echo mucho de menos esos veranos.`,
    gloss: `
el paraíso = paradise
la piedra = stone
el árbol frutal = fruit tree
el huerto = vegetable garden
enseñar = to teach, to show
el pájaro = bird
mientras tanto = meanwhile
la vaca = cow
las moras = blackberries
el olor = smell
reunirse = to meet up, to gather
aunque = although
helado/a = freezing, icy
aburrirse = to get bored
contar = to tell (a story)
el lobo = wolf
el fantasma = ghost
tener miedo = to be scared`,
    q: [
      'm|Where did the writer live during the year?|*in a small, dark flat in Madrid|in Asturias|in a stone house',
      'm|How long did he spend in the village each summer?|*two months|one month|the whole year',
      'm|What was the grandparents\' house like?|*made of stone, with a huge garden and fruit trees|small and dark|modern',
      'm|What did he often do with his grandfather in the morning?|*work in the vegetable garden|go fishing|ride bikes',
      'm|What did his grandmother prepare?|*breakfast with homemade bread, milk and blackberry jam|lunch|cakes',
      'tf|Por las tardes jugaba solo en casa.|F',
      'm|What was the river water like?|*freezing|warm|dirty',
      'tf|En casa de sus abuelos no había televisión.|F',
      'm|What stories did the grandfather tell?|*about wolves and ghosts|about the war|about Madrid',
      'm|What is the situation today?|*the grandparents are no longer alive and the house belongs to another family|he still spends summers there|his sister lives there'
    ]
  },
  listening: {
    title: '¿Cómo era la vida antes?',
    intro: 'A student, Lucía, interviews her grandfather Julián for a school project about life 60 years ago.',
    script: `Lucía: Abuelo, ¿cómo era la vida cuando tú eras pequeño? | Grandpa, what was life like when you were little?
Julián: Muy diferente, hija. Vivíamos en un pueblo de Extremadura. No teníamos agua caliente en casa ni lavadora. | Very different, love. We lived in a village in Extremadura. We didn't have hot water at home or a washing machine.
Lucía: ¿Y cómo lavabais la ropa? | And how did you wash your clothes?
Julián: Mi madre iba al río con las otras mujeres. Lavaban la ropa a mano. | My mother used to go to the river with the other women. They washed clothes by hand.
Lucía: ¡Qué duro! ¿Ibas al colegio? | How hard! Did you go to school?
Julián: Sí, pero solo hasta los doce años. Después tuve que trabajar en el campo con mi padre. | Yes, but only until I was twelve. Then I had to work in the fields with my father.
Lucía: ¿Y qué hacíais en vuestro tiempo libre? | And what did you do in your free time?
Julián: Los domingos solíamos ir a la plaza. Había baile y los jóvenes charlábamos. Así conocí a tu abuela. | On Sundays we used to go to the square. There was dancing and we young people would chat. That's how I met your grandmother.
Lucía: ¿Había televisión? | Was there television?
Julián: En el pueblo solo había una tele, en el bar. Todo el pueblo iba allí a ver los partidos de fútbol. | In the village there was only one TV, in the bar. The whole village went there to watch football matches.
Lucía: ¿Echas de menos algo de aquella época? | Do you miss anything about those times?
Julián: Sí. La gente tenía menos cosas, pero se ayudaba más. Ahora todo el mundo está siempre con el móvil. | Yes. People had fewer things, but they helped each other more. Now everyone is always on their phone.
Lucía: ¡Abuelo, tú también tienes móvil! | Grandpa, you have a phone too!
Julián: Ya, ya... ¡pero solo para ver tus fotos! | Yes, yes... but only to look at your photos!`,
    q: [
      'm|Where did Julián live as a child?|*in a village in Extremadura|in Madrid|in Andalucía',
      'm|What didn\'t they have at home?|*hot water or a washing machine|a kitchen|beds',
      'm|How did his mother wash clothes?|*by hand in the river|in a launderette|with a neighbour\'s machine',
      'm|Until what age did he go to school?|*twelve|sixteen|eight',
      'm|What did he do after that?|*worked in the fields with his father|went to university|moved to the city',
      'm|What did young people do on Sundays?|*went to the square, where there was dancing|went to the cinema|played football',
      'tf|Julián conoció a la abuela de Lucía en el baile de la plaza.|T',
      'm|Where was the only TV in the village?|*in the bar|in the school|in the church',
      'm|What does Julián miss?|*people helping each other more|having less work|the food',
      'm|Why does Julián use his mobile phone?|*to look at Lucía\'s photos|to watch football|to call his friends'
    ]
  },
  production: {
    writing: `Write a memory of your childhood for the competition "Un recuerdo de mi infancia" (**100–120 words**). Use the imperfecto to describe:
- where you lived and what your home or neighbourhood was like
- a special person (what they were like, what they used to do)
- your habits: games, school, holidays (*siempre, todos los…, solía…*)
- one thing that has changed (*antes… pero ahora… / ya no…*) and what you miss`,
    words: '100–120',
    model: `De pequeña vivía con mis padres y mis dos hermanos en una casa cerca del mar, en el norte de Escocia. Nuestra casa era vieja y siempre hacía frío, pero era muy acogedora. Mi persona favorita era mi tía Margaret. Era alta, muy divertida y siempre llevaba ropa de colores. Los sábados nos llevaba a la playa y allí buscábamos conchas y piedras bonitas. En el colegio yo era bastante tímida, pero me encantaba leer: solía leer un libro por semana. Antes pasaba horas en la playa; ahora vivo en Londres y casi no veo el mar. Echo mucho de menos aquel paisaje y el olor del mar.`,
    checklist: ['Imperfecto for description and habits', '*era, iba, veía* (the irregular forms)', '*había* (never *habían*) for "there was/were"', '*soler*, *ya no*, *echar de menos* used once each'],
    speaking: `Find a photo of yourself as a child. Describe it aloud: where you were, what you were like, what you used to do, who your friends were. Then compare aloud ten things about life *antes* and *ahora* (technology, transport, communication, free time…).`
  }
});
