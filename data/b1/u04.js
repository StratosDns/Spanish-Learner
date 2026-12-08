SP.unit({
  id: 'b1u04',
  title: 'En mi opinión: Opinions and debate',
  time: '12–14 hours over one week',
  goals: [
    'Give opinions with *creo que, pienso que, me parece que* + **indicative**',
    'Disagree and express doubt with *no creo que, dudo que, no es cierto que* + **subjunctive**',
    'Agree, disagree and partly agree in a discussion',
    'Structure an argument: *en primer lugar, además, sin embargo, por eso, en conclusión*',
    'Express certainty and probability (*seguramente, a lo mejor, puede que…*)'
  ],
  culture: {
    title: 'Talking politics at the table',
    text: `In Spain, debating at the dinner table (*discutir en la sobremesa*) is almost a national sport. People talk loudly, interrupt, disagree passionately… and then order coffee together as if nothing happened.

Classic Spanish debates that never end:
- **¿Tortilla con o sin cebolla?** (*concebollistas* vs *sincebollistas*)
- **¿Madrid o Barça?**
- **¿Horario de verano o de invierno?** (Spain uses Central European Time although it is geographically aligned with London)
- **¿Las siestas son necesarias?**

> A useful phrase to calm things down: *Bueno, cada uno tiene su opinión.* ("Well, everyone has their own opinion.")`
  },
  vocab: `
# Giving opinions
la opinión = opinion
opinar = to think, to have an opinion
el punto de vista = point of view
creer = to believe, to think
pensar (e>ie) = to think
considerar = to consider
suponer = to suppose
me parece que = it seems to me that
a mi modo de ver = the way I see it
desde mi punto de vista = from my point of view
según = according to
# Agreeing & disagreeing
estar de acuerdo con = to agree with
estar en contra de = to be against
estar a favor de = to be in favour of
tener razón = to be right
no tener razón = to be wrong
¡exacto! = exactly!
¡por supuesto! = of course!
¡ni hablar! = no way!
en absoluto = not at all
depende = it depends
no lo veo así = I don't see it that way
puede ser = maybe, it could be
yo no diría eso = I wouldn't say that
hasta cierto punto = up to a point
tienes parte de razón = you're partly right
# Doubt & certainty
dudar = to doubt
la duda = doubt
seguro/a = sure, certain
estar seguro/a de que = to be sure that
es posible que = it's possible that
es probable que = it's likely that
puede que = maybe, it may be that
a lo mejor = maybe, perhaps
quizás / tal vez = perhaps
sin duda = without a doubt
# Connectors for arguments
en primer lugar = firstly
en segundo lugar = secondly
por un lado… por otro (lado)… = on the one hand… on the other…
además = moreover, besides
también = also
sin embargo = however
pero = but
aunque = although
por eso = that's why
por lo tanto = therefore
en conclusión = in conclusion
en resumen = in short
por ejemplo = for example
es decir = that is to say
# Debate topics
el debate = debate
la ventaja = advantage
el inconveniente = drawback
el argumento = argument (reason)
la discusión = argument, discussion
discutir = to argue, to discuss
convencer = to convince
la sociedad = society
la ley = law
`,
  grammar: [
    {
      title: 'Creo que + indicative / No creo que + subjunctive',
      explain: `
## Affirmative opinion → INDICATIVE
When you **affirm** something you believe is true, use the **indicative**:
| | |
|---|---|
| Creo que… | *Creo que **tienes** razón.* |
| Pienso que… | *Pienso que el teletrabajo **es** el futuro.* |
| Me parece que… | *Me parece que **va** a llover.* |
| Opino que… | *Opino que **deberían** bajar los precios.* |
| Estoy seguro/a de que… | *Estoy segura de que **aprobarás**.* |
| Supongo que… | *Supongo que **estás** cansado.* |

## Negative opinion → SUBJUNCTIVE
When you **deny** or **doubt**, the clause is no longer presented as fact → **subjunctive**:
| | |
|---|---|
| No creo que… | *No creo que **tengas** razón.* |
| No pienso que… | *No pienso que **sea** el futuro.* |
| No me parece que… | *No me parece que **vaya** a llover.* |
| No estoy seguro/a de que… | *No estoy segura de que **apruebes**.* |
| Dudo que… | *Dudo que **venga**.* |

>> Creo que Ana está en casa. / No creo que Ana esté en casa. | I think Ana is at home. / I don't think Ana is at home.
>> Pienso que es una buena idea. / No pienso que sea una buena idea. | I think it's a good idea. / I don't think it's a good idea.

!> **Questions** with *¿Crees que…?* can take either mood, but the indicative is more common: *¿Crees que **vendrá**?*
!> **No dudo que** = I'm sure that → indicative: *No dudo que **tienes** talento.*`,
      ex: [
        'f|Creo que {tienes} razón. (tener)|',
        'f|No creo que {tengas} razón. (tener)|',
        'f|Pienso que el español {es} muy útil. (ser)|',
        'f|No pienso que {sea} tan difícil. (ser)|',
        'f|Me parece que {va} a llover. (ir)|',
        'f|No me parece que {haga} frío. (hacer)|',
        'f|Estoy seguro de que {vendrá}. (venir, future)|',
        'f|Dudo que Juan {sepa} la respuesta. (saber)|',
        'f|No estoy segura de que {podamos} ir. (poder)|',
        'f|Supongo que {estás} cansado. (estar)|',
        'f|No dudo que {eres} buena persona. (ser)|',
        'm|"I don\'t think it\'s true."|*No creo que sea verdad.|No creo que es verdad.|Creo que no es verdad que sea.',
        'm|"I think he\'s right."|*Creo que tiene razón.|Creo que tenga razón.',
        'm|"I doubt they will come."|*Dudo que vengan.|Dudo que vienen.|Dudo de que vendrán seguro.',
        'm|"I\'m sure you\'ll pass."|*Estoy seguro de que aprobarás.|Estoy seguro de que apruebes.|Estoy seguro que apruebas tal vez.',
        't|I don\'t think it\'s a good idea.|No creo que sea una buena idea.',
        't|I think it\'s a good idea.|Creo que es una buena idea.|Pienso que es una buena idea.',
        't|I doubt that he knows.|Dudo que lo sepa.|Dudo que sepa.',
        'c|No creo que el examen es difícil.|No creo que el examen sea difícil.|Creo que el examen es difícil.',
        'c|Creo que María esté en casa.|Creo que María está en casa.|No creo que María esté en casa.'
      ]
    },
    {
      title: 'Agreeing, disagreeing and debating',
      explain: `
## Asking for opinions
>> ¿Qué opinas de…? / ¿Qué piensas sobre…? | What do you think about…?
>> ¿Qué te parece…? | What do you think of…?
>> ¿Estás de acuerdo con…? | Do you agree with…?
>> ¿Tú qué crees? | What do you think?

## Agreeing
| Strong | Normal |
|---|---|
| ¡Totalmente de acuerdo! | Estoy de acuerdo contigo. |
| ¡Exacto! / ¡Eso es! | Tienes razón. |
| ¡Por supuesto! / ¡Claro que sí! | Yo también lo creo. / Yo pienso lo mismo. |

## Partly agreeing
>> Tienes parte de razón, pero… | You're partly right, but…
>> Estoy de acuerdo hasta cierto punto. | I agree up to a point.
>> Sí, es verdad que…, pero… | Yes, it's true that…, but…
>> Depende. | It depends.

## Disagreeing (from soft to strong)
| | |
|---|---|
| Yo no lo veo así. | I don't see it that way. |
| No estoy (muy) de acuerdo. | I don't (really) agree. |
| Yo no diría eso. | I wouldn't say that. |
| No tienes razón. | You're wrong. |
| ¡Qué va! / ¡Ni hablar! / ¡En absoluto! | No way! / Not at all! |

## Interrupting and taking the floor
>> Perdona que te interrumpa, pero… | Sorry to interrupt, but…
>> Déjame terminar. | Let me finish.
>> Lo que quiero decir es que… | What I mean is that…

## Agreeing with negative statements
>> —No creo que sea justo. —Yo tampoco. | I don't think it's fair. Neither do I.`,
      ex: [
        'm|Strong agreement:|*¡Totalmente de acuerdo!|Depende.|Yo no lo veo así.',
        'm|Partial agreement:|*Tienes parte de razón, pero…|¡Ni hablar!|¡Exacto!',
        'm|Strong disagreement:|*¡Ni hablar!|Estoy de acuerdo.|Puede ser.',
        'm|Soft disagreement:|*Yo no lo veo así.|¡Qué va!|¡Exacto!',
        'm|"Sorry to interrupt, but…"|*Perdona que te interrumpa, pero…|Perdona que te interrumpes, pero…|Perdón de interrumpir tú, pero…',
        'm|—No me parece justo. —(agree) ___|*Yo tampoco.|Yo también.|A mí sí.',
        'm|"What do you think of the new law?"|*¿Qué te parece la nueva ley?|¿Qué te piensas la nueva ley?|¿Cómo opinas la nueva ley?',
        'f|Estoy de {acuerdo} contigo.|(I agree)',
        'f|Tienes {razón}.|(you\'re right)',
        'f|Lo que quiero {decir} es que necesitamos más tiempo.|(What I mean)',
        'f|Estoy de acuerdo hasta cierto {punto}.|(up to a point)',
        'f|¿Qué {opinas} del teletrabajo? (opinar, tú)|',
        't|I agree with you. (tú)|Estoy de acuerdo contigo.',
        't|I don\'t see it that way.|Yo no lo veo así.|No lo veo así.',
        't|It depends.|Depende.',
        'c|Estoy de acuerdo de ti.|Estoy de acuerdo contigo.'
      ]
    },
    {
      title: 'Probability: a lo mejor, quizás, puede que, es posible que',
      explain: `
| Expression | Mood | Example |
|---|---|---|
| **a lo mejor** | always **indicative** | *A lo mejor **viene** mañana.* |
| **igual** (colloquial, Spain) | indicative | *Igual **llueve** esta tarde.* |
| **seguramente / probablemente** | usually indicative (subjunctive also possible) | *Seguramente **está** en casa.* |
| **quizás / quizá / tal vez** | indicative or **subjunctive** (more doubt) | *Quizás **viene** / **venga** mañana.* |
| **puede que** | always **subjunctive** | *Puede que **llueva**.* |
| **es posible / probable que** | always **subjunctive** | *Es posible que **tengas** razón.* |

>> A lo mejor nos vemos en la fiesta. | Maybe we'll see each other at the party.
>> Puede que me cambie de trabajo. | I might change jobs.
>> Es probable que suban los precios. | Prices are likely to go up.
>> Quizás tenga razón. | Perhaps she's right.

## Degrees of certainty
| 100% | 75% | 50% | 25% | 0% |
|---|---|---|---|---|
| Seguro que… / Sin duda… | Seguramente… / Es probable que… | A lo mejor… / Quizás… / Puede que… | Es difícil que… / Dudo que… | Es imposible que… / No creo que… |`,
      ex: [
        'f|A lo mejor {voy} a la fiesta. (ir, yo)|',
        'f|Puede que {llueva} mañana. (llover)|',
        'f|Es posible que {tengas} razón. (tener)|',
        'f|Es probable que los precios {suban}. (subir)|',
        'f|Puede que no {haya} entradas. (haber)|',
        'f|A lo mejor {está} enfermo. (estar)|',
        'f|Es imposible que lo {sepa}. (saber)|',
        'm|"Maybe she\'s at home." (with a lo mejor)|*A lo mejor está en casa.|A lo mejor esté en casa.|A lo mejor estar en casa.',
        'm|"It may rain."|*Puede que llueva.|Puede que llueve.|Puede llueve.',
        'm|"It\'s likely he\'ll call."|*Es probable que llame.|Es probable que llama.|Es probable llamará.',
        'm|Which takes ONLY the indicative?|*a lo mejor|puede que|es posible que',
        'm|Which takes ONLY the subjunctive?|*puede que|a lo mejor|seguramente',
        't|Maybe I will change jobs. (a lo mejor)|A lo mejor cambio de trabajo.',
        't|It\'s possible that you\'re right. (tú)|Es posible que tengas razón.',
        't|They might not come. (puede que)|Puede que no vengan.',
        'c|Puede que mañana hace sol.|Puede que mañana haga sol.|A lo mejor mañana hace sol.',
        'c|A lo mejor venga Pedro.|A lo mejor viene Pedro.|Puede que venga Pedro.|Quizás venga Pedro.|Quizá venga Pedro.'
      ]
    }
  ],
  reading: {
    title: 'Debate: ¿Deberían prohibirse los móviles en los colegios?',
    intro: 'An education magazine publishes two opposing opinions on mobile phones in schools.',
    text: `A FAVOR: Marta Ibáñez, directora de un instituto en Valencia

Desde hace dos años, en nuestro centro los alumnos no pueden usar el móvil durante el horario escolar, ni siquiera en el recreo. Al principio hubo muchas quejas, pero hoy creo que la medida ha sido un éxito. En primer lugar, los estudiantes prestan más atención en clase y sus resultados han mejorado. En segundo lugar, han vuelto a hablar entre ellos en el patio: juegan, charlan, discuten... Además, hemos detectado menos casos de acoso a través de las redes sociales. No creo que los jóvenes necesiten el teléfono seis horas al día en el colegio. Si los padres quieren hablar con sus hijos, pueden llamar a la secretaría.

EN CONTRA: Daniel Ferrer, profesor de tecnología y padre

Entiendo los argumentos de los que piden la prohibición, pero no estoy de acuerdo con ellos. El móvil es una herramienta, y lo importante es enseñar a usarlo bien. Si lo prohibimos, los alumnos lo usarán igual en casa, pero sin ningún tipo de orientación. Por otro lado, el teléfono puede ser muy útil en clase: para buscar información, hacer fotos en una excursión o usar aplicaciones de idiomas. Es verdad que hay problemas de distracción, sin embargo, dudo que la solución sea prohibir. A lo mejor el problema no es el móvil, sino cómo lo usamos los adultos. Por eso, propongo que los colegios enseñen "educación digital" como una asignatura más.`,
    gloss: `
la directora = head teacher
el centro = school (institution)
ni siquiera = not even
el recreo = break time
la queja = complaint
la medida = measure
prestar atención = to pay attention
el acoso = bullying, harassment
la secretaría = school office
la herramienta = tool
la orientación = guidance
la excursión = school trip
la distracción = distraction
sino = but rather
proponer = to propose
la asignatura = school subject`,
    q: [
      'm|What is Marta Ibáñez\'s job?|*head teacher of a secondary school|technology teacher|journalist',
      'm|How long have phones been banned at her school?|*two years|five years|one year',
      'm|Can students use phones at break time?|*no, not even then|yes|only for calls',
      'm|Which is NOT a result she mentions?|*students sleep more|better attention in class|less online bullying',
      'm|How can parents contact their children?|*by calling the school office|by email|they can\'t',
      'm|What is Daniel Ferrer\'s main argument?|*it\'s better to teach how to use phones well|phones are harmless|students need them for safety',
      'm|What will happen if phones are banned, according to Daniel?|*students will use them at home without guidance|they will stop using them|their grades will fall',
      'm|Which classroom use does Daniel mention?|*language apps|watching films|playing games',
      'tf|Daniel niega que haya problemas de distracción.|F',
      'm|What does Daniel propose?|*teaching "digital education" as a subject|banning phones only in class|giving phones to all students'
    ]
  },
  listening: {
    title: 'Tertulia en la radio: la semana de cuatro días',
    intro: 'Three guests discuss on a radio show (*tertulia*) whether a four-day working week is a good idea.',
    script: `Presentadora: Buenas tardes. Hoy debatimos sobre la semana laboral de cuatro días. Rosa, usted es empresaria. ¿Qué opina? | Good afternoon. Today we're debating the four-day working week. Rosa, you're a businesswoman. What do you think?
Rosa: Pues, sinceramente, no creo que sea posible en todos los sectores. En una oficina, quizás. Pero en un hospital o en un restaurante, ¿quién trabaja el quinto día? | Well, honestly, I don't think it's possible in every sector. In an office, maybe. But in a hospital or a restaurant, who works the fifth day?
Presentadora: Luis, usted es sindicalista. | Luis, you're a trade unionist.
Luis: Yo no lo veo así. Hay estudios que demuestran que la gente es igual de productiva en cuatro días. Además, los trabajadores están menos estresados y faltan menos al trabajo. | I don't see it that way. There are studies that show people are just as productive in four days. Moreover, workers are less stressed and miss work less.
Rosa: Perdona que te interrumpa, Luis, pero esos estudios se hicieron en empresas grandes. Dudo que una pequeña empresa pueda permitírselo. | Sorry to interrupt, Luis, but those studies were done in big companies. I doubt a small business can afford it.
Luis: Tienes parte de razón. Es verdad que no es igual para todos. Pero puede que el gobierno ayude a las pequeñas empresas al principio. | You're partly right. It's true that it's not the same for everyone. But the government might help small businesses at first.
Presentadora: Ana, usted es psicóloga. ¿Qué piensa? | Ana, you're a psychologist. What do you think?
Ana: Creo que los dos tenéis argumentos válidos. Desde mi punto de vista, lo importante es la salud mental. Muchas personas están agotadas. A lo mejor la solución no es igual para todos: horarios flexibles, teletrabajo, cuatro días en algunos sectores... | I think you both have valid arguments. From my point of view, the important thing is mental health. Many people are exhausted. Maybe the solution isn't the same for everyone: flexible hours, remote work, four days in some sectors...
Rosa: Con eso estoy totalmente de acuerdo. | I totally agree with that.
Luis: Yo también. Pero no creo que debamos esperar diez años para empezar. | So do I. But I don't think we should wait ten years to start.
Presentadora: Bueno, parece que hay un pequeño acuerdo. Muchas gracias a los tres. | Well, it seems there's a small agreement. Thank you, all three of you.`,
    q: [
      'm|What is the debate about?|*the four-day working week|remote work|minimum salary',
      'm|What is Rosa\'s job?|*businesswoman|trade unionist|psychologist',
      'm|What is Rosa\'s main objection?|*it isn\'t possible in all sectors|people would be lazier|salaries would fall',
      'm|What do studies show, according to Luis?|*people are just as productive in four days|people work less|companies lose money',
      'm|What does Rosa doubt?|*that small businesses can afford it|that the studies are real|that workers want it',
      'm|What does Luis suggest the government could do?|*help small businesses at first|ban overtime|pay workers',
      'm|What is most important for Ana?|*mental health|productivity|money',
      'm|What does Ana propose?|*different solutions for different sectors|four days for everyone|no change',
      'tf|Al final, Rosa y Luis están de acuerdo con Ana.|T',
      'm|"Tienes parte de razón" means…|*You\'re partly right|You\'re totally right|You\'re wrong'
    ]
  },
  production: {
    writing: `Write an opinion essay (**170–190 words**) on **one** topic: *¿Deberían prohibirse los coches en el centro de las ciudades?* / *¿Es mejor vivir en el campo o en la ciudad?* / *¿Las redes sociales nos acercan o nos separan?* Structure:
1. Introduction: present the topic and your opinion (*creo que…*)
2. Two or three arguments with connectors (*en primer lugar, además, por otro lado*)
3. One counter-argument (*Es verdad que…, sin embargo…*), using *no creo que / dudo que* + subjunctive
4. Conclusion (*en conclusión, por eso*), with probability (*puede que, a lo mejor*)`,
    words: '170–190',
    model: `¿Deberían prohibirse los coches en el centro de las ciudades? En mi opinión, sí, aunque poco a poco.

En primer lugar, creo que el aire de nuestras ciudades está demasiado contaminado y que esto afecta a la salud de todos, especialmente de los niños y las personas mayores. En segundo lugar, sin coches, las calles serían más tranquilas y más seguras. Además, el comercio local podría beneficiarse, porque la gente pasearía más.

Es verdad que algunas personas necesitan el coche para trabajar o porque tienen problemas de movilidad. Sin embargo, no creo que esto sea un argumento para no hacer nada. Se pueden hacer excepciones para ellos, y dudo que la mayoría de los conductores realmente necesite entrar en el centro todos los días.

En conclusión, pienso que es una medida necesaria. Por eso, los ayuntamientos deberían mejorar el transporte público antes de aplicar la prohibición. Puede que al principio haya protestas, pero a lo mejor dentro de diez años nadie querrá volver atrás.`,
    checklist: ['*creo que* + indicative / *no creo que* + subjunctive', '*a lo mejor* + indicative; *puede que* + subjunctive', 'At least five connectors', 'A counter-argument with *es verdad que…, sin embargo…*'],
    speaking: `Choose a debate topic and argue **both sides** aloud: first for (2 minutes), then against (2 minutes). Use expressions to agree, disagree and interrupt as if you were in a TV debate. Then react aloud to these statements: *Los deberes son inútiles. El fútbol es aburrido. Las mascotas son como hijos. La tortilla debe llevar cebolla.*`
  }
});
