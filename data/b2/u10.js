SP.unit({
  id: 'b2u10',
  title: 'Argumentar: Arguing a case',
  time: '15–16 hours over one week',
  goals: [
    'Master **discourse markers** to organise, add, contrast, exemplify, conclude and reformulate',
    'Structure an **argumentative essay** (introduction, arguments, counter-arguments, conclusion)',
    'Use impersonal and hedging language to sound objective (*parece que, cabe pensar que, todo indica que…*)',
    'Write formal letters of opinion and complaint (DELE B2 writing task)',
    'Present and defend a position orally with coherence'
  ],
  culture: {
    title: 'The DELE B2 exam',
    text: `The **DELE B2** (*Diploma de Español como Lengua Extranjera*), issued by the **Instituto Cervantes** on behalf of Spain's Ministry of Education, is the most widely recognised Spanish certificate. It never expires. It has four parts:
| Part | Time |
|---|---|
| Comprensión de lectura (reading) | 70 min |
| Comprensión auditiva (listening) | 40 min |
| Expresión e interacción escritas (writing: two texts, 150–180 words each) | 80 min |
| Expresión e interacción orales (speaking: monologue, dialogue, picture) | 20 min + 20 min preparation |

You need 60% overall, and at least 30/50 in each group (written skills / oral skills). Typical writing tasks: **a letter or email of opinion/complaint**, an **article or blog post**, an **essay** giving your opinion. This unit trains exactly that.`
  },
  vocab: `
# Organising
en primer lugar = firstly
en segundo lugar = secondly
por un lado… por otro (lado) = on the one hand… on the other
por una parte… por otra = on the one hand… on the other
para empezar = to begin with
a continuación = next
por último = lastly
finalmente = finally
# Adding
además = moreover, in addition
asimismo = likewise
también = also
es más = what's more
incluso = even
encima = on top of that (colloquial)
no solo… sino también = not only… but also
# Contrasting
sin embargo = however
no obstante = nevertheless
en cambio = on the other hand, by contrast
por el contrario = on the contrary
mientras que = whereas
ahora bien = however, that said
aun así = even so
# Cause & consequence
ya que = since
puesto que = since, given that
dado que = given that
por lo tanto = therefore
por consiguiente = consequently
de ahí que + subj. = hence
así pues = thus
# Exemplifying & reformulating
por ejemplo = for example
como es el caso de = as is the case with
en concreto = specifically
es decir = that is to say
o sea = that is, I mean (colloquial)
en otras palabras = in other words
dicho de otro modo = to put it another way
mejor dicho = or rather
# Concluding
en conclusión = in conclusion
en resumen = in short
en definitiva = ultimately, all in all
para terminar = to finish
en suma = in sum
# Hedging & objectivity
parece que = it seems that
todo indica que = everything suggests that
cabe pensar que = one might think that
según los expertos = according to experts
los datos muestran = the data show
el argumento = argument (reason)
el contraargumento = counter-argument
la tesis = thesis, main claim
defender (e>ie) = to defend, to argue for
rebatir = to refute
`,
  grammar: [
    {
      title: 'Discourse markers: organising and connecting ideas',
      explain: `
Discourse markers (*conectores*) are what make a text **coherent**. B2 examiners look for variety and accuracy.

| Function | Markers | Example |
|---|---|---|
| **Order** | en primer lugar, en segundo lugar, a continuación, por último | ***En primer lugar**, analizaremos las causas.* |
| **Two sides** | por un lado… por otro; por una parte… por otra | ***Por un lado**, es barato; **por otro**, contamina.* |
| **Addition** | además, asimismo, es más, incluso, no solo… sino también | *No solo es caro, **sino que también** es lento.* |
| **Contrast** | sin embargo, no obstante, en cambio, por el contrario, mientras que, ahora bien | *El norte es húmedo; el sur, **en cambio**, es seco.* |
| **Cause** | ya que, puesto que, dado que, debido a | ***Dado que** no hay presupuesto, se cancela.* |
| **Consequence** | por lo tanto, por consiguiente, así pues, de ahí que (+ subj.) | *No hubo acuerdo; **de ahí que** se **convocara** una huelga.* |
| **Example** | por ejemplo, como es el caso de, en concreto | *Algunas ciudades, **como es el caso de** Pontevedra, …* |
| **Reformulation** | es decir, o sea, en otras palabras, mejor dicho | *Es un ultimátum, **es decir**, la última oportunidad.* |
| **Conclusion** | en conclusión, en resumen, en definitiva, en suma | ***En definitiva**, la medida es positiva.* |

## Punctuation
Most markers are followed by a **comma** at the start of a sentence, and placed between commas inside: *El proyecto, **sin embargo**, no convenció.*

## Sino vs pero
- **pero** = but (adds a contrast): *Es caro, **pero** bueno.*
- **sino** = but rather (corrects a negative): *No es caro, **sino** barato.* / *No solo… **sino también**…*
- **sino que** + conjugated verb: *No lo compró, **sino que** lo alquiló.*`,
      ex: [
        'f|{Por} un lado, es más rápido; por {otro}, es más caro.|',
        'f|No solo es barato, {sino} también muy práctico.|',
        'f|No lo compró, {sino} {que} lo alquiló.|',
        'f|El norte es lluvioso; el sur, en {cambio}, es muy seco.|',
        'f|Es un plan ambicioso; {sin} embargo, no hay presupuesto.|',
        'f|Es una medida temporal, es {decir}, durará solo un año.|(that is to say)',
        'f|No hubo acuerdo; de ahí que se {convocara/convocase} una huelga. (convocar)|',
        'f|En {primer} lugar, quiero agradecer su presencia.|(First of all)',
        'f|En {definitiva}, la propuesta es positiva.|(all in all)',
        'm|Contrast: "Madrid is dry, ___ Galicia is rainy."|*mientras que|además|es decir',
        'm|"Not cheap but rather expensive."|*No es barato, sino caro.|No es barato, pero caro.|No es barato, sino que caro.',
        'm|Reformulation:|*en otras palabras|por consiguiente|asimismo',
        'm|Consequence followed by subjunctive:|*de ahí que|por lo tanto|así pues',
        'm|Example:|*como es el caso de|no obstante|en suma',
        'm|Addition (formal):|*asimismo|o sea|encima',
        't|On the one hand… on the other…|Por un lado… por otro…|Por una parte… por otra…|Por un lado… por otro lado…',
        't|Not only is it cheap, but it is also fast.|No solo es barato, sino también rápido.|No solo es barato, sino que también es rápido.',
        't|In other words, it is impossible.|En otras palabras, es imposible.|Es decir, es imposible.|Dicho de otro modo, es imposible.',
        'c|No quiero café, pero té.|No quiero café, sino té.',
        'c|No llamó, sino escribió un correo.|No llamó, sino que escribió un correo.'
      ]
    },
    {
      title: 'Structuring an argumentative essay',
      explain: `
## 1. Introduction: present the topic and your thesis
>> En los últimos años se ha debatido mucho sobre… | In recent years there has been much debate about…
>> Es indudable que… / Nadie duda de que… | There is no doubt that…
>> En este texto defenderé que… / A mi juicio, … | In this text I will argue that… / In my view, …

## 2. Arguments (one per paragraph), with evidence
>> El principal argumento a favor es que… | The main argument in favour is that…
>> Prueba de ello es que… / Los datos muestran que… | Proof of this is that… / The data show that…
>> Como ejemplo, podemos citar el caso de… | As an example, we can cite the case of…

## 3. Counter-argument + refutation
>> Hay quien sostiene que…; sin embargo, … | Some maintain that…; however, …
>> Es cierto que…, pero no hay que olvidar que… | It is true that…, but we must not forget that…
>> Si bien es verdad que…, también lo es que… | While it is true that…, it is also true that…

## 4. Conclusion
>> En conclusión / En definitiva, considero que… | In conclusion / All in all, I believe that…
>> Por todo lo expuesto, … | For all the reasons given, …
>> Sería conveniente que + imperf. subj. | It would be advisable for…

## Hedging (sounding objective)
| | |
|---|---|
| Parece que… / Todo indica que… + indicative | It seems that… / Everything suggests that… |
| Cabe pensar que… | One might think that… |
| No parece que… + subjunctive | It doesn't seem that… |
| Es probable / posible que… + subjunctive | It is likely / possible that… |`,
      ex: [
        'f|En los últimos años se ha {debatido} mucho sobre el uso del móvil en clase.|(debated)',
        'f|En este texto {defenderé} que la medida es necesaria. (defender, yo, future)|',
        'f|Hay {quien} sostiene que la tecnología nos aísla.|(Some people argue)',
        'f|Prueba de {ello} es que las ventas han aumentado.|(Proof of this)',
        'f|Por todo lo {expuesto}, considero que la propuesta debe aprobarse.|(For all the reasons above)',
        'f|Sería conveniente que el gobierno {invirtiera/invirtiese} más en educación. (invertir)|',
        'f|No parece que la situación {vaya} a mejorar pronto. (ir)|',
        'f|Todo {indica} que los precios seguirán subiendo.|(Everything suggests)',
        'm|To introduce your thesis:|*A mi juicio, …|Por consiguiente, …|O sea, …',
        'm|To present a counter-argument:|*Hay quien sostiene que…|En definitiva, …|Prueba de ello…',
        'm|To give evidence:|*Los datos muestran que…|Ahora bien, …|En suma, …',
        'm|To conclude:|*Por todo lo expuesto, …|En primer lugar, …|Por ejemplo, …',
        'm|"It doesn\'t seem that it will rain."|*No parece que vaya a llover.|No parece que va a llover.|No parece ir a llover que.',
        't|In my view, it is a good idea.|A mi juicio, es una buena idea.|En mi opinión, es una buena idea.|Desde mi punto de vista, es una buena idea.',
        't|Some people maintain that it is too expensive.|Hay quien sostiene que es demasiado caro.|Algunos sostienen que es demasiado caro.',
        't|It would be advisable for the town council to act. (imperfect subj.)|Sería conveniente que el ayuntamiento actuara.|Sería conveniente que el ayuntamiento actuase.',
        'o|Si bien es cierto que tiene ventajas, también tiene inconvenientes.|While it is true that it has advantages, it also has drawbacks.'
      ]
    },
    {
      title: 'The formal letter of opinion or complaint (DELE B2 task)',
      explain: `
## Model structure
| Part | Language |
|---|---|
| **Greeting** | *Estimado/a señor/a director/a:* / *Muy señores míos:* (colon!) |
| **Purpose** | *Me dirijo a ustedes para… / Les escribo con motivo de… / En relación con el artículo publicado el día…* |
| **Context** | *Como lector habitual de su periódico, … / Soy vecino del barrio desde hace…* |
| **Opinion / complaint** | *Quisiera expresar mi desacuerdo con… / Considero inaceptable que + subj.…* |
| **Arguments** | discourse markers + evidence |
| **Request / proposal** | *Les ruego que + subj. / Les agradecería que + imperf. subj. / Propongo que + subj.* |
| **Closing** | *Sin otro particular, … / Quedo a la espera de su respuesta. / Atentamente, / Un cordial saludo,* |

## Useful expressions
>> Me dirijo a ustedes para expresar mi preocupación por… | I am writing to express my concern about…
>> Considero inaceptable que el servicio se haya reducido. | I consider it unacceptable that the service has been reduced.
>> Me sorprendió leer que… | I was surprised to read that…
>> Les ruego que tomen las medidas oportunas. | I ask you to take the appropriate measures.
>> Les agradecería que me informaran de… | I would be grateful if you would inform me of…
>> Confío en que mi queja sea atendida. | I trust that my complaint will be dealt with.

!> Formal letters use **usted / ustedes** consistently and avoid colloquial expressions (*o sea, encima, tío, vale*).`,
      ex: [
        'f|Me {dirijo} a ustedes para expresar mi desacuerdo.|(I am writing to you)',
        'f|Les escribo con {motivo} del artículo publicado ayer.|(regarding)',
        'f|Considero inaceptable que el autobús {llegue} siempre tarde. (llegar)|',
        'f|Les {ruego} que tomen las medidas oportunas.|(I ask you)',
        'f|Les agradecería que me {informaran/informasen} lo antes posible. (informar)|',
        'f|Quedo a la {espera} de su respuesta.|(I look forward to)',
        'f|Sin otro {particular}, les saluda atentamente.|(With nothing further to add)',
        'm|Formal greeting:|*Estimada señora directora:|¡Hola, directora!|Querida directora,',
        'm|Formal closing:|*Atentamente,|¡Un besazo!|Hasta luego,',
        'm|Which expression is too colloquial for a formal letter?|*o sea|asimismo|no obstante',
        'm|"I would be grateful if you sent me…"|*Les agradecería que me enviaran…|Les agradecería que me envían…|Les agradezco enviarme ustedes…',
        't|I am writing to complain about the service. (formal)|Me dirijo a ustedes para quejarme del servicio.|Les escribo para quejarme del servicio.|Me dirijo a ustedes para presentar una queja sobre el servicio.',
        't|I look forward to your reply. (formal)|Quedo a la espera de su respuesta.',
        't|I consider it unacceptable.|Lo considero inaceptable.|Considero que es inaceptable.',
        'c|Les ruego que toman medidas.|Les ruego que tomen medidas.'
      ]
    }
  ],
  reading: {
    title: 'Carta al director: ¿Ciudades sin coches?',
    intro: 'A letter to the editor published in a regional newspaper, in response to an article about pedestrianising the city centre.',
    text: `Estimado señor director:

Me dirijo a usted en relación con el artículo "El centro, solo para peatones", publicado en su periódico el pasado domingo, en el que se defendía la propuesta del ayuntamiento de cerrar al tráfico todo el casco histórico a partir del próximo año.

En primer lugar, quisiera dejar claro que no me opongo a la reducción del tráfico. Es indudable que nuestra ciudad sufre unos niveles de contaminación preocupantes y que las calles del centro, estrechas y antiguas, no fueron diseñadas para los coches. Asimismo, reconozco que ciudades como Pontevedra han logrado con medidas similares un centro más tranquilo, seguro y agradable.

Sin embargo, considero que la propuesta, tal y como se ha planteado, presenta graves problemas. Por un lado, el transporte público de nuestra ciudad no está preparado para absorber a los miles de personas que entran cada día en el centro: los autobuses pasan cada veinte minutos y no circulan después de las once de la noche. Por otro lado, no se ha tenido en cuenta a las personas mayores o con movilidad reducida, muchas de las cuales viven precisamente en el casco histórico. Es más, los pequeños comercios temen, con razón, perder a sus clientes, como ya ocurrió en otras localidades donde el cambio se hizo de forma precipitada.

Hay quien sostiene que estos problemas se resolverán solos con el tiempo. Ahora bien, no parece razonable aplicar una medida tan drástica sin un plan previo. Dicho de otro modo: no se trata de decidir si queremos un centro sin coches, sino de cómo y cuándo conseguirlo.

Por todo lo expuesto, propongo que el cierre se lleve a cabo de forma gradual, que se refuerce antes el transporte público y que se consulte a los vecinos y comerciantes afectados. Confío en que el ayuntamiento escuche a sus ciudadanos.

Atentamente,
Pilar Gómez Ruiz, vecina del casco histórico`,
    gloss: `
el peatón = pedestrian
el casco histórico = old town
oponerse a = to oppose
preocupante = worrying
lograr = to achieve
tal y como se ha planteado = as it has been proposed
absorber = to absorb
circular = to run (transport)
la movilidad reducida = reduced mobility
el comercio = shop, business
precipitado/a = hasty
drástico/a = drastic
reforzar (o>ue) = to strengthen
consultar = to consult
afectado/a = affected`,
    q: [
      'm|What is the letter responding to?|*an article defending closing the old town to traffic|a new bus timetable|an article about pollution in Pontevedra',
      'm|Is the writer against reducing traffic?|*no, she isn\'t against it in principle|yes, completely|she doesn\'t say',
      'm|What positive example does she mention?|*Pontevedra|Madrid|Barcelona',
      'm|What is the problem with public transport?|*buses every 20 minutes and none after 11 p.m.|it is too expensive|there is no metro',
      'm|Which group has not been considered, according to her?|*elderly people and those with reduced mobility|students|tourists',
      'm|What do small shops fear?|*losing customers|paying more taxes|more theft',
      'm|What does "Dicho de otro modo" introduce?|*a reformulation of her idea|a conclusion|an example',
      'm|What does she propose?|*a gradual closure, better transport first, and consultation|cancelling the plan|closing only on weekends',
      'tf|La autora cree que los problemas se resolverán solos.|F',
      'm|Who is the writer?|*a resident of the old town|the mayor|a journalist'
    ]
  },
  listening: {
    title: 'Debate en clase: ¿Deberían eliminarse los deberes?',
    intro: 'In a DELE preparation class, two students, Anna and Tom, debate a topic in front of their teacher.',
    script: `Profesora: Muy bien. El tema es: "¿Deberían eliminarse los deberes en la educación primaria?". Anna, tú estás a favor. Empieza. | Very good. The topic is: "Should homework be abolished in primary education?" Anna, you're in favour. Start.
Anna: Gracias. En primer lugar, considero que los niños pasan demasiadas horas sentados. Después de seis horas en el colegio, necesitan jugar, hacer deporte y estar con su familia. Además, los estudios muestran que, en primaria, los deberes apenas mejoran los resultados. | Thanks. Firstly, I believe children spend too many hours sitting down. After six hours at school, they need to play, do sport and be with their family. Moreover, studies show that, in primary school, homework barely improves results.
Profesora: Tom, tu turno. | Tom, your turn.
Tom: Es cierto que los niños necesitan jugar; no lo niego. Sin embargo, los deberes también enseñan algo muy importante: la responsabilidad y la autonomía. Es decir, aprender a organizarse solos. | It's true that children need to play; I don't deny it. However, homework also teaches something very important: responsibility and independence. That is, learning to organise themselves.
Anna: Ahora bien, eso depende de la cantidad. Una cosa es leer veinte minutos y otra muy distinta es pasar dos horas haciendo fichas. | That said, it depends on the amount. Reading for twenty minutes is one thing, and spending two hours doing worksheets is quite another.
Tom: En eso estoy de acuerdo. Pero si eliminamos los deberes por completo, los alumnos cuyos padres no tienen tiempo o recursos quedarán en desventaja, ya que no repasarán nada en casa. | I agree on that. But if we abolish homework completely, students whose parents don't have time or resources will be at a disadvantage, since they won't revise anything at home.
Anna: Precisamente por eso: los deberes aumentan la desigualdad. Los niños con padres que pueden ayudarles los hacen bien; los demás, no. De ahí que muchos expertos propongan que el trabajo se haga en el colegio. | Precisely for that reason: homework increases inequality. Children whose parents can help them do it well; the others don't. Hence many experts propose that the work be done at school.
Profesora: Muy buenos argumentos. Para terminar, una conclusión cada uno. | Very good arguments. To finish, a conclusion each.
Tom: En definitiva, yo no los eliminaría, sino que los reduciría y los haría más creativos. | All in all, I wouldn't abolish it, but rather reduce it and make it more creative.
Anna: Y yo, en conclusión, defiendo que en primaria el tiempo libre es tan importante como el académico. | And I, in conclusion, argue that in primary school free time is as important as academic time.`,
    q: [
      'm|What is the debate about?|*abolishing homework in primary education|school uniforms|mobile phones at school',
      'm|Who is in favour of abolishing homework?|*Anna|Tom|the teacher',
      'm|What is Anna\'s first argument?|*children spend too many hours sitting and need to play|homework is boring|teachers don\'t correct it',
      'm|What do studies show, according to Anna?|*homework barely improves results in primary|homework is essential|children like homework',
      'm|What does Tom say homework teaches?|*responsibility and independence|maths|creativity',
      'm|What do Anna and Tom agree on?|*the amount of homework matters|homework should be abolished|homework is useless',
      'm|What is Tom\'s concern about abolishing homework?|*disadvantaged students won\'t revise at home|teachers will have more work|parents will complain',
      'm|How does Anna use the same point?|*she argues homework increases inequality|she agrees with Tom|she changes the subject',
      'm|What is Tom\'s final position?|*reduce homework and make it more creative|abolish it|increase it',
      'm|Which marker does Tom use to conclude?|*En definitiva|Ahora bien|Es decir'
    ]
  },
  production: {
    writing: `DELE B2-style task. Choose **one** (**250–280 words**):
- **A.** Write a **letter to the editor** of a newspaper responding to a (real or imaginary) article on a local issue (tourism, housing, a new law…), giving your opinion and proposing solutions.
- **B.** Write an **argumentative essay**: *¿Debería ser gratuito el transporte público?*
Requirements: clear structure (introduction → arguments → counter-argument → conclusion), at least **twelve** different discourse markers from at least six functions, *sino / sino que*, one *de ahí que* + subjunctive, and hedging.`,
    words: '250–280',
    model: `¿Debería ser gratuito el transporte público?

En los últimos años, varias ciudades europeas, como es el caso de Tallin o Luxemburgo, han decidido ofrecer transporte público gratuito. Esta medida ha provocado un intenso debate. A mi juicio, se trata de una propuesta positiva, siempre que se aplique con planificación.

En primer lugar, el transporte gratuito reduciría el uso del coche privado. Todo indica que, si los ciudadanos no tienen que pagar, muchos dejarán el coche en casa, de ahí que disminuyan tanto el tráfico como la contaminación. Además, se trata de una medida social: no solo beneficia a quienes tienen menos recursos, sino que también facilita el acceso al trabajo y a la educación.

Por otra parte, cabe pensar que la medida reactivaría el comercio del centro, ya que sería más fácil desplazarse sin preocuparse por el aparcamiento.

Hay quien sostiene, sin embargo, que el sistema sería demasiado caro y que los servicios empeorarían. Es cierto que alguien tiene que pagar el transporte; ahora bien, no hay que olvidar que el coste de la contaminación y de los atascos también lo pagamos todos, aunque sea de forma indirecta. Dicho de otro modo, no se trata de un gasto, sino de una inversión.

Por todo lo expuesto, considero que el transporte gratuito es una buena idea. No obstante, sería conveniente que se aplicara de forma gradual, empezando por los jóvenes y los mayores, y que se mejorara antes la frecuencia de los servicios. En definitiva, un transporte gratuito, pero también eficaz, podría cambiar nuestras ciudades.`,
    checklist: ['Clear four-part structure with paragraphs', '12+ different discourse markers, with correct punctuation', '*sino / sino que* vs *pero*', 'Formal, objective tone with hedging'],
    speaking: `DELE oral practice: choose a debate topic, prepare for 10 minutes (notes only, no full sentences), then speak for **3–4 minutes** presenting your opinion with an introduction, two arguments, a counter-argument and a conclusion. Record it, listen, and count your discourse markers.`
  }
});
