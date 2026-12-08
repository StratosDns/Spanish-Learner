SP.unit({
  id: 'a1u10',
  title: 'Tiempo libre: Plans and the weather',
  time: '9 hours over one week',
  goals: [
    'Talk about hobbies and free-time activities',
    'Make plans with `ir a` + infinitive',
    'Invite someone, accept and decline politely; arrange to meet (*quedar*)',
    'Describe the weather and the seasons',
    'Use the months and say dates'
  ],
  culture: {
    title: 'Fiestas all year round',
    text: `Every Spanish town has its **fiestas patronales** (festivals of the town's patron saint), with music, dancing, fireworks and late nights. Some famous ones:
| When | Fiesta | Where |
|---|---|---|
| March | Las Fallas | Valencia |
| March/April | Semana Santa (Holy Week) | all Spain, especially Seville |
| April | La Feria de Abril | Seville |
| 6–14 July | San Fermín | Pamplona |
| last Wednesday of August | La Tomatina | Buñol |
| 1–2 November | Día de Muertos | Mexico |

Making plans is very social: people **quedan** (arrange to meet) at a specific time and place, often *en la plaza* or *en un bar*, and "on time" can be quite flexible!`
  },
  vocab: `
# Free time
el tiempo libre = free time
la afición = hobby ; also: el pasatiempo, el hobby
ir al cine = to go to the cinema
ir de compras = to go shopping
ir de excursión = to go on a trip / hike
ir a la playa = to go to the beach
ir a la montaña = to go to the mountains
ir a un concierto = to go to a concert
salir = to go out ; yo: salgo
pasear = to go for a walk
viajar = to travel
bailar = to dance
cantar = to sing
nadar = to swim
montar en bici = to ride a bike
hacer deporte = to do sport
hacer fotos = to take photos
tocar la guitarra = to play the guitar
jugar al fútbol = to play football
ver una película = to watch a film
ver una serie = to watch a series
la exposición = exhibition
el museo = museum
el partido = match, game
la fiesta = party; festival
# Plans & invitations
quedar = to arrange to meet
¿quedamos? = shall we meet?
¿te apetece…? = do you fancy…?
¿por qué no…? = why don't we…?
¿vienes? = are you coming?
¡vale! = OK!
¡claro! = of course!
¡qué buena idea! = what a good idea!
lo siento, no puedo = I'm sorry, I can't
otro día = another day
esta tarde = this afternoon
esta noche = tonight
mañana = tomorrow
pasado mañana = the day after tomorrow
la próxima semana = next week
# Weather
el tiempo = weather; time
¿qué tiempo hace? = what's the weather like?
hace calor = it's hot
hace frío = it's cold
hace sol = it's sunny
hace viento = it's windy
hace buen tiempo = the weather is nice
hace mal tiempo = the weather is bad
llueve = it's raining ; llover (o>ue)
nieva = it's snowing ; nevar (e>ie)
está nublado = it's cloudy
la lluvia = rain
la nieve = snow
la temperatura = temperature
los grados = degrees
# Seasons & months
la primavera = spring
el verano = summer
el otoño = autumn
el invierno = winter
enero = January
febrero = February
marzo = March
abril = April
mayo = May
junio = June
julio = July
agosto = August
septiembre = September
octubre = October
noviembre = November
diciembre = December
`,
  grammar: [
    {
      title: 'The verb ir and ir a + infinitive (future plans)',
      explain: `
## Ir (to go) is irregular
| Pronoun | ir |
|---|---|
| yo | **voy** |
| tú | **vas** |
| él / ella / usted | **va** |
| nosotros/as | **vamos** |
| vosotros/as | **vais** |
| ellos / ustedes | **van** |

**ir a** + place (remember **a + el = al**):
>> Voy al cine. | I'm going to the cinema.
>> ¿Vas a la fiesta? | Are you going to the party?
>> Los domingos vamos al parque. | On Sundays we go to the park.

## ir a + infinitive: plans and intentions
Just like English "going to":
| ir (conjugated) | a | infinitive |
|---|---|---|
| voy | a | estudiar |
| vas | a | cenar |
| va | a | llover |
| vamos | a | viajar |

>> Este fin de semana voy a visitar a mis abuelos. | This weekend I'm going to visit my grandparents.
>> ¿Qué vas a hacer esta noche? | What are you going to do tonight?
>> Mañana va a hacer calor. | Tomorrow it's going to be hot.
>> No vamos a salir: vamos a ver una película en casa. | We're not going to go out: we're going to watch a film at home.

## Vamos a…: Let's…
>> ¡Vamos a bailar! | Let's dance!
>> ¡Vamos! | Let's go! / Come on!

## Future time expressions
*esta tarde, esta noche, mañana, pasado mañana, el próximo lunes, la próxima semana, este verano, el mes que viene, el año que viene.*`,
      ex: [
        'f|Yo {voy} al gimnasio los martes.|(ir)',
        'f|¿Adónde {vas} el sábado?|(ir, tú)',
        'f|Mis amigos {van} a la playa.|(ir)',
        'f|Nosotros {vamos} al museo.|(ir)',
        'f|¿Vosotros {vais} al concierto?|(ir)',
        'f|Esta noche {voy} a cenar con Ana.|(ir, yo)',
        'f|Mañana {va} a llover.|',
        'f|¿Qué {vais} a hacer en verano?|(vosotros)',
        'f|Voy {al} cine con mi hermana.|(a + el)',
        'f|El próximo año voy {a} estudiar en México.|',
        'm|Which is correct?|*Vamos a viajar a Perú.|Vamos viajar a Perú.|Vamos a viajamos a Perú.',
        'm|"¡Vamos a bailar!" can mean…|*Let\'s dance!|We danced!|We dance every day.',
        'm|¿Qué ___ a hacer tus padres este verano?|*van|va|vamos',
        't|I\'m going to study tonight.|Voy a estudiar esta noche.|Esta noche voy a estudiar.',
        't|What are you going to do this weekend? (informal)|¿Qué vas a hacer este fin de semana?',
        't|It\'s going to be cold tomorrow.|Mañana va a hacer frío.|Va a hacer frío mañana.',
        't|We are going to the beach.|Vamos a la playa.|Nosotros vamos a la playa.',
        'o|El sábado vamos a ir de excursión a la montaña.|On Saturday we\'re going to go on a trip to the mountains.',
        'c|Mañana voy a el museo.|Mañana voy al museo.',
        'c|Ellos va a jugar al tenis.|Ellos van a jugar al tenis.|Van a jugar al tenis.|Él va a jugar al tenis.|Ella va a jugar al tenis.'
      ]
    },
    {
      title: 'Invitations: accepting, declining and arranging to meet',
      explain: `
## Inviting
>> ¿Quieres venir al cine conmigo? | Do you want to come to the cinema with me?
>> ¿Te apetece tomar algo? | Do you fancy getting a drink?
>> ¿Por qué no vamos a la playa? | Why don't we go to the beach?
>> ¿Vamos a cenar el viernes? | Shall we go for dinner on Friday?

## Accepting
>> ¡Vale! / ¡Claro! / ¡Por supuesto! | OK! / Of course! / Sure!
>> ¡Qué buena idea! / ¡Genial! | What a good idea! / Great!
>> Me encantaría. | I'd love to.

## Declining (always give a reason!)
>> Lo siento, no puedo. Tengo que trabajar. | Sorry, I can't. I have to work.
>> Es que voy a cenar con mis padres. | The thing is, I'm going to have dinner with my parents.
>> Uf, el viernes no me va bien. ¿Y el sábado? | Ugh, Friday isn't good for me. What about Saturday?
>> Otro día, ¿vale? | Another day, OK?

> **Es que…** is the classic way to introduce an excuse. **Tengo que** + infinitive = I have to… (more in Unit 11).

## Arranging details: quedar
**Quedar** = to arrange to meet (*quedar con alguien*: to meet someone; *quedar en un sitio*: to meet somewhere).
>> ¿Dónde quedamos? —En la puerta del cine. | Where shall we meet? At the cinema entrance.
>> ¿A qué hora quedamos? —A las ocho. | What time shall we meet? At eight.
>> He quedado con Luis. (A2) / Quedo con Luis a las siete. | I'm meeting Luis at seven.

## conmigo, contigo
After **con**: *conmigo* (with me), *contigo* (with you). Other people: *con él, con ella, con nosotros*.`,
      ex: [
        'm|Which is an invitation?|*¿Te apetece ir al cine?|Lo siento, no puedo.|Es que trabajo.',
        'm|You accept with enthusiasm: ___|*¡Qué buena idea!|Otro día.|Es que no puedo.',
        'm|You decline politely: ___|*Lo siento, no puedo: es que tengo un examen.|No.|¡Vale!',
        'm|"with me" =|*conmigo|con mí|con yo',
        'm|"with you" (informal) =|*contigo|con tú|con ti',
        'm|"¿Dónde quedamos?" means…|*Where shall we meet?|Where are we staying?|Where are we?',
        'f|¿Quieres venir al concierto {conmigo}?|(with me)',
        'f|—¿A qué hora {quedamos}? —A las nueve.|(quedar, nosotros)',
        'f|Lo {siento}, no puedo.|(I\'m sorry)',
        'f|Es {que} tengo que estudiar.|(introducing an excuse)',
        'f|¿Por {qué} no vamos a la playa?|(why don\'t we)',
        't|Do you fancy going for a walk? (informal)|¿Te apetece pasear?|¿Te apetece dar un paseo?',
        't|Sorry, I can\'t.|Lo siento, no puedo.',
        't|Where shall we meet?|¿Dónde quedamos?',
        't|I\'m going with you. (informal)|Voy contigo.|Yo voy contigo.',
        'c|¿Quieres venir con mí?|¿Quieres venir conmigo?'
      ]
    },
    {
      title: 'Weather, seasons and dates',
      explain: `
## Weather
Spanish uses **hacer** for most weather expressions (literally "it makes heat").
| | |
|---|---|
| **Hace** calor / frío / sol / viento | It's hot / cold / sunny / windy |
| **Hace** buen tiempo / mal tiempo | The weather is good / bad |
| **Hace** mucho calor / mucho frío | It's very hot / very cold |
| **Llueve** (llover) / **Nieva** (nevar) | It's raining / snowing |
| **Está** nublado / despejado | It's cloudy / clear |
| **Hay** niebla / tormenta | It's foggy / There's a storm |
| Estamos a 25 grados. / Hace 25 grados. | It's 25 degrees. |

!> With *calor/frío* use **mucho**, not *muy*: *Hace **mucho** calor* (not ~~muy calor~~), because *calor* is a noun.
>> ¿Qué tiempo hace en Londres en invierno? —Hace frío y llueve mucho. | What's the weather like in London in winter? It's cold and it rains a lot.
>> En verano en Sevilla hace mucho calor: ¡a veces estamos a cuarenta y cinco grados! | In summer in Seville it's very hot: sometimes it's 45 degrees!

## Months and dates
Months are **masculine** and written in **lower case**: *enero, febrero, marzo…*
- Dates: **el** + number + **de** + month: *el veinticinco de diciembre*
- The first of the month: *el uno* or *el primero de mayo*
- Years are said as numbers: *2026 = dos mil veintiséis*
>> ¿Qué día es hoy? —Hoy es el catorce de febrero. | What's the date today? It's the fourteenth of February.
>> Mi cumpleaños es el tres de julio. | My birthday is on the third of July.
>> En marzo empieza la primavera. | Spring starts in March.
> **en** + month/season: *en agosto, en invierno*. But **el** + date: *el 8 de agosto*.`,
      ex: [
        'f|En verano {hace} calor.|',
        'f|En Escocia {llueve} mucho.|(llover)',
        'f|En los Alpes {nieva} en invierno.|(nevar)',
        'f|Hoy {está} nublado.|',
        'f|Hace {mucho} frío.|(very)',
        'm|"It\'s very hot."|*Hace mucho calor.|Hace muy calor.|Es muy caliente.',
        'm|"It\'s windy."|*Hace viento.|Es viento.|Está viento.',
        'm|The month after March is…|*abril|mayo|febrero',
        'm|The month before September is…|*agosto|octubre|julio',
        'm|The season after summer is…|*el otoño|la primavera|el invierno',
        'm|"My birthday is on 5 May."|*Mi cumpleaños es el cinco de mayo.|Mi cumpleaños es en cinco mayo.|Mi cumpleaños es cinco de Mayo.',
        'f|Navidad es el veinticinco {de} diciembre.|',
        'f|Voy de vacaciones {en} agosto.|(in August)',
        'f|El primer mes del año es {enero}.|',
        'f|El último mes del año es {diciembre}.|',
        't|What\'s the weather like?|¿Qué tiempo hace?',
        't|It\'s sunny and it\'s 30 degrees.|Hace sol y estamos a treinta grados.|Hace sol y hace treinta grados.',
        't|In winter it snows.|En invierno nieva.',
        'c|Mi cumpleaños es en el diez de Junio.|Mi cumpleaños es el diez de junio.'
      ]
    }
  ],
  reading: {
    title: 'Chat de amigos: ¿Qué hacemos el sábado?',
    intro: 'A group chat between four friends in Málaga. Read the messages in order.',
    text: `LAURA (10:02): ¡Buenos días, chicos! ¿Qué vais a hacer el sábado? Va a hacer muy buen tiempo: sol y veintiocho grados. ¿Por qué no vamos a la playa?

PABLO (10:15): ¡Qué buena idea! Me apetece mucho nadar. Pero por la mañana no puedo: es que tengo un partido de fútbol a las diez. ¿Quedamos por la tarde?

MARÍA (10:31): Yo sí puedo ir, pero no todo el día. Por la noche voy a ir a un concierto de flamenco con mi hermana. ¿Alguien quiere venir con nosotras? Las entradas cuestan quince euros.

JORGE (11:05): Lo siento, el sábado no puedo. Mis padres celebran su aniversario y vamos a comer todos juntos en un restaurante. Pero el domingo estoy libre. ¿Vamos de excursión a la montaña?

LAURA (11:12): Vale. Entonces el sábado, playa a las cuatro. ¿Quedamos en la parada del autobús de la plaza? Y el domingo, excursión con Jorge. ¡Ah, María! Yo voy al concierto contigo. ¡Me encanta el flamenco!

PABLO (11:20): Perfecto. ¡Llevo la pelota y la música!`,
    gloss: `
chicos = guys (a group of friends)
alguien = someone
la entrada = ticket
celebrar = to celebrate
el aniversario = anniversary
juntos = together
libre = free
entonces = so, then
la pelota = ball`,
    q: [
      'm|What will the weather be like on Saturday?|*sunny and 28 degrees|rainy|cold and windy',
      'm|Why can\'t Pablo go in the morning?|*he has a football match|he works|he is going to a concert',
      'm|What is María doing on Saturday night?|*going to a flamenco concert with her sister|going to the beach|having dinner with her parents',
      'm|How much are the concert tickets?|*€15|€50|€5',
      'm|Why can\'t Jorge go on Saturday?|*his parents are celebrating their anniversary|he is ill|he is going to the mountains',
      'm|What does Jorge suggest for Sunday?|*a trip to the mountains|the beach|a concert',
      'm|Where and when do they meet on Saturday?|*at the bus stop in the square at 4|at the beach at 10|at the restaurant at 2',
      'tf|Laura va al concierto con María.|T',
      'tf|Pablo lleva la comida.|F'
    ]
  },
  listening: {
    title: 'Una llamada de teléfono',
    intro: 'Iván phones his friend Elena to invite her out.',
    script: `Elena: ¿Diga? | Hello?
Iván: Hola, Elena, soy Iván. ¿Qué tal? | Hi Elena, it's Iván. How are you?
Elena: ¡Hola, Iván! Bien, aquí en casa. ¡Qué frío hace hoy! | Hi Iván! Fine, here at home. It's so cold today!
Iván: Sí, y mañana va a llover todo el día. Oye, ¿te apetece ir al cine mañana por la tarde? | Yes, and tomorrow it's going to rain all day. Listen, do you fancy going to the cinema tomorrow afternoon?
Elena: Uy, mañana no puedo. Es que tengo clase de inglés hasta las ocho. | Oh, I can't tomorrow. I have an English class until eight.
Iván: ¿Y el jueves? | And on Thursday?
Elena: El jueves sí. ¿Qué película vamos a ver? | Thursday's fine. What film are we going to see?
Iván: Hay una película argentina nueva, una comedia. Dicen que es muy divertida. | There's a new Argentinian film, a comedy. They say it's very funny.
Elena: ¡Genial! Me encantan las comedias. ¿A qué hora es? | Great! I love comedies. What time is it?
Iván: Hay una sesión a las siete y otra a las nueve y media. | There's a showing at seven and another at half past nine.
Elena: Mejor a las siete. A las nueve y media es muy tarde para mí. | Better at seven. Half past nine is too late for me.
Iván: Vale. ¿Dónde quedamos? | OK. Where shall we meet?
Elena: En la puerta del cine, a las siete menos cuarto. Y después, ¿cenamos algo? | At the cinema entrance, at quarter to seven. And afterwards, shall we have something to eat?
Iván: ¡Claro! Hay un restaurante mexicano muy bueno al lado. | Of course! There's a very good Mexican restaurant next door.`,
    q: [
      'm|What is the weather like today?|*very cold|very hot|sunny',
      'm|What will the weather be like tomorrow?|*it will rain all day|it will snow|it will be sunny',
      'm|Why can\'t Elena go tomorrow?|*she has an English class until 8|she is working|she is ill',
      'm|What day do they choose?|*Thursday|Wednesday|Friday',
      'm|What kind of film is it?|*an Argentinian comedy|a Mexican drama|an American action film',
      'm|What time is the showing they choose?|*7:00|9:30|8:00',
      'm|Why doesn\'t Elena want the 9:30 showing?|*it is too late for her|it is too expensive|it is sold out',
      'm|Where and when will they meet?|*at the cinema entrance at 6:45|at the restaurant at 7|at Elena\'s house at 6:30',
      'tf|Después del cine van a cenar en un restaurante mexicano.|T'
    ]
  },
  production: {
    writing: `Write a message to a friend inviting them to do something this weekend (**70–90 words**). Then write your friend's reply. Include:
- what the weather is going to be like
- the plan, using **ir a** + infinitive
- the friend declines one option with an excuse (*Es que…*) and accepts another
- where and when you meet (**quedar**) and the date`,
    words: '70–90',
    model: `¡Hola, Marta! ¿Qué vas a hacer el sábado? Va a hacer sol y mucho calor. ¿Te apetece ir a la piscina conmigo por la mañana? Después podemos comer en el centro. ¡Besos!

¡Hola, Clara! ¡Qué buena idea! Pero por la mañana no puedo: es que voy a ayudar a mi madre. ¿Por qué no vamos por la tarde? Hay una exposición de fotografía en el museo, el sábado diez de junio. ¿Quedamos a las cinco en la plaza? Después vamos a la piscina.`,
    checklist: ['*ir a* + infinitive for plans', 'Weather with *hace / va a hacer / llueve*', 'An excuse with *Es que…*', '*conmigo / contigo* after *con*', 'Date: *el* + number + *de* + month (lower case)'],
    speaking: `Talk aloud for 2 minutes about your plans: tonight, this weekend, next summer, next year (*Esta noche voy a… En verano voy a…*). Then describe the weather today and in each season where you live.`
  }
});
