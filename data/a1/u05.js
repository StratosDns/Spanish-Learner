SP.unit({
  id: 'a1u05',
  title: 'Mi casa, mi barrio: Home and neighbourhood',
  time: '8–9 hours over one week',
  goals: [
    'Describe your home: rooms, furniture and what they are like',
    'Say where things and places are with `estar`',
    'Choose between `hay` and `está/están`',
    'Use prepositions of place (*encima de, al lado de, entre…*)',
    'Describe your neighbourhood and the places in it'
  ],
  culture: {
    title: 'Living in a "piso"',
    text: `Most people in Spanish cities live in **pisos** (flats/apartments), not houses. A typical building has a **portero** (doorman) or an intercom (*el portero automático*), and neighbours (*los vecinos*) often know each other well.

- **La planta baja** is the ground floor. **El primer piso** is the first floor above it.
- Addresses are written: *Calle Mayor, 15, 3.º B* (street, building number, 3rd floor, door B).
- In the evening many people go out to the **plaza** of their **barrio** (neighbourhood) to walk, chat and have a drink: social life happens in the street.`
  },
  vocab: `
# Home
la casa = house, home
el piso = flat, apartment; floor (storey) ; Latin America: el departamento, el apartamento
el edificio = building
la habitación = room; bedroom
el dormitorio = bedroom
el salón = living room ; also: la sala, el cuarto de estar
la cocina = kitchen; cooker
el baño = bathroom
el comedor = dining room
la terraza = terrace, balcony
el jardín = garden
el pasillo = corridor, hallway
la escalera = stairs
el ascensor = lift, elevator
la planta baja = ground floor
# Furniture & objects
la cama = bed
el sofá = sofa
el sillón = armchair
el armario = wardrobe, cupboard
la estantería = shelves, bookcase
la lámpara = lamp
la alfombra = rug, carpet
el espejo = mirror
la ducha = shower
la bañera = bathtub
el frigorífico = fridge ; also: la nevera; Latin America: el refrigerador
la lavadora = washing machine
el cuadro = painting, picture
la planta = plant
la televisión = television ; also: la tele
# Describing a home
grande = big
pequeño/a = small
nuevo/a = new
antiguo/a = old (things) ; viejo/a also possible
luminoso/a = bright, full of light
oscuro/a = dark
bonito/a = pretty, nice
cómodo/a = comfortable
moderno/a = modern
exterior = facing the street (with views)
interior = facing the inside (no street views)
# Neighbourhood
el barrio = neighbourhood
la calle = street
la plaza = square
el parque = park
el supermercado = supermarket
la farmacia = pharmacy
el banco = bank; bench
el hospital = hospital
la estación = station
el bar = bar, café
el restaurante = restaurant
la tienda = shop
el gimnasio = gym
la parada de autobús = bus stop
el centro = centre, downtown
cerca de = near
lejos de = far from
`,
  grammar: [
    {
      title: 'Estar for location',
      explain: `
Spanish has two verbs meaning "to be": **ser** and **estar**. One of the main uses of **estar** is to say **where** something or someone is.

| Pronoun | estar |
|---|---|
| yo | **estoy** |
| tú | **estás** |
| él / ella / usted | **está** |
| nosotros/as | **estamos** |
| vosotros/as | **estáis** |
| ellos / ellas / ustedes | **están** |

>> ¿Dónde está el baño? | Where is the bathroom?
>> La cocina está al final del pasillo. | The kitchen is at the end of the hallway.
>> Mis padres están en casa. | My parents are at home.
>> Estoy en el salón. | I'm in the living room.
>> El supermercado está cerca de mi casa. | The supermarket is near my house.

> Remember **ser de** = origin (*Soy de Lima*), but **estar en** = location (*Estoy en Lima*).
!> Notice the accents: *estás, está, estáis, están*. Without them, *esta* means "this" (feminine).`,
      ex: [
        'f|Yo {estoy} en la cocina.|(estar)',
        'f|¿Dónde {estás} tú?|(estar)',
        'f|El banco {está} en la plaza.|(estar)',
        'f|Nosotros {estamos} en el parque.|(estar)',
        'f|Las llaves {están} en la mesa.|(estar)',
        'f|¿Vosotros {estáis} en casa?|(estar)',
        'f|Madrid {está} en el centro de España.|(estar)',
        'm|I\'m from Chile, but now I\'m in Spain: ___ de Chile, pero ahora ___ en España.|*Soy / estoy|Estoy / soy|Soy / soy',
        'm|¿Dónde ___ los servicios?|*están|son|hay',
        'm|"Esta" (no accent) means…|*this (f.)|is (location)',
        't|Where is the station?|¿Dónde está la estación?',
        't|We are at home.|Estamos en casa.|Nosotros estamos en casa.',
        't|The pharmacy is near the park.|La farmacia está cerca del parque.',
        'o|El gimnasio está lejos de mi casa.|The gym is far from my house.',
        'c|El hospital es en el centro.|El hospital está en el centro.',
        'c|¿Dónde son mis gafas?|¿Dónde están mis gafas?'
      ]
    },
    {
      title: 'Hay vs está / están',
      explain: `
This is one of the most common beginner mistakes. Both can translate as "there is" or "is", but they answer **different questions**.

| | HAY | ESTÁ / ESTÁN |
|---|---|---|
| Question | **What** is there? Does it exist? | **Where** is a specific thing? |
| Used with | *un/una/unos/unas*, numbers, *mucho*, no article | *el/la/los/las*, names, *mi/tu/su* |
| Form | always *hay* | *está* (singular), *están* (plural) |

>> En mi barrio hay un parque muy grande. | In my neighbourhood there's a very big park.
>> El parque está al lado del hospital. | The park is next to the hospital.
>> —¿Hay una farmacia cerca? —Sí, hay una en la calle Sol. | Is there a pharmacy nearby? Yes, there's one in Sol Street.
>> —¿Dónde está la farmacia? —Está en la calle Sol. | Where is the pharmacy? It's in Sol Street.
>> En la habitación hay dos camas. Las camas están debajo de la ventana. | In the room there are two beds. The beds are under the window.

> A quick test: if you can say **the**, **my** or a name, use *está/están*. If you say **a**, **some**, a number or nothing, use *hay*.`,
      ex: [
        'f|En el salón {hay} un sofá azul.|',
        'f|El sofá {está} delante de la televisión.|',
        'f|En mi calle {hay} tres restaurantes.|',
        'f|Mis libros {están} en la estantería.|',
        'f|¿{Hay} un supermercado cerca de aquí?|',
        'f|¿Dónde {está} el supermercado?|',
        'f|En la cocina no {hay} lavadora.|',
        'f|María {está} en el jardín.|',
        'f|En el baño {hay} una ducha, pero no {hay} bañera.|',
        'm|En la plaza ___ una iglesia muy antigua.|*hay|está|es',
        'm|La iglesia ___ en la plaza.|*está|hay|es',
        'm|Tus gafas ___ en el baño.|*están|hay|son',
        'm|___ muchas plantas en la terraza.|*Hay|Están|Son',
        'm|Which is correct?|*Mi casa está en el centro.|Hay mi casa en el centro.',
        't|There is a bank in the square.|Hay un banco en la plaza.',
        't|The bank is in the square.|El banco está en la plaza.',
        't|Is there a lift?|¿Hay ascensor?|¿Hay un ascensor?',
        'c|Hay el hospital cerca de mi casa.|El hospital está cerca de mi casa.|Hay un hospital cerca de mi casa.',
        'c|En mi habitación están dos camas.|En mi habitación hay dos camas.'
      ]
    },
    {
      title: 'Prepositions of place',
      explain: `
| Spanish | English |
|---|---|
| **en** | in, on, at |
| **encima de** / **sobre** | on top of, on |
| **debajo de** | under |
| **delante de** | in front of |
| **detrás de** | behind |
| **al lado de** | next to |
| **enfrente de** | opposite, facing |
| **entre** … **y** … | between … and … |
| **dentro de** | inside |
| **fuera de** | outside |
| **cerca de** | near |
| **lejos de** | far from |
| **a la derecha de** | to the right of |
| **a la izquierda de** | to the left of |
| **al final de** | at the end of |
| **en el centro de** | in the middle of |

!> Remember the contraction: **de + el = del**: *al lado del sofá*, *cerca del parque*. But *al lado de la ventana*.

>> El gato está debajo de la cama. | The cat is under the bed.
>> La lámpara está entre el sofá y el sillón. | The lamp is between the sofa and the armchair.
>> Hay un cuadro encima del sofá. | There is a picture above the sofa.
>> El banco está enfrente del supermercado. | The bank is opposite the supermarket.
>> La farmacia está a la derecha del bar. | The pharmacy is to the right of the bar.`,
      ex: [
        'f|El perro está {debajo} de la mesa.|(under)',
        'f|El espejo está {encima} del lavabo.|(above)',
        'f|La silla está {delante} de la ventana.|(in front of)',
        'f|El jardín está {detrás} de la casa.|(behind)',
        'f|El sillón está al {lado} del sofá.|(next to)',
        'f|La cocina está {entre} el salón y el baño.|(between)',
        'f|El parque está {cerca} del colegio.|(near)',
        'f|El aeropuerto está {lejos} de la ciudad.|(far)',
        'f|La farmacia está enfrente {del} banco.|(de + el)',
        'm|"a la izquierda de" means…|*to the left of|to the right of|opposite',
        'm|"enfrente de" means…|*opposite|in front of (very close)|behind',
        'm|"dentro de" means…|*inside|outside|on top of',
        'm|El libro está ___ la mesa (on).|*encima de|debajo de|detrás de',
        't|The cat is under the bed.|El gato está debajo de la cama.',
        't|The bathroom is at the end of the hallway.|El baño está al final del pasillo.',
        't|The bus stop is opposite the station.|La parada de autobús está enfrente de la estación.',
        'o|La lámpara está a la derecha del sofá.|The lamp is to the right of the sofa.',
        'c|La tienda está al lado de el bar.|La tienda está al lado del bar.'
      ]
    }
  ],
  reading: {
    title: 'Se alquila piso en el centro',
    intro: 'An advertisement for a flat to rent (*se alquila*) and an email from someone interested in it.',
    text: `SE ALQUILA PISO. Calle de la Luna, 8, 4.º A, Granada.

Piso exterior, muy luminoso y bonito, en el centro histórico. Tiene tres habitaciones, un salón grande con terraza, una cocina moderna y dos baños. En la cocina hay frigorífico, lavadora y microondas. Las habitaciones tienen armarios. El edificio es antiguo, pero tiene ascensor.

El barrio es muy tranquilo. Cerca del piso hay un supermercado, una farmacia y muchos bares y restaurantes. La parada de autobús está enfrente del edificio y la estación de tren está a diez minutos. Precio: 850 euros al mes.

Hola: Me llamo Sven y soy estudiante en la universidad. Tengo una pregunta sobre el piso: ¿dónde está la universidad? ¿Está cerca o lejos? También tengo un perro pequeño. ¿Es un problema? Muchas gracias.`,
    gloss: `
se alquila = for rent
exterior = with windows onto the street
el centro histórico = old town
el microondas = microwave
el precio = price
al mes = per month
a diez minutos = ten minutes away
la pregunta = question
el tren = train`,
    q: [
      'm|In which city is the flat?|*Granada|Madrid|Sevilla',
      'm|Which floor is it on?|*4th|8th|ground floor',
      'm|How many bedrooms does it have?|*three|two|four',
      'tf|El piso tiene dos baños.|T',
      'tf|El edificio no tiene ascensor.|F',
      'm|What is in the kitchen?|*a fridge, a washing machine and a microwave|only a fridge|a dishwasher',
      'm|Where is the bus stop?|*opposite the building|next to the station|far away',
      'm|How much is the rent?|*850 euros per month|800 euros per month|85 euros per week',
      'm|What does Sven want to know?|*where the university is, and if his dog is a problem|the price|if there is a lift',
      'tf|El barrio es muy ruidoso.|F'
    ]
  },
  listening: {
    title: 'Visitando el piso',
    intro: 'Sven visits the flat with the owner, Señora Ortiz.',
    script: `Sra. Ortiz: Buenas tardes. Usted es Sven, ¿verdad? | Good afternoon. You're Sven, right?
Sven: Sí, encantado. ¿Es este el edificio? | Yes, pleased to meet you. Is this the building?
Sra. Ortiz: Sí. El piso está en la cuarta planta. Vamos en el ascensor. | Yes. The flat is on the fourth floor. Let's take the lift.
Sra. Ortiz: Mire, este es el salón. Es muy grande y luminoso. | Look, this is the living room. It's very big and bright.
Sven: ¡Qué bonito! ¿Y la terraza? | How nice! And the terrace?
Sra. Ortiz: Está aquí, detrás de la puerta de cristal. Hay vistas a la Alhambra. | It's here, behind the glass door. There are views of the Alhambra.
Sven: ¡Increíble! ¿Dónde está la cocina? | Incredible! Where is the kitchen?
Sra. Ortiz: Está al final del pasillo, a la izquierda. Al lado de la cocina hay un baño pequeño. | It's at the end of the hallway, on the left. Next to the kitchen there's a small bathroom.
Sven: ¿Y las habitaciones? | And the bedrooms?
Sra. Ortiz: Las tres están a la derecha. La habitación grande tiene un baño dentro. | All three are on the right. The big bedroom has its own bathroom.
Sven: Perfecto. Una pregunta: ¿hay una lavandería cerca? | Perfect. One question: is there a launderette nearby?
Sra. Ortiz: No hace falta: hay lavadora en la cocina. | There's no need: there's a washing machine in the kitchen.
Sven: Ah, es verdad. ¿Y mi perro? | Ah, that's true. And my dog?
Sra. Ortiz: Si es pequeño y tranquilo, no hay problema. | If it's small and calm, no problem.`,
    q: [
      'm|What floor is the flat on?|*fourth|third|first',
      'm|How do they go up?|*by lift|by the stairs',
      'm|What can you see from the terrace?|*the Alhambra|the park|the station',
      'm|Where is the kitchen?|*at the end of the hallway, on the left|on the right|next to the living room',
      'm|What is next to the kitchen?|*a small bathroom|a bedroom|the terrace',
      'tf|Las habitaciones están a la izquierda.|F',
      'tf|La habitación grande tiene baño.|T',
      'm|Why doesn\'t Sven need a launderette?|*there is a washing machine in the kitchen|there is one in the building|he has no clothes',
      'm|Can Sven bring his dog?|*yes, if it is small and calm|no|only for one month'
    ]
  },
  production: {
    writing: `Write a description of your home and your neighbourhood (**60–80 words**), as if you were offering it for a house swap (*intercambio de casas*). Include:
- type of home, size, rooms, and what they are like
- what there is in two rooms (use **hay**) and where the furniture is (use **estar** + prepositions)
- what there is in the neighbourhood and where it is`,
    words: '60–80',
    model: `Mi piso está en Edimburgo, en un barrio muy tranquilo. Es pequeño pero cómodo. Tiene dos habitaciones, un salón, una cocina y un baño. En el salón hay un sofá gris, una estantería con muchos libros y una televisión. El sofá está delante de la ventana. En la cocina hay una mesa y cuatro sillas. Cerca de mi casa hay un parque muy bonito y un supermercado. La parada de autobús está enfrente del edificio.`,
    checklist: ['`hay` + *un/una/number*; `está/están` + *el/la/mi*', 'Prepositions with *de*; *del* when needed', 'Adjectives agree with nouns', 'At least 5 rooms or furniture words from this unit'],
    speaking: `Walk around your home (or imagine it) and describe it aloud like an estate agent: *Este es el salón. Es muy luminoso. Aquí hay… El sofá está…* Then describe the way from your home to the nearest supermarket using *cerca de, al lado de, enfrente de*.`
  }
});
