SP.unit({
  id: 'b1u07',
  title: 'Quizás… Probability',
  time: '12 hours over one week',
  goals: [
    'Form the **futuro perfecto** (*habré terminado*) and use it for completed future actions',
    'Make guesses about the present and recent past (*estará, habrá salido*)',
    'Express degrees of probability with *quizás, tal vez, posiblemente* + indicative/subjunctive',
    'Talk about mysteries, unexplained events and plans with uncertainty'
  ],
  culture: {
    title: 'Mysteries of the Spanish-speaking world',
    text: `- **The Nazca Lines** (Peru): giant drawings in the desert (a hummingbird, a monkey, a spider…) visible only from the air, made about 2,000 years ago. Why? Nobody knows for sure.
- **Las caras de Bélmez** (Jaén, Spain): faces that appeared on the kitchen floor of a house in 1971 and became Spain's most famous paranormal case.
- **The moai of Rapa Nui / Easter Island** (Chile): how did they move statues weighing up to 80 tonnes?
- **The Voynich Manuscript**? No, that's not Spanish… but **El Dorado**, the legendary city of gold searched for by the conquistadors, was.

> Perfect topics to practise conjecture: *Serían… Quizás los construyeron para… Habrán usado…*`
  },
  vocab: `
# Mystery
el misterio = mystery
misterioso/a = mysterious
el enigma = enigma, puzzle
inexplicable = inexplicable
la explicación = explanation
explicar = to explain
la teoría = theory
la prueba = proof, evidence; test
demostrar (o>ue) = to prove, to demonstrate
investigar = to investigate
el investigador / la investigadora = researcher, investigator
la pista = clue
resolver (o>ue) = to solve
desaparecer = to disappear
la desaparición = disappearance
aparecer = to appear
el extraterrestre = alien
el ovni = UFO
el fantasma = ghost
la leyenda = legend
la civilización = civilisation
antiguo/a = ancient
construir = to build
el yacimiento arqueológico = archaeological site
la pirámide = pyramid
# Probability & doubt
probable = likely
improbable = unlikely
posible = possible
imposible = impossible
quizás / quizá = perhaps
tal vez = maybe
posiblemente = possibly
probablemente = probably
seguramente = most likely
a lo mejor = maybe
puede que = it may be that
es posible que = it's possible that
lo más probable es que = the most likely thing is that
estoy convencido/a de que = I'm convinced that
no tengo ni idea = I have no idea
vete a saber = who knows
¿quién sabe? = who knows?
suponer = to suppose
sospechar = to suspect
deducir = to deduce
# Future planning
para entonces = by then
dentro de = within, in (time)
para + date = by + date
el plazo = deadline, period
la fecha límite = deadline
terminar = to finish
acabar = to finish
cumplir (un objetivo) = to achieve (a goal)
`,
  grammar: [
    {
      title: 'The futuro perfecto: habré hecho',
      explain: `
**Futuro perfecto** = future of **haber** + participle.

| | haber (future) | participle |
|---|---|---|
| yo | **habré** | terminado |
| tú | **habrás** | llegado |
| él / usted | **habrá** | salido |
| nosotros | **habremos** | visto |
| vosotros | **habréis** | hecho |
| ellos / ustedes | **habrán** | vuelto |

## Use 1: an action that will be completed before a future moment ("will have done")
>> Para el viernes habré terminado el informe. | By Friday I will have finished the report.
>> Cuando llegues, ya habremos cenado. | When you arrive, we will have had dinner.
>> Dentro de diez años, habrás aprendido muchísimo. | In ten years' time, you'll have learnt a lot.
> Typical markers: **para + date** (by), **dentro de** (in… time), **cuando** + subjunctive, **ya**.

## Use 2: guesses about the recent past (= probably has / have done)
>> —Juan no contesta. —Habrá salido. | Juan isn't answering. He's probably gone out.
>> —¿Por qué está tan contenta Marta? —Habrá aprobado el examen. | Why is Marta so happy? She must have passed the exam.
>> ¿Dónde habré puesto las llaves? | Where can I have put my keys?

## Summary of conjecture tenses
| What I know | What I guess |
|---|---|
| Está en casa. (present) | **Estará** en casa. |
| Ha salido. (perfecto) | **Habrá** salido. |
| Salió / estaba. (past) | **Saldría** / **estaría**. |`,
      ex: [
        'f|Para mañana {habré} terminado el proyecto. (haber, yo)|',
        'f|Cuando llegues, ya {habremos} comido. (haber, nosotros)|',
        'f|Dentro de un año {habrás} aprendido mucho. (haber, tú)|',
        'f|Para 2030 {habrán} construido el nuevo hospital. (haber, ellos)|',
        'f|—No contesta. —Habrá {salido}. (salir)|',
        'f|—Está muy contento. —Le habrán {dado} buenas noticias. (dar)|',
        'f|¿Dónde habré {puesto} el móvil? (poner)|',
        'f|Ya habrán {vuelto} de las vacaciones. (volver)|',
        'f|Seguramente habrá {hecho} los deberes. (hacer)|',
        'm|"By Friday I will have finished."|*Para el viernes habré terminado.|Para el viernes terminaré ya hecho.|Por el viernes habría terminado.',
        'm|"He has probably forgotten."|*Se habrá olvidado.|Se olvidará ayer.|Se habría olvidado mañana.',
        'm|"Where can I have left my glasses?"|*¿Dónde habré dejado las gafas?|¿Dónde dejaré las gafas?|¿Dónde había dejado las gafas mañana?',
        'm|"In two years she will have finished her degree."|*Dentro de dos años habrá terminado la carrera.|Hace dos años habrá terminado la carrera.|Dentro de dos años había terminado la carrera.',
        't|By then we will have left.|Para entonces ya habremos salido.|Para entonces habremos salido.|Para entonces nos habremos ido.',
        't|She has probably gone to bed.|Se habrá acostado.|Se habrá ido a la cama.',
        't|They will have arrived by now.|Ya habrán llegado.',
        'c|Para el lunes habré terminar el libro.|Para el lunes habré terminado el libro.',
        'c|—¿Por qué no ha venido? —Estará enfermo ayer.|Estaría enfermo ayer.|Habrá estado enfermo.'
      ]
    },
    {
      title: 'Quizás, tal vez, posiblemente: indicative or subjunctive?',
      explain: `
These adverbs can take **both** moods. The **subjunctive** expresses **more doubt**; the **indicative** expresses that you think it's quite likely.

| | Indicative (more probable) | Subjunctive (less probable) |
|---|---|---|
| quizás / quizá | *Quizás **viene** mañana.* | *Quizás **venga** mañana.* |
| tal vez | *Tal vez **tiene** razón.* | *Tal vez **tenga** razón.* |
| posiblemente | *Posiblemente **es** verdad.* | *Posiblemente **sea** verdad.* |
| probablemente | *Probablemente **llega** tarde.* | *Probablemente **llegue** tarde.* |

!> **Position matters**: if *quizás / tal vez* comes **after** the verb, use the **indicative**: *Viene mañana, **quizás**.*

## Fixed moods (review)
| Always indicative | Always subjunctive |
|---|---|
| a lo mejor | puede (ser) que |
| igual (colloquial) | es posible / probable que |
| seguro que | lo más probable es que |
| estoy convencido/a de que | es difícil / imposible que |

>> A lo mejor los construyeron los extraterrestres. ¡Ja, ja! | Maybe aliens built them. Ha ha!
>> Lo más probable es que las líneas de Nazca tuvieran un uso religioso. | Most likely the Nazca lines had a religious purpose. (*tuvieran*: past subjunctive, B2)
>> Es difícil que encuentren una explicación. | It's unlikely they'll find an explanation.
>> Seguro que hay una explicación lógica. | I'm sure there's a logical explanation.`,
      ex: [
        'f|A lo mejor {llueve} esta tarde. (llover)|',
        'f|Puede que {llueva} esta tarde. (llover)|',
        'f|Es posible que no {haya} entradas. (haber)|',
        'f|Lo más probable es que {llegue} tarde. (llegar, él)|',
        'f|Seguro que {hay} una explicación. (haber)|',
        'f|Es difícil que lo {encuentren}. (encontrar, ellos)|',
        'f|Viene mañana, {quizás}. (perhaps, after the verb)|',
        'f|Estoy convencido de que {es} un fantasma. (ser)|',
        'm|"Maybe he knows." (a lo mejor)|*A lo mejor lo sabe.|A lo mejor lo sepa.',
        'm|"It may be true." (puede que)|*Puede que sea verdad.|Puede que es verdad.',
        'm|Which can take both indicative and subjunctive?|*quizás|a lo mejor|puede que',
        'm|"Perhaps she\'s right." (strong doubt)|*Tal vez tenga razón.|Tal vez tener razón.|A lo mejor tenga razón.',
        'm|"I\'m sure he\'ll come."|*Seguro que viene.|Seguro que venga.|Seguro que vendría ayer.',
        't|Maybe I\'ll go. (a lo mejor)|A lo mejor voy.|A lo mejor iré.',
        't|It\'s unlikely that they will win.|Es difícil que ganen.|Es improbable que ganen.',
        't|The most likely thing is that it will rain.|Lo más probable es que llueva.',
        'c|Puede que mañana hace frío.|Puede que mañana haga frío.|A lo mejor mañana hace frío.',
        'c|Es posible que tienes razón.|Es posible que tengas razón.'
      ]
    },
    {
      title: 'Talking about mysteries: hypotheses and deductions',
      explain: `
## Making hypotheses about mysteries
| Certainty | Expression |
|---|---|
| very high | *Estoy convencido/a de que… / No hay duda de que…* + indicative |
| high | *Seguramente… / Lo más probable es que… (+ subj.) / Deben de…* |
| medium | *Quizás… / Tal vez… / A lo mejor… / Puede que… (+ subj.)* |
| low | *Es poco probable que… / Me extrañaría que… / Dudo que…* + subj. |
| none | *No tengo ni idea. / Vete a saber. / ¿Quién sabe?* |

## Deber de + infinitive: logical deduction
>> Deben de tener mucho dinero: tienen tres casas. | They must have a lot of money: they have three houses.
>> Debió de ser difícil construirlas. | It must have been difficult to build them.
> **deber** + inf. = obligation (*Debes estudiar*). **deber de** + inf. = probability (*Debe de estar enfermo*). In everyday speech many people use *deber* for both.

## Expressing theories
>> Según algunos expertos, … | According to some experts, …
>> Hay quien piensa que… / Hay quien cree que… | Some people think that…
>> Una teoría dice que… | One theory says that…
>> Se cree que… / Se dice que… | It's believed / said that…
>> Nadie sabe con seguridad… | Nobody knows for sure…`,
      ex: [
        'm|Logical deduction: "She must be rich."|*Debe de ser rica.|Debe ser rica obligatoriamente.|Tiene que es rica.',
        'm|Obligation: "You must study."|*Debes estudiar.|Debes de estudiar porque es probable.|Debas estudiar.',
        'm|"Nobody knows for sure."|*Nadie sabe con seguridad.|Nadie no sabe seguro.|Alguien no sabe.',
        'm|"Some people think that…"|*Hay quien piensa que…|Hay que piensan que…|Hay quienes que piensa…',
        'm|"Who knows?"|*¿Quién sabe?|¿Qué sabe?|¿Quién sepa?',
        'm|Low probability:|*Me extrañaría que fuera verdad.|Seguro que es verdad.|Es verdad.',
        'f|{Se} cree que las pirámides eran tumbas.|(It is believed)',
        'f|Debe {de} ser muy antiguo.|',
        'f|Según algunos {expertos}, era un calendario.|(experts)',
        'f|No tengo ni {idea}.|(I\'ve no idea)',
        'f|Dudo que {sean} extraterrestres. (ser)|',
        't|It is believed that it was a temple.|Se cree que era un templo.',
        't|It must have been very difficult.|Debió de ser muy difícil.|Debe de haber sido muy difícil.|Tuvo que ser muy difícil.',
        't|I have no idea.|No tengo ni idea.'
      ]
    }
  ],
  reading: {
    title: 'Las líneas de Nazca: ¿un mensaje para quién?',
    intro: 'An article from a popular history magazine.',
    text: `En el desierto del sur de Perú, entre las ciudades de Nazca y Palpa, hay más de ochocientas líneas rectas, trescientas figuras geométricas y unos setenta dibujos de animales y plantas: un mono, una araña, un colibrí de casi cien metros... Los hicieron los nazcas, una civilización que vivió en la zona entre los años 200 antes de Cristo y 600 después de Cristo. Lo sorprendente es que la mayoría de las figuras solo se pueden ver bien desde el aire.

El mundo las conoció en los años treinta, cuando los primeros aviones comerciales sobrevolaron la zona. Desde entonces, los investigadores se hacen la misma pregunta: ¿para qué las hicieron?

Hay muchas teorías. La matemática alemana Maria Reiche, que dedicó cincuenta años de su vida a estudiarlas, estaba convencida de que eran un enorme calendario astronómico. Según ella, algunas líneas señalaban dónde salía el sol en momentos importantes del año agrícola. Otros expertos piensan que las líneas eran caminos sagrados: los nazcas caminarían sobre ellas durante ceremonias religiosas. Una teoría más reciente relaciona las figuras con el agua, que en un desierto era, sin duda, lo más importante.

Y, por supuesto, hay quien cree que eran pistas de aterrizaje para extraterrestres. Los arqueólogos lo consideran absurdo: las líneas son superficiales y el suelo es blando. "Es muy poco probable que un ovni necesite una pista de aterrizaje", bromea un investigador peruano.

Lo más probable es que nunca sepamos la respuesta exacta. Quizás tenían varios significados a la vez. Lo que está claro es que los nazcas habrán dedicado años a crearlas... y que todavía hoy siguen fascinándonos.`,
    gloss: `
recto/a = straight
el mono = monkey
la araña = spider
el colibrí = hummingbird
antes de Cristo = BC
sobrevolar (o>ue) = to fly over
dedicar = to devote
señalar = to point to, to mark
el año agrícola = farming year
sagrado/a = sacred
la pista de aterrizaje = landing strip
superficial = shallow
blando/a = soft
bromear = to joke
a la vez = at the same time`,
    q: [
      'm|Where are the Nazca Lines?|*in the desert of southern Peru|in northern Chile|in Mexico',
      'm|Which figure is almost 100 metres long?|*a hummingbird|a spider|a monkey',
      'm|When did the Nazca civilisation live there?|*between 200 BC and AD 600|in the 15th century|1000 BC',
      'm|Why are the figures surprising?|*most can only be seen well from the air|they are very colourful|they are underground',
      'm|When did the world discover them?|*in the 1930s with the first commercial flights|in 1492|in 2000',
      'm|What was Maria Reiche\'s theory?|*they were a giant astronomical calendar|they were roads|they were for aliens',
      'm|What does a more recent theory connect them with?|*water|war|music',
      'm|Why do archaeologists reject the alien theory?|*the lines are shallow and the ground is soft|aliens don\'t exist|the figures are too small',
      'tf|El artículo dice que probablemente nunca sabremos la respuesta exacta.|T',
      'm|What does "habrán dedicado años" express here?|*a conjecture about the past|a future plan|an order'
    ]
  },
  listening: {
    title: '¿Dónde estará Lola?',
    intro: 'Lola has not arrived at her friend Sergio\'s birthday dinner. Her friends speculate.',
    script: `Sergio: Son las diez y media y Lola todavía no ha llegado. Qué raro. | It's half past ten and Lola still hasn't arrived. How strange.
Marta: Estará en un atasco. Los viernes hay mucho tráfico. | She's probably in a traffic jam. On Fridays there's a lot of traffic.
Sergio: Pero Lola siempre viene en metro. | But Lola always comes by metro.
Marta: Pues habrá habido algún problema en el metro. | Well, there's probably been a problem on the metro.
Dani: Yo la llamé hace media hora y no me contestó. A lo mejor se ha quedado sin batería. | I called her half an hour ago and she didn't answer. Maybe her battery has died.
Sergio: Puede ser. O quizás se haya olvidado de la cena. | Could be. Or perhaps she's forgotten about the dinner.
Marta: ¿Lola? ¡Imposible! Lleva dos semanas hablando de tu cumpleaños. | Lola? Impossible! She's been talking about your birthday for two weeks.
Dani: Esta mañana me dijo que tenía una reunión importante por la tarde. Se le habrá alargado. | This morning she told me she had an important meeting in the afternoon. It's probably gone on longer.
Sergio: ¿Hasta las diez y media? Me extrañaría que trabajaran tan tarde un viernes. | Until half past ten? I'd be surprised if they were working so late on a Friday.
Marta: Bueno, ya sabes cómo es su jefe... | Well, you know what her boss is like...
(Suena el timbre.) | (The doorbell rings.)
Sergio: ¡Por fin! ¡Será ella! | At last! That'll be her!
Lola: ¡Hola! ¡Perdón, perdón! Estaba comprando tu regalo y en la tienda me di cuenta de que había perdido la cartera. ¡He tenido que volver a casa a buscarla! | Hi! Sorry, sorry! I was buying your present and in the shop I realised I'd lost my wallet. I had to go back home to look for it!
Dani: ¿Y el móvil? | And your phone?
Lola: Estaba en la cartera. | It was in the wallet.
Sergio: Bueno, lo importante es que estás aquí. ¡Y con regalo! | Well, the important thing is that you're here. And with a present!`,
    q: [
      'm|What time is it?|*10:30|10:00|9:30',
      'm|What is Marta\'s first guess?|*Lola is in a traffic jam|Lola is ill|Lola forgot',
      'm|Why is that guess unlikely?|*Lola always comes by metro|Lola has no car|there\'s no traffic on Fridays',
      'm|What does Dani think about the phone?|*maybe her battery has died|she lost it|she\'s ignoring him',
      'm|Why is it impossible that Lola forgot?|*she has been talking about the birthday for two weeks|she wrote it down|Sergio reminded her',
      'm|What did Lola have in the afternoon?|*an important meeting|a doctor\'s appointment|a class',
      'm|What does "Será ella" mean when the bell rings?|*That\'ll be her|She will be|It was her',
      'm|What was the real reason Lola was late?|*she lost her wallet while buying the present|a metro problem|a long meeting',
      'tf|El móvil de Lola estaba en la cartera.|T'
    ]
  },
  production: {
    writing: `Choose **one** (**170–190 words**):
- **A.** Choose a mystery (from this unit or another you know) and write an article presenting **three theories**, from most to least probable, and your own opinion.
- **B.** Write about **your life in ten years' time**: what you will have done by then (*habré…*), what you will probably be doing, and what is possible but unlikely.
Use the futuro perfecto at least four times and at least five different probability expressions (with the correct mood).`,
    words: '170–190',
    model: `Dentro de diez años tendré cuarenta y dos años. ¿Cómo será mi vida? Estoy convencida de que para entonces habré hablado español con fluidez durante años, porque no pienso dejar de estudiarlo. Seguramente habré terminado de pagar mi piso y quizás habré cambiado de trabajo: me gustaría trabajar en algo relacionado con los idiomas.

A lo mejor viviré en otro país. Mi pareja y yo hablamos a menudo de mudarnos a Valencia, así que es bastante probable que lo hagamos. Lo más probable es que tengamos un perro, porque los dos los adoramos. Para 2035 habremos viajado por toda Latinoamérica: es nuestro gran sueño.

Por otro lado, es difícil que me haga rica, y me extrañaría mucho que me volviera famosa. Tampoco creo que haya aprendido a cocinar bien: ¡es mi gran desastre! Puede que tenga hijos, pero no estoy segura.

En cualquier caso, espero haber aprendido a disfrutar más del presente. ¿Quién sabe? Dentro de diez años habré leído esta redacción otra vez y me habré reído mucho.`,
    checklist: ['*habré / habrás…* + participle', '*a lo mejor* + indicative; *puede que / es probable que* + subjunctive', '*deber de* only for probability', 'Mood after *quizás / tal vez* consistent with your degree of doubt'],
    speaking: `Look at five photos of strangers (in a magazine or online) and make guesses aloud: *Tendrá unos treinta años, será profesor, estará esperando a alguien, habrá discutido con su pareja…* Then choose a famous mystery and explain the theories aloud as if you were presenting a documentary.`
  }
});
