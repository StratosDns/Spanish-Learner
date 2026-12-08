SP.unit({
  id: 'b1u08',
  title: 'Busco un piso que…: Describing and defining',
  time: '12–14 hours over one week',
  goals: [
    'Use relative pronouns: *que, quien, donde, el que / la que, lo que*',
    'Choose **indicative** (known, existing) vs **subjunctive** (unknown, non-existent) in relative clauses',
    'Describe what you are looking for: a flat, a flatmate, a job, a partner',
    'Define things and people (*Es una persona que…, Es un sitio donde…*)',
    'Use *lo que* to talk about ideas (*Lo que más me gusta es…*)'
  ],
  culture: {
    title: 'Sharing a flat: "compartir piso"',
    text: `With high rents in cities like Madrid and Barcelona, many Spaniards in their twenties and thirties **comparten piso** (share a flat) with friends or strangers. Ads on websites such as Idealista or Fotocasa often read like this:

*Se busca compañera de piso que sea ordenada, no fume y no tenga mascotas. Habitación exterior con balcón en piso que está a cinco minutos del metro.*

Notice the two moods in the same ad: the flat **exists** (*está*, indicative), but the ideal flatmate is still **unknown** (*sea, fume, tenga*, subjunctive). That is exactly what this unit is about.`
  },
  vocab: `
# Housing
el piso compartido = shared flat
el compañero / la compañera de piso = flatmate
el casero / la casera = landlord / landlady
el inquilino / la inquilina = tenant
el alquiler = rent
alquilar = to rent
la fianza = deposit
los gastos = bills
los gastos incluidos = bills included
amueblado/a = furnished
exterior = facing the street
interior = facing inwards
luminoso/a = bright
el balcón = balcony
la calefacción = heating
el anuncio = advert
el portal = entrance hall of a building
el vecino / la vecina = neighbour
la mascota = pet
# Describing people
ordenado/a = tidy
desordenado/a = messy
limpio/a = clean
responsable = responsible
sociable = sociable
tranquilo/a = quiet, calm
ruidoso/a = noisy
fiestero/a = party-loving
madrugador/a = early riser
fumador/a = smoker
respetuoso/a = respectful
flexible = flexible
puntual = punctual
de confianza = trustworthy
el sentido del humor = sense of humour
tener buen carácter = to be good-natured
llevarse bien con = to get on well with
# Relative words
que = that, which, who
quien / quienes = who (people)
donde = where
el que / la que = the one that, which
los que / las que = the ones that, those who
lo que = what, which (idea)
cuyo/a = whose (B2)
# Defining
se trata de = it's about, it's a
sirve para = it's used for
consiste en = it consists of
el aparato = device, gadget
la herramienta = tool
el objeto = object
el lugar / el sitio = place
la persona = person
la cosa = thing
cualquier = any
algún / alguna = some, any
ningún / ninguna = no, not any
`,
  grammar: [
    {
      title: 'Relative pronouns: que, quien, donde, lo que',
      explain: `
Relative clauses add information about a noun (the **antecedent**).

| Pronoun | Used for | Example |
|---|---|---|
| **que** | people and things (the most common) | *El chico **que** vive arriba es italiano.* |
| **donde** | places | *Esta es la casa **donde** nací.* |
| **quien / quienes** | people, after a preposition or between commas | *La mujer **con quien** hablé es mi jefa.* |
| **el que / la que / los que / las que** | after a preposition; "the one(s) that" | *El piso **en el que** vivo es pequeño.* / *Me gusta **la que** tienes tú.* |
| **lo que** | an idea, a situation ("what") | ***Lo que** necesito es descansar.* |

>> El libro que me prestaste es buenísimo. | The book (that) you lent me is great.
>> Tengo una amiga que trabaja en la ONU. | I have a friend who works at the UN.
>> Este es el restaurante donde nos conocimos. | This is the restaurant where we met.
>> No entiendo lo que dices. | I don't understand what you're saying.
>> Los que quieran venir, que levanten la mano. | Those who want to come, raise your hands.

## Prepositions go BEFORE the relative
English often puts the preposition at the end ("the man I spoke **to**"). Spanish **never** does:
>> la persona **con la que** / **con quien** hablé | the person I spoke to
>> el tema **del que** te hablé | the topic I told you about
>> la empresa **para la que** trabajo | the company I work for

!> Spanish **never** omits *que*: "The film I saw" = *La película **que** vi* (never ~~La película vi~~).`,
      ex: [
        'f|El chico {que} vive en el tercero es muy simpático.|',
        'f|Esta es la ciudad {donde} nací.|',
        'f|No entiendo {lo} {que} quieres decir.|',
        'f|La persona con {quien} vivo es muy ordenada.|',
        'f|El piso en el {que} vivo es muy luminoso.|',
        'f|La empresa para la {que} trabajo es alemana.|',
        'f|{Lo} {que} más me gusta de Madrid es la gente.|',
        'f|Los {que} quieran venir, que me escriban.|',
        'f|Ese es el bar {donde} quedamos siempre.|',
        'm|"The film I saw yesterday was great."|*La película que vi ayer fue genial.|La película vi ayer fue genial.|La película lo que vi ayer fue genial.',
        'm|"What I need is a holiday."|*Lo que necesito son unas vacaciones.|Que necesito son unas vacaciones.|El que necesito son unas vacaciones.',
        'm|"the girl I went out with"|*la chica con la que salí|la chica que salí con|la chica salí con ella',
        'm|"the topic I told you about"|*el tema del que te hablé|el tema que te hablé de|el tema te hablé sobre',
        'm|"Do you like my shoes or the ones in the window?"|*¿Te gustan mis zapatos o los que están en el escaparate?|¿Te gustan mis zapatos o que están en el escaparate?|¿Te gustan mis zapatos o lo que están en el escaparate?',
        't|The woman who lives next door is a doctor.|La mujer que vive al lado es médica.|La mujer que vive al lado es doctora.',
        't|This is the house where I grew up.|Esta es la casa donde crecí.|Esta es la casa en la que crecí.',
        't|I don\'t understand what you\'re saying. (tú)|No entiendo lo que dices.|No entiendo lo que estás diciendo.',
        'c|El hombre quien vive aquí es mi tío.|El hombre que vive aquí es mi tío.',
        'c|Es la chica que te hablé de ella.|Es la chica de la que te hablé.|Es la chica de quien te hablé.'
      ]
    },
    {
      title: 'Relative clauses: indicative or subjunctive?',
      explain: `
This is one of the most important B1 rules.

| INDICATIVE: the antecedent is **known / exists** | SUBJUNCTIVE: the antecedent is **unknown / may not exist** |
|---|---|
| *Vivo en un piso que **tiene** terraza.* (my real flat) | *Busco un piso que **tenga** terraza.* (any flat with a terrace) |
| *Tengo un amigo que **habla** ruso.* | *¿Conoces a alguien que **hable** ruso?* |
| *Hay un bar que **abre** a las seis.* | *¿Hay algún bar que **abra** a las seis?* |
| *Quiero el vestido que **está** en el escaparate.* (that specific one) | *Quiero un vestido que **sea** barato.* (any cheap one) |

## Negative antecedent → always subjunctive
>> No conozco a nadie que hable ruso. | I don't know anyone who speaks Russian.
>> No hay ningún restaurante que esté abierto. | There's no restaurant that is open.
>> No tengo nada que ponerme. | I have nothing to wear.

## Typical triggers of the subjunctive
*busco, necesito, quiero, prefiero, me gustaría encontrar…* + **un/una/algún** + noun + **que**…
*¿Hay alguien / algo / algún… que…?* · *No hay nadie / nada / ningún… que…*

## Donde, lo que and el que follow the same logic
>> Vamos a un sitio donde podamos hablar tranquilos. | Let's go somewhere we can talk in peace.
>> Haz lo que quieras. | Do whatever you want. (unknown → subj.)
>> Haz lo que quieres. | Do what you want. (I know what you want)
>> El que llegue primero, gana. | Whoever arrives first wins.`,
      ex: [
        'f|Busco un piso que {tenga} balcón. (tener)|',
        'f|Vivo en un piso que {tiene} balcón. (tener)|',
        'f|¿Conoces a alguien que {hable} japonés? (hablar)|',
        'f|Tengo una amiga que {habla} japonés. (hablar)|',
        'f|No hay nadie que {sepa} la respuesta. (saber)|',
        'f|Necesito un compañero de piso que no {fume}. (fumar)|',
        'f|Mi compañero de piso es un chico que no {fuma}. (fumar)|',
        'f|¿Hay algún restaurante que {esté} abierto a esta hora? (estar)|',
        'f|Quiero un trabajo que me {permita} viajar. (permitir)|',
        'f|No tengo nada que {ponerme}. (ponerse, infinitive here!)|',
        'f|Haz lo que {quieras}, no me importa. (querer, tú)|',
        'f|Vamos a un sitio donde {podamos} aparcar. (poder)|',
        'm|"I\'m looking for a job that pays well."|*Busco un trabajo que pague bien.|Busco un trabajo que paga bien.|Busco un trabajo pagando bien.',
        'm|"I have a job that pays well."|*Tengo un trabajo que paga bien.|Tengo un trabajo que pague bien.',
        'm|"There\'s nobody who understands me."|*No hay nadie que me entienda.|No hay nadie que me entiende.|No hay alguien que me entienda.',
        'm|"Whoever wants to, can come."|*El que quiera puede venir.|El que quiere puede venir siempre.|Lo que quiera puede venir.',
        't|I\'m looking for a flatmate who is tidy.|Busco un compañero de piso que sea ordenado.|Busco una compañera de piso que sea ordenada.',
        't|I don\'t know anyone who lives in Lima.|No conozco a nadie que viva en Lima.',
        't|Is there anyone who speaks English?|¿Hay alguien que hable inglés?',
        'c|Busco un hotel que está cerca de la playa. (any hotel: I do not know one yet)|Busco un hotel que esté cerca de la playa.',
        'c|No hay ningún tren que sale hoy.|No hay ningún tren que salga hoy.'
      ]
    },
    {
      title: 'Defining and describing: es una cosa que sirve para…',
      explain: `
When you don't know a word, **define** it! This is a key communication strategy.

| To define… | Structure |
|---|---|
| a thing | *Es una cosa / un aparato / una herramienta **que sirve para**…* |
| | *Es algo **que se usa para**…* |
| | *Es **de** metal / plástico; es redondo / cuadrado…* |
| a person | *Es una persona / alguien **que**…* |
| a place | *Es un lugar / sitio **donde**…* |
| a concept | *Es **lo que** haces / sientes cuando…* |
| an action | *Es cuando…* |

>> —¿Cómo se llama eso que sirve para abrir botellas? —Un abridor. | What do you call that thing for opening bottles? A bottle opener.
>> Un panadero es una persona que hace pan. | A baker is someone who makes bread.
>> Una biblioteca es un sitio donde puedes leer y sacar libros. | A library is a place where you can read and borrow books.
>> La nostalgia es lo que sientes cuando echas de menos el pasado. | Nostalgia is what you feel when you miss the past.

## Asking about words
>> ¿Cómo se dice "…" en español? | How do you say "…" in Spanish?
>> ¿Qué significa "…"? / ¿Qué quiere decir "…"? | What does "…" mean?
>> ¿Cómo se llama la cosa que…? | What's the thing that… called?`,
      ex: [
        'f|Un sacacorchos es un objeto que {sirve} para abrir botellas de vino.|(is used for)',
        'f|Un hospital es un sitio {donde} curan a los enfermos.|',
        'f|Un cartero es una persona {que} reparte cartas.|',
        'f|El insomnio es {lo} {que} tienes cuando no puedes dormir.|',
        'f|¿Qué {significa} "madrugar"? —Levantarse muy temprano.|(mean)',
        'f|Un paraguas es algo que se {usa} para no mojarse.|(is used)',
        'm|"It\'s used for cutting."|*Sirve para cortar.|Sirve de cortando.|Es para que corta.',
        'm|"What does \'sobremesa\' mean?"|*¿Qué quiere decir "sobremesa"?|¿Qué dice "sobremesa"?|¿Cómo significa "sobremesa"?',
        'm|Definition of "un aeropuerto":|*Es un lugar donde despegan y aterrizan los aviones.|Es una persona que vuela.|Es lo que vuela.',
        'm|Definition of "un veterinario":|*Es una persona que cura animales.|Es un sitio donde hay animales.|Es lo que tienen los animales.',
        'm|Definition of "la nostalgia":|*Es lo que sientes cuando echas de menos el pasado.|Es un sitio donde recuerdas.|Es una persona que recuerda.',
        't|It\'s a thing that is used for cooking.|Es una cosa que sirve para cocinar.|Es una cosa que se usa para cocinar.|Es algo que sirve para cocinar.',
        't|It\'s a place where you can buy medicine.|Es un lugar donde puedes comprar medicinas.|Es un sitio donde se pueden comprar medicamentos.|Es un sitio donde puedes comprar medicamentos.',
        't|What does it mean?|¿Qué significa?|¿Qué quiere decir?'
      ]
    }
  ],
  reading: {
    title: 'Anuncios: se busca compañero/a de piso',
    intro: 'Four ads on a flat-sharing website in Madrid, and a reply.',
    text: `ANUNCIO 1. Somos dos chicas de veintiocho años que trabajamos en el centro. Buscamos una compañera que sea ordenada, que no fume y que tenga un trabajo estable. La habitación que alquilamos es exterior, tiene un armario enorme y da a un parque. El piso está en Lavapiés, un barrio que tiene mucha vida. 450 € al mes, gastos incluidos.

ANUNCIO 2. Soy Iván, un músico de treinta y cinco años que pasa mucho tiempo fuera de casa. Busco a alguien que sea tranquilo y respetuoso, pero que no se moleste si a veces toco la guitarra por la tarde (¡nunca de noche!). Lo que más valoro en un compañero es la sinceridad. El piso, que tiene una terraza preciosa, está en Malasaña.

ANUNCIO 3. Busco piso en Madrid. Soy estudiante de doctorado, tengo veinticinco años y llego en septiembre. Necesito una habitación que no cueste más de 400 € y que esté cerca de la Universidad Complutense o de una estación de metro de la línea 6. No conozco a nadie en Madrid, así que me encantaría vivir con gente que sea sociable. Tengo un gato muy tranquilo: ¿hay algún piso donde acepten mascotas?

RESPUESTA AL ANUNCIO 3. Hola, Clara: en nuestro piso no hay nadie que tenga alergia a los gatos, ¡y a mi compañero le encantan! Vivimos en Argüelles, a cinco minutos de la Complutense. La habitación que queda libre es pequeña pero muy luminosa, y cuesta 380 €. Somos tres estudiantes que cocinamos juntos los domingos. Lo que no tenemos es lavavajillas, pero sí mucho buen humor. ¿Quieres venir a verla?`,
    gloss: `
estable = stable, permanent
dar a = to face, to overlook
Lavapiés, Malasaña, Argüelles = neighbourhoods of Madrid
valorar = to value
la sinceridad = honesty
el doctorado = PhD
la alergia = allergy
quedar libre = to be available
el lavavajillas = dishwasher
el buen humor = good mood, good humour`,
    q: [
      'm|What kind of flatmate do the two girls (ad 1) want?|*a tidy, non-smoking woman with a stable job|a sociable student|a musician',
      'm|What is special about their room?|*it faces a park and has a huge wardrobe|it has a terrace|it has its own bathroom',
      'm|What is Iván\'s job?|*musician|student|teacher',
      'm|What does Iván value most in a flatmate?|*honesty|tidiness|money',
      'tf|Iván toca la guitarra por la noche.|F',
      'm|What is Clara\'s maximum budget?|*€400|€450|€380',
      'm|Why does Clara want sociable flatmates?|*she doesn\'t know anyone in Madrid|she likes parties|she works from home',
      'm|What does Clara need to find?|*a flat that accepts pets|a flat with a terrace|a flat with a dishwasher',
      'm|What is missing in the flat in the reply?|*a dishwasher|a washing machine|heating',
      'm|What do the flatmates do on Sundays?|*cook together|clean the flat|go to the park'
    ]
  },
  listening: {
    voices: { 'Agente': 'f', 'Natalia': 'f', 'Alberto': 'm' }, // speaker genders for text-to-speech
    title: 'En la agencia inmobiliaria',
    intro: 'A couple, Alberto and Natalia, visit an estate agent in Valencia.',
    script: `Agente: Buenos días. ¿En qué puedo ayudarles? | Good morning. How can I help you?
Natalia: Buenos días. Estamos buscando un piso para alquilar en Valencia. Nos mudamos en octubre. | Good morning. We're looking for a flat to rent in Valencia. We're moving in October.
Agente: Muy bien. ¿Qué tipo de piso buscan? | Very good. What kind of flat are you looking for?
Alberto: Pues queremos un piso que tenga dos habitaciones, porque yo trabajo desde casa y necesito un despacho. | Well, we want a flat with two bedrooms, because I work from home and need a study.
Natalia: Y que esté cerca de la playa, si es posible. Es lo que más nos importa. | And near the beach, if possible. That's what matters most to us.
Agente: ¿Y de precio? | And price-wise?
Natalia: Algo que no cueste más de novecientos euros al mes. | Something that doesn't cost more than nine hundred euros a month.
Agente: Mmm. Cerca de la playa y con dos habitaciones por ese precio va a ser difícil. Tengo un piso que les podría interesar en el barrio del Cabanyal. Está a diez minutos andando de la playa. | Hmm. Near the beach and with two bedrooms for that price is going to be difficult. I have a flat that might interest you in the Cabanyal neighbourhood. It's ten minutes' walk from the beach.
Alberto: ¿Cuánto cuesta? | How much is it?
Agente: Novecientos cincuenta, pero el dueño es una persona que acepta negociar. | Nine hundred and fifty, but the owner is someone who is willing to negotiate.
Natalia: ¿Y tiene ascensor? Tengo una bicicleta que pesa mucho. | And does it have a lift? I have a bike that's very heavy.
Agente: No, es un tercero sin ascensor. Pero hay un patio donde puede dejar la bicicleta. | No, it's a third floor with no lift. But there's a courtyard where you can leave the bike.
Alberto: ¿Hay algún piso que tenga terraza? Es que tenemos muchas plantas. | Is there any flat with a terrace? We have lots of plants.
Agente: Con terraza y en su presupuesto, ahora mismo no tengo ninguno que esté cerca de la playa. Pero les llamo en cuanto me entre algo. | With a terrace and within your budget, right now I don't have any near the beach. But I'll call you as soon as something comes in.
Natalia: Perfecto. Mientras tanto, ¿podemos ver el piso del Cabanyal? | Perfect. In the meantime, can we see the flat in Cabanyal?`,
    q: [
      'm|When are they moving?|*in October|in September|next week',
      'm|Why do they need two bedrooms?|*Alberto works from home and needs a study|they have a child|for guests',
      'm|What matters most to them?|*being near the beach|having a lift|the price',
      'm|What is their maximum budget?|*€900 per month|€950 per month|€1,000 per month',
      'm|Where is the flat the agent offers?|*in Cabanyal, ten minutes\' walk from the beach|on the beach|in the city centre',
      'm|What is good about the owner?|*he is willing to negotiate|he lives abroad|he includes the bills',
      'm|Why does Natalia ask about a lift?|*she has a heavy bike|she has a bad knee|they have heavy furniture',
      'm|Why do they want a terrace?|*they have lots of plants|they have a dog|for parties',
      'tf|La agente tiene un piso con terraza cerca de la playa en su presupuesto.|F'
    ]
  },
  production: {
    writing: `Write **two** short texts (**170–190 words** in total):
1. An ad for a flat-sharing website **looking for** a flatmate (or a flat): describe your flat/needs (indicative) and the ideal person/flat (subjunctive).
2. A description of the **real** person you live with (or a friend), using relatives with indicative.
Use *que, donde, quien, el que, lo que* and at least one preposition + relative (*con quien, en el que…*).`,
    words: '170–190',
    model: `SE BUSCA COMPAÑERO/A DE PISO
Soy Laura, una diseñadora de treinta años que trabaja desde casa. Vivo en un piso que está en el centro de Bilbao, muy cerca del museo Guggenheim. La habitación que alquilo es grande y tiene un balcón desde el que se ve la ría. Busco a alguien que sea limpio, que respete el silencio por las mañanas y que tenga ganas de compartir alguna cena. Prefiero una persona que no tenga mascotas, porque soy alérgica. Lo que más valoro es la sinceridad. Si hay alguien que esté interesado, ¡escríbeme!

MI COMPAÑERA DE PISO ACTUAL
Ana, la chica con quien vivo ahora, se va a Londres en junio. Es una persona que siempre está de buen humor y que cocina de maravilla. La cocina, donde pasamos horas hablando, es el lugar que más voy a echar de menos. Lo que más me gusta de ella es que nunca se enfada. ¡No conozco a nadie que sea tan paciente como ella!`,
    checklist: ['Indicative for real, known antecedents', 'Subjunctive after *busco/necesito un…, no hay nadie que…*', 'Preposition before the relative (*con quien, en el que*)', '*lo que* for ideas'],
    speaking: `Play "¿Qué es?": define ten objects, people or places aloud without naming them (*Es una cosa que sirve para…*). Then describe aloud your ideal home, job and partner (*Me gustaría un trabajo que…*), and then your current ones (*Tengo un trabajo que…*), focusing on the change of mood.`
  }
});
