SP.unit({
  id: 'b2u04',
  title: 'Me pidió que…: Requests in the past',
  time: '14 hours over one week',
  goals: [
    'Apply the **sequence of tenses** (*correlación de tiempos*) in subjunctive clauses',
    'Know when a past main verb can still take the present subjunctive',
    'Choose between present, perfect, imperfect and pluperfect subjunctive',
    'Report past requests, advice and feelings accurately',
    'Talk about rules, upbringing and education in the past'
  ],
  culture: {
    title: 'Education in Spain: then and now',
    text: `Spanish schools have changed enormously in two generations:
- Until the 1970s, many schools were **single-sex** and religious; teachers were addressed as *don* / *doña* and corporal punishment was common.
- With democracy (from 1978), education became compulsory until 14, and since 1990 until **16** (*la ESO*). Then students can do the *Bachillerato* (two years, then university entrance exams) or *Formación Profesional*.
- Many grandparents tell stories like: *Los maestros nos exigían que **memorizáramos** los ríos de España y nos prohibían que **habláramos** en clase.*

> Today's debates: homework (*los deberes*), mobile phones in class, bilingual programmes and the school timetable.`
  },
  vocab: `
# Upbringing & rules
la educación = upbringing; education
educar = to bring up, to educate
criar = to raise (children)
la crianza = upbringing
estricto/a = strict
permisivo/a = permissive, lenient
autoritario/a = authoritarian
exigente = demanding
consentir (e>ie) = to spoil, to allow
mimar = to spoil, to pamper
castigar = to punish
el castigo = punishment
estar castigado/a = to be grounded
la norma = rule
la disciplina = discipline
obedecer = to obey
desobedecer = to disobey
rebelarse = to rebel
rebelde = rebellious
la paga = pocket money
la hora de llegada = curfew
dejar + inf. = to let
obligar a = to force to
exigir = to demand
impedir (e>i) = to prevent
# School
el colegio = (primary) school
el instituto = secondary school
la ESO = compulsory secondary education (Spain)
el bachillerato = upper secondary (A-levels)
el maestro / la maestra = primary teacher
el tutor / la tutora = form tutor
el director / la directora = head teacher
el alumno / la alumna = pupil
la asignatura = subject
la nota = mark, grade
sacar buenas notas = to get good marks
aprobar (o>ue) = to pass
suspender = to fail
repetir curso = to repeat a year
el expediente = academic record
memorizar = to memorise
copiar = to copy, to cheat
el uniforme = uniform
la beca = scholarship
el internado = boarding school
# Feelings in the past
me molestaba que = it bothered me that
me daba miedo que = I was afraid that
me encantaba que = I loved it when
le preocupaba que = he/she was worried that
era normal que = it was normal that
`,
  grammar: [
    {
      title: 'The sequence of tenses: the basic rule',
      explain: `
The tense of the **main verb** determines the tense of the **subjunctive** in the subordinate clause.

## Group 1: main verb in the present, future, perfect or imperative → PRESENT (or perfect) subjunctive
| Main verb | Subjunctive |
|---|---|
| Quiero / Querré / He querido / Quiere… | que **vengas** |
| Dile | que **venga** |

## Group 2: main verb in a past tense (imperfecto, indefinido, pluscuamperfecto) or the conditional → IMPERFECT subjunctive
| Main verb | Subjunctive |
|---|---|
| Quería / Quise / Había querido / Querría | que **vinieras** |

>> Mi madre me pide que la llame. → Mi madre me pidió que la llamara. | My mother asks me to call her. → My mother asked me to call her.
>> Es importante que lo sepas. → Era importante que lo supieras. | It's important that you know. → It was important that you knew.
>> No creo que venga. → No creía que viniera. | I don't think he'll come. → I didn't think he would come.
>> Te lo explico para que lo entiendas. → Te lo expliqué para que lo entendieras. | I'm explaining so you understand. → I explained so you would understand.
>> Me gustaría que vinieras. (conditional → imperfect subj.) | I'd like you to come.

## Anteriority: perfect and pluperfect subjunctive
If the subordinate action happened **before** the main one:
| | Simultaneous / later | Earlier |
|---|---|---|
| Present main verb | *Me alegra que **vengas**.* | *Me alegra que **hayas venido**.* |
| Past main verb | *Me alegró que **vinieras**.* | *Me alegró que **hubieras venido**.* |`,
      ex: [
        'f|Mi madre me pidió que la {llamara/llamase}. (llamar, yo)|',
        'f|Mi madre me pide que la {llame}. (llamar, yo)|',
        'f|Era importante que lo {supieras/supieses}. (saber, tú)|',
        'f|Es importante que lo {sepas}. (saber, tú)|',
        'f|No creía que {viniera/viniese}. (venir, él)|',
        'f|Te lo expliqué para que lo {entendieras/entendieses}. (entender)|',
        'f|Me gustaría que {vinieras/vinieses} a mi cumpleaños. (venir, tú)|',
        'f|El profesor nos ha pedido que {estudiemos} más. (estudiar)|',
        'f|Dile que me {llame} mañana. (llamar)|',
        'f|Nos prohibieron que {usáramos/usásemos} el móvil. (usar)|',
        'f|Me alegró mucho que {hubieras/hubieses} aprobado. (haber, tú: earlier action)|',
        'f|Me alegra que {hayas} aprobado. (haber, tú: earlier action)|',
        'm|"She wanted me to help her."|*Quería que la ayudara.|Quería que la ayude.|Quería que la ayudo.',
        'm|"I would like you to stay."|*Me gustaría que te quedaras.|Me gustaría que te quedes.|Me gustaría que te quedarías.',
        'm|"He has asked us to wait."|*Nos ha pedido que esperemos.|Nos ha pedido que esperáramos ayer.|Nos ha pedido esperamos.',
        'm|"I was surprised that they had left."|*Me sorprendió que se hubieran ido.|Me sorprendió que se han ido.|Me sorprendió que se fueran mañana.',
        't|My parents wanted me to study medicine.|Mis padres querían que estudiara medicina.|Mis padres querían que estudiase medicina.',
        't|He asked me to call him.|Me pidió que lo llamara.|Me pidió que le llamara.|Me pidió que lo llamase.',
        't|It was necessary for us to leave.|Era necesario que nos fuéramos.|Era necesario que saliéramos.|Era necesario que nos fuésemos.',
        'c|El médico me dijo que descanse más.|El médico me dijo que descansara más.|El médico me dijo que descansase más.|El médico me dice que descanse más.',
        'c|Te llamé para que me ayudes.|Te llamé para que me ayudaras.|Te llamé para que me ayudases.|Te llamo para que me ayudes.'
      ]
    },
    {
      title: 'Exceptions and fine points',
      explain: `
## Past main verb + PRESENT subjunctive
When the subordinate action is **still valid now or in the future**, a past main verb can take the **present** subjunctive:
>> Me pidió ayer que lo llame mañana. | He asked me yesterday to call him tomorrow. (the call is still in the future)
>> El médico me dijo que haga ejercicio todos los días. | The doctor told me to exercise every day. (advice still valid)
>> Te dije que no vuelvas a llegar tarde. | I told you not to be late again. (the rule is still in force)
> The imperfect subjunctive (*que lo llamara*) is always correct; the present is a natural option when the effect continues.

## Present main verb + IMPERFECT subjunctive
When you comment **now** on something **in the past**:
>> No creo que lo hiciera a propósito. | I don't think he did it on purpose.
>> Es posible que estuviera enfermo ayer. | It's possible he was ill yesterday.
>> Me alegra que te gustara la fiesta. | I'm glad you liked the party.

## Summary table
| Main verb | Subordinate action: simultaneous/later | earlier |
|---|---|---|
| present / future / imperative | present subj. (*venga*) | perfect subj. (*haya venido*) or imperf. subj. (*viniera*) |
| past / conditional | imperfect subj. (*viniera*) [present subj. if still valid] | pluperfect subj. (*hubiera venido*) |`,
      ex: [
        'm|"He asked me yesterday to call him tomorrow." (still valid)|*Me pidió que lo llame mañana.|Me pide que lo llamara mañana.|Me pidió que lo llamaré mañana.',
        'm|"I don\'t think he did it on purpose."|*No creo que lo hiciera a propósito.|No creo que lo hace a propósito.|No creí que lo haga a propósito.',
        'm|"I\'m glad you liked the film." (you saw it yesterday)|*Me alegra que te gustara la película.|Me alegra que te gustaría la película.|Me alegró que te guste la película.',
        'm|"It\'s possible that she was ill yesterday."|*Es posible que estuviera enferma ayer.|Es posible que estará enferma ayer.|Era posible que esté enferma ayer.',
        'm|"The doctor told me (as a general rule) to drink more water."|*El médico me dijo que beba / bebiera más agua.|El médico me dijo que bebo más agua.|El médico me dijo que beberé más agua.',
        'f|No creo que lo {hiciera/hiciese} a propósito. (hacer: past action)|',
        'f|Es posible que ayer {estuviera/estuviese} cansado. (estar)|',
        'f|Me alegra que te {gustara/gustase} el regalo. (gustar: past)|',
        'f|Me dijo que no le {hubieras/hubieses} contado nada. (haber: earlier past)|',
        'f|Siento que no {pudieras/pudieses} venir ayer. (poder, tú)|',
        't|I don\'t think she knew.|No creo que lo supiera.|No creo que lo supiese.|No creo que ella lo supiera.',
        't|I\'m sorry you couldn\'t come yesterday. (tú)|Siento que no pudieras venir ayer.|Siento que no pudieses venir ayer.|Siento que ayer no pudieras venir.',
        't|It\'s strange that he didn\'t call.|Es raro que no llamara.|Es raro que no haya llamado.|Es raro que no llamase.',
        'c|Ayer mi jefe me pidió que le envío el informe.|Ayer mi jefe me pidió que le enviara el informe.|Ayer mi jefe me pidió que le enviase el informe.|Ayer mi jefe me pidió que le envíe el informe.'
      ]
    },
    {
      title: 'Talking about upbringing: rules and memories',
      explain: `
## Rules in the past
| | |
|---|---|
| Mis padres **no me dejaban que** + imperf. subj. / **no me dejaban** + inf. | *No me dejaban que **saliera** / No me dejaban **salir** entre semana.* |
| **Me obligaban a** + inf. | *Me obligaban a **comer** verdura.* |
| **Me exigían que** + imperf. subj. | *Me exigían que **sacara** buenas notas.* |
| **Me prohibían que** + imperf. subj. | *Me prohibían que **viera** la tele de noche.* |
| **Tenía que** + inf. | *Tenía que **estar** en casa a las diez.* |
| **Estaba prohibido** + inf. | *En el colegio estaba prohibido **hablar** en los pasillos.* |

## Feelings about the past
| | |
|---|---|
| Me molestaba / me daba rabia que + imperf. subj. | *Me daba rabia que mi hermano **tuviera** más libertad.* |
| Me encantaba que + imperf. subj. | *Me encantaba que mi abuela me **contara** cuentos.* |
| Me parecía injusto que + imperf. subj. | *Me parecía injusto que no me **dejaran** ir.* |
| Era normal que + imperf. subj. | *Era normal que los niños **jugaran** en la calle.* |

## Comparing generations
>> Mis abuelos no podían ni imaginar que algún día hubiera teléfonos móviles. | My grandparents couldn't even imagine that one day there would be mobile phones.
>> Antes era impensable que una mujer fuera directora. | It used to be unthinkable for a woman to be a director.
>> Hoy los padres dejan que sus hijos opinen más. | Today parents let their children express their opinions more.`,
      ex: [
        'f|Mis padres no me dejaban que {saliera/saliese} entre semana. (salir, yo)|',
        'f|Mis padres no me dejaban {salir} entre semana.|(go out)',
        'f|Me obligaban {a} comer verdura.|',
        'f|Mi padre me exigía que {sacara/sacase} buenas notas. (sacar)|',
        'f|Me daba rabia que mi hermano {tuviera/tuviese} más libertad. (tener)|',
        'f|Me encantaba que mi abuela me {contara/contase} cuentos. (contar)|',
        'f|Era impensable que una mujer {fuera/fuese} presidenta. (ser)|',
        'f|En mi colegio estaba prohibido {llevar} pantalones cortos.|(wear)',
        'm|"They didn\'t let me go out."|*No me dejaban salir.|No me dejaban que salgo.|No me dejaban a salir.',
        'm|"They forced me to study."|*Me obligaban a estudiar.|Me obligaban que estudio.|Me obligaban estudiar.',
        'm|"It seemed unfair to me that they punished me."|*Me parecía injusto que me castigaran.|Me parecía injusto que me castigan.|Me parecía injusto que me castiguen ayer.',
        'm|"I loved it when my father sang."|*Me encantaba que mi padre cantara.|Me encantaba que mi padre canta.|Me encantaba que mi padre cantaría.',
        't|My parents didn\'t let me watch TV.|Mis padres no me dejaban ver la tele.|Mis padres no me dejaban que viera la tele.|Mis padres no me dejaban ver la televisión.',
        't|They demanded that we wear a uniform.|Nos exigían que lleváramos uniforme.|Nos exigían que llevásemos uniforme.|Nos exigían llevar uniforme.',
        't|It bothered me that my sister had more freedom.|Me molestaba que mi hermana tuviera más libertad.|Me molestaba que mi hermana tuviese más libertad.',
        'c|Mi madre me obligaba que hiciera la cama.|Mi madre me obligaba a hacer la cama.|Mi madre me exigía que hiciera la cama.'
      ]
    }
  ],
  reading: {
    title: 'Tres generaciones en el colegio',
    intro: 'A newspaper interviewed a grandmother, a mother and a daughter from the same family about their school days.',
    text: `CARMEN, 81 años: "Fui a un colegio de monjas en Burgos, solo para niñas. Las monjas nos exigían que estuviéramos en silencio todo el día y nos obligaban a memorizar el catecismo. Si alguna hablaba en clase, la castigaban de rodillas en un rincón. Mis padres no querían que estudiara más allá de los catorce años: para una chica, decían, era más importante que aprendiera a coser y a cocinar. Me dio mucha pena que no me dejaran ser maestra, que era mi sueño."

ISABEL, 54 años: "Yo empecé el colegio en los años setenta, justo cuando todo estaba cambiando. Al principio todavía había profesores que nos pegaban con la regla, pero cuando llegó la democracia los colegios se volvieron mixtos y las cosas mejoraron mucho. Mi madre insistió en que yo fuera a la universidad, porque no quería que me pasara lo mismo que a ella. Recuerdo que me molestaba que mis hermanos pudieran volver más tarde a casa que yo. Me parecía muy injusto que hubiera reglas diferentes para chicos y chicas."

LUCÍA, 17 años: "Mis profesores nos piden que trabajemos en equipo y que opinemos en clase. Es verdad que tenemos muchos deberes, pero nadie nos obliga a memorizar listas de ríos. Lo que más me sorprende es que mi abuela no pudiera estudiar. Ella siempre me dice que aproveche las oportunidades que ella no tuvo. Por eso, cuando termine el bachillerato, quiero estudiar Magisterio: seré la maestra que mi abuela quiso ser."`,
    gloss: `
el colegio de monjas = convent school
la monja = nun
el catecismo = catechism
de rodillas = on one's knees
el rincón = corner
más allá de = beyond
coser = to sew
pegar = to hit
la regla = ruler
volverse mixto = to become mixed (co-educational)
insistir en que = to insist that
Magisterio = teacher training degree`,
    q: [
      'm|What kind of school did Carmen go to?|*a convent school for girls only|a mixed state school|a boarding school abroad',
      'm|What did the nuns demand?|*silence all day|good marks in maths|sports',
      'm|How were girls punished for talking?|*they had to kneel in a corner|they were sent home|they had extra homework',
      'm|Why didn\'t Carmen\'s parents want her to study after 14?|*they thought sewing and cooking were more important for a girl|they had no money|there was no school',
      'm|What was Carmen\'s dream?|*to be a teacher|to be a nun|to be a doctor',
      'm|What changed when democracy arrived, according to Isabel?|*schools became mixed and things improved|schools became stricter|schools closed',
      'm|What did Isabel\'s mother insist on?|*that Isabel go to university|that Isabel learn to sew|that Isabel be home early',
      'm|What did Isabel find unfair?|*different rules for boys and girls|too much homework|the uniform',
      'm|What do Lucía\'s teachers ask them to do?|*work in teams and give opinions|memorise rivers|be silent',
      'tf|Lucía quiere ser maestra.|T'
    ]
  },
  listening: {
    title: 'Las instrucciones del jefe',
    intro: 'Laura returns from a week\'s holiday. Her colleague Iván tells her what their boss asked while she was away.',
    script: `Laura: ¡Hola, Iván! ¿Qué tal la semana? ¿Ha pasado algo mientras estaba de vacaciones? | Hi Iván! How was the week? Has anything happened while I was on holiday?
Iván: Uf, muchas cosas. El jefe estuvo de un humor horrible. El lunes nos pidió que preparáramos una presentación para unos clientes japoneses. | Phew, lots of things. The boss was in a horrible mood. On Monday he asked us to prepare a presentation for some Japanese clients.
Laura: ¿Para cuándo? | For when?
Iván: Para el miércoles. Quería que estuviera lista en dos días, ¡imagínate! Y además insistió en que la hiciéramos en inglés. | For Wednesday. He wanted it ready in two days, imagine! And he also insisted we did it in English.
Laura: ¿Y salió bien? | And did it go well?
Iván: Bastante bien. A los clientes les gustó, aunque me sorprendió que no hicieran ninguna pregunta. | Quite well. The clients liked it, although I was surprised they didn't ask any questions.
Laura: ¿Y conmigo? ¿Dijo algo de mí? | And about me? Did he say anything about me?
Iván: Sí. Me dijo que te diga que vayas a su despacho en cuanto llegues. Quiere que le expliques el informe de marzo. | Yes. He told me to tell you to go to his office as soon as you arrive. He wants you to explain the March report to him.
Laura: ¡Ay, no! ¿Está enfadado? | Oh no! Is he angry?
Iván: No creo que esté enfadado contigo. Le molestó que el informe tuviera algunos errores, pero creo que fue culpa del departamento de contabilidad. | I don't think he's angry with you. It bothered him that the report had some errors, but I think it was the accounts department's fault.
Laura: Menos mal. ¿Algo más? | Thank goodness. Anything else?
Iván: Ah, sí: el viernes nos prohibió que comiéramos en la oficina. Dice que huele a comida en las reuniones. | Oh, yes: on Friday he banned us from eating in the office. He says the meetings smell of food.
Laura: ¡No me digas! ¿Y dónde vamos a comer? | No way! So where are we going to eat?
Iván: En la cocina del tercer piso, como si fuéramos niños en el colegio. | In the third-floor kitchen, as if we were children at school.`,
    q: [
      'm|What did the boss ask for on Monday?|*a presentation for Japanese clients|a report|a meeting',
      'm|When did the presentation have to be ready?|*Wednesday|Friday|Monday',
      'm|What language did the boss insist on?|*English|Japanese|Spanish',
      'm|What surprised Iván about the clients?|*they didn\'t ask any questions|they didn\'t like it|they were late',
      'm|What does the boss want Laura to do?|*go to his office as soon as she arrives|call him|send him an email',
      'm|What does the boss want her to explain?|*the March report|the presentation|her holiday',
      'm|Whose fault were the errors, according to Iván?|*the accounts department|Laura|the boss',
      'm|What did the boss ban on Friday?|*eating in the office|using phones|working from home',
      'm|Why?|*the meetings smell of food|it\'s dirty|there were complaints from clients',
      'tf|Iván cree que el jefe está muy enfadado con Laura.|F'
    ]
  },
  production: {
    writing: `Write about the rules and expectations of your childhood (**220–250 words**). Compare them with today. Include:
- at least six subjunctive clauses with a **past** main verb (*mis padres querían que…, me prohibían que…, me molestaba que…*)
- at least two with *dejar / obligar a* + infinitive
- one comment from the present on a past situation (*no creo que mis padres fueran…*)
- one past main verb + present subjunctive for something still valid (*mi madre siempre me dijo que sea…*)
- a comparison with today (*hoy los padres permiten que…*)`,
    words: '220–250',
    model: `Crecí en un pueblo pequeño de Gales en los años noventa. Mis padres no eran especialmente estrictos, pero tenían algunas normas que entonces me parecían terribles.

Por ejemplo, no me dejaban ver la televisión entre semana y me obligaban a leer media hora antes de dormir. Mi madre quería que ayudara en casa: tenía que poner la mesa y sacar al perro todos los días. Además, mi padre me exigía que estuviera en casa antes de las nueve, incluso en verano, cuando todavía era de día. Me daba mucha rabia que mis amigos pudieran quedarse en la calle hasta las once.

En el colegio las reglas eran más duras. Los profesores nos prohibían que habláramos durante las comidas y era obligatorio llevar corbata, ¡incluso las niñas! Me parecía absurdo que tuviéramos que vestirnos como banqueros a los ocho años.

Hoy, sin embargo, no creo que mis padres fueran injustos. Al contrario: gracias a sus normas aprendí a organizarme y descubrí el placer de leer. Mi madre siempre me dijo que sea amable con todo el mundo, y es un consejo que sigo intentando cumplir.

Ahora veo que los padres de mis amigos permiten que sus hijos tengan móvil a los diez años y que decidan muchas cosas solos. No sé qué es mejor. Quizá lo importante no es que haya más o menos normas, sino que los niños entiendan por qué existen.`,
    checklist: ['Past main verb → imperfect subjunctive', '*dejar / obligar a* + infinitive', 'Present main verb + imperfect subjunctive for past events (*no creo que fueran*)', 'Correct sequence in *para que, antes de que* clauses'],
    speaking: `Interview an older relative (or imagine it) about their school days, then retell their answers aloud using reported speech in the past: *Me contó que los profesores les exigían que… Le molestaba que…* Then describe three rules you had as a teenager and say whether you would impose them on your own children.`
  }
});
