SP.unit({
  id: 'b2u06',
  title: 'Aunque…: Conceding',
  time: '14 hours over one week',
  goals: [
    'Use **aunque** with the indicative (a fact) and the subjunctive (a possibility or something irrelevant)',
    'Use other concessive structures: *a pesar de (que), por mucho que, por más que, aun así, si bien*',
    'Use **por + adjective/adverb + que** + subjunctive (*por muy difícil que sea*)',
    'Use reduplicated subjunctives: *pase lo que pase, digan lo que digan*',
    'Concede and counter-argue in debates and essays'
  ],
  culture: {
    title: '«Pase lo que pase»',
    text: `Spanish has a set of beautiful, compact expressions built by repeating the subjunctive, all meaning "whatever / no matter what":
- **Pase lo que pase** — whatever happens
- **Digan lo que digan** — whatever they say
- **Cueste lo que cueste** — whatever it costs, at all costs
- **Sea como sea** — be that as it may, one way or another
- **Quieras o no** — whether you like it or not
- **Llueva o truene** — come rain or shine (lit. "whether it rains or thunders")

They are typical in sports commentary, political speeches and song lyrics. Think of the Spanish national team's slogan before a final: *¡Pase lo que pase, estamos orgullosos!*`
  },
  vocab: `
# Concession
aunque = although, even though, even if
a pesar de = in spite of, despite
a pesar de que = even though
pese a (que) = despite (formal)
por mucho que = however much
por más que = however much
por muy + adj. + que = however + adj.
aun así = even so
aun cuando = even when, even if
si bien = although (formal)
no obstante = nevertheless
sin embargo = however
de todos modos = anyway
de todas formas = anyway
en cualquier caso = in any case
con todo = all the same
y eso que = even though (colloquial)
incluso si = even if
mal que me pese = much as I regret it
# Expressions with reduplicated subjunctive
pase lo que pase = whatever happens
digan lo que digan = whatever they say
cueste lo que cueste = whatever it costs
sea como sea = be that as it may
quieras o no = whether you like it or not
llueva o truene = come rain or shine
hagas lo que hagas = whatever you do
vayas donde vayas = wherever you go
# Effort & obstacles
el obstáculo = obstacle
la dificultad = difficulty
superar = to overcome
el esfuerzo = effort
esforzarse (o>ue) = to make an effort
la constancia = perseverance
perseverar = to persevere
rendirse (e>i) = to give up
el sacrificio = sacrifice
la motivación = motivation
el reto = challenge
el éxito = success
el fracaso = failure
merecer la pena = to be worth it
el talento = talent
la suerte = luck
la lesión = injury
lesionarse = to get injured
entrenar = to train
el/la atleta = athlete
la maratón = marathon
`,
  grammar: [
    {
      title: 'Aunque + indicative or subjunctive',
      explain: `
## Aunque + INDICATIVE: a known fact ("although / even though")
The speaker presents the information as **true and relevant**:
>> Aunque hace frío, voy a salir. | Although it's cold, I'm going out. (it is cold)
>> Aunque estudió mucho, suspendió. | Although she studied a lot, she failed.
>> Aunque es caro, lo compraré. | Even though it's expensive, I'll buy it. (I know it's expensive)

## Aunque + PRESENT SUBJUNCTIVE: possibility or irrelevant fact ("even if")
1. A **possible future** event the speaker doesn't know about:
>> Aunque llueva mañana, iremos a la playa. | Even if it rains tomorrow, we'll go to the beach.
2. A known fact the speaker considers **irrelevant** or doesn't want to discuss:
>> —Es muy caro. —Aunque sea caro, lo quiero. | It's very expensive. Even if it is, I want it. (I don't care)

## Aunque + IMPERFECT SUBJUNCTIVE: unreal or very unlikely ("even if… were")
>> Aunque tuviera dinero, no me compraría ese coche. | Even if I had money, I wouldn't buy that car.
>> Aunque me lo pidieras de rodillas, no lo haría. | Even if you begged me on your knees, I wouldn't do it.

## Aunque + PLUPERFECT SUBJUNCTIVE: unreal past
>> Aunque me hubieras avisado, no habría podido ir. | Even if you had warned me, I wouldn't have been able to go.

## Summary
| | Meaning |
|---|---|
| Aunque **está** cansado… | He IS tired (fact, informative) |
| Aunque **esté** cansado… | Maybe he's tired / I don't care if he is |
| Aunque **estuviera** cansado… | Hypothetical (he isn't, or unlikely) |`,
      ex: [
        'f|Aunque {hace} frío, voy a salir. (hacer: fact)|',
        'f|Aunque {llueva} mañana, iremos de excursión. (llover: possibility)|',
        'f|Aunque {estudió} mucho, suspendió el examen. (estudiar: fact)|',
        'f|Aunque {tuviera/tuviese} mucho dinero, no me compraría un yate. (tener: unreal)|',
        'f|Aunque me lo {pidas}, no te lo diré. (pedir: possibility, tú)|',
        'f|Aunque me {hubieras/hubieses} avisado, no habría podido ir. (haber: unreal past)|',
        'f|Aunque {es} tarde, todavía hay gente en la calle. (ser: fact)|',
        'f|—Es muy difícil. —Aunque {sea} difícil, lo intentaré. (ser: irrelevant)|',
        'm|"Even if it rains tomorrow, we\'ll go." (don\'t know yet)|*Aunque llueva mañana, iremos.|Aunque llueve mañana, iremos.|Aunque lloverá mañana, iremos.',
        'm|"Although she\'s rich, she lives simply." (fact)|*Aunque es rica, vive con sencillez.|Aunque sea rica ayer, vive con sencillez.|Aunque fuera rica, vive con sencillez.',
        'm|"Even if I were president, I couldn\'t change that."|*Aunque fuera presidente, no podría cambiarlo.|Aunque soy presidente, no podría cambiarlo.|Aunque sería presidente, no podría cambiarlo.',
        'm|In "Aunque esté cansado, tiene que trabajar", the speaker…|*doesn\'t know or doesn\'t care whether he is tired|knows he is tired and finds it important|knows he isn\'t tired',
        't|Although it was late, we went out.|Aunque era tarde, salimos.|Aunque era tarde, fuimos.',
        't|Even if you don\'t like it, you have to eat it. (tú)|Aunque no te guste, tienes que comértelo.|Aunque no te guste, te lo tienes que comer.|Aunque no te guste, tienes que comerlo.',
        't|Even if I had time, I wouldn\'t go.|Aunque tuviera tiempo, no iría.|Aunque tuviese tiempo, no iría.',
        'c|Aunque llovería mañana, iremos a la playa.|Aunque llueva mañana, iremos a la playa.|Aunque lloviera mañana, iríamos a la playa.|Aunque lloviese mañana, iríamos a la playa.',
        'c|Aunque tendría dinero, no lo compraría.|Aunque tuviera dinero, no lo compraría.|Aunque tuviese dinero, no lo compraría.'
      ]
    },
    {
      title: 'A pesar de, por mucho que, por muy… que',
      explain: `
## A pesar de / pese a
| Structure | Example |
|---|---|
| **a pesar de** + noun | *A pesar de **la lluvia**, el concierto fue un éxito.* |
| **a pesar de** + infinitive (same subject) | *A pesar de **estar** cansada, terminó la maratón.* |
| **a pesar de que** + indicative/subjunctive (same logic as *aunque*) | *A pesar de que **hacía** frío, salimos.* |
| **pese a (que)** (formal, journalism) | *Pese a **las críticas**, el Gobierno mantiene la ley.* |

## Por mucho que / por más que + verb (however much…)
Usually with the **subjunctive** (and the indicative for real, specific past facts):
>> Por mucho que estudies, no aprobarás sin practicar. | However much you study, you won't pass without practising.
>> Por más que lo intento, no me sale. | However hard I try, I can't get it right. (real, repeated: indicative)
>> Por mucho dinero que tenga, no es feliz. | However much money he has, he isn't happy.

## Por (muy) + adjective/adverb + que + subjunctive (however + adj.)
>> Por muy difícil que sea, lo conseguiré. | However difficult it is, I'll do it.
>> Por muy rápido que corras, no llegarás a tiempo. | However fast you run, you won't get there on time.
>> Por muy cansada que estuviera, siempre leía antes de dormir. | However tired she was, she always read before bed.

## Reduplicated subjunctive
>> Pase lo que pase, te apoyaré. | Whatever happens, I'll support you.
>> Digan lo que digan, yo te creo. | Whatever they say, I believe you.
>> Vayas donde vayas, encontrarás buena comida. | Wherever you go, you'll find good food.
>> Sea como sea, hay que terminarlo hoy. | One way or another, it has to be finished today.`,
      ex: [
        'f|A pesar {de} la lluvia, salimos a correr.|',
        'f|A pesar de {estar} cansado, terminó el trabajo. (same subject)|',
        'f|A pesar de {que} hacía frío, fuimos a la playa.|',
        'f|Por mucho que {estudies}, necesitas practicar. (estudiar, tú)|',
        'f|Por muy difícil que {sea}, lo intentaré. (ser)|',
        'f|Por muy rápido que {corras}, no lo alcanzarás. (correr, tú)|',
        'f|{Pase} lo que {pase}, te esperaré.|(whatever happens)',
        'f|Digan lo que {digan}, yo te creo.|',
        'f|Vayas donde {vayas}, te echaré de menos.|',
        'f|Sea {como} sea, tenemos que terminar hoy.|',
        'm|"Despite the crisis…"|*A pesar de la crisis…|A pesar la crisis…|A pesar que la crisis…',
        'm|"However expensive it is…"|*Por muy caro que sea…|Por muy caro que es…|Por mucho caro que sea…',
        'm|"Whatever it costs"|*cueste lo que cueste|cuesta lo que cuesta|cueste que cueste',
        'm|"However much I try, I can\'t sleep." (real, repeated)|*Por más que lo intento, no puedo dormir.|Por más que lo intentaré, no puedo dormir.|Por más lo intento que, no puedo dormir.',
        't|Despite being ill, she went to work.|A pesar de estar enferma, fue a trabajar.|A pesar de que estaba enferma, fue a trabajar.',
        't|Whatever happens, I\'ll be with you. (tú)|Pase lo que pase, estaré contigo.',
        't|However tired I am, I always cook.|Por muy cansado que esté, siempre cocino.|Por muy cansada que esté, siempre cocino.',
        'c|A pesar de que llueva ayer, salimos.|A pesar de que llovía ayer, salimos.|A pesar de que llovió ayer, salimos.',
        'c|Por mucho que estudias, no aprobarás si no duermes.|Por mucho que estudies, no aprobarás si no duermes.'
      ]
    },
    {
      title: 'Conceding and counter-arguing in discussions',
      explain: `
A key B2 skill is to **acknowledge** the other side before giving your argument.

## Conceding: admitting a point
| | |
|---|---|
| Es cierto que… / Es verdad que… + indicative | *Es cierto que el teletrabajo tiene ventajas…* |
| No niego que… + subjunctive | *No niego que **sea** cómodo…* |
| Reconozco que… + indicative | *Reconozco que **es** más barato…* |
| Puede que… + subjunctive | *Puede que **tengas** razón en eso…* |
| Si bien… (formal) | *Si bien los datos **son** positivos…* |
| Hay que admitir que… | *Hay que admitir que **ha mejorado**…* |

## …then counter-arguing
| | |
|---|---|
| pero / sin embargo / no obstante | *…sin embargo, también aísla a los trabajadores.* |
| aun así / con todo | *…aun así, yo prefiero la oficina.* |
| de todos modos / en cualquier caso | *…de todos modos, hay que analizarlo mejor.* |
| lo que pasa es que… | *…lo que pasa es que no todo el mundo puede hacerlo.* |

>> Es verdad que los coches eléctricos contaminan menos; sin embargo, todavía son demasiado caros para la mayoría. | It's true that electric cars pollute less; however, they're still too expensive for most people.
>> No niego que haya problemas, pero creo que la situación ha mejorado. | I don't deny there are problems, but I think the situation has improved.

## Colloquial "y eso que" (even though)
>> Suspendió, y eso que estudió muchísimo. | He failed, even though he studied loads.`,
      ex: [
        'f|Es {cierto} que el plan tiene ventajas; sin embargo, es muy caro.|',
        'f|No niego que {sea} una buena idea, pero no es el momento. (ser)|',
        'f|Reconozco que {tienes} razón en eso. (tener)|',
        'f|Puede que {tengas} razón; aun así, no estoy de acuerdo. (tener)|',
        'f|{Si} bien los resultados son buenos, todavía queda mucho por hacer.|(formal: although)',
        'f|Suspendió, y {eso} que estudió mucho.|',
        'f|Es un buen piso. {Aun} así, prefiero seguir buscando.|',
        'm|"I don\'t deny it\'s useful."|*No niego que sea útil.|No niego que es útil siempre.|No niego ser útil él.',
        'm|"Even so, I prefer the other one."|*Aun así, prefiero el otro.|Aún así que prefiero el otro.|Así aun, prefiero el otro.',
        'm|"He arrived late, even though he left early." (colloquial)|*Llegó tarde, y eso que salió temprano.|Llegó tarde, y eso salió temprano.|Llegó tarde, aun que salió temprano.',
        'm|Formal written "although":|*Si bien…|Y eso que…|Aunque sea…',
        'm|Which expression introduces a counter-argument?|*No obstante|Es cierto que|Reconozco que',
        't|It\'s true that it\'s expensive; however, it\'s very good.|Es verdad que es caro; sin embargo, es muy bueno.|Es cierto que es caro; sin embargo, es muy bueno.|Es verdad que es caro, pero es muy bueno.',
        't|I don\'t deny that there are problems.|No niego que haya problemas.',
        't|She failed, even though she studied a lot.|Suspendió, y eso que estudió mucho.|Suspendió aunque estudió mucho.',
        'c|No niego que tienes razón.|No niego que tengas razón.'
      ]
    }
  ],
  reading: {
    title: 'Correr a pesar de todo',
    intro: 'A sports magazine profiles Ana Belén Ortiz, a marathon runner who returned to competition after a serious accident.',
    text: `Hace cuatro años, a Ana Belén Ortiz la atropelló un coche mientras entrenaba en una carretera de Navarra. Los médicos le dijeron que, aunque se recuperara, probablemente no volvería a correr. Tenía treinta y dos años y era una de las mejores maratonianas de España.

"Al principio no lo acepté", recuerda. "Por mucho que los médicos insistieran, yo estaba convencida de que volvería. Y eso que me pasé tres meses en una silla de ruedas." A pesar de los dolores, empezó la rehabilitación con una disciplina que sorprendió incluso a su fisioterapeuta. "Llueva o truene, Ana aparecía cada mañana a las siete", cuenta él.

No fue fácil. Si bien sus piernas mejoraban, su cabeza no siempre acompañaba. "Hubo días en los que, por muy motivada que estuviera, no podía levantarme de la cama. Tenía miedo de que nunca volviera a ser la misma." Reconoce que buscó ayuda psicológica y que fue la mejor decisión que tomó: "Es verdad que el cuerpo es importante, pero sin la cabeza no vas a ningún sitio."

El pasado mes de abril, tres años y medio después del accidente, Ana Belén cruzó la línea de meta del maratón de Madrid. No ganó: llegó en el puesto número cuarenta y siete, a pesar de que había corrido en ese circuito en un tiempo mucho mejor. Aun así, al terminar, lloró como nunca. "Digan lo que digan los tiempos, esta ha sido la victoria más importante de mi vida."

¿Su próximo objetivo? "Los Juegos Olímpicos, cueste lo que cueste. Aunque no consiga la marca mínima, lo habré intentado. Y eso ya es ganar."`,
    gloss: `
atropellar = to run over (a vehicle)
recuperarse = to recover
la maratoniana = marathon runner (f.)
la silla de ruedas = wheelchair
la rehabilitación = rehabilitation
el/la fisioterapeuta = physiotherapist
acompañar = to keep up, to go along
la línea de meta = finish line
el puesto = position, place
el circuito = course, circuit
la marca mínima = qualifying time`,
    q: [
      'm|What happened to Ana Belén four years ago?|*she was hit by a car while training|she fell during a race|she got ill',
      'm|What did the doctors tell her?|*that she probably wouldn\'t run again|that she would recover quickly|that she needed surgery',
      'm|How long was she in a wheelchair?|*three months|a year|three weeks',
      'm|What surprised her physiotherapist?|*her discipline: she came every morning at seven, rain or shine|her speed|her pain',
      'm|What was difficult apart from the physical recovery?|*her mental state|money|her family',
      'm|What does she say was her best decision?|*looking for psychological help|changing coach|moving to Madrid',
      'm|When did she run the Madrid marathon?|*three and a half years after the accident|one year after|four years before',
      'm|In what position did she finish?|*47th|1st|4th',
      'tf|Ana Belén se sintió decepcionada después del maratón.|F',
      'm|What is her next goal?|*the Olympic Games|another marathon in Madrid|retiring'
    ]
  },
  listening: {
    title: '¿Teletrabajo o oficina?',
    intro: 'Two colleagues, Marta and Luis, discuss whether their company should allow full-time remote work.',
    script: `Marta: Luis, ¿has visto la encuesta de la empresa? El setenta por ciento quiere teletrabajar todos los días. | Luis, have you seen the company survey? Seventy percent want to work from home every day.
Luis: Sí. Y no me extraña. Reconozco que yo también lo prefiero: no pierdo dos horas en el tráfico. | Yes. And I'm not surprised. I admit I prefer it too: I don't lose two hours in traffic.
Marta: Es cierto que se ahorra tiempo. Sin embargo, yo creo que se pierde algo importante: el contacto con los compañeros. | It's true that you save time. However, I think you lose something important: contact with colleagues.
Luis: No niego que sea más difícil comunicarse, pero tenemos videollamadas, chats... | I don't deny it's harder to communicate, but we have video calls, chats...
Marta: Ya, pero por muchas videollamadas que hagamos, no es lo mismo. Las mejores ideas surgen tomando un café en la cocina. | Sure, but however many video calls we have, it's not the same. The best ideas come up over coffee in the kitchen.
Luis: Puede que tengas razón en eso. Aun así, para mí la productividad es más importante, y en casa trabajo mejor. | You may be right about that. Even so, for me productivity is more important, and I work better at home.
Marta: ¿De verdad? Yo en casa me distraigo con todo: la lavadora, el perro, la nevera... ¡y eso que tengo un despacho! | Really? At home I get distracted by everything: the washing machine, the dog, the fridge... and that's even though I have a study!
Luis: ¡Ja, ja! Bueno, eso depende de cada persona. Por eso creo que la solución es un modelo mixto. | Ha ha! Well, that depends on the person. That's why I think the solution is a hybrid model.
Marta: Estoy de acuerdo. Dos o tres días en la oficina y el resto en casa. Así, aunque perdamos un poco de tiempo en el transporte, mantenemos el contacto. | I agree. Two or three days in the office and the rest at home. That way, even if we lose a bit of time commuting, we keep in touch.
Luis: Exacto. Y pase lo que pase con la encuesta, deberíamos proponérselo al director. | Exactly. And whatever happens with the survey, we should suggest it to the director.`,
    q: [
      'm|What percentage want to work from home every day?|*70%|50%|30%',
      'm|What advantage does Luis mention?|*he doesn\'t lose two hours in traffic|he earns more|he sleeps more',
      'm|What does Marta think is lost?|*contact with colleagues|money|productivity',
      'm|Where do the best ideas come up, according to Marta?|*over coffee in the kitchen|in meetings|in video calls',
      'm|Why does Luis prefer working at home?|*he is more productive there|he has children|his office is noisy',
      'm|What distracts Marta at home?|*the washing machine, the dog and the fridge|her children|the TV',
      'tf|Marta no tiene despacho en casa.|F',
      'm|What solution do they agree on?|*a hybrid model|full remote work|always in the office',
      'm|What do they decide to do?|*suggest it to the director|answer the survey again|quit'
    ]
  },
  production: {
    writing: `Write an argumentative essay (**230–260 words**) on **one** topic: *¿Es el talento más importante que el esfuerzo?* · *¿Debería ser obligatorio el voto?* · *¿Mejora o empeora la tecnología nuestras relaciones?* Requirements:
- concede at least two points of the opposing view (*es cierto que…, no niego que…, si bien…*) and counter-argue
- *aunque* with indicative, present subjunctive and imperfect subjunctive (one of each)
- *a pesar de*, *por mucho que* and *por muy… que*
- at least one reduplicated subjunctive (*pase lo que pase…*)`,
    words: '230–260',
    model: `¿Es el talento más importante que el esfuerzo? Mucha gente piensa que sí: que algunas personas nacen con un don y las demás no pueden hacer nada para alcanzarlas. En mi opinión, sin embargo, el esfuerzo es el factor decisivo.

Es cierto que el talento existe. No niego que haya niños que aprenden a tocar el piano o a calcular mucho más rápido que otros. Aunque todos tenemos capacidades diferentes, eso no significa que nuestro destino esté escrito. Por muy talentoso que sea un deportista, si no entrena, no llegará a ninguna parte.

Además, la historia está llena de personas que triunfaron a pesar de no tener un talento especial. Si bien la suerte también influye, la constancia es lo que las diferenció. Por mucho que nos guste la idea del "genio", casi todos los grandes artistas trabajaron durante años antes de tener éxito.

Por otro lado, el talento sin esfuerzo puede ser incluso peligroso: quien todo lo consigue fácilmente a veces no aprende a superar las dificultades. Aunque tuviera el talento de Mozart, una persona que no sabe enfrentarse al fracaso abandonaría a la primera crítica.

En conclusión, aunque el talento sea un buen punto de partida, el esfuerzo es lo que nos permite llegar lejos. Pase lo que pase, quien trabaja con constancia siempre aprende algo. Y eso, digan lo que digan, también es una forma de éxito.`,
    checklist: ['*aunque* + indicative (fact) / + present subj. (possible or irrelevant) / + imperfect subj. (unreal)', '*por muy* + adjective + *que* + subjunctive', 'Concession → counter-argument structure', 'A reduplicated subjunctive expression'],
    speaking: `Debate aloud with yourself: choose a controversial statement and give three arguments for it, each time conceding a point to the other side first (*Es verdad que…, pero…*). Then complete these sentences aloud in three different ways: *Aunque…, A pesar de…, Por mucho que…, Pase lo que pase…*`
  }
});
