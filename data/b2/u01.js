SP.unit({
  id: 'b2u01',
  title: 'Si yo fuera…: Unreal wishes',
  time: '14–16 hours over one week',
  goals: [
    'Form the **imperfect subjunctive** (*hablara / hablase*) from the 3rd person plural of the indefinido',
    'Express unlikely or impossible wishes: **ojalá + imperfect subjunctive**',
    'Use *quisiera*, *me gustaría que…* and *preferiría que…* + imperfect subjunctive',
    'Use **como si** + imperfect subjunctive (*as if*)',
    'Use the subjunctive in the past after verbs of wishing, influence and feeling'
  ],
  culture: {
    title: 'Two forms of the same tense: -ra and -se',
    text: `The imperfect subjunctive has **two sets of endings** that mean exactly the same: *hablara* and *hablase*, *tuviera* and *tuviese*. The **-ra** form is much more frequent in speech everywhere, especially in Latin America; the **-se** form is common in Spain and in literature.

> You only need to **produce** one (we recommend **-ra**), but you must **recognise** both.

The -ra form comes from the Latin pluperfect indicative, which is why in literary or journalistic Spanish you may still see it used as a past perfect: *el edificio que **construyera** Gaudí* (= *que había construido*). Don't imitate this; just recognise it.

A famous use in a song: Juan Luis Guerra's *Ojalá que llueva café* (Dominican Republic, 1989): "I hope it rains coffee in the countryside": the present subjunctive, a possible (if poetic) wish. Compare: *Ojalá **lloviera** café* would sound even more like a dream.`
  },
  vocab: `
# Wishes & regrets
el anhelo = longing, yearning
anhelar = to long for
añorar = to miss, to yearn for
la añoranza = longing, nostalgia
el capricho = whim
el arrepentimiento = regret
arrepentirse de (e>ie) = to regret
lamentar = to regret, to be sorry about
la nostalgia = nostalgia
la utopía = utopia
utópico/a = utopian
inalcanzable = unattainable
imposible = impossible
irreal = unreal
fantasear = to daydream
la fantasía = fantasy
ojalá = if only, I wish
quisiera = I would like (very polite)
me encantaría que = I would love it if
preferiría que = I'd rather (someone)
# As if
como si = as if
hacer como si = to pretend that
actuar = to act
fingir = to pretend
disimular = to hide one's feelings, to pretend not to
aparentar = to appear, to give the impression
tratar a alguien como si… = to treat someone as if…
# Personality & behaviour
mimado/a = spoilt
presumido/a = vain, stuck-up
creído/a = big-headed
humilde = humble
generoso/a = generous
egoísta = selfish
exigente = demanding
comprensivo/a = understanding
envidioso/a = envious
rencoroso/a = resentful, holding grudges
cabezota = stubborn
despistado/a = absent-minded
# Time & life
volver atrás = to go back (in time)
retroceder = to go back
la infancia = childhood
la adolescencia = adolescence
la juventud = youth
la oportunidad = opportunity
aprovechar = to make the most of
perder la oportunidad = to miss the opportunity
el rumbo = direction, course
tomar una decisión = to make a decision
`,
  grammar: [
    {
      title: 'Imperfect subjunctive: form',
      explain: `
## The rule: one source for all verbs
Take the **ellos** form of the **pretérito indefinido**, remove **-ron**, and add the endings. If the indefinido is irregular, the imperfect subjunctive is too!

| indefinido (ellos) | stem | -ra endings | -se endings |
|---|---|---|---|
| habla**ron** | habla- | habla**ra**, habla**ras**, habla**ra**, hablá**ramos**, habla**rais**, habla**ran** | habla**se**, habla**ses**… |
| comie**ron** | comie- | comie**ra**, comie**ras**, comie**ra**, comié**ramos**, comie**rais**, comie**ran** | comie**se**… |
| vivie**ron** | vivie- | vivie**ra**… | vivie**se**… |
> The **nosotros** form always has a written accent: *habláramos, comiéramos, tuviéramos, fuéramos*.

## Irregular verbs (from their irregular indefinido)
| Infinitive | ellos (indefinido) | imperfect subjunctive |
|---|---|---|
| ser / ir | **fueron** | fuera |
| tener | **tuvieron** | tuviera |
| estar | **estuvieron** | estuviera |
| hacer | **hicieron** | hiciera |
| poder | **pudieron** | pudiera |
| poner | **pusieron** | pusiera |
| saber | **supieron** | supiera |
| querer | **quisieron** | quisiera |
| venir | **vinieron** | viniera |
| decir | **dijeron** | dijera |
| traer | **trajeron** | trajera |
| conducir | **condujeron** | condujera |
| dar | **dieron** | diera |
| ver | **vieron** | viera |
| haber | **hubieron** | hubiera |
| pedir | **pidieron** | pidiera |
| dormir | **durmieron** | durmiera |
| leer | **leyeron** | leyera |
| oír | **oyeron** | oyera |

## When do we use it?
Wherever the present subjunctive is triggered, but in the **past** or in **unreal** contexts:
>> Quiero que vengas. → Quería que vinieras. | I want you to come. → I wanted you to come.
>> Me alegra que estés aquí. → Me alegró que estuvieras allí. | I'm glad you're here. → I was glad you were there.
>> Es importante que lo sepas. → Era importante que lo supieras. | It's important that you know. → It was important that you knew.`,
      ex: [
        'f|(hablar, yo) Mis padres querían que {hablara/hablase} con ellos.|',
        'f|(comer, tú) Mi madre quería que {comieras/comieses} más verdura.|',
        'f|(vivir, nosotros) Era necesario que {viviéramos/viviésemos} cerca del trabajo.|',
        'f|(tener, él) Me sorprendió que {tuviera/tuviese} tanto dinero.|',
        'f|(ser, tú) Ojalá {fueras/fueses} más paciente.|',
        'f|(ir, nosotros) El jefe nos pidió que {fuéramos/fuésemos} a la reunión.|',
        'f|(hacer, ellos) No creía que lo {hicieran/hiciesen} tan bien.|',
        'f|(poder, yo) Ojalá {pudiera/pudiese} ayudarte.|',
        'f|(decir, tú) Te pedí que me {dijeras/dijeses} la verdad.|',
        'f|(venir, ellos) Esperaba que {vinieran/viniesen} a mi boda.|',
        'f|(estar, ella) Me alegró que {estuviera/estuviese} bien.|',
        'f|(saber, vosotros) Era importante que lo {supierais/supieseis}.|',
        'f|(dormir, él) El médico le dijo que {durmiera/durmiese} más.|',
        'f|(leer, ellos) La profesora quería que {leyeran/leyesen} el libro entero.|',
        'f|(dar, yo) Me pidió que le {diera/diese} mi número.|',
        'm|Imperfect subjunctive of "poner" (yo):|*pusiera|pondría|ponera',
        'm|Imperfect subjunctive of "traer" (ellos):|*trajeran|traieran|trajieran',
        'm|Imperfect subjunctive of "pedir" (nosotros):|*pidiéramos|pediéramos|pidieramos',
        'm|"hablase" is…|*an alternative form of "hablara"|a conditional|a future form',
        'c|Mi madre quería que yo estudie medicina.|Mi madre quería que yo estudiara medicina.|Mi madre quería que yo estudiase medicina.|Mi madre quiere que yo estudie medicina.',
        'c|Ojalá tenería más tiempo.|Ojalá tuviera más tiempo.|Ojalá tuviese más tiempo.'
      ]
    },
    {
      title: 'Ojalá: possible vs impossible wishes; quisiera',
      explain: `
## Three degrees of wishing with ojalá
| Form | Meaning | Example |
|---|---|---|
| **ojalá + present subj.** | possible, realistic wish (future) | *Ojalá **llueva** mañana.* (It might.) |
| **ojalá + imperfect subj.** | **unlikely or impossible** wish about the present/future | *Ojalá **lloviera** ahora.* (But it won't.) / *Ojalá **tuviera** veinte años.* (Impossible.) |
| **ojalá + pluperfect subj.** | regret about the **past** (B2 Unit 3) | *Ojalá **hubiera llovido** ayer.* |

>> Ojalá apruebe el examen. | I hope I pass the exam. (realistic)
>> Ojalá supiera hablar ruso. | I wish I could speak Russian. (I can't)
>> Ojalá estuvieras aquí. | I wish you were here. (you aren't)
>> ¡Ojalá fuera viernes! | I wish it were Friday! (it's Monday)
>> Ojalá no tuviera que trabajar mañana. | I wish I didn't have to work tomorrow.

## Other unreal wishes
| | |
|---|---|
| **Me gustaría / encantaría que** + imperfect subj. | *Me gustaría que **vinieras** conmigo.* — I'd like you to come with me. |
| **Preferiría que** + imperfect subj. | *Preferiría que no se lo **dijeras**.* — I'd rather you didn't tell him. |
| **Sería genial / mejor que** + imperfect subj. | *Sería mejor que **llamaras** antes.* — It would be better if you called first. |
| **¡Quién** + imperfect subj.**!** | *¡Quién **pudiera** vivir en una isla!* — If only I could live on an island! |

## Quisiera: the most polite "I'd like"
>> Quisiera hablar con el director, por favor. | I would like to speak with the director, please.
>> Quisiera reservar una mesa para dos. | I'd like to book a table for two.
> *Quisiera* is more polite than *querría* or *me gustaría*. It's frequent in formal requests.`,
      ex: [
        'f|(possible) Ojalá {haga} sol el sábado. (hacer)|',
        'f|(impossible) Ojalá {fuera/fuese} más alto. (ser, yo)|',
        'f|(unlikely) Ojalá {tuviera/tuviese} un millón de euros. (tener, yo)|',
        'f|Ojalá {estuvieras/estuvieses} aquí conmigo. (estar, tú)|',
        'f|Ojalá {supiera/supiese} tocar el piano. (saber, yo)|',
        'f|Me gustaría que {vinieras/vinieses} a la cena. (venir, tú)|',
        'f|Preferiría que no {fumaras/fumases} en casa. (fumar, tú)|',
        'f|Sería mejor que {llamáramos/llamásemos} antes de ir. (llamar, nosotros)|',
        'f|¡Quién {pudiera/pudiese} viajar por todo el mundo! (poder)|',
        'f|{Quisiera} hablar con el gerente, por favor. (querer, polite)|',
        'm|It\'s Monday morning. You say: "Ojalá ___ viernes."|*fuera|sea|es',
        'm|Your friend has an exam tomorrow and might pass: "Ojalá ___."|*apruebes|aprobaras ayer|apruebas',
        'm|"I wish I could fly."|*Ojalá pudiera volar.|Ojalá puedo volar.|Ojalá podría volar.',
        'm|"I\'d like you to help me."|*Me gustaría que me ayudaras.|Me gustaría que me ayudes.|Me gustaría que me ayudarías.',
        'm|The most polite request:|*Quisiera una habitación doble.|Quiero una habitación doble.|Dame una habitación doble.',
        't|I wish you were here. (tú)|Ojalá estuvieras aquí.|Ojalá estuvieses aquí.',
        't|I wish I had more time.|Ojalá tuviera más tiempo.|Ojalá tuviese más tiempo.',
        't|I would rather you didn\'t tell him. (tú)|Preferiría que no se lo dijeras.|Preferiría que no se lo dijeses.|Preferiría que no le dijeras nada.',
        'c|Ojalá tendría veinte años otra vez.|Ojalá tuviera veinte años otra vez.|Ojalá tuviese veinte años otra vez.',
        'c|Me gustaría que vienes conmigo.|Me gustaría que vinieras conmigo.|Me gustaría que vinieses conmigo.'
      ]
    },
    {
      title: 'Como si + imperfect subjunctive; the subjunctive in the past',
      explain: `
## Como si (as if): ALWAYS + imperfect (or pluperfect) subjunctive
>> Habla como si lo supiera todo. | He talks as if he knew everything.
>> Me miró como si no me conociera. | She looked at me as if she didn't know me.
>> Gasta dinero como si fuera millonario. | He spends money as if he were a millionaire.
>> Actúa como si no hubiera pasado nada. | She acts as if nothing had happened. (pluperfect, Unit 3)
>> ¡Ni que fuera tu madre! | As if I were your mother! (colloquial: *ni que* + imperf. subj.)

## Sequence: when the main verb is in the past
If the main verb is in a **past tense** or the **conditional**, the subjunctive clause normally goes into the **imperfect subjunctive** (full details in Unit 4):
| Main verb (present) | → | Main verb (past/conditional) |
|---|---|---|
| *Quiero que **vengas**.* | | *Quería / Quise / Querría que **vinieras**.* |
| *Me pide que **llame**.* | | *Me pidió que **llamara**.* |
| *No creo que **sea** verdad.* | | *No creía que **fuera** verdad.* |
| *Busco a alguien que **sepa** chino.* | | *Buscaba a alguien que **supiera** chino.* |
| *Te lo digo para que lo **sepas**.* | | *Te lo dije para que lo **supieras**.* |
| *Saldremos antes de que **llueva**.* | | *Salimos antes de que **lloviera**.* |

>> De niño, mis padres no me dejaban que viera la tele entre semana. | As a child, my parents didn't let me watch TV on weekdays.
>> Me molestó mucho que no me llamaras. | It really bothered me that you didn't call me.`,
      ex: [
        'f|Habla como si {fuera/fuese} el jefe. (ser)|',
        'f|Me miró como si no me {conociera/conociese}. (conocer)|',
        'f|Gasta como si {tuviera/tuviese} mucho dinero. (tener)|',
        'f|Hace como si no {oyera/oyese} nada. (oír)|',
        'f|Mi jefa me pidió que {llegara/llegase} antes. (llegar, yo)|',
        'f|No creía que {fuera/fuese} verdad. (ser)|',
        'f|Buscábamos un piso que {tuviera/tuviese} jardín. (tener)|',
        'f|Te lo dije para que lo {supieras/supieses}. (saber, tú)|',
        'f|Me molestó que no me {llamaras/llamases}. (llamar, tú)|',
        'f|Salimos antes de que {empezara/empezase} a llover. (empezar)|',
        'f|Mis padres no dejaban que {saliera/saliese} por la noche. (salir, yo)|',
        'm|"He acts as if he were the owner."|*Actúa como si fuera el dueño.|Actúa como si es el dueño.|Actúa como si sea el dueño.',
        'm|"She asked me to help her."|*Me pidió que la ayudara.|Me pidió que la ayude.|Me pidió que la ayudo.',
        'm|"I wanted you to know."|*Quería que lo supieras.|Quería que lo sepas.|Quería que lo sabías.',
        'm|"As if I were your servant!" (colloquial)|*¡Ni que fuera tu criado!|¡Ni que soy tu criado!|¡Como que sea tu criado!',
        't|He talks as if he knew everything.|Habla como si lo supiera todo.|Habla como si lo supiese todo.',
        't|She asked me to call her.|Me pidió que la llamara.|Me pidió que la llamase.',
        't|It surprised me that you didn\'t come. (tú)|Me sorprendió que no vinieras.|Me sorprendió que no vinieses.',
        'c|Me trata como si soy un niño.|Me trata como si fuera un niño.|Me trata como si fuese un niño.',
        'c|El profesor nos dijo que estudiemos más.|El profesor nos dijo que estudiáramos más.|El profesor nos dijo que estudiásemos más.|El profesor nos dice que estudiemos más.'
      ]
    }
  ],
  reading: {
    title: 'Si pudiera hablar con mi yo de quince años',
    intro: 'An opinion column in a Sunday magazine. A well-known journalist writes a letter to her teenage self.',
    text: `Querida Marina de quince años:

Te escribo desde el futuro, desde una cocina con vistas a un parque, con cuarenta y cinco años y bastantes canas. Sé que ahora mismo estás encerrada en tu cuarto, escuchando música a todo volumen y convencida de que nadie te entiende. Ojalá pudiera sentarme a tu lado y decirte que todo va a salir bien. No perfecto, pero bien.

Ahora te comportas como si el mundo se fuera a acabar cada vez que algo sale mal. Cuando la profesora de Matemáticas te suspendió, lloraste como si te hubieran condenado a cadena perpetua. Cuando Javier, el chico de la bici roja, no te invitó a su fiesta, hiciste como si no te importara, pero estuviste una semana sin comer. Ojalá supieras lo poco que importarán esas cosas dentro de unos años. Ni siquiera recuerdo el apellido de Javier.

Me gustaría que fueras más amable contigo misma. Te miras al espejo como si tuvieras que cumplir las exigencias de una revista. Te prometo que tu cuerpo es estupendo: te llevará a subir montañas, a bailar en bodas, a nadar en mares que todavía no conoces.

También quisiera pedirte algunas cosas. Que pases más tiempo con la abuela Rosa, mientras puedas: no sabes cuánto la echarás de menos. Que no dejes el piano, aunque mamá no insista. Y que escribas. Escribe siempre, aunque pienses que nadie te va a leer.

Ah, y una última cosa: deja de pedirle a papá que te compre aquella cazadora de cuero. Dentro de tres años te parecerá horrible.

Con todo mi cariño,
Marina (la del futuro)`,
    gloss: `
las canas = grey hairs
encerrado/a = shut in
a todo volumen = at full volume
salir bien / mal = to turn out well / badly
comportarse = to behave
acabarse = to end
condenar a cadena perpetua = to sentence to life imprisonment
ni siquiera = not even
amable consigo misma = kind to herself
las exigencias = demands
estupendo/a = great
mientras puedas = while you can
la cazadora de cuero = leather jacket`,
    q: [
      'm|How old is the writer now?|*45|15|35',
      'm|What is her teenage self probably doing at the moment?|*shut in her room listening to loud music|studying maths|riding a bike',
      'm|What would she like to tell her younger self?|*that everything will turn out well|that life is perfect|to study harder',
      'm|How did young Marina react when she failed maths?|*she cried as if she had been given a life sentence|she didn\'t care|she changed school',
      'm|What happened with Javier?|*he didn\'t invite her to his party|he was her boyfriend|he gave her a bike',
      'm|What does she remember about Javier now?|*not even his surname|everything|his phone number',
      'm|What does she want her younger self to do with her grandmother?|*spend more time with her|write to her|visit her abroad',
      'm|What should she not give up?|*the piano|maths|her friends',
      'tf|Le aconseja que deje de escribir.|F',
      'm|What will young Marina think of the leather jacket in three years?|*it\'s horrible|it\'s perfect|it\'s too expensive'
    ]
  },
  listening: {
    title: 'Deseos imposibles',
    intro: 'Three friends, Irene, Hugo and Paula, play a game on a long car journey: "Ojalá…"',
    script: `Irene: Venga, un juego para el viaje. Cada uno dice un deseo imposible. Empiezo yo: ojalá pudiera teletransportarme. ¡Así no tendríamos que estar cinco horas en el coche! | Come on, a game for the journey. Everyone says an impossible wish. I'll start: I wish I could teleport. Then we wouldn't have to spend five hours in the car!
Hugo: ¡Ja! Buena. Pues yo... ojalá hablara todos los idiomas del mundo. Me encantaría que nadie necesitara traductores. | Ha! Good one. Well, I... I wish I spoke every language in the world. I'd love it if nobody needed translators.
Paula: Qué noble, Hugo. Yo soy más egoísta: ojalá no necesitara dormir. ¡Imagínate cuántas series podría ver! | How noble, Hugo. I'm more selfish: I wish I didn't need to sleep. Imagine how many series I could watch!
Irene: ¡Ni que no vieras ya suficientes! | As if you didn't watch enough already!
Paula: Bueno, vale. Otro deseo: me gustaría que mi abuelo estuviera aquí para ver que me caso el mes que viene. | Well, OK. Another wish: I'd like my grandfather to be here to see that I'm getting married next month.
Hugo: Ay, Paula... Seguro que él estaría muy orgulloso. | Oh, Paula... I'm sure he would be very proud.
Paula: Sí. Siempre me decía que no me casara antes de los treinta. Y fíjate: ¡treinta y uno! | Yes. He always told me not to get married before thirty. And look: thirty-one!
Irene: ¡Le hiciste caso! Bueno, mi turno otra vez. Ojalá mi jefe me tratara como si fuera una persona y no una máquina. | You listened to him! Well, my turn again. I wish my boss treated me as if I were a person and not a machine.
Hugo: Eso no es un deseo imposible, Irene. Eso es una razón para cambiar de trabajo. | That's not an impossible wish, Irene. That's a reason to change jobs.
Irene: Ya lo sé... Ojalá tuviera el valor de hacerlo. | I know... I wish I had the courage to do it.
Paula: Lo tendrás. Y si no, nosotros te lo recordaremos. ¡Hugo, te toca! | You will. And if not, we'll remind you. Hugo, your turn!
Hugo: Vale: ojalá hubiera un área de servicio cerca, porque me estoy muriendo de hambre. | OK: I wish there was a service station nearby, because I'm starving.`,
    q: [
      'm|What is Irene\'s first wish?|*to be able to teleport|to speak every language|to never sleep',
      'm|Why does Hugo wish to speak all languages?|*so nobody would need translators|to travel|to impress people',
      'm|What does Paula wish at first?|*not to need sleep|to be rich|to be famous',
      'm|Why would Paula like her grandfather to be there?|*to see her get married next month|for her birthday|to meet her friends',
      'm|What did her grandfather always tell her?|*not to get married before thirty|to study abroad|to learn languages',
      'm|How old is Paula?|*31|30|29',
      'm|What does Irene wish about her boss?|*that he treated her like a person, not a machine|that he gave her a raise|that he retired',
      'm|What does Hugo say about Irene\'s wish?|*it\'s a reason to change jobs|it\'s impossible|it\'s funny',
      'm|What is Irene missing to change jobs?|*the courage|the money|the qualifications',
      'm|What is Hugo\'s last wish?|*a service station nearby because he\'s hungry|to arrive soon|to drive'
    ]
  },
  production: {
    writing: `Write a letter to your 15-year-old self (**200–230 words**), like the reading. Include:
- at least four *ojalá* + imperfect subjunctive (impossible/unlikely wishes)
- at least two *me gustaría que / preferiría que / quisiera que* + imperfect subjunctive
- at least two *como si* + imperfect subjunctive
- at least three sentences in the past with a subjunctive clause (*mis padres querían que…, me molestaba que…*)`,
    words: '200–230',
    model: `Querido Tom de quince años:

Te escribo desde Valencia, donde vivo ahora (sí, en España: ¡quién te lo iba a decir!). Ojalá pudiera viajar en el tiempo y darte un abrazo, porque sé que no estás pasando un buen momento.

Ahora mismo vas por el instituto como si llevaras una mochila llena de piedras. Te preocupas por todo como si cada examen decidiera tu futuro. Ojalá supieras que no es así. Papá y mamá querían que estudiaras Derecho, y a ti te daba miedo decepcionarlos. Al final estudiarás Turismo y serás muy feliz. Ellos lo aceptarán mejor de lo que crees.

Me gustaría que confiaras más en ti mismo. Hablas en clase como si tuvieras miedo de equivocarte, y precisamente equivocarse es lo que te hará aprender. También me encantaría que aprovecharas más el tiempo con el abuelo: ojalá lo hubiera escuchado más, pero eso ya no tiene remedio.

Preferiría que no gastaras todo tu dinero en videojuegos, la verdad. Ojalá empezaras a ahorrar para viajar: no te imaginas cuántos sitios maravillosos te esperan.

Y una última cosa: cuando el profesor de español te pida que leas en voz alta, hazlo sin miedo. Dentro de veinte años, ese idioma será tu vida.

Un abrazo enorme,
Tom (el del futuro)`,
    checklist: ['Imperfect subjunctive formed from the *ellos* indefinido', '*ojalá* + present (possible) vs + imperfect (unlikely/impossible)', '*como si* always + imperfect subjunctive', 'Past main verb → imperfect subjunctive in the clause'],
    speaking: `Play the "Ojalá" game aloud: say ten impossible wishes (*Ojalá pudiera…, Ojalá no tuviera que…*) and five realistic ones (*Ojalá + present*). Then describe three people you know who behave *como si…* (*Mi vecino conduce como si fuera Fernando Alonso…*).`
  }
});
