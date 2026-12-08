SP.unit({
  id: 'b1u12',
  title: 'Se dice que…: Society and the news',
  time: '13–14 hours over one week (including B1 review)',
  goals: [
    'Use **impersonal se** (*se vive bien, se dice que…*) and **passive se** (*se venden pisos*)',
    'Use other impersonal structures: 3rd person plural (*dicen que…*), *uno/a*, *la gente*',
    'Extend **ser vs estar**: adjectives that change meaning, *estar* + participle, *ser* for events',
    'Understand and summarise news headlines and short articles',
    'Review B1 before the level exam'
  ],
  culture: {
    title: 'The Spanish-language press',
    text: `Major newspapers you can read online:
- **Spain**: *El País*, *El Mundo*, *La Vanguardia*, *ABC*, *20minutos* (simple and short: perfect for B1).
- **Mexico**: *El Universal*, *La Jornada*. **Argentina**: *Clarín*, *La Nación*. **Colombia**: *El Tiempo*. **Chile**: *El Mercurio*.
- International: **BBC Mundo**, **CNN en Español**, **DW Español**, **France 24 en español**.

Headlines (*titulares*) have their own grammar: they often use the **present** for past events, **infinitives** for future events, and lots of **passive se**:
*El Gobierno **aprueba** la nueva ley* · *Madrid **acogerá** la cumbre* · ***Se buscan** voluntarios para limpiar la playa*.`
  },
  vocab: `
# The news
las noticias = the news
la noticia = piece of news
el periódico = newspaper
la prensa = the press
el titular = headline
el artículo = article
el/la periodista = journalist
el reportaje = report, feature
la entrevista = interview
la portada = front page
la sección = section
la encuesta = survey, poll
el informativo / el telediario = TV news (Spain)
la fuente = source
las noticias falsas / los bulos = fake news
# Society
la sociedad = society
el gobierno = government
el/la presidente/a = president
el ministro / la ministra = minister
el alcalde / la alcaldesa = mayor
las elecciones = elections
votar = to vote
la ley = law
aprobar una ley = to pass a law
la manifestación = demonstration
la huelga = strike
el ciudadano / la ciudadana = citizen
los derechos = rights
la igualdad = equality
la desigualdad = inequality
la pobreza = poverty
el desempleo / el paro = unemployment
la vivienda = housing
la inmigración = immigration
la educación pública = state education
la sanidad = healthcare
el impuesto = tax
la crisis = crisis
el acuerdo = agreement
la cumbre = summit
el/la voluntario/a = volunteer
# News verbs
anunciar = to announce
informar = to report, to inform
publicar = to publish
investigar = to investigate
detener = to arrest
el detenido / la detenida = person arrested
rescatar = to rescue
inaugurar = to open, to inaugurate
acoger = to host, to take in
aumentar = to increase
disminuir = to decrease
según = according to
`,
  grammar: [
    {
      title: 'Impersonal and passive se',
      explain: `
Spanish often avoids saying **who** does something. The most common way is **se**.

## Impersonal se: se + 3rd person singular verb
For **general statements** about people ("one", "you", "people"):
>> En España se cena muy tarde. | In Spain people have dinner very late.
>> ¿Cómo se dice "news" en español? | How do you say "news" in Spanish?
>> Aquí se vive muy bien. | You live very well here.
>> Se dice que el alcalde va a dimitir. | It's said that the mayor is going to resign.
>> No se puede fumar. | Smoking is not allowed.

## Passive se: se + verb agreeing with the noun
When there is a **noun** (thing) that receives the action, the verb **agrees** with it:
| singular | plural |
|---|---|
| ***Se vende** piso.* (Flat for sale.) | ***Se venden** pisos.* (Flats for sale.) |
| ***Se habla** español.* | ***Se hablan** varios idiomas.* |
| ***Se necesita** camarero.* | ***Se necesitan** camareros.* |
>> En esta tienda se arreglan bicicletas. | Bikes are repaired in this shop.
>> Se han detenido a dos personas → ✗ / Se ha detenido a dos personas → ✓ | Two people have been arrested. (with **a** + people, the verb stays singular)

## Other impersonal structures
| | |
|---|---|
| 3rd person plural (unknown subject) | ***Dicen** que va a llover. **Me han robado** la cartera.* |
| **uno / una** + verb (personal, "you") | *Cuando **uno** está cansado, no piensa bien.* |
| **la gente** + 3rd sing. | ***La gente** **está** preocupada por los precios.* |
| **tú** (general "you", colloquial) | *En Madrid **sales** a la calle y siempre hay gente.* |`,
      ex: [
        'f|En España {se} cena muy tarde.|',
        'f|¿Cómo se {dice} "newspaper" en español? (decir)|',
        'f|Se {vende} piso en el centro. (vender)|',
        'f|Se {venden} pisos en el centro. (vender)|',
        'f|En esta tienda se {hablan} cinco idiomas. (hablar)|',
        'f|Se {necesitan} voluntarios. (necesitar)|',
        'f|Aquí se {vive} muy bien. (vivir)|',
        'f|Se {dice} que el ministro va a dimitir. (decir)|',
        'f|No se {puede} aparcar aquí. (poder)|',
        'f|{Dicen} que mañana va a nevar. (3rd plural)|',
        'f|Me {han} robado la bicicleta. (unknown subject)|',
        'm|"Flats for rent."|*Se alquilan pisos.|Se alquila pisos.|Alquilan se pisos.',
        'm|"English is spoken."|*Se habla inglés.|Se hablan inglés.|Es hablado inglés aquí se.',
        'm|"Two thieves have been arrested."|*Se ha detenido a dos ladrones.|Se han detenido a dos ladrones.|Se detenidos dos ladrones.',
        'm|"People are worried."|*La gente está preocupada.|La gente están preocupados.|Las gentes está preocupada.',
        't|How do you say "rights" in Spanish?|¿Cómo se dice "rights" en español?',
        't|Waiters needed.|Se necesitan camareros.',
        't|They say it is going to rain.|Dicen que va a llover.|Se dice que va a llover.',
        'c|Se vende coches de segunda mano.|Se venden coches de segunda mano.',
        'c|La gente son muy amables aquí.|La gente es muy amable aquí.|Las personas son muy amables aquí.'
      ]
    },
    {
      title: 'Ser and estar: advanced uses',
      explain: `
## Adjectives that change meaning
| | **ser** | **estar** |
|---|---|---|
| listo | clever | ready |
| aburrido | boring | bored |
| malo | bad (quality) | ill; gone off |
| bueno | good | tasty; attractive (colloq.) |
| rico | rich | delicious |
| atento | considerate | attentive, paying attention |
| despierto | sharp, alert | awake |
| orgulloso | arrogant | proud (of) |
| interesado | self-interested | interested (in) |
| verde | green (colour) | unripe; inexperienced |
| vivo | lively, sharp | alive |
| católico… | Catholic… | *no estar muy católico* = to feel unwell (colloq.) |

>> Mi jefe es muy interesado: solo piensa en el dinero. / Estoy interesado en el puesto. | My boss is very self-interested… / I'm interested in the position.
>> Este plátano está verde. | This banana is unripe.

## Estar + participle: resulting state
>> La tienda está cerrada. | The shop is closed.
>> El informe ya está terminado. | The report is already finished.
>> Estoy muy cansado. | I'm very tired.

## Ser + participle: passive voice (B2)
>> La ley fue aprobada en 2023. | The law was passed in 2023.

## Ser for events: where/when something takes place
>> La reunión **es** en el aula 5. / La manifestación **es** a las seis. | The meeting is (takes place) in room 5.
>> But: El aula 5 **está** en el segundo piso. | Room 5 is on the second floor.

## Estar for subjective impressions
>> ¡Qué guapa estás hoy! | You look beautiful today!
>> La sopa está muy salada. | The soup is (tastes) very salty.
>> Estás muy delgado. | You look very thin.`,
      ex: [
        'f|La conferencia {es} en el salón de actos.|(ser/estar)',
        'f|El salón de actos {está} en la primera planta.|(ser/estar)',
        'f|¡Qué guapo {estás} con esa camisa!|(ser/estar)',
        'f|Mi hermano {es} muy listo: siempre saca buenas notas.|(ser/estar)',
        'f|¿{Estás} lista? Nos vamos ya.|(ser/estar)',
        'f|Esta película {es} aburridísima.|(ser/estar)',
        'f|Los niños {están} aburridos: no tienen nada que hacer.|(ser/estar)',
        'f|Este pescado {está} malo: huele fatal.|(ser/estar)',
        'f|Las tiendas {están} cerradas los domingos.|(ser/estar)',
        'f|Mi abuela {está} muy orgullosa de sus nietos.|(ser/estar)',
        'm|"The paella is delicious."|*La paella está muy rica.|La paella es muy rica.',
        'm|"He\'s a very rich man."|*Es un hombre muy rico.|Está un hombre muy rico.',
        'm|"The tomatoes are unripe."|*Los tomates están verdes.|Los tomates son verdes.',
        'm|"The concert is in the park."|*El concierto es en el parque.|El concierto está en el parque.',
        'm|"Are you awake?"|*¿Estás despierto?|¿Eres despierto?',
        't|I\'m interested in the course.|Estoy interesado en el curso.|Estoy interesada en el curso.',
        't|The meeting is at five.|La reunión es a las cinco.',
        't|You look very well! (tú)|¡Estás muy bien!|¡Qué bien estás!',
        'c|La fiesta está en mi casa.|La fiesta es en mi casa.',
        'c|Mi profesor está muy aburrido: siempre habla de lo mismo.|Mi profesor es muy aburrido: siempre habla de lo mismo.'
      ]
    },
    {
      title: 'B1 review: the subjunctive and the big picture',
      explain: `
## When do I use the subjunctive? (B1 summary)
| Trigger | Example |
|---|---|
| **Wishes**: ojalá, espero que, quiero que | *Ojalá **venga**.* |
| **Influence**: pedir, aconsejar, permitir, prohibir que | *Te pido que me **ayudes**.* |
| **Feelings**: me alegra, me molesta, me da miedo que | *Me alegra que **estés** aquí.* |
| **Value judgements**: es importante, es normal que | *Es normal que **estés** nervioso.* |
| **Doubt / denial**: no creo que, dudo que, puede que | *No creo que **sea** verdad.* |
| **Negative imperative** | *No **llegues** tarde.* |
| **Unknown antecedent**: busco un… que, no hay nadie que | *Busco un piso que **tenga** terraza.* |
| **Future time**: cuando, en cuanto, hasta que + future | *Cuando **llegues**, llámame.* |
| **antes de que** (always) | *Antes de que **llueva**.* |
| **Purpose**: para que | *Te lo digo para que lo **sepas**.* |
| **Reported orders**: dice que + order | *Dice que **vengas**.* |

## …and when is it INDICATIVE?
*creo que, es verdad que, está claro que, a lo mejor, porque, como, cuando* + habit/past, known antecedents, reported information.

## Other B1 essentials
- Pluscuamperfecto: *había hecho*. Futuro perfecto: *habré hecho*.
- Conditional: advice, politeness, hypotheses, probability in the past (*serían las diez*).
- Futuro de probabilidad: *estará en casa*.
- Por / para; impersonal *se*; ser / estar.

## The most common B1 mistakes
>> ✗ Espero que tienes suerte → ✓ Espero que tengas suerte. | wishes → subjunctive
>> ✗ Creo que sea verdad → ✓ Creo que es verdad. | affirmative opinion → indicative
>> ✗ Cuando tendré tiempo → ✓ Cuando tenga tiempo. | future time clause → subjunctive
>> ✗ No hablad → ✓ No habléis. | negative vosotros command
>> ✗ Se venden piso → ✓ Se vende piso. | passive se agrees with the noun`,
      ex: [
        'm|Ojalá ___ buen tiempo mañana.|*haga|hace|hará',
        'm|Creo que ___ razón.|*tienes|tengas|tendrías ayer',
        'm|No creo que ___ razón.|*tengas|tienes|tendrás',
        'm|Busco a alguien que ___ chino.|*hable|habla|hablará',
        'm|Tengo un amigo que ___ chino.|*habla|hable|hablara',
        'm|Cuando ___ a Madrid, te visitaré.|*vaya|voy|iré',
        'm|Cuando ___ pequeño, vivía en Cádiz.|*era|sea|fuera',
        'm|Me molesta que la gente ___ en el cine.|*hable|habla|hablará',
        'm|Te lo explico para que lo ___.|*entiendas|entiendes|entender',
        'm|A lo mejor ___ al cine esta noche.|*vamos|vayamos|iremos ya',
        'm|Antes de que ___ tus padres, limpia la casa.|*vuelvan|vuelven|volverán',
        'm|¡No ___ eso! (vosotros, tocar)|*toquéis|tocad|tocáis',
        'f|Es importante que {durmáis} bien antes del examen. (dormir)|',
        'f|Cuando llegué, la película ya {había} empezado.|',
        'f|Para el viernes {habré} terminado el trabajo. (haber, yo)|',
        'f|—¿Dónde está Ana? —No sé, {estará} en la biblioteca. (guess)|',
        'f|En verano se {alquilan} muchos apartamentos. (alquilar)|',
        'f|Gracias {por} tu ayuda.|(por/para)',
        't|I hope you like it. (tú)|Espero que te guste.',
        't|I don\'t think it\'s a good idea.|No creo que sea una buena idea.',
        't|When I finish, I\'ll call you. (tú)|Cuando termine, te llamo.|Cuando termine, te llamaré.',
        'c|Mi madre quiere que estudio medicina.|Mi madre quiere que estudie medicina.',
        'c|Es verdad que el examen sea difícil.|Es verdad que el examen es difícil.|No es verdad que el examen sea difícil.'
      ]
    }
  ],
  reading: {
    title: 'Noticias breves',
    intro: 'Short news items from a Spanish online newspaper.',
    text: `UN PUEBLO DE TERUEL OFRECE CASA Y TRABAJO A FAMILIAS JÓVENES. El ayuntamiento de un pequeño pueblo de Teruel, donde solo viven cuarenta y dos personas, ha lanzado una campaña para atraer nuevos vecinos. Se ofrecen viviendas por un alquiler simbólico de cincuenta euros al mes a familias con niños que estén dispuestas a quedarse al menos cinco años. "Si no se hace algo pronto, el colegio cerrará", explica la alcaldesa. Según el último censo, en España hay más de tres mil pueblos en riesgo de despoblación. Ya se han recibido más de quinientas solicitudes.

SE RECUPERA UN CUADRO ROBADO HACE TREINTA AÑOS. La policía ha recuperado en Sevilla un cuadro del siglo XVII que fue robado en 1994 de una iglesia de Córdoba. Se ha detenido a dos personas que intentaban venderlo por internet. Los investigadores creen que la obra estuvo escondida durante décadas en un garaje. El cuadro está en buen estado y será devuelto a la iglesia en las próximas semanas.

MÁS JÓVENES QUE NUNCA ESTUDIAN FORMACIÓN PROFESIONAL. El número de estudiantes de Formación Profesional ha aumentado un veinte por ciento en los últimos cinco años. Según los expertos, se debe a que las empresas buscan cada vez más técnicos cualificados y a que muchos de estos títulos tienen un alto porcentaje de empleo. "Antes se pensaba que la FP era para los que no querían estudiar. Eso ya no es así", asegura una profesora.`,
    gloss: `
lanzar = to launch
atraer = to attract
simbólico/a = token, symbolic
dispuesto/a a = willing to
al menos = at least
el censo = census
la despoblación = depopulation
la solicitud = application
recuperar = to recover
esconder = to hide
la década = decade
el estado = condition
devolver = to return
la Formación Profesional (FP) = vocational training
deberse a = to be due to
cualificado/a = qualified`,
    q: [
      'm|How many people live in the village in Teruel?|*42|500|3,000',
      'm|What does the village offer?|*houses for €50 a month to young families|free land|jobs in the city',
      'm|What condition must families accept?|*stay at least five years|have three children|work for the council',
      'm|Why is the mayor worried?|*the school will close if nothing is done|there are no jobs|the houses are old',
      'm|How many applications have been received?|*more than 500|42|3,000',
      'm|When was the painting stolen?|*1994|the 17th century|last year',
      'm|Where was the painting probably hidden?|*in a garage|in a church|in Seville museum',
      'tf|El cuadro está muy dañado.|F',
      'm|By how much has the number of vocational students increased?|*20% in five years|50%|5%',
      'm|What did people used to think about FP?|*that it was for those who didn\'t want to study|that it was very difficult|that it was expensive'
    ]
  },
  listening: {
    title: 'El informativo de la mañana',
    intro: 'A short morning news bulletin on a Spanish radio station.',
    script: `Locutora: Buenos días. Son las ocho de la mañana. Estas son las noticias. | Good morning. It's eight in the morning. Here is the news.
Locutora: El Gobierno ha anunciado hoy un plan para construir cincuenta mil viviendas de alquiler asequible en los próximos cuatro años. Según la ministra de Vivienda, se dará prioridad a los jóvenes menores de treinta y cinco años. | The Government today announced a plan to build fifty thousand affordable rental homes over the next four years. According to the Housing Minister, priority will be given to young people under thirty-five.
Locutora: La oposición, sin embargo, duda que el plan sea suficiente y pide que se limiten los precios de los alquileres en las grandes ciudades. | The opposition, however, doubts that the plan is enough and is calling for rent caps in big cities.
Locutor: En Barcelona, miles de personas se manifestaron ayer por la tarde para pedir más protección para el medio ambiente. Los organizadores aseguran que participaron más de cien mil personas; la policía habla de cuarenta mil. | In Barcelona, thousands of people demonstrated yesterday afternoon to demand more protection for the environment. The organisers say more than a hundred thousand people took part; the police speak of forty thousand.
Locutora: Y una buena noticia: un equipo de rescate ha encontrado sano y salvo a un excursionista que había desaparecido el domingo en los Picos de Europa. El hombre, de sesenta y dos años, se había perdido por culpa de la niebla. | And some good news: a rescue team has found a hiker who had gone missing on Sunday in the Picos de Europa safe and sound. The man, aged sixty-two, had got lost because of the fog.
Locutor: En deportes, el Real Betis ganó anoche por dos a uno y se clasifica para la final de la Copa. | In sport, Real Betis won two-one last night and qualify for the Cup final.
Locutora: Y el tiempo: hoy se esperan lluvias en el norte y temperaturas altas en el sur, con hasta treinta y dos grados en Sevilla. Se recomienda no hacer deporte al aire libre en las horas centrales del día. | And the weather: rain is expected in the north today and high temperatures in the south, up to thirty-two degrees in Seville. It is recommended not to do outdoor sport in the middle of the day.`,
    q: [
      'm|How many homes does the government plan to build?|*50,000|5,000|500,000',
      'm|Who will get priority?|*young people under 35|families with children|elderly people',
      'm|What does the opposition ask for?|*rent caps in big cities|more homes|lower taxes',
      'm|Why did people demonstrate in Barcelona?|*for more environmental protection|for housing|for higher salaries',
      'm|How many people took part, according to the police?|*40,000|100,000|4,000',
      'm|What happened to the hiker?|*he was found safe and sound|he died|he is still missing',
      'm|Why had he got lost?|*because of the fog|he fell|his phone died',
      'm|What happened in the football?|*Betis won 2–1 and qualified for the Cup final|Betis lost|it was a draw',
      'm|What is recommended because of the heat?|*not doing outdoor sport in the middle of the day|staying at home all day|going to the beach',
      'tf|Se esperan lluvias en el sur.|F'
    ]
  },
  production: {
    writing: `Write a short news article (**170–200 words**) about a real or invented event in your town. Use a headline, and:
- at least four **impersonal/passive se** (*se ha inaugurado, se esperan, se dice que…*)
- one 3rd person plural impersonal (*dicen que…, han robado…*)
- reported speech (*según…, el alcalde explicó que…, los vecinos piden que…*)
- several B1 structures: pluscuamperfecto, a subjunctive after a value judgement or doubt, *para que*
- correct *ser/estar* with participles and events`,
    words: '170–200',
    model: `SE INAUGURA LA NUEVA BIBLIOTECA DEL BARRIO DE SAN JUAN

Ayer por la tarde se inauguró la nueva biblioteca municipal del barrio de San Juan, un proyecto que los vecinos habían pedido durante más de diez años. El acto fue en la plaza principal y contó con la presencia del alcalde y de cientos de vecinos.

El edificio, que está situado en una antigua fábrica de chocolate, tiene tres plantas y una terraza. Se han invertido dos millones de euros en la obra y se han creado doce puestos de trabajo. Según el alcalde, "es fundamental que los jóvenes tengan espacios para estudiar y reunirse". Además, explicó que la biblioteca abrirá también los domingos para que las familias puedan visitarla.

No todos están satisfechos. Algunos vecinos dudan que haya suficiente aparcamiento y piden que se construya un parking cerca. Por otro lado, dicen que el café de la planta baja será el más barato de la ciudad.

Se esperan más de quinientos visitantes durante el primer fin de semana. La biblioteca está abierta de nueve a nueve.`,
    checklist: ['Passive *se* agrees with the noun', '*ser* for the place of events; *estar* + participle for states', 'Reported speech with indicative/subjunctive', 'Subjunctive after *es fundamental que, dudan que, piden que, para que*'],
    speaking: `Final B1 speaking test (record it!): present a "news bulletin" of five short items aloud (2–3 minutes), then give your opinion about one of them for two minutes, agreeing and disagreeing with imaginary opinions. Compare your recording with your A2 one: notice how many more structures you can use.`
  }
});
