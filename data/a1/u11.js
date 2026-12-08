SP.unit({
  id: 'a1u11',
  title: 'Por la ciudad: Getting around',
  time: '9–10 hours over one week',
  goals: [
    'Use the most common irregular verbs in the present (*hacer, salir, poner, venir, decir, saber, conocer…*)',
    'Express obligation with `tener que` and `hay que`',
    'Ask for and give directions',
    'Talk about means of transport and buy a ticket',
    'Use ordinal numbers (*primero, segundo…*)'
  ],
  culture: {
    title: 'Public transport and the "metro"',
    text: `Big Spanish-speaking cities have excellent public transport. **Madrid**, **Barcelona**, **Mexico City**, **Buenos Aires** (where it is called *el subte*), **Santiago de Chile** and **Medellín** all have a **metro**. Mexico City's metro is one of the cheapest in the world.

- In Spain you buy a rechargeable card (*tarjeta de transporte*) and validate it (*validar / picar*) when you enter.
- Long-distance trains in Spain are run by *Renfe*: the high-speed train is called the **AVE**.
- In many Latin American cities, minibuses called *colectivos*, *combis*, *micros* or *peseros* (Mexico) are a cheap, very common way of getting around.`
  },
  vocab: `
# Places in the city
la estación de tren = train station
la estación de metro = metro station
el aeropuerto = airport
el ayuntamiento = town hall
la iglesia = church
la catedral = cathedral
el puerto = port, harbour
el puente = bridge
el semáforo = traffic light
la esquina = corner (street)
el cruce = crossroads
la avenida = avenue
el paseo = promenade, boulevard
la oficina de correos = post office
la oficina de turismo = tourist office
el mercado = market
el hotel = hotel
# Directions
todo recto = straight on
girar = to turn
a la derecha = (to the) right
a la izquierda = (to the) left
seguir (e>i) = to continue, to follow ; yo: sigo
cruzar = to cross
tomar / coger = to take ; «coger» is normal in Spain but rude in parts of Latin America: use «tomar»
la primera calle = the first street
al final de = at the end of
hasta = until, as far as
¿cómo llego a…? = how do I get to…?
¿está lejos? = is it far?
a cinco minutos a pie = five minutes' walk away
perdone = excuse me (formal)
# Transport
el coche = car ; Latin America: el carro, el auto
el autobús = bus ; Mexico: el camión; Argentina: el colectivo
el metro = underground, subway
el tren = train
el avión = plane
el barco = boat, ship
la bicicleta = bicycle ; also: la bici
la moto = motorbike
el taxi = taxi
a pie / andando = on foot
el billete = ticket (transport) ; Latin America: el boleto
de ida y vuelta = return (ticket)
de ida = one-way
el andén = platform
la línea = (metro) line
la parada = stop
bajarse = to get off
subirse = to get on
el viaje = journey, trip
# Irregular verbs
hacer = to do, to make ; yo: hago
salir = to leave, to go out ; yo: salgo
poner = to put ; yo: pongo
traer = to bring ; yo: traigo
venir = to come ; yo: vengo, tú: vienes
decir = to say, to tell ; yo: digo, tú: dices
saber = to know (facts, how to) ; yo: sé
conocer = to know (people, places) ; yo: conozco
conducir = to drive ; yo: conduzco
dar = to give ; yo: doy
ver = to see ; yo: veo
oír = to hear ; yo: oigo, tú: oyes
# Ordinals
primero/a = first
segundo/a = second
tercero/a = third
cuarto/a = fourth
quinto/a = fifth
sexto/a = sixth
séptimo/a = seventh
octavo/a = eighth
noveno/a = ninth
décimo/a = tenth
`,
  grammar: [
    {
      title: 'Irregular verbs in the present',
      explain: `
## 1. Irregular only in the yo form
| Infinitive | yo | (rest regular) |
|---|---|---|
| hacer | **hago** | haces, hace, hacemos… |
| salir | **salgo** | sales, sale, salimos… |
| poner | **pongo** | pones, pone, ponemos… |
| traer | **traigo** | traes, trae, traemos… |
| saber | **sé** | sabes, sabe, sabemos… |
| conocer | **conozco** | conoces, conoce, conocemos… |
| conducir | **conduzco** | conduces, conduce… |
| dar | **doy** | das, da, damos… |
| ver | **veo** | ves, ve, vemos… |

## 2. Irregular yo + stem change (like *tener*)
| | venir | decir | oír |
|---|---|---|---|
| yo | **vengo** | **digo** | **oigo** |
| tú | **vienes** | **dices** | **oyes** |
| él / usted | **viene** | **dice** | **oye** |
| nosotros | venimos | decimos | oímos |
| vosotros | venís | decís | oís |
| ellos / ustedes | **vienen** | **dicen** | **oyen** |

## 3. Totally irregular: ser, estar, ir, tener (you already know them!)

>> ¿Qué haces el sábado? —Salgo con mis amigos. | What are you doing on Saturday? I'm going out with my friends.
>> ¿Vienes a la fiesta? —Sí, y traigo la música. | Are you coming to the party? Yes, and I'll bring the music.
>> No sé dónde está la estación. | I don't know where the station is.
>> ¿Conoces Barcelona? | Do you know Barcelona? (have you been there?)

## Saber vs conocer
| saber | conocer |
|---|---|
| facts, information: *Sé su número.* | people: *Conozco a tu hermano.* |
| how to do something (+ infinitive): *Sé nadar.* | places: *Conozco Lima.* |
| questions with *dónde, qué, si…*: *¿Sabes dónde está?* | being familiar with something: *Conozco este restaurante.* |
!> With **people** as the direct object, Spanish adds **a**: *Conozco **a** María. Veo **a** mis padres los domingos.* This is called the "personal a".`,
      ex: [
        'f|Yo {hago} los deberes por la tarde.|(hacer)',
        'f|Yo {salgo} de casa a las ocho.|(salir)',
        'f|¿Dónde {pongo} las llaves?|(poner, yo)',
        'f|Yo {traigo} el vino, ¿vale?|(traer)',
        'f|Yo no {sé} su dirección.|(saber)',
        'f|Yo {conozco} un restaurante muy bueno.|(conocer)',
        'f|Yo no {conduzco}: voy en metro.|(conducir)',
        'f|¿{Vienes} conmigo al mercado?|(venir, tú)',
        'f|Mis primos {vienen} el domingo.|(venir)',
        'f|¿Qué {dices}? No te {oigo}.|(decir, tú / oír, yo)',
        'f|Ellos {dicen} que el museo está cerca.|(decir)',
        'f|Yo te {doy} mi número.|(dar)',
        'm|___ nadar muy bien. (I know how to swim)|*Sé|Conozco|Sabo',
        'm|¿___ a mi novia? (Do you know my girlfriend?)|*Conoces|Sabes|Conoces de',
        'm|No ___ dónde está la catedral.|*sé|conozco|sabo',
        'm|¿___ México? (Have you been to Mexico?)|*Conoces|Sabes|Vienes',
        'm|Which is correct?|*Veo a mis abuelos los domingos.|Veo mis abuelos los domingos.|Veo de mis abuelos.',
        't|I don\'t know. (information)|No sé.|No lo sé.|Yo no sé.',
        't|I\'m going out tonight.|Salgo esta noche.|Esta noche salgo.|Voy a salir esta noche.',
        't|Do you know Pedro? (informal)|¿Conoces a Pedro?',
        'c|Yo hace la cena todos los días.|Yo hago la cena todos los días.|Hago la cena todos los días.|Él hace la cena todos los días.|Ella hace la cena todos los días.',
        'c|Yo sé a tu hermano.|Yo conozco a tu hermano.|Conozco a tu hermano.'
      ]
    },
    {
      title: 'Obligation: tener que, hay que, deber',
      explain: `
## tener que + infinitive: someone **has to** do something (personal)
>> Tengo que trabajar mañana. | I have to work tomorrow.
>> ¿Tienes que estudiar esta noche? | Do you have to study tonight?
>> Mis hijos tienen que ir al colegio a las ocho. | My children have to go to school at eight.

## hay que + infinitive: **one has to** / it is necessary (general, impersonal)
It never changes and has no subject.
>> Para ir al museo hay que tomar la línea 2. | To get to the museum you have to take line 2.
>> En la biblioteca hay que hablar en voz baja. | In the library you have to speak quietly.
>> Hay que comprar el billete antes de subir. | You have to buy the ticket before getting on.

## no tener que vs no hay que
>> No tengo que trabajar el sábado. | I don't have to work on Saturday. (no obligation)
>> No hay que pagar: es gratis. | You don't need to pay: it's free.

> Compare **hay** (there is) and **hay que** (one must): *Hay un museo. Hay que ver el museo.*

## Necesitar + infinitive / noun
>> Necesito comprar un billete. | I need to buy a ticket.`,
      ex: [
        'f|Yo {tengo} que estudiar.|',
        'f|¿Tú {tienes} que trabajar el domingo?|',
        'f|Nosotros {tenemos} que coger el tren de las ocho.|',
        'f|Para entrar en el museo {hay} que pagar diez euros.|',
        'f|Mi hermano tiene {que} ir al médico.|',
        'f|En España {hay} que validar el billete en el autobús.|',
        'm|General rule: "In the metro you have to…"|*Hay que…|Tengo que…|Tienen…',
        'm|Personal obligation: "I have to call my mother."|*Tengo que llamar a mi madre.|Hay que llamar a mi madre.|Tengo llamar a mi madre.',
        'm|"No hay que pagar" means…|*You don\'t have to pay.|There is no pay.|Nobody pays here.',
        'm|Which is correct?|*Hay que girar a la derecha.|Hay girar a la derecha.|Hay que giramos a la derecha.',
        't|I have to work tomorrow.|Tengo que trabajar mañana.|Mañana tengo que trabajar.',
        't|You have to take the metro. (general)|Hay que tomar el metro.|Hay que coger el metro.',
        't|We don\'t have to go.|No tenemos que ir.',
        't|I need to buy a ticket.|Necesito comprar un billete.|Tengo que comprar un billete.',
        'o|Para llegar al aeropuerto hay que tomar el autobús.|To get to the airport you have to take the bus.',
        'c|Yo tengo estudiar mucho.|Yo tengo que estudiar mucho.|Tengo que estudiar mucho.'
      ]
    },
    {
      title: 'Directions, transport and ordinal numbers',
      explain: `
## Asking for directions
>> Perdone, ¿cómo llego a la estación? | Excuse me, how do I get to the station?
>> ¿Hay una farmacia por aquí? | Is there a pharmacy around here?
>> ¿Está lejos el museo? | Is the museum far?
>> ¿Dónde está la parada del autobús 27? | Where is the stop for bus 27?

## Giving directions
Directions are usually given in the **present tense** (or the imperative, which you'll learn in A2):
>> Sigue todo recto hasta el semáforo. | Go straight on as far as the traffic lights.
>> Giras a la derecha en la segunda calle. | You turn right at the second street.
>> Cruzas la plaza y está a la izquierda. | You cross the square and it's on the left.
>> Está a diez minutos andando. | It's ten minutes' walk away.

## Means of transport: en + vehicle, a + pie
>> Voy al trabajo en metro / en autobús / en coche / en bici. | I go to work by metro / bus / car / bike.
>> Voy a pie. / Voy andando. | I walk. / I go on foot.

## Ordinal numbers
| | m. | f. |
|---|---|---|
| 1st | primero → **primer** + masc. noun | primera |
| 2nd | segundo | segunda |
| 3rd | tercero → **tercer** + masc. noun | tercera |
| 4th | cuarto | cuarta |
| 5th | quinto | quinta |
| 6th–10th | sexto, séptimo, octavo, noveno, décimo | -a |
- **primero** and **tercero** drop the *-o* before a masculine singular noun: *el **primer** piso, el **tercer** día*, but *la primera calle*.
- Written: 1.º / 1.ª, 2.º / 2.ª…
>> Vivo en el tercer piso. | I live on the third floor.
>> Toma la segunda calle a la izquierda. | Take the second street on the left.`,
      ex: [
        'f|Vivo en el {primer} piso.|(1st)',
        'f|Gira en la {primera} calle a la derecha.|(1st)',
        'f|Mi oficina está en el {tercer} piso.|(3rd)',
        'f|Es la {segunda} vez que visito Madrid.|(2nd)',
        'f|Mayo es el {quinto} mes del año.|(5th)',
        'f|Voy al trabajo {en} metro.|',
        'f|Voy a la universidad {a} pie.|',
        'f|Sigue todo {recto} hasta la plaza.|(straight on)',
        'm|"Turn left" →|*Gira a la izquierda.|Gira a la derecha.|Sigue todo recto.',
        'm|"Is it far?" →|*¿Está lejos?|¿Es lejos?|¿Hay lejos?',
        'm|"by train" →|*en tren|con tren|por el tren',
        'm|"on foot" →|*a pie|en pie|con pies',
        'm|5th (f.) →|*quinta|cinca|quinto',
        't|How do I get to the cathedral?|¿Cómo llego a la catedral?|Perdone, ¿cómo llego a la catedral?',
        't|I go to work by bus.|Voy al trabajo en autobús.|Voy a trabajar en autobús.',
        't|It\'s five minutes\' walk.|Está a cinco minutos a pie.|Está a cinco minutos andando.',
        'o|Cruza el puente y gira a la izquierda.|Cross the bridge and turn left.',
        'c|Vivo en el primero piso.|Vivo en el primer piso.'
      ]
    }
  ],
  reading: {
    title: 'Cómo llegar a nuestra boda',
    intro: 'Information for guests on a wedding website. The ceremony is in a village near Toledo.',
    text: `¡Hola a todos! Aquí tenéis toda la información para llegar a nuestra boda el sábado 14 de septiembre.

La ceremonia es a las doce en la iglesia de San Pedro, en el centro del pueblo de Orgaz, a treinta kilómetros de Toledo. Después, la comida y la fiesta son en la Finca Los Olivos, a cinco minutos en coche de la iglesia.

EN COCHE: Desde Madrid hay que tomar la autovía A-42 hasta Toledo y luego la carretera N-401. El viaje dura una hora, más o menos. En la plaza de la iglesia no hay aparcamiento: hay que aparcar en la calle Mayor, la primera calle a la derecha después de la gasolinera.

EN TREN Y AUTOBÚS: Hay un tren de alta velocidad de Madrid a Toledo cada hora. Tarda treinta y tres minutos. En Toledo, al salir de la estación, hay una parada de autobús enfrente. El autobús a Orgaz sale a las diez y cuarto.

¡IMPORTANTE! Para volver a Toledo o a Madrid por la noche, hay un autobús especial para los invitados. Sale de la finca a la una y a las tres de la mañana. ¡No tenéis que conducir!

¿Tenéis preguntas? Escribid a Ana y Rubén. ¡Os esperamos!`,
    gloss: `
la boda = wedding
el pueblo = village, small town
la finca = country estate
la autovía = motorway
la carretera = road
dura = lasts
aparcar = to park
la gasolinera = petrol station
de alta velocidad = high-speed
cada = each, every
tarda = it takes (time)
al salir = when you leave
los invitados = guests
os esperamos = we are waiting for you, see you there`,
    q: [
      'm|When is the wedding?|*Saturday 14 September|Sunday 14 September|Saturday 4 September',
      'm|Where is the ceremony?|*in San Pedro church in Orgaz|in Toledo cathedral|at Finca Los Olivos',
      'm|Where are the lunch and party?|*at Finca Los Olivos|in the church square|in Toledo',
      'm|How long is the drive from Madrid?|*about one hour|thirty minutes|two hours',
      'tf|Se puede aparcar en la plaza de la iglesia.|F',
      'm|Where should guests park?|*in Calle Mayor, the first street on the right after the petrol station|next to the church|at the station',
      'm|How long does the train from Madrid to Toledo take?|*33 minutes|one hour|10 minutes',
      'm|What time does the bus to Orgaz leave?|*10:15|12:00|10:45',
      'm|What is special for the guests at night?|*a special bus back at 1 and 3 a.m.|free taxis|a hotel at the estate',
      'tf|Los invitados tienen que conducir por la noche.|F'
    ]
  },
  listening: {
    voices: { 'Turista': 'f', 'Señor': 'm' }, // speaker genders for text-to-speech
    title: 'Perdone, ¿cómo llego al museo?',
    intro: 'A tourist asks a local for directions in Bilbao.',
    script: `Turista: Perdone, ¿sabe dónde está el museo Guggenheim? | Excuse me, do you know where the Guggenheim Museum is?
Señor: Sí, claro. Pero está un poco lejos de aquí. ¿Va a pie? | Yes, of course. But it's a bit far from here. Are you walking?
Turista: Sí, me gusta caminar. ¿Cuánto tiempo hay que andar? | Yes, I like walking. How long do I have to walk?
Señor: Unos veinte minutos. Mire, sigue todo recto por esta calle hasta el río. | About twenty minutes. Look, go straight on along this street as far as the river.
Turista: Todo recto hasta el río. Vale. | Straight on as far as the river. OK.
Señor: Allí gira a la izquierda y camina por el paseo, al lado del río. | There, turn left and walk along the promenade, next to the river.
Turista: ¿Tengo que cruzar el puente? | Do I have to cross the bridge?
Señor: No, no tiene que cruzar. Pasa debajo de un puente rojo muy grande y el museo está allí, a la derecha. ¡Es enorme, no hay problema! | No, you don't have to cross. You go under a very big red bridge and the museum is there, on the right. It's huge, no problem!
Turista: ¡Muchas gracias! Y para volver al hotel, ¿hay metro? | Thank you very much! And to get back to the hotel, is there a metro?
Señor: Sí. La estación más cerca es Moyua, en la línea uno. Pero también puede tomar el tranvía al lado del museo. | Yes. The nearest station is Moyua, on line one. But you can also take the tram next to the museum.
Turista: Perfecto. ¡Gracias otra vez! | Perfect. Thanks again!
Señor: De nada. ¡Disfrute de Bilbao! | You're welcome. Enjoy Bilbao!`,
    q: [
      'm|Where does the tourist want to go?|*the Guggenheim Museum|the train station|the hotel',
      'm|How is the tourist travelling?|*on foot|by metro|by taxi',
      'm|How long is the walk?|*about 20 minutes|5 minutes|an hour',
      'm|What is the first instruction?|*go straight on as far as the river|turn right|cross the bridge',
      'm|What do you do at the river?|*turn left and walk along the promenade|cross the bridge|take the tram',
      'tf|La turista tiene que cruzar el puente.|F',
      'm|What colour is the big bridge?|*red|green|grey',
      'm|Which metro line goes to Moyua?|*line 1|line 2|line 3',
      'm|What other transport is next to the museum?|*the tram|a bus|a taxi rank'
    ]
  },
  production: {
    writing: `A Spanish-speaking friend is visiting your town. Write an email (**80–100 words**) explaining:
- how to get from the station or airport to your home (transport, ticket, how long it takes)
- directions from the bus stop or metro station to your door (*sigue todo recto, gira…*)
- two things your friend **has to** do or see (*tienes que ver…*) and one general rule (*hay que…*)
- what floor you live on (ordinal)`,
    words: '80–100',
    model: `¡Hola, Pablo! Para llegar a mi casa desde el aeropuerto hay que tomar el autobús 100. El billete cuesta seis euros y el viaje dura cuarenta minutos. Te bajas en la última parada, en la estación central. Allí sales a la plaza, sigues todo recto y giras en la segunda calle a la izquierda. Mi edificio está al lado de una farmacia. Vivo en el cuarto piso, puerta B. Tienes que ver el castillo y tienes que probar el pescado del puerto. ¡Ah! En el autobús hay que validar el billete. ¡Hasta el viernes!`,
    checklist: ['*tener que* (personal) vs *hay que* (general)', 'Transport: *en* + vehicle, *a pie*', '*primer / tercer* before a masculine noun', 'At least four irregular yo forms or forms from this unit'],
    speaking: `Choose a place you know well and give directions aloud from your home to three places: a supermarket, a station and your favourite café. Then explain how you get to work or school every day: transport, time and what you have to do.`
  }
});
