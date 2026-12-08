SP.unit({
  id: 'a2u12',
  title: 'Nuestro planeta: Environment',
  time: '11–12 hours over one week (including A2 review)',
  goals: [
    'Talk about the environment, recycling and climate',
    'Use **indefinites and negatives**: *algo/nada, alguien/nadie, algún/ningún, también/tampoco, siempre/nunca*',
    'Use double negatives correctly (*No hay nadie. No hago nada nunca.*)',
    'Express quantity: *demasiado, bastante, suficiente, poco*',
    'Review all the A2 tenses before the level exam'
  ],
  culture: {
    title: 'Biodiversity in the Spanish-speaking world',
    text: `Several Spanish-speaking countries are among the most **megadiverse** on the planet: **Mexico, Colombia, Ecuador, Peru** and **Venezuela**. Colombia has the largest number of bird species in the world, and Ecuador's **Galápagos Islands** inspired Darwin's theory of evolution.

Spain also has an important natural heritage: **Doñana** (one of Europe's most important wetlands, now threatened by drought), the **Picos de Europa** and the volcanic **Canary Islands**. Spain is also a world leader in **solar and wind energy**.

> Environmental vocabulary appears constantly in Spanish media: *el cambio climático, la sequía* (drought), *los incendios forestales* (forest fires), *la ola de calor* (heatwave).`
  },
  vocab: `
# The environment
el medio ambiente = the environment
la naturaleza = nature
el planeta = planet
el clima = climate
el cambio climático = climate change
el calentamiento global = global warming
la contaminación = pollution
contaminar = to pollute
la sequía = drought
la ola de calor = heatwave
el incendio forestal = forest fire
la inundación = flood
el huracán = hurricane
el terremoto = earthquake
la especie = species
en peligro de extinción = endangered
la selva = rainforest, jungle
el océano = ocean
el aire = air
el agua potable = drinking water
los residuos = waste
la basura = rubbish
el plástico = plastic
el vidrio = glass (material)
el papel = paper
el cartón = cardboard
el contenedor = (recycling) bin, container
reciclar = to recycle
reutilizar = to reuse
reducir = to reduce
ahorrar = to save
malgastar = to waste
proteger = to protect
cuidar = to look after
apagar la luz = to switch off the light
el grifo = tap
la energía renovable = renewable energy
el transporte público = public transport
sostenible = sustainable
ecológico/a = ecological, organic
# Indefinites & negatives
algo = something, anything
nada = nothing, (not) anything
alguien = someone, anyone
nadie = no one, (not) anyone
algún / alguna = some, any
algunos / algunas = some
ningún / ninguna = no, (not) any
alguna vez = ever, sometimes
nunca / jamás = never
ni… ni… = neither… nor…
tampoco = neither, not either
# Quantity
demasiado/a = too much
demasiados/as = too many
bastante = quite, enough
suficiente = enough
poco/a = little, not much
un poco de = a little
la mayoría de = most of
`,
  grammar: [
    {
      title: 'Indefinites and negatives',
      explain: `
| Positive | Negative | |
|---|---|---|
| **algo** | **nada** | things |
| **alguien** | **nadie** | people |
| **algún / alguna / algunos / algunas** | **ningún / ninguna** | + noun, or alone (alguno / ninguno) |
| **siempre**, **alguna vez** | **nunca**, **jamás** | time |
| **también** | **tampoco** | also / neither |
| **o… o…** | **ni… ni…** | either… or / neither… nor |

>> ¿Quieres algo? —No, no quiero nada. | Do you want anything? No, I don't want anything.
>> ¿Hay alguien en casa? —No, no hay nadie. | Is anyone home? No, there's no one.
>> ¿Tienes algún libro sobre el reciclaje? —No, no tengo ninguno. | Do you have any books on recycling? No, I don't have any.

## algún, ningún before masculine singular nouns
*alguno* → **algún** and *ninguno* → **ningún** before a masculine singular noun: *algún problema, ningún problema*. Alone: *¿Tienes alguno? No, ninguno.*
!> **ninguno/a** is almost always **singular**: *No tengo **ningún** amigo* (not ~~ningunos amigos~~).

## The double negative
If the negative word comes **after** the verb, you need **no** before the verb. If it comes **before**, no *no*.
| After the verb | Before the verb |
|---|---|
| **No** viene **nadie**. | **Nadie** viene. |
| **No** recicla **nunca**. | **Nunca** recicla. |
| **No** me gusta **tampoco**. | **Tampoco** me gusta. |
Several negatives can be combined: ***No** digo **nunca nada** a **nadie**.* (I never say anything to anyone.)

## Personal a
*alguien* and *nadie* take **a** when they are objects: *¿Conoces **a** alguien en Lima? No conozco **a** nadie.*`,
      ex: [
        'f|—¿Quieres {algo} de beber? —No, gracias, no quiero {nada}.|',
        'f|—¿Hay {alguien} en la oficina? —No, no hay {nadie}.|',
        'f|No tengo {ningún} problema.|',
        'f|¿Tienes {alguna} pregunta?|',
        'f|No hay {ninguna} tienda abierta.|',
        'f|{Nadie} recicla en mi edificio.|',
        'f|No reciclo {nunca} el vidrio. ¡Qué vergüenza!|',
        'f|No me gusta el té {ni} el café.|',
        'f|—No como carne. —Yo {tampoco}.|',
        'f|¿Conoces {a} alguien en Chile?|',
        'm|"I don\'t see anything."|*No veo nada.|Veo nada.|No veo algo.',
        'm|"Nobody came."|*Nadie vino.|No nadie vino.|Nadie no vino.',
        'm|"I don\'t have any friends here."|*No tengo ningún amigo aquí.|No tengo ningunos amigos aquí.|No tengo algún amigo aquí.',
        'm|"Does anyone know?"|*¿Alguien lo sabe?|¿Nadie no lo sabe?|¿Algo lo sabe?',
        'm|"I never say anything to anyone."|*No digo nunca nada a nadie.|Digo nunca algo a alguien.|No digo siempre nada a nadie.',
        't|There is nobody here.|No hay nadie aquí.|Aquí no hay nadie.',
        't|Do you need anything? (informal)|¿Necesitas algo?',
        't|I never recycle plastic.|Nunca reciclo el plástico.|No reciclo nunca el plástico.|No reciclo el plástico nunca.',
        'c|No hay ningunos contenedores en mi calle.|No hay ningún contenedor en mi calle.',
        'c|Nadie no sabe la respuesta.|Nadie sabe la respuesta.|No sabe nadie la respuesta.'
      ]
    },
    {
      title: 'Quantifiers: demasiado, bastante, suficiente, poco',
      explain: `
| With a noun (agrees) | With an adjective/adverb (invariable) | With a verb (invariable) |
|---|---|---|
| **demasiado** plástico, **demasiada** basura, **demasiados** coches | **demasiado** caro | Consumimos **demasiado**. |
| **mucho** tráfico, **muchas** bolsas | **muy** contaminado | Llueve **mucho**. |
| **bastante** agua, **bastantes** árboles | **bastante** limpio | Reciclo **bastante**. |
| **suficiente** energía, **suficientes** recursos | | No duermo **lo suficiente**. |
| **poco** aire, **pocas** zonas verdes | **poco** sano | Reciclamos **poco**. |
| **un poco de** agua | **un poco** caro | Ayudo **un poco**. |

>> En mi ciudad hay demasiados coches y pocas zonas verdes. | In my city there are too many cars and few green areas.
>> Usamos demasiado plástico. | We use too much plastic.
>> El agua de este río está muy contaminada. | The water in this river is very polluted.
>> No hay suficientes contenedores de reciclaje. | There aren't enough recycling bins.

## La mayoría de / la mitad de / todo el mundo
>> La mayoría de la gente recicla. | Most people recycle.
>> La mitad de los residuos son plásticos. | Half of the waste is plastic.
!> **muy** + adjective/adverb, **mucho** + noun/verb: *muy contaminado*, *mucha contaminación*, *contamina mucho*.`,
      ex: [
        'f|Hay {demasiados} coches en el centro.|(too many)',
        'f|Usamos {demasiado} plástico.|(too much)',
        'f|En mi barrio hay {pocas} zonas verdes.|(few, f.)',
        'f|No hay {suficientes} contenedores.|(enough)',
        'f|El aire está {muy} contaminado.|(muy/mucho)',
        'f|Hay {mucha} contaminación.|(muy/mucho)',
        'f|Esta ciudad contamina {mucho}.|(muy/mucho)',
        'f|La {mayoría} de la gente separa la basura.|(most)',
        'f|Este coche gasta {demasiada} gasolina.|(too much)',
        'm|"too expensive"|*demasiado caro|demasiada cara|muy demasiado caro',
        'm|"There are too many tourists."|*Hay demasiados turistas.|Hay demasiado turistas.|Hay muy turistas.',
        'm|"I don\'t sleep enough."|*No duermo lo suficiente.|No duermo suficientes.|No duermo bastantes.',
        'm|"a little water"|*un poco de agua|un poco agua|poca de agua',
        't|We use too much water.|Usamos demasiada agua.|Gastamos demasiada agua.',
        't|There aren\'t enough trees.|No hay suficientes árboles.',
        't|The river is very polluted.|El río está muy contaminado.',
        'c|Hay mucho coches en mi calle.|Hay muchos coches en mi calle.',
        'c|La playa está mucho sucia.|La playa está muy sucia.'
      ]
    },
    {
      title: 'A2 review: all the past tenses and the future',
      explain: `
## The four past tenses you now know
| Tense | Form | Use | Markers |
|---|---|---|---|
| **Pretérito perfecto** | he hablado | past linked to now; experiences | hoy, esta semana, ya, nunca, alguna vez |
| **Indefinido** | hablé | finished actions in finished time | ayer, en 2010, hace dos años |
| **Imperfecto** | hablaba | descriptions, habits, background | antes, de niño, siempre, mientras |
| **estaba + gerund** | estaba hablando | action in progress interrupted | cuando + indefinido |

>> De niño vivía en Lima. En 2010 me mudé a Madrid y este año he empezado un trabajo nuevo. | As a child I lived in Lima. In 2010 I moved to Madrid and this year I've started a new job.

## Future and conditional
| | Form | Use |
|---|---|---|
| ir a + inf. | voy a hablar | plans |
| Futuro | hablaré | predictions, promises |
| Condicional | hablaría | advice, politeness, wishes |
| si + present | si llueve, … | real conditions |

## Other A2 essentials
- Imperative: *habla, hable, hablad, hablen* + pronouns (*dímelo*)
- Object pronouns: *me lo, se lo*; verbs like *gustar*
- Comparatives: *más… que, tan… como, mejor, el más… de, -ísimo*
- Periphrases: *acabar de, volver a, dejar de, llevar + gerund, seguir + gerund*

## Most common A2 mistakes
>> ✗ Ayer he ido al cine. → ✓ Ayer fui al cine. | finished time → indefinido (in Spain)
>> ✗ Cuando fui niño… → ✓ Cuando era niño… | description → imperfecto
>> ✗ Si lloverá… → ✓ Si llueve… | no future after si
>> ✗ Le lo di. → ✓ Se lo di. | le + lo → se lo
>> ✗ Hicieron? / Hizó → ✓ hizo | strong preterites have no accent
>> ✗ No conozco nadie. → ✓ No conozco a nadie. | personal a`,
      ex: [
        'm|Ayer ___ a mis abuelos.|*visité|he visitado|visitaba',
        'm|Esta mañana ___ temprano.|*me he levantado|me levantaba|me levanté ayer',
        'm|Cuando ___ pequeña, tenía un gato.|*era|fui|he sido',
        'm|___ la cena cuando sonó el teléfono.|*Estaba preparando|Preparé|He preparado',
        'm|Si ___ tiempo, iré al gimnasio.|*tengo|tendré|tenía',
        'm|Yo que tú, ___ con él.|*hablaría|hablaré|hablé',
        'm|—¿Le diste el libro a Juan? —Sí, ___ di.|*se lo|le lo|lo le',
        'm|Este es el ___ restaurante de la ciudad.|*mejor|más bueno|bueno más',
        'm|Llevo dos años ___ en esta empresa.|*trabajando|trabajar|trabajado',
        'm|¿Has estado ___ en México?|*alguna vez|nunca vez|algo vez',
        'f|El año pasado {hice} un viaje a Perú.|(hacer, yo)',
        'f|Antes {fumaba} mucho, pero lo dejé.|(fumar, yo)',
        'f|Mañana {lloverá} en el norte.|(llover)',
        'f|Acabo {de} llegar a casa.|',
        'f|No hay {nadie} en la calle.|',
        'f|{Dímelo}, por favor.|(decir + me + lo, tú)',
        't|I have never been to Cuba.|Nunca he estado en Cuba.|No he estado nunca en Cuba.',
        't|When I was a child, I lived in a village.|Cuando era niño, vivía en un pueblo.|Cuando era niña, vivía en un pueblo.|De niño vivía en un pueblo.|De niña vivía en un pueblo.',
        't|If it rains, we will stay at home.|Si llueve, nos quedaremos en casa.|Si llueve, nos vamos a quedar en casa.',
        'c|Ayer he comprado un móvil nuevo.|Ayer compré un móvil nuevo.',
        'c|Si tendré dinero, compraré un coche.|Si tengo dinero, compraré un coche.'
      ]
    }
  ],
  reading: {
    title: 'Un mes sin plástico',
    intro: 'A journalist tried to live for a month without buying any single-use plastic. This is her diary.',
    text: `DÍA 1. Hoy empiezo mi reto: durante treinta días no compraré nada de plástico de un solo uso. Esta mañana he mirado la basura de mi cocina y casi todo era plástico: botellas, bolsas, envases de yogur... ¡Qué horror! No sabía que usaba tanto.

DÍA 3. Ayer fui al supermercado y salí sin comprar casi nada. Todo estaba envuelto en plástico: la fruta, la carne, el queso, incluso los plátanos, ¡que ya tienen su propia piel! Al final compré solo pan y huevos en caja de cartón.

DÍA 8. He descubierto el mercado de mi barrio. Llevo mis propias bolsas de tela y mis botes de vidrio. Al principio los vendedores me miraban un poco raro, pero ahora me conocen y me saludan. La fruta es más barata que en el supermercado y además es de agricultores de la zona.

DÍA 15. Hoy ha sido un día difícil. Estaba en el trabajo, tenía muchísima sed y me había olvidado la botella en casa. En la máquina solo había botellas de plástico. Al final bebí agua del grifo del baño. Nadie de la oficina entendía qué estaba haciendo.

DÍA 30. ¡Lo he conseguido! Bueno, casi: compré dos productos con plástico por error. En un mes, mi basura se ha reducido a la mitad. ¿Lo volveré a hacer? Creo que no seré perfecta, pero ya no volveré a comprar agua en botella ni fruta envuelta. Si todos hacemos un poco, el planeta lo notará.`,
    gloss: `
el reto = challenge
de un solo uso = single-use
el envase = container, packaging
incluso = even
la piel = skin, peel
envuelto/a = wrapped
la tela = cloth, fabric
el bote = jar
raro = strangely
el vendedor = seller, stallholder
el agricultor = farmer
de la zona = local
me había olvidado = I had forgotten
conseguir = to achieve, to manage
por error = by mistake
notar = to notice`,
    q: [
      'm|What was the journalist\'s challenge?|*not to buy single-use plastic for 30 days|to recycle everything|to stop shopping',
      'm|What did she discover on day 1?|*almost all her rubbish was plastic|she recycled well|she had no rubbish',
      'm|What did she buy at the supermarket on day 3?|*only bread and eggs|lots of fruit|nothing at all',
      'm|What surprised her about the bananas?|*they were wrapped in plastic although they have their own skin|they were expensive|there were none',
      'm|What does she take to the market?|*her own cloth bags and glass jars|plastic bags|a trolley',
      'm|How is the fruit at the market?|*cheaper and from local farmers|more expensive|imported',
      'm|What happened on day 15?|*she was thirsty and had forgotten her bottle|she bought plastic on purpose|she was ill',
      'm|What did she drink in the end?|*tap water from the bathroom|a bottle of water|nothing',
      'm|By how much did her rubbish decrease?|*by half|by a quarter|completely',
      'tf|Dice que nunca más comprará agua en botella.|T'
    ]
  },
  listening: {
    voices: { 'Periodista': 'f', 'Señora': 'f', 'Joven': 'm', 'Señor': 'm', 'Chica': 'f' }, // speaker genders for text-to-speech
    title: 'Debate en la radio: ¿Qué hacemos por el planeta?',
    intro: 'A radio programme asks people in the street what they do for the environment.',
    script: `Periodista: Buenos días. Estamos en la calle preguntando: ¿qué hace usted por el medio ambiente? Señora, ¿recicla? | Good morning. We're in the street asking: what do you do for the environment? Madam, do you recycle?
Señora: Sí, claro. Separo todo: plástico, papel, vidrio y orgánico. Pero en mi edificio nadie más lo hace. ¡Es frustrante! | Yes, of course. I separate everything: plastic, paper, glass and organic. But in my building nobody else does. It's frustrating!
Periodista: Gracias. ¿Y usted, joven? | Thanks. And you, young man?
Joven: Pues yo no tengo coche. Voy a todas partes en bici o en metro. Y hace un año dejé de comer carne. | Well, I don't have a car. I go everywhere by bike or by metro. And a year ago I stopped eating meat.
Periodista: ¿Por el planeta? | For the planet?
Joven: Sí, sobre todo. La producción de carne contamina muchísimo. | Yes, mainly. Meat production pollutes a huge amount.
Periodista: Caballero, ¿usted qué hace? | Sir, what do you do?
Señor: Sinceramente, no hago nada especial. Antes reciclaba, pero ya no. No hay ningún contenedor cerca de mi casa y estoy demasiado cansado para caminar diez minutos con la basura. | Honestly, I don't do anything special. I used to recycle, but not any more. There aren't any bins near my house and I'm too tired to walk ten minutes with the rubbish.
Periodista: ¿Y qué cree que debería hacer el ayuntamiento? | And what do you think the town council should do?
Señor: Pues poner más contenedores, ¿no? Si los ponen en mi calle, volveré a reciclar. | Well, put more bins, no? If they put them in my street, I'll recycle again.
Periodista: Y usted, señorita, ¿qué opina? | And you, miss, what do you think?
Chica: Yo creo que todos podemos hacer algo. En casa apagamos siempre las luces, nos duchamos en cinco minutos y compramos ropa de segunda mano. No es difícil. | I think we can all do something. At home we always switch off the lights, we shower in five minutes and we buy second-hand clothes. It isn't difficult.
Periodista: Muchas gracias a todos. ¡Y ustedes, oyentes, llámennos y cuéntennos qué hacen! | Thank you all. And you, listeners, call us and tell us what you do!`,
    q: [
      'm|What does the woman complain about?|*nobody else in her building recycles|there are no bins|recycling is expensive',
      'm|How does the young man get around?|*by bike or metro|by car|on foot only',
      'm|What did he stop doing a year ago?|*eating meat|driving|flying',
      'm|Why did the older man stop recycling?|*there are no bins near his house|he doesn\'t believe in it|he moved',
      'm|What would make him recycle again?|*bins in his street|a fine|money',
      'tf|El señor todavía recicla.|F',
      'm|What does the young woman\'s family do?|*switch off lights, take short showers and buy second-hand clothes|have solar panels|don\'t use plastic at all',
      'm|What does the young woman think?|*everyone can do something|it\'s the government\'s job|it\'s too late',
      'm|What does the journalist ask listeners to do?|*call and tell them what they do|recycle more|write letters'
    ]
  },
  production: {
    writing: `Write an opinion article for your local newspaper: **"Nuestra ciudad y el medio ambiente"** (**120–150 words**). Use as many A2 structures as you can:
- describe the situation now with quantifiers (*demasiados coches, pocos árboles…*)
- compare it with the past (imperfecto) and say what has changed (perfecto)
- a negative sentence with *nadie / nada / ningún / nunca*
- predictions (future) and conditions (*si* + present)
- advice for the town council and citizens (*deberían…, hay que…*)`,
    words: '120–150',
    model: `En mi ciudad hay demasiados coches y muy pocas zonas verdes. Cuando yo era pequeño, el centro era más tranquilo: había menos tráfico y los niños jugaban en la calle. En los últimos años, la contaminación ha aumentado mucho y ahora casi nadie camina por el centro. Además, en mi barrio no hay ningún contenedor de vidrio, así que mucha gente no recicla nunca. Si no cambiamos nada, en diez años el aire será peor y habrá más problemas de salud. En mi opinión, el ayuntamiento debería crear más carriles bici y plantar árboles. Los ciudadanos también podemos hacer algo: usar el transporte público, reciclar y consumir menos. Si cada persona hace un pequeño esfuerzo, nuestra ciudad será más limpia y más bonita.`,
    checklist: ['Double negatives correct (*no… nadie, no… ningún*)', '*muy* + adjective vs *mucho* + noun', 'Imperfecto (then) vs perfecto (recent change) vs future (prediction)', '*si* + present + future'],
    speaking: `Final A2 speaking test (record it!): talk for **4 minutes** about your life: a childhood memory (imperfecto), an important event (indefinido), something you have done recently (perfecto), your plans and predictions (future) and what you would change in the world (conditional). Compare it with your A1 recording.`
  }
});
