SP.unit({
  id: 'b2u03',
  title: 'Si lo hubiera sabido: Regrets',
  time: '14–16 hours over one week',
  goals: [
    'Form the **pluperfect subjunctive** (*hubiera hecho*) and the **conditional perfect** (*habría hecho*)',
    'Make **unreal conditions about the past** (type 3): *Si hubiera estudiado, habría aprobado*',
    'Make **mixed conditionals**: *Si hubiera estudiado medicina, ahora sería médico*',
    'Express regrets and reproaches: *ojalá hubiera…, debería haber…, tendrías que haber…*',
    'Talk about turning points in history and in your life'
  ],
  culture: {
    title: '«¿Y si…?» History\'s turning points',
    text: `Historians love counterfactuals (*historia contrafactual*), and so do Spanish speakers in bars:
- *¿Qué habría pasado si los Reyes Católicos no **hubieran financiado** a Colón en 1492?*
- *¿Cómo sería hoy Latinoamérica si los aztecas **hubieran derrotado** a Hernán Cortés?*
- *¿Qué habría pasado si el golpe de Estado del 23-F (1981) **hubiera triunfado**?* On 23 February 1981, armed civil guards stormed the Spanish Parliament; the attempted coup failed after King Juan Carlos I appeared on television in defence of the Constitution.

> These questions are perfect practice for the pluperfect subjunctive and the conditional perfect, the most "advanced" verb combination in this course.`
  },
  vocab: `
# Regret & reproach
arrepentirse de (e>ie) = to regret
el arrepentimiento = regret
lamentar = to regret, to be sorry
lamentarse de = to lament, to complain about
la culpa = guilt, fault
echar la culpa a = to blame
culpar = to blame
reprochar = to reproach
el reproche = reproach
la oportunidad perdida = missed opportunity
dejar pasar = to let pass, to miss
desaprovechar = to waste (an opportunity)
el error = mistake
equivocarse = to make a mistake
meter la pata = to put one's foot in it
haber metido la pata = to have messed up
tener remedio = to be fixable
no tiene remedio = it can't be helped
lo hecho, hecho está = what's done is done
a lo hecho, pecho = face the consequences
llorar sobre la leche derramada = to cry over spilt milk
# Decisions
la encrucijada = crossroads
el punto de inflexión = turning point
el destino = destiny, fate
la casualidad = chance, coincidence
el azar = chance
cambiar el rumbo = to change course
tomar otro camino = to take another path
elegir (e>i) = to choose
la elección = choice; election
rechazar = to reject, to turn down
aceptar = to accept
dudar = to hesitate, to doubt
atreverse a = to dare to
# History
la historia = history; story
el acontecimiento = event
la batalla = battle
derrotar = to defeat
la derrota = defeat
vencer = to win, to defeat
la victoria = victory
el golpe de Estado = coup d'état
la conquista = conquest
el descubrimiento = discovery
la revolución = revolution
el imperio = empire
el rey / la reina = king / queen
financiar = to finance
triunfar = to succeed, to triumph
fracasar = to fail
el fracaso = failure
`,
  grammar: [
    {
      title: 'Pluperfect subjunctive and conditional perfect: form',
      explain: `
## Pluperfect subjunctive (pluscuamperfecto de subjuntivo)
**hubiera / hubiese** + participle
| | haber | participle |
|---|---|---|
| yo | **hubiera** (hubiese) | estudiado |
| tú | **hubieras** (hubieses) | llegado |
| él / usted | **hubiera** (hubiese) | hecho |
| nosotros | **hubiéramos** (hubiésemos) | visto |
| vosotros | **hubierais** (hubieseis) | dicho |
| ellos / ustedes | **hubieran** (hubiesen) | vuelto |

## Conditional perfect (condicional compuesto)
**habría** + participle
| | haber | participle |
|---|---|---|
| yo | **habría** | estudiado |
| tú | **habrías** | llegado |
| él / usted | **habría** | hecho |
| nosotros | **habríamos** | visto |
| vosotros | **habríais** | dicho |
| ellos / ustedes | **habrían** | vuelto |

>> Si hubiera estudiado, habría aprobado. | If I had studied, I would have passed.
>> Ojalá te hubiera conocido antes. | I wish I had met you earlier.
>> Yo no lo habría hecho. | I wouldn't have done it.

## Hubiera instead of habría
In the **main clause**, *hubiera* + participle is also correct and very common, especially in speech:
>> Si lo hubiera sabido, **habría** venido = Si lo hubiera sabido, **hubiera** venido. | If I'd known, I'd have come.
!> But in the **si-clause** you can **never** use *habría*: ~~Si lo habría sabido~~ ✗.`,
      ex: [
        'f|Si {hubiera/hubiese} estudiado más, habría aprobado. (haber, yo)|',
        'f|Si hubieras llegado antes, {habrías} visto a Pedro. (haber, tú)|',
        'f|Ojalá {hubiéramos/hubiésemos} comprado las entradas antes. (haber, nosotros)|',
        'f|Si me lo hubieras dicho, te {habría/hubiera} ayudado. (haber, yo)|',
        'f|Si hubiera {sabido} la verdad, no habría venido. (saber)|',
        'f|Yo no lo habría {hecho} así. (hacer)|',
        'f|Si hubiéramos {salido} antes, no habríamos perdido el tren. (salir)|',
        'f|Ellos {habrían} venido si los hubieras invitado. (haber)|',
        'f|Si no hubiera {llovido}, habríamos ido a la playa. (llover)|',
        'f|Ojalá no le hubiera {dicho} nada. (decir)|',
        'm|"If I had known…"|*Si lo hubiera sabido…|Si lo habría sabido…|Si lo había sabido…',
        'm|"I would have called you." (two correct forms: choose one)|*Te habría llamado.|Te hubiera llamar.|Te habré llamado.',
        'm|"I wish I had gone."|*Ojalá hubiera ido.|Ojalá habría ido.|Ojalá había ido.',
        'm|Which form is NEVER possible after conditional "si"?|*habría + participle|hubiera + participle|hubiese + participle',
        't|If I had studied, I would have passed.|Si hubiera estudiado, habría aprobado.|Si hubiese estudiado, habría aprobado.|Si hubiera estudiado, hubiera aprobado.',
        't|I wish I had known. (ojalá)|Ojalá lo hubiera sabido.|Ojalá lo hubiese sabido.',
        't|We would have won.|Habríamos ganado.|Hubiéramos ganado.',
        'c|Si habría tenido tiempo, te habría llamado.|Si hubiera tenido tiempo, te habría llamado.|Si hubiese tenido tiempo, te habría llamado.',
        'c|Si me hubieras avisado, iría contigo ayer.|Si me hubieras avisado, habría ido contigo ayer.|Si me hubieras avisado, hubiera ido contigo ayer.'
      ]
    },
    {
      title: 'Past unreal conditions and mixed conditionals',
      explain: `
## Overview of conditional sentences
| Type | Si-clause | Main clause | Meaning |
|---|---|---|---|
| 1 Real | **present indicative** | present / future / imperative | *Si **estudias**, **aprobarás**.* |
| 2 Unreal present | **imperfect subjunctive** | **conditional** | *Si **estudiaras**, **aprobarías**.* |
| 3 Unreal past | **pluperfect subjunctive** | **conditional perfect** | *Si **hubieras estudiado**, **habrías aprobado**.* |

>> Si hubiéramos salido antes, no habríamos perdido el avión. | If we had left earlier, we wouldn't have missed the plane.
>> Si no me hubieras ayudado, nunca lo habría conseguido. | If you hadn't helped me, I'd never have managed it.

## Mixed conditionals: past condition → present result
| Si + **pluperfect subj.** (past) | **conditional** (present) |
|---|---|
| Si **hubiera estudiado** medicina, | ahora **sería** médica. |
| Si no **hubiera conocido** a Ana, | ahora no **viviría** en Chile. |
| Si **hubieras dormido** más, | no **estarías** tan cansado. |

## Present condition → past result
| Si + **imperfect subj.** (permanent) | **conditional perfect** (past) |
|---|---|
| Si **fuera** más valiente, | le **habría dicho** la verdad. |
| Si **hablara** chino, | **habría conseguido** ese trabajo. |

## De + perfect infinitive
>> De haberlo sabido, no habría venido. | Had I known, I wouldn't have come.`,
      ex: [
        'f|Si {hubiera/hubiese} salido antes, no habría perdido el tren. (salir, yo)|',
        'f|Si me hubieras llamado, {habría/hubiera} ido a buscarte. (ir, yo)|',
        'f|Si no {hubiéramos/hubiésemos} discutido, todavía seríamos amigos. (discutir)|',
        'f|Si hubiera estudiado medicina, ahora {sería} médico. (ser)|',
        'f|Si hubieras dormido más, ahora no {estarías} tan cansado. (estar)|',
        'f|Si {fuera/fuese} más valiente, le habría dicho la verdad. (ser, yo)|',
        'f|De {haberlo} sabido, no habría venido.|',
        'f|Si no hubiera conocido a Pablo, ahora no {viviría} en Perú. (vivir)|',
        'm|Type 3: "If you had asked me, I would have helped you."|*Si me lo hubieras pedido, te habría ayudado.|Si me lo pedías, te habría ayudado.|Si me lo habrías pedido, te hubiera ayudado.',
        'm|Mixed: "If I had saved, now I would have a house."|*Si hubiera ahorrado, ahora tendría una casa.|Si ahorrara, ahora habría tenido una casa.|Si habría ahorrado, ahora tendría una casa.',
        'm|Mixed: "If I spoke English, I would have got the job."|*Si hablara inglés, habría conseguido el trabajo.|Si hablaría inglés, habría conseguido el trabajo.|Si hablé inglés, conseguiría el trabajo.',
        'm|"Had I known…" (de + inf.)|*De haberlo sabido…|De haberlo sabiendo…|De lo hubiera sabido…',
        't|If we had left earlier, we would have arrived on time.|Si hubiéramos salido antes, habríamos llegado a tiempo.|Si hubiésemos salido antes, habríamos llegado a tiempo.|Si hubiéramos salido antes, hubiéramos llegado a tiempo.',
        't|If I had studied law, now I would be a lawyer.|Si hubiera estudiado Derecho, ahora sería abogado.|Si hubiera estudiado Derecho, ahora sería abogada.|Si hubiese estudiado Derecho, ahora sería abogado.',
        't|If you hadn\'t helped me, I wouldn\'t have finished. (tú)|Si no me hubieras ayudado, no habría terminado.|Si no me hubieses ayudado, no habría terminado.|Si no me hubieras ayudado, no hubiera terminado.',
        'c|Si hubiera sabido que venías, preparo una cena.|Si hubiera sabido que venías, habría preparado una cena.|Si hubiera sabido que venías, hubiera preparado una cena.'
      ]
    },
    {
      title: 'Regrets and reproaches',
      explain: `
## Regretting your own actions
| | |
|---|---|
| **Ojalá** + pluperfect subj. | *Ojalá **hubiera estudiado** más.* — I wish I had studied more. |
| **Me arrepiento de** + perfect infinitive / noun | *Me arrepiento de **no haber viajado** más.* — I regret not having travelled more. |
| **Debería haber** + participle | ***Debería haber** aceptado.* — I should have accepted. |
| **Tendría que haber** + participle | ***Tendría que haber** llamado.* — I should have called. |
| **Lamento** + inf. / **que** + subj. | *Lamento **no haber podido** ir.* |
| **¡Quién** + pluperfect subj.**!** | *¡Quién **lo hubiera dicho**!* — Who would have thought it! |

## Reproaching others
>> Deberías haberme avisado. | You should have warned me.
>> Tendrías que haber llegado antes. | You should have arrived earlier.
>> Podrías haberme llamado. | You could have called me.
>> ¡Haberlo dicho antes! | You should have said so before! (colloquial: *haber* + participle)
>> ¡Haberte levantado antes! | You should have got up earlier, then!
>> Si me hubieras escuchado… | If you had listened to me…

## Accepting what happened
>> Lo hecho, hecho está. | What's done is done.
>> Ya no tiene remedio. | It can't be helped now.
>> No sirve de nada llorar sobre la leche derramada. | It's no use crying over spilt milk.
>> Si no hubiera pasado, no habría aprendido. | If it hadn't happened, I wouldn't have learnt.`,
      ex: [
        'f|Ojalá {hubiera/hubiese} aprendido a tocar un instrumento. (haber, yo)|',
        'f|Me arrepiento de no {haber} viajado más.|',
        'f|Debería {haber} aceptado aquel trabajo.|',
        'f|Tendrías que haber {llamado} antes. (llamar)|',
        'f|Podrías {haberme} avisado. (haber + me)|',
        'f|¡{Haberlo} dicho antes! (reproach)|',
        'f|Lo {hecho}, hecho está.|(What’s done is done)',
        'f|Ya no tiene {remedio}.|(it can\'t be helped)',
        'm|"I should have accepted."|*Debería haber aceptado.|Debería aceptado.|Debía de haber aceptar.',
        'm|"You could have called me." (tú)|*Podrías haberme llamado.|Podrías me haber llamado.|Pudieras haberme llamado.',
        'm|"I regret not having studied more."|*Me arrepiento de no haber estudiado más.|Me arrepiento de que no estudié más.|Me arrepiento no estudiar más.',
        'm|"Who would have thought it!"|*¡Quién lo hubiera dicho!|¡Quién lo habría dicho que!|¡Quién lo diría hubiera!',
        'm|"What\'s done is done."|*Lo hecho, hecho está.|Lo hecho, está hacer.|Hecho está, lo hacer.',
        't|I wish I had listened to you. (tú)|Ojalá te hubiera escuchado.|Ojalá te hubiese escuchado.',
        't|You should have told me. (tú)|Deberías habérmelo dicho.|Tendrías que habérmelo dicho.|Me lo tendrías que haber dicho.|Me lo deberías haber dicho.',
        't|I should have called.|Debería haber llamado.|Tendría que haber llamado.',
        'c|Ojalá no habría dicho eso.|Ojalá no hubiera dicho eso.|Ojalá no hubiese dicho eso.'
      ]
    }
  ],
  reading: {
    title: 'El "efecto mariposa" de mi vida',
    intro: 'A reader of a psychology magazine tells how a small decision changed his life.',
    text: `Dicen que el aleteo de una mariposa en Brasil puede provocar un huracán en Texas. En mi caso, todo empezó con un autobús que no cogí.

Era septiembre de 2009. Yo tenía veintitrés años, acababa de terminar Económicas en Valladolid y tenía una entrevista de trabajo en un banco de Madrid. Me levanté tarde, salí corriendo y vi cómo el autobús se iba delante de mis narices. El siguiente salía tres horas después. Llamé al banco para disculparme, pero me dijeron que ya no podían esperarme.

Esa tarde, enfadado conmigo mismo, entré en un bar a ahogar las penas. En la barra había un señor mayor leyendo un periódico en inglés. Empezamos a hablar y resultó que era el dueño de una pequeña empresa de exportación de vino que buscaba a alguien que hablara idiomas. Yo había vivido un año en Irlanda, así que me hizo una entrevista allí mismo, entre cañas y tapas. Una semana después, empecé a trabajar con él.

Hoy dirijo esa empresa y vendo vino de Ribera del Duero en veinte países. Me he casado con su sobrina, a quien conocí en la fiesta de Navidad de la empresa, y tenemos dos hijos.

A menudo me pregunto qué habría pasado si hubiera cogido aquel autobús. Probablemente habría conseguido el puesto en el banco, me habría ido a vivir a Madrid y ahora sería un ejecutivo con traje y corbata, quizá más rico, pero seguramente no tan feliz. No habría conocido a mi mujer y mis hijos no existirían.

¿Me arrepiento de haberme quedado dormido aquel día? En absoluto. Si alguien me hubiera dicho entonces que perder un autobús sería lo mejor que me iba a pasar, no lo habría creído. Desde entonces, cada vez que algo sale mal, pienso: "¿Y si esto es otro autobús perdido?".`,
    gloss: `
el aleteo = flapping of wings
la mariposa = butterfly
Económicas = Economics (degree)
delante de mis narices = right under my nose
disculparse = to apologise
ahogar las penas = to drown one's sorrows
la barra = bar counter
la exportación = export
la caña = small glass of beer
dirigir = to run, to manage
la sobrina = niece
el ejecutivo = executive
quedarse dormido = to oversleep, to fall asleep
salir mal = to go wrong`,
    q: [
      'm|When did the story take place?|*September 2009|September 2019|2023',
      'm|What had the writer just finished?|*a degree in Economics in Valladolid|his military service|a job in Ireland',
      'm|Why did he miss the interview?|*he overslept and missed the bus|the bus broke down|he forgot',
      'm|Who did he meet in the bar?|*the owner of a small wine export company|a bank manager|his future wife',
      'm|Why was the man interested in him?|*he needed someone who spoke languages|he knew his family|he needed an economist',
      'm|Where had the writer lived for a year?|*Ireland|England|Madrid',
      'm|What is his situation today?|*he runs the company and has a family|he works in a bank in Madrid|he is unemployed',
      'm|Who is his wife?|*the owner\'s niece|a colleague from the bank|the woman from the bar',
      'm|What would probably have happened if he had caught the bus?|*he would have got the bank job and moved to Madrid|he would have failed the interview|nothing different',
      'tf|Se arrepiente mucho de haber perdido el autobús.|F'
    ]
  },
  listening: {
    title: '¡Haberlo pensado antes!',
    intro: 'Elena and her brother Rubén argue after a disastrous family barbecue.',
    script: `Elena: Bueno, Rubén, ¿estás contento? La barbacoa ha sido un desastre total. | Well, Rubén, are you happy? The barbecue was a total disaster.
Rubén: ¿Yo? ¿Por qué me echas la culpa a mí? | Me? Why are you blaming me?
Elena: Porque te dije que miraras el tiempo. Si lo hubieras mirado, habrías visto que iba a llover. | Because I told you to check the weather. If you had checked it, you would have seen it was going to rain.
Rubén: ¡Pero si por la mañana hacía un sol increíble! | But in the morning the sun was shining!
Elena: Y otra cosa: deberías haber comprado más carne. Si hubieras traído lo que te pedí, no se habría acabado en media hora. | And another thing: you should have bought more meat. If you'd brought what I asked for, it wouldn't have run out in half an hour.
Rubén: Vale, en eso tienes razón. Tendría que haber hecho caso a tu lista. Pero tú podrías haberme avisado de que venían los primos de Zaragoza. | OK, you're right about that. I should have followed your list. But you could have warned me that the cousins from Zaragoza were coming.
Elena: ¡Te lo dije el martes! | I told you on Tuesday!
Rubén: Pues no me acuerdo. Si me lo hubieras escrito, no se me habría olvidado. | Well, I don't remember. If you'd written it down for me, I wouldn't have forgotten.
Elena: ¡Haberlo apuntado tú! Ya eres mayorcito. | You should have written it down yourself! You're a big boy now.
Rubén: Bueno, mira, lo hecho, hecho está. Además, al final no estuvo tan mal: cuando empezó a llover, nos metimos todos en el salón y la abuela contó historias de cuando era joven. | Well, look, what's done is done. Besides, in the end it wasn't so bad: when it started raining, we all went into the living room and Grandma told stories from when she was young.
Elena: Es verdad. Si no hubiera llovido, no habríamos escuchado la historia de cómo conoció al abuelo. | That's true. If it hadn't rained, we wouldn't have heard the story of how she met Grandpa.
Rubén: ¿Ves? No hay mal que por bien no venga. | See? Every cloud has a silver lining.
Elena: Vale, vale. Pero la próxima vez, la carne la compro yo. | OK, OK. But next time, I'm buying the meat.`,
    q: [
      'm|What went wrong at the barbecue?|*it rained and the meat ran out|the barbecue broke|nobody came',
      'm|What had Elena asked Rubén to do?|*check the weather and buy meat|bring chairs|invite the cousins',
      'm|What was the weather like in the morning?|*very sunny|rainy|cloudy',
      'm|How long did the meat last?|*half an hour|an hour|all afternoon',
      'm|What does Rubén reproach Elena for?|*not warning him that the cousins were coming|buying too little|choosing the wrong day',
      'm|When does Elena say she told him?|*on Tuesday|that morning|last week',
      'm|What does "¡Haberlo apuntado tú!" mean?|*You should have written it down yourself!|I wrote it down!|Write it down now!',
      'm|What good thing happened because of the rain?|*Grandma told stories about her youth|they went to a restaurant|they watched a film',
      'm|"No hay mal que por bien no venga" means…|*every cloud has a silver lining|bad things always happen|it\'s all your fault',
      'tf|La próxima vez, Rubén comprará la carne.|F'
    ]
  },
  production: {
    writing: `Write about a turning point (**220–250 words**): **A.** a small decision or event that changed your life (like the reading), or **B.** a historical event: *¿Qué habría pasado si…?* Include:
- at least four type-3 conditionals and two mixed conditionals
- at least three expressions of regret or reproach (*ojalá hubiera…, debería haber…, me arrepiento de no haber…*)
- one *de* + perfect infinitive
- a conclusion with an expression such as *lo hecho, hecho está* or *no hay mal que por bien no venga*`,
    words: '220–250',
    model: `Hace doce años, cuando tenía dieciocho, tuve que elegir entre dos universidades: una en mi ciudad, Leeds, y otra en Granada, con un programa de intercambio. Mis padres preferían que me quedara en casa, y yo tenía mucho miedo de irme solo. Al final, casi en el último momento, elegí Granada.

Si me hubiera quedado en Leeds, seguramente habría estudiado lo mismo y habría encontrado un trabajo parecido. Pero no habría aprendido español, y si no hubiera aprendido español, ahora no trabajaría como traductor. Tampoco habría conocido a Lucía, mi pareja, que era mi vecina en el Albaicín. Si no la hubiera conocido, hoy no viviría en España.

Claro que también cometí errores. Ojalá hubiera estudiado más durante el primer año: suspendí tres asignaturas porque salía todas las noches. Debería haber escuchado a mi profesora de gramática, que me decía que repasara cada día. Y me arrepiento de no haber llamado más a mis abuelos; mi abuelo murió ese invierno y yo no estaba allí.

De haber sabido lo difícil que sería el principio, quizá no me habría atrevido a irme. Menos mal que no lo sabía.

Hoy, cuando pienso en aquella decisión, siento sobre todo gratitud. Si mis padres me hubieran convencido, mi vida sería mucho más tranquila, pero también mucho más pequeña. Al final, lo hecho, hecho está, y estoy muy contento de haberme equivocado de camino… en la dirección correcta.`,
    checklist: ['*hubiera* + participle in the *si*-clause (never *habría*)', 'Type 3 vs mixed conditionals used correctly', 'Regret structures: *ojalá hubiera, debería haber, me arrepiento de haber*', 'Participles correct (*hecho, dicho, vuelto, puesto…*)'],
    speaking: `Talk for two minutes about three decisions in your life: what would have happened if you had chosen differently? Then choose a historical event and speculate aloud: *¿Qué habría pasado si…?* Finally, reproach an imaginary friend for five things they did wrong (*¡Haberlo dicho antes! Deberías haber…*).`
  }
});
