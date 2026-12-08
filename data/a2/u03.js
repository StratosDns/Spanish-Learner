SP.unit({
  id: 'a2u03',
  title: 'De viaje: Travel',
  time: '10–11 hours over one week',
  goals: [
    'Use the most frequent **irregular verbs in the indefinido** (*fui, tuve, estuve, hice, pude…*)',
    'Tell the story of a trip: transport, accommodation, activities, problems',
    'Book a hotel room and solve problems at the hotel',
    'Give opinions about past experiences: *Fue increíble. Lo pasé muy bien.*'
  ],
  culture: {
    title: 'El Camino de Santiago',
    text: `Every year, more than **400,000 people** walk the **Camino de Santiago**, a network of ancient pilgrimage routes that end at the cathedral of Santiago de Compostela in Galicia. The most popular, the **Camino Francés**, starts in Saint-Jean-Pied-de-Port (France) and is about **800 km** long: about a month of walking.

- Pilgrims (*peregrinos*) carry a **credencial** (pilgrim passport) and collect stamps (*sellos*) in albergues, churches and bars.
- To get the *Compostela* certificate you have to walk at least the **last 100 km** (or cycle 200 km).
- The symbol of the Camino is the **scallop shell** (*la concha*), and the yellow arrows (*las flechas amarillas*) show the way.
- Pilgrims greet each other with **¡Buen Camino!**`
  },
  vocab: `
# Travel
el viaje = trip, journey
viajar = to travel
las vacaciones = holidays
ir de vacaciones = to go on holiday
hacer la maleta = to pack (a suitcase)
la maleta = suitcase
la mochila = backpack
el equipaje = luggage
el pasaporte = passport
el billete de avión = plane ticket
el vuelo = flight
la tarjeta de embarque = boarding pass
facturar = to check in (luggage)
despegar = to take off
aterrizar = to land
el retraso = delay
perder el vuelo = to miss the flight
alquilar un coche = to rent a car
el destino = destination
el extranjero = abroad
el turista / la turista = tourist
el guía / la guía = guide; la guía = guidebook
hacer turismo = to go sightseeing
visitar = to visit
el recuerdo = souvenir; memory
sacar fotos = to take photos
# Accommodation
el alojamiento = accommodation
el hotel = hotel
el hostal = small cheap hotel, guesthouse
el albergue = hostel
el camping = campsite
la habitación individual = single room
la habitación doble = double room
la reserva = booking
reservar = to book
alojarse = to stay (at a hotel)
la recepción = reception
la llave = key
el aire acondicionado = air conditioning
la media pensión = half board
el desayuno incluido = breakfast included
la vista al mar = sea view
la queja = complaint
quejarse = to complain
# Landscape
la playa = beach
la montaña = mountain
el río = river
el lago = lake
el bosque = forest
la isla = island
el desierto = desert
la costa = coast
el pueblo = village
las ruinas = ruins
# Evaluating
lo pasé genial / fatal = I had a great / terrible time
fue increíble = it was incredible
fue un desastre = it was a disaster
mereció la pena = it was worth it
precioso/a = beautiful
impresionante = impressive
`,
  grammar: [
    {
      title: 'Irregular indefinido (1): ser/ir, dar, ver, and the "strong" verbs',
      explain: `
## Ser and ir: identical forms!
| | ser / ir |
|---|---|
| yo | **fui** |
| tú | **fuiste** |
| él / usted | **fue** |
| nosotros | **fuimos** |
| vosotros | **fuisteis** |
| ellos / ustedes | **fueron** |
Context makes the meaning clear:
>> Fui a Roma en mayo. El viaje fue fantástico. | I went to Rome in May. The trip was fantastic.

## Dar and ver: -er/-ir endings with no accents
| | dar | ver |
|---|---|---|
| yo | di | vi |
| tú | diste | viste |
| él | dio | vio |
| nosotros | dimos | vimos |
| vosotros | disteis | visteis |
| ellos | dieron | vieron |

## "Strong" verbs: new stem + special endings (no accents!)
| Infinitive | Stem |
|---|---|
| tener | **tuv-** |
| estar | **estuv-** |
| poder | **pud-** |
| poner | **pus-** |
| saber | **sup-** |
| hacer | **hic-** (*hizo*) |
| querer | **quis-** |
| venir | **vin-** |
| andar | **anduv-** |
Endings: **-e, -iste, -o, -imos, -isteis, -ieron**

| | tener | hacer | venir |
|---|---|---|---|
| yo | tuv**e** | hic**e** | vin**e** |
| tú | tuv**iste** | hic**iste** | vin**iste** |
| él | tuv**o** | **hizo** | vin**o** |
| nosotros | tuv**imos** | hic**imos** | vin**imos** |
| vosotros | tuv**isteis** | hic**isteis** | vin**isteis** |
| ellos | tuv**ieron** | hic**ieron** | vin**ieron** |
!> **hizo** is written with **z** (to keep the sound). The *yo* and *él* forms are **not** stressed on the last syllable: *tuve, tuvo* (not ~~tuvé~~).

>> Estuvimos una semana en Cuba. | We were in Cuba for a week.
>> Tuve un problema con el pasaporte. | I had a problem with my passport.
>> ¿Qué hiciste el fin de semana? | What did you do at the weekend?
>> No pude dormir en el avión. | I couldn't sleep on the plane.
>> Mis amigos vinieron a verme. | My friends came to see me.`,
      ex: [
        'f|El verano pasado {fui} a Grecia.|(ir, yo)',
        'f|El concierto {fue} increíble.|(ser)',
        'f|¿Adónde {fuiste} de vacaciones?|(ir, tú)',
        'f|Mis padres {fueron} a Perú en 2019.|(ir)',
        'f|Nosotros {estuvimos} tres días en Lisboa.|(estar)',
        'f|Yo {tuve} un accidente con la bici.|(tener)',
        'f|¿Qué {hiciste} ayer?|(hacer, tú)',
        'f|Ella {hizo} muchas fotos.|(hacer)',
        'f|No {pude} ir a la fiesta.|(poder, yo)',
        'f|¿Dónde {pusiste} los billetes?|(poner, tú)',
        'f|Mis primos {vinieron} a visitarnos.|(venir)',
        'f|Ayer {vi} a tu hermano en el aeropuerto.|(ver, yo)',
        'f|Le {dimos} un regalo al guía.|(dar, nosotros)',
        'f|¿Cuándo {supiste} la noticia?|(saber, tú)',
        'f|Ellos no {quisieron} venir.|(querer)',
        'm|"Fue" can mean…|*he went / it was|I went|he goes',
        'm|Which is correct?|*Tuve que esperar dos horas.|Tuvé que esperar dos horas.|Tení que esperar dos horas.',
        'm|Which is correct?|*Él hizo la maleta.|Él hico la maleta.|Él hació la maleta.',
        't|We went to the beach.|Fuimos a la playa.',
        't|I was in Mexico last year.|Estuve en México el año pasado.|El año pasado estuve en México.',
        't|What did you do? (informal)|¿Qué hiciste?',
        'c|Ayer yo estuví en casa.|Ayer yo estuve en casa.|Ayer estuve en casa.',
        'c|Ellos tenieron un problema.|Ellos tuvieron un problema.|Tuvieron un problema.'
      ]
    },
    {
      title: 'Irregular indefinido (2): decir, traer, -ducir; e→i, o→u verbs',
      explain: `
## J-stems: decir, traer, conducir, traducir
The *ellos* ending is **-eron** (not ~~-ieron~~):
| | decir | traer | conducir |
|---|---|---|---|
| yo | dije | traje | conduje |
| tú | dijiste | trajiste | condujiste |
| él | dijo | trajo | condujo |
| nosotros | dijimos | trajimos | condujimos |
| vosotros | dijisteis | trajisteis | condujisteis |
| ellos | **dijeron** | **trajeron** | **condujeron** |

## -ir stem-changing verbs: change only in él/ellos
| | pedir (e→i) | dormir (o→u) |
|---|---|---|
| yo | pedí | dormí |
| tú | pediste | dormiste |
| él | **pidió** | **durmió** |
| nosotros | pedimos | dormimos |
| vosotros | pedisteis | dormisteis |
| ellos | **pidieron** | **durmieron** |
Like *pedir*: *repetir, servir, seguir, vestirse, divertirse (se divirtió), preferir (prefirió), sentir (sintió)*. Like *dormir*: *morir (murió)*.
!> **-ar** and **-er** stem-changing verbs are **regular** in the indefinido: *volví, empecé, quise* (*querer* is irregular for other reasons).

>> El recepcionista nos dijo que no había habitaciones. | The receptionist told us there were no rooms.
>> Conduje seis horas sin parar. | I drove for six hours without stopping.
>> Los niños durmieron todo el viaje. | The children slept the whole trip.
>> Pedimos una habitación con vistas. | We asked for a room with a view.
>> Nos divertimos muchísimo. | We had a great time.`,
      ex: [
        'f|¿Qué te {dijo} el guía?|(decir)',
        'f|Ellos no {dijeron} nada.|(decir)',
        'f|Yo {traje} recuerdos para todos.|(traer)',
        'f|¿Quién {condujo} el coche?|(conducir)',
        'f|Mis amigos {trajeron} la comida.|(traer)',
        'f|Mi hermano {pidió} pescado.|(pedir)',
        'f|Nosotros {pedimos} la cuenta.|(pedir)',
        'f|El bebé {durmió} diez horas.|(dormir)',
        'f|Yo {dormí} muy mal en el hotel.|(dormir)',
        'f|Los turistas {siguieron} al guía.|(seguir)',
        'f|¿Os {divertisteis} en la fiesta?|(divertirse)',
        'f|Mi abuelo {murió} en 2010.|(morir)',
        'f|Yo {volví} del viaje el domingo.|(volver)',
        'm|Which is correct?|*Ellos dijeron la verdad.|Ellos dijieron la verdad.|Ellos decieron la verdad.',
        'm|Which is correct?|*Ella prefirió quedarse.|Ella preferió quedarse.|Ella prefierió quedarse.',
        'm|"We had a great time."|*Nos divertimos mucho.|Nos divirtimos mucho.|Nos divertemos mucho.',
        't|She said that it was expensive.|Dijo que era caro.|Ella dijo que era caro.',
        't|I drove all night.|Conduje toda la noche.',
        't|They asked for a double room.|Pidieron una habitación doble.',
        'c|Yo traí mi pasaporte.|Yo traje mi pasaporte.|Traje mi pasaporte.',
        'c|Él dormió en el avión.|Él durmió en el avión.|Durmió en el avión.'
      ]
    },
    {
      title: 'Evaluating past experiences; at the hotel',
      explain: `
## Saying how it went
| | |
|---|---|
| **Fue** increíble / precioso / un desastre. | It was incredible / beautiful / a disaster. |
| **Lo pasé** muy bien / genial / fatal. | I had a great / terrible time. |
| **Me gustó** mucho la comida. | I really liked the food. |
| **Me encantaron** las playas. | I loved the beaches. |
| **No me gustó nada** el hotel. | I didn't like the hotel at all. |
| **Mereció la pena.** | It was worth it. |
| **¡Qué** viaje **tan** bonito! | What a lovely trip! |
> Notice **gustó** (singular) / **gustaron** (plural) in the past, just like *gusta/gustan*.

## At the hotel
>> Tengo una reserva a nombre de Smith. | I have a booking in the name of Smith.
>> ¿Tienen habitaciones libres para esta noche? | Do you have any rooms free for tonight?
>> Quería una habitación doble con baño. | I'd like a double room with a bathroom.
>> ¿El desayuno está incluido? | Is breakfast included?
>> ¿A qué hora hay que dejar la habitación? | What time do we have to check out?

## Complaining politely
>> Perdone, el aire acondicionado no funciona. | Excuse me, the air conditioning doesn't work.
>> No hay agua caliente en la ducha. | There's no hot water in the shower.
>> La habitación está sucia / hay mucho ruido. | The room is dirty / it's very noisy.
>> ¿Me puede cambiar de habitación? | Can you give me a different room?
> **Quería** (I wanted) is the polite way to ask for something in a shop or hotel. It is the imperfect tense (Unit 4), used here for politeness.`,
      ex: [
        'f|El viaje {fue} un desastre.|(ser)',
        'f|Lo {pasé} genial en Cancún.|(pasar, yo)',
        'f|Me {gustó} mucho el museo.|(gustar)',
        'f|Me {encantaron} las playas.|(encantar)',
        'f|No nos {gustaron} nada los restaurantes.|(gustar)',
        'f|Tengo una {reserva} a nombre de García.|(booking)',
        'f|¿El desayuno está {incluido}?|(included)',
        'm|"I had a terrible time."|*Lo pasé fatal.|Lo pasé bien.|Fue precioso.',
        'm|"It was worth it."|*Mereció la pena.|Fue la pena.|Pasó la pena.',
        'm|Polite request at reception:|*Quería una habitación doble.|Quiero que una habitación doble.|Dame habitación.',
        'm|Complaint: "There\'s no hot water."|*No hay agua caliente.|No está agua caliente.|No es agua caliente.',
        'm|"¿Me puede cambiar de habitación?" means…|*Can you change my room?|Can I pay for the room?|Can you clean my room?',
        't|I loved the food.|Me encantó la comida.',
        't|The air conditioning doesn\'t work.|El aire acondicionado no funciona.',
        't|Do you have rooms available for tonight? (plural formal)|¿Tienen habitaciones libres para esta noche?|¿Tienen habitaciones para esta noche?',
        'c|Me gustaron mucho la ciudad.|Me gustó mucho la ciudad.|Me gustaron mucho las ciudades.'
      ]
    }
  ],
  reading: {
    title: 'Mi Camino de Santiago',
    intro: 'A blog post by Hannah, a 29-year-old Canadian, about her pilgrimage last summer.',
    text: `El verano pasado hice algo que siempre quise hacer: el Camino de Santiago. Fui sola, con una mochila de siete kilos, y caminé desde León hasta Santiago: más de trescientos kilómetros en quince días.

El primer día fue durísimo. Caminé veinticinco kilómetros con mucho calor y por la tarde no pude dar un paso más. Esa noche dormí en un albergue con cuarenta personas en la misma habitación... ¡y un señor alemán roncó toda la noche! Pero al día siguiente conocí a Marta, una chica de Valencia, y a Luca, un estudiante italiano. Desde ese momento hicimos el Camino juntos.

Tuvimos días de todo tipo. En Galicia llovió casi todos los días y una vez nos perdimos en un bosque. Luca se hizo daño en un pie y tuvo que descansar dos días en Sarria. Pero también vimos paisajes impresionantes, comimos pulpo en pueblos preciosos y conocimos a gente de todo el mundo. Cada noche cenamos con otros peregrinos y compartimos historias.

Llegamos a Santiago el 24 de julio, un día antes de la fiesta del apóstol. Cuando vi la catedral, lloré de emoción. Fuimos a la misa del peregrino y vimos el famoso botafumeiro. Después recibimos la Compostela.

¿Fue difícil? Sí. ¿Mereció la pena? Totalmente. Aprendí mucho sobre mí misma y volví a casa con dos amigos para toda la vida. El año que viene quiero hacer el Camino Portugués.`,
    gloss: `
siempre quise = I always wanted
sola = alone (f.)
durísimo = extremely hard
dar un paso = to take a step
roncar = to snore
al día siguiente = the next day
perderse = to get lost
hacerse daño = to hurt oneself
el paisaje = landscape
el pulpo = octopus
el peregrino = pilgrim
el apóstol = the apostle (St James)
llorar = to cry
la misa = mass (church service)
el botafumeiro = giant incense burner in Santiago cathedral
mí misma = myself (f.)`,
    q: [
      'm|Where did Hannah start walking?|*León|Saint-Jean-Pied-de-Port|Sarria',
      'm|How long did it take her?|*fifteen days|a month|a week',
      'm|Why was the first night difficult?|*a German man snored all night|it rained|the hostel was full',
      'm|Who did she meet the next day?|*Marta from Valencia and Luca from Italy|a German man|her cousin',
      'm|What was the weather like in Galicia?|*it rained almost every day|it was very hot|it snowed',
      'm|What happened to Luca?|*he hurt his foot and rested two days|he got lost|he went home',
      'tf|Comieron pulpo en pueblos bonitos.|T',
      'm|When did they arrive in Santiago?|*24 July|25 July|15 July',
      'm|What did Hannah do when she saw the cathedral?|*she cried with emotion|she laughed|she sang',
      'm|What does she want to do next year?|*the Portuguese Camino|go back to Canada|visit Luca in Italy'
    ]
  },
  listening: {
    title: 'Unas vacaciones desastrosas',
    intro: 'Pedro tells his colleague Ana about his holiday in the Canary Islands.',
    script: `Ana: ¡Pedro! Ya has vuelto. ¿Qué tal las vacaciones en Tenerife? | Pedro! You're back. How was your holiday in Tenerife?
Pedro: Uf, no me preguntes. Fueron un desastre. | Ugh, don't ask. It was a disaster.
Ana: ¿En serio? ¿Qué pasó? | Seriously? What happened?
Pedro: Pues primero, el vuelo salió con cuatro horas de retraso. Llegamos al hotel a las dos de la mañana. | Well first, the flight left four hours late. We got to the hotel at two in the morning.
Ana: ¡Qué horror! | How awful!
Pedro: Y en la recepción nos dijeron que no tenían nuestra reserva. | And at reception they told us they didn't have our booking.
Ana: ¡No me digas! ¿Y qué hicisteis? | No way! And what did you do?
Pedro: Tuvimos que dormir en otro hotel, muy lejos de la playa. Al día siguiente, mi mujer se quemó con el sol el primer día... | We had to sleep in another hotel, very far from the beach. The next day, my wife got sunburnt on the first day...
Ana: Pobrecita. ¿Y los niños? | Poor thing. And the kids?
Pedro: Los niños lo pasaron genial, eso sí. Fuimos al Teide, el volcán, y subimos en el teleférico. ¡Fue impresionante! | The kids had a great time, that's true. We went to Teide, the volcano, and went up in the cable car. It was impressive!
Ana: Bueno, algo positivo. | Well, something positive.
Pedro: Sí, y la comida nos encantó. Probamos las papas arrugadas con mojo. ¡Riquísimas! | Yes, and we loved the food. We tried "papas arrugadas" with mojo sauce. Delicious!
Ana: ¿Y la vuelta? | And the journey back?
Pedro: La vuelta fue perfecta. Pero cuando llegamos a casa... ¡no encontré las llaves! Están en el hotel de Tenerife. | The journey back was perfect. But when we got home... I couldn't find my keys! They're in the hotel in Tenerife.`,
    q: [
      'm|Where did Pedro go on holiday?|*Tenerife|Gran Canaria|Mallorca',
      'm|How late was the flight?|*four hours|two hours|one hour',
      'm|What time did they arrive at the hotel?|*2 a.m.|4 a.m.|midnight',
      'm|What was the problem at reception?|*they didn\'t have the booking|the room was dirty|there was no hot water',
      'm|What happened to his wife?|*she got sunburnt|she got lost|she lost her passport',
      'tf|Los niños lo pasaron fatal.|F',
      'm|What is the Teide?|*a volcano|a beach|a restaurant',
      'm|How did they go up?|*by cable car|on foot|by bus',
      'm|What did they love?|*the food|the hotel|the flight',
      'm|What happened when they got home?|*Pedro couldn\'t find his keys|the house was flooded|the flight was cancelled'
    ]
  },
  production: {
    writing: `Write about your best (or worst) trip ever (**100–120 words**). Include:
- when and where you went, with whom and how (transport)
- where you stayed and what it was like
- at least four things you did (use **irregular** verbs: *fui, estuve, hice, tuve, vi, pude…*)
- one problem that happened
- your evaluation (*fue…, lo pasé…, me encantó…, mereció la pena*)`,
    words: '100–120',
    model: `Hace dos años fui a Perú con mi hermana. Fuimos en avión hasta Lima y después en autobús a Cuzco. Estuvimos en un hostal pequeño en el centro: era sencillo, pero muy limpio. El primer día tuvimos un problema: mi hermana no pudo dormir por la altitud y le dolió mucho la cabeza. El tercer día hicimos el Camino Inca. Caminamos cuatro días por las montañas y por fin vimos Machu Picchu al amanecer. ¡Fue impresionante! También fuimos al lago Titicaca y probamos el ceviche en Lima. Me encantaron los paisajes y la gente. Lo pasamos genial y, aunque fue un viaje cansado, mereció la pena.`,
    checklist: ['Irregular indefinido forms correct (*fui, tuve, hizo, dijeron*)', 'No accents on strong forms (*tuve, estuvo*)', '*gustó / gustaron* agree with the thing', 'Time markers: *hace…, el primer día, al día siguiente, después*'],
    speaking: `Tell a partner (or record yourself) the story of a trip in 2–3 minutes. Then role-play at a hotel reception (both roles): check in with a booking, ask about breakfast and Wi-Fi, then come back later to complain about two problems in your room.`
  }
});
