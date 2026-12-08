SP.unit({
  id: 'b2u05',
  title: 'Dijo que vendría: Reporting the past',
  time: '14–16 hours over one week',
  goals: [
    'Report statements in the **past**, changing tenses correctly (*dijo que estaba / había estado / vendría*)',
    'Report past questions (*me preguntó si…, quería saber dónde…*) and orders (*me dijo que fuera…*)',
    'Change time and place expressions (*al día siguiente, el día anterior, allí…*)',
    'Know when tenses do **not** need to change',
    'Summarise conversations, interviews and news using a wide range of reporting verbs'
  ],
  culture: {
    title: 'Journalism and the art of quoting',
    text: `Spanish newspapers distinguish **direct quotes** (*cita directa*, with quotation marks « » or " ") and **indirect speech** (*estilo indirecto*). Spanish traditionally uses angled quotation marks **« »** (*comillas latinas*), especially in Spain, and the dash **—** for dialogue in novels:

*—¿Vienes? —preguntó Ana.*
*—No —contestó él—. Estoy cansado.*

In journalism, reporting verbs reveal attitude: *afirmó* (stated), *aseguró* (assured), *admitió* (admitted), *negó* (denied), *advirtió* (warned), *reconoció* (acknowledged), *insinuó* (implied). Choosing the right verb is a key B2 skill.`
  },
  vocab: `
# Reporting verbs
afirmar = to state, to assert
asegurar = to assure, to claim
declarar = to declare, to state
manifestar (e>ie) = to express, to state
señalar = to point out
destacar = to highlight
subrayar = to underline, to stress
añadir = to add
aclarar = to clarify
precisar = to specify
reconocer = to acknowledge, to admit
admitir = to admit
confesar (e>ie) = to confess
negar (e>ie) = to deny
desmentir (e>ie) = to deny, to refute
insinuar = to imply, to hint
advertir (e>ie) = to warn
amenazar = to threaten
prometer = to promise
anunciar = to announce
revelar = to reveal
comentar = to remark
mencionar = to mention
quejarse de = to complain about
criticar = to criticise
justificar = to justify
argumentar = to argue
sugerir (e>ie) = to suggest
proponer = to propose
recomendar (e>ie) = to recommend
rogar (o>ue) = to beg, to request (formal)
ordenar = to order
suplicar = to beg
# Time & place changes
ese día / aquel día = that day
el día anterior = the day before
la noche anterior = the night before
al día siguiente = the next day
la semana siguiente = the following week
en ese momento = at that moment
entonces = then
allí = there
aquel / ese = that
# Communication & media
la cita = quote; appointment
citar = to quote
las comillas = quotation marks
la declaración = statement
la rueda de prensa = press conference
el comunicado = press release
el testigo / la testigo = witness
el testimonio = testimony
la versión = version
contradecir = to contradict
el malentendido = misunderstanding
el chisme = gossip
`,
  grammar: [
    {
      title: 'Reported statements in the past: tense changes',
      explain: `
When the reporting verb is in the **past** (*dijo, explicó, comentó…*), the reported verb usually moves **one step back**:

| Direct speech | Reported speech (dijo que…) |
|---|---|
| present: "**Estoy** cansado." | imperfecto: *Dijo que **estaba** cansado.* |
| pretérito perfecto: "**He perdido** las llaves." | pluscuamperfecto: *Dijo que **había perdido** las llaves.* |
| indefinido: "**Llegué** tarde." | pluscuamperfecto (or indefinido): *Dijo que **había llegado** / **llegó** tarde.* |
| imperfecto: "**Era** feliz." | imperfecto (no change): *Dijo que **era** feliz.* |
| pluscuamperfecto: "**Había salido**." | no change: *Dijo que **había salido**.* |
| futuro: "**Vendré** mañana." | condicional: *Dijo que **vendría** al día siguiente.* |
| futuro perfecto: "**Habré terminado**." | condicional perfecto: *Dijo que **habría terminado**.* |
| ir a: "**Voy a** llamar." | *Dijo que **iba a** llamar.* |
| condicional: "**Iría**." | no change: *Dijo que **iría**.* |

>> "Vivo en Lima." → Me dijo que vivía en Lima. | "I live in Lima." → She told me she lived in Lima.
>> "He comprado un coche." → Me contó que había comprado un coche. | "I've bought a car." → He told me he had bought a car.
>> "Te llamaré." → Me prometió que me llamaría. | "I'll call you." → He promised he would call me.

## When NOT to change the tense
If the information is **still true** now, you can keep the original tense:
>> Me dijo que vive en Lima. | She told me she lives in Lima. (she still does)
>> El profesor explicó que la Tierra gira alrededor del Sol. | universal truth

## Time and place expressions
| | |
|---|---|
| hoy → **aquel día / ese día** | mañana → **al día siguiente** |
| ayer → **el día anterior** | la semana que viene → **la semana siguiente** |
| ahora → **en ese momento / entonces** | aquí → **allí** |
| este → **ese / aquel** | venir → **ir**; traer → **llevar** (depending on position) |`,
      ex: [
        'f|"Estoy cansado." → Dijo que {estaba} cansado.|',
        'f|"Tengo hambre." → Dijo que {tenía} hambre.|',
        'f|"He perdido las llaves." → Dijo que {había} perdido las llaves.|',
        'f|"Llegué tarde." → Explicó que {había} llegado tarde.|',
        'f|"Vendré mañana." → Dijo que {vendría} al día siguiente.|',
        'f|"Voy a llamarte." → Me dijo que {iba} a llamarme.|',
        'f|"Habré terminado a las cinco." → Dijo que {habría} terminado a las cinco.|',
        'f|"Era muy feliz en Roma." → Contó que {era} muy feliz en Roma.|',
        'f|"Mañana iré al médico." → Dijo que al día {siguiente} iría al médico.|',
        'f|"Ayer vi a Ana." → Me contó que el día {anterior} había visto a Ana.|',
        'm|"Trabajo en un banco." → Me dijo que…|*trabajaba en un banco.|trabaje en un banco.|trabajaría en un banco ayer.',
        'm|"Lo haré." → Prometió que…|*lo haría.|lo hará ayer.|lo hiciera.',
        'm|"Hemos ganado." → Anunciaron que…|*habían ganado.|han ganado ayer.|ganaran.',
        'm|"Aquí hace frío." (said in Oslo) → Dijo que ___ hacía frío.|*allí|aquí|ahí mismo',
        't|She said she was tired.|Dijo que estaba cansada.',
        't|He told me he had bought a house.|Me dijo que había comprado una casa.|Me contó que había comprado una casa.',
        't|They promised they would come.|Prometieron que vendrían.',
        'c|Me dijo que tiene que trabajar ayer.|Me dijo que tenía que trabajar ayer.|Me dijo que había tenido que trabajar ayer.',
        'c|Juan dijo que vendrá al día siguiente.|Juan dijo que vendría al día siguiente.'
      ]
    },
    {
      title: 'Reported questions and orders in the past',
      explain: `
## Questions
Same tense changes; use **si** for yes/no questions and the **question word** (with accent) for open questions.
| Direct | Reported |
|---|---|
| "¿**Tienes** coche?" | *Me preguntó **si tenía** coche.* |
| "¿Dónde **has dejado** las llaves?" | *Me preguntó **dónde había dejado** las llaves.* |
| "¿Cuándo **volverás**?" | *Quería saber **cuándo volvería**.* |
| "¿Qué **hiciste** ayer?" | *Me preguntó **qué había hecho** el día anterior.* |

## Orders, requests, advice → imperfect subjunctive
| Direct | Reported |
|---|---|
| "**Ven** aquí." | *Me dijo **que fuera** allí.* |
| "No **llegues** tarde." | *Me pidió **que no llegara** tarde.* |
| "**Siéntense**, por favor." | *Nos rogó **que nos sentáramos**.* |
| "¿**Me ayudas**?" | *Me pidió **que lo ayudara**.* |
| "Deberías descansar." | *Me aconsejó **que descansara**.* |
>> El médico me recomendó que dejara de fumar. | The doctor recommended that I stop smoking.
>> Mi madre me pidió que la llamara al llegar. | My mother asked me to call her when I arrived.

## Suggestions with "¿Por qué no…?" / "¿Y si…?"
>> "¿Por qué no vamos al cine?" → Propuso que fuéramos al cine. | He suggested we go to the cinema.

## Speech acts summarised
>> Nos dio las gracias por la cena. / Se despidió de todos. / Me felicitó por el ascenso. / Me pidió perdón. | He thanked us for dinner. / She said goodbye to everyone. / He congratulated me on my promotion. / She apologised to me.`,
      ex: [
        'f|"¿Tienes hermanos?" → Me preguntó {si} {tenía} hermanos.|',
        'f|"¿Dónde vives?" → Quería saber {dónde} {vivía}.|',
        'f|"¿Has visto mis gafas?" → Me preguntó si {había} visto sus gafas.|',
        'f|"¿Cuándo volverás?" → Me preguntó cuándo {volvería}.|',
        'f|"Ven a mi casa." → Me dijo que {fuera/fuese} a su casa.|',
        'f|"No llegues tarde." → Me pidió que no {llegara/llegase} tarde.|',
        'f|"Siéntense." → Nos rogó que nos {sentáramos/sentásemos}.|',
        'f|"Deberías descansar." → Me aconsejó que {descansara/descansase}.|',
        'f|"¿Por qué no cenamos juntos?" → Propuso que {cenáramos/cenásemos} juntos.|',
        'm|"¿Quieres un café?" → Me preguntó…|*si quería un café.|que si quiero un café.|qué quería un café.',
        'm|"Cierra la puerta." → Me dijo que…|*cerrara la puerta.|cerraba la puerta.|cierre la puerta ayer.',
        'm|"¿Qué hiciste el sábado?" → Me preguntó…|*qué había hecho el sábado.|que hice el sábado.|si qué hice el sábado.',
        'm|"Gracias por todo." → Nos ___ por todo.|*dio las gracias|dijo gracias que|agradeció de',
        't|She asked me if I was tired.|Me preguntó si estaba cansado.|Me preguntó si estaba cansada.',
        't|He told me to wait.|Me dijo que esperara.|Me dijo que esperase.',
        't|They asked us where we had been.|Nos preguntaron dónde habíamos estado.',
        'c|Me preguntó que si había comido.|Me preguntó si había comido.',
        'c|El policía nos dijo que no aparcamos allí.|El policía nos dijo que no aparcáramos allí.|El policía nos dijo que no aparcásemos allí.|El policía nos dice que no aparquemos allí.'
      ]
    },
    {
      title: 'Choosing reporting verbs; summarising a conversation',
      explain: `
## Reporting verbs and their structures
| Verb | + indicative | + subjunctive |
|---|---|---|
| afirmar, asegurar, declarar, explicar, comentar, añadir, reconocer, admitir, confesar, advertir (information) | ✓ *Aseguró que **era** inocente.* | |
| **negar** | | ✓ *Negó que **fuera** culpable.* |
| pedir, rogar, ordenar, exigir, aconsejar, recomendar, sugerir, proponer, suplicar | | ✓ *Le rogó que **se quedara**.* |
| **advertir / avisar** (warning to do something) | | ✓ *Nos advirtió que **tuviéramos** cuidado.* |
| prometer | ✓ *Prometió que **vendría**.* | |
| **prometer / amenazar con** + inf. | *Amenazó con **dimitir**.* | |

## Nuance through the verb
| Neutral | With nuance |
|---|---|
| Dijo que no lo sabía. | **Insistió en que** no lo sabía. / **Confesó que** no lo sabía. / **Negó** saberlo. |
| Dijo que iba a dimitir. | **Anunció que** iba a dimitir. / **Amenazó con** dimitir. / **Insinuó que** podría dimitir. |

## Summarising a conversation (fluent B2 style)
>> Primero me preguntó qué tal estaba y me contó que lo habían despedido. Luego me explicó que no se lo había dicho a su mujer porque no quería que se preocupara. Al final me pidió que le guardara el secreto y me prometió que me lo contaría todo al día siguiente. | First he asked me how I was and told me he had been fired. Then he explained he hadn't told his wife because he didn't want her to worry. Finally he asked me to keep the secret and promised he'd tell me everything the next day.`,
      ex: [
        'f|El acusado {negó} que fuera culpable.|(denied)',
        'f|El ministro {anunció} que subirían los impuestos.|(announced)',
        'f|La testigo {aseguró} que había visto al ladrón.|(assured)',
        'f|Nos advirtió que {tuviéramos/tuviésemos} cuidado. (tener)|',
        'f|Amenazó {con} dimitir.|',
        'f|Confesó que {había} mentido.|',
        'f|Negó que {hubiera/hubiese} robado el dinero. (haber)|',
        'f|Insistió en que no {sabía} nada. (saber, information)|',
        'm|"I didn\'t do it!" (denial) → El jugador ___ haberlo hecho.|*negó|confesó|prometió',
        'm|"It\'s true, I lied." → ___ que había mentido.|*Reconoció|Negó|Amenazó',
        'm|"If you don\'t pay, I\'ll call the police." → ___ con llamar a la policía.|*Amenazó|Prometió|Rogó',
        'm|"Please, please stay!" → Le ___ que se quedara.|*suplicó|negó|afirmó',
        'm|After "negar que" you need…|*the subjunctive|the indicative|the infinitive only',
        't|He denied that he knew her.|Negó que la conociera.|Negó conocerla.|Negó que la conociese.',
        't|She admitted that she had made a mistake.|Reconoció que se había equivocado.|Admitió que se había equivocado.',
        't|He threatened to leave.|Amenazó con irse.|Amenazó con marcharse.',
        'c|El presidente negó que la crisis era grave.|El presidente negó que la crisis fuera grave.|El presidente negó que la crisis fuese grave.'
      ]
    }
  ],
  reading: {
    title: 'La entrevista que nunca se publicó',
    intro: 'A journalist recalls an interview with a famous (fictional) Argentinian writer.',
    text: `En 1998 me enviaron a Buenos Aires a entrevistar a Elena Varela, la novelista más misteriosa de su generación. Llevaba veinte años sin conceder entrevistas y nadie sabía por qué había aceptado hablar conmigo. Me recibió en su piso de San Telmo, rodeada de gatos y de libros.

Lo primero que me dijo fue que no le gustaban los periodistas y que solo me había invitado porque mi carta le había hecho gracia. Le pregunté por qué había dejado de publicar y me contestó que ya había dicho todo lo que tenía que decir. Insistí. Entonces me confesó que llevaba años escribiendo una novela, pero que nunca la publicaría mientras estuviera viva.

Cuando le pregunté de qué trataba el libro, se rió y me dijo que si me lo contaba, tendría que matarme. Después, más en serio, me explicó que era la historia de su familia durante la dictadura y que había personas que todavía no estaban preparadas para leerla. Me pidió que apagara la grabadora y que no publicara esa parte de la conversación.

Hablamos durante cuatro horas. Me aseguró que nunca había ganado un premio porque nunca se había presentado a ninguno y negó que su retiro tuviera nada que ver con la crítica. Antes de que me fuera, me regaló un ejemplar de su primer libro y me hizo prometer que volvería a visitarla.

No volví. Ella murió en 2005. Al año siguiente, su editorial anunció que habían encontrado un manuscrito entre sus papeles: la novela de su familia. Cuando lo leí, comprendí por qué me había pedido que guardara silencio. Y comprendí también que, de algún modo, aquella tarde me había elegido como testigo.`,
    gloss: `
conceder = to grant
rodeado/a de = surrounded by
hacer gracia = to amuse
dejar de + inf. = to stop …ing
de qué trataba = what it was about
en serio = seriously
la dictadura = dictatorship
la grabadora = recorder
presentarse a = to enter (a competition)
el retiro = retirement, withdrawal
la crítica = critics; criticism
el ejemplar = copy (of a book)
la editorial = publisher
el manuscrito = manuscript
guardar silencio = to keep quiet
el testigo = witness`,
    q: [
      'm|Why was the interview special?|*the writer hadn\'t given interviews for 20 years|it was her first book|it was on TV',
      'm|Why had she invited the journalist?|*his letter had amused her|he was famous|her publisher asked her',
      'm|Why had she stopped publishing, according to her first answer?|*she had already said everything she had to say|she was ill|she had no publisher',
      'm|What did she confess?|*she had been writing a novel she would never publish while alive|she hated writing|she had stopped writing',
      'm|What was the novel about?|*her family during the dictatorship|her cats|Buenos Aires',
      'm|What did she ask the journalist to do?|*turn off the recorder and not publish that part|write the novel|take her cats',
      'm|Why had she never won a prize?|*she had never entered any|critics hated her|she refused them',
      'm|What did she make the journalist promise?|*to visit her again|to publish the interview|to read her book',
      'tf|El periodista volvió a visitarla.|F',
      'm|What did the publisher announce in 2006?|*they had found the family novel manuscript|a new edition|a prize in her name'
    ]
  },
  listening: {
    voices: { 'Policía': 'm', 'Testigo': 'm' }, // speaker genders for text-to-speech
    title: 'El testigo',
    intro: 'A police officer questions a witness (*testigo*) about a robbery in a shop. Later, the officer reports to the inspector.',
    script: `Policía: Buenos días. ¿Usted vio lo que pasó en la joyería? | Good morning. Did you see what happened at the jeweller's?
Testigo: Sí. Yo estaba en la parada del autobús, enfrente. Eran las diez y cuarto, más o menos. | Yes. I was at the bus stop opposite. It was about quarter past ten.
Policía: ¿Qué vio exactamente? | What exactly did you see?
Testigo: Vi a dos hombres que entraban en la tienda con cascos de moto. Uno era muy alto y llevaba una chaqueta roja. El otro era más bajo. | I saw two men going into the shop wearing motorbike helmets. One was very tall and wore a red jacket. The other was shorter.
Policía: ¿Cuánto tiempo estuvieron dentro? | How long were they inside?
Testigo: Muy poco, dos o tres minutos. Salieron corriendo y se fueron en una moto negra. Creo que la matrícula terminaba en siete. | Very little, two or three minutes. They ran out and left on a black motorbike. I think the number plate ended in seven.
Policía: ¿Podría reconocerlos? | Could you recognise them?
Testigo: Al alto, quizás. Se quitó el casco un momento en la esquina. Tenía barba y el pelo rizado. | The tall one, maybe. He took his helmet off for a moment at the corner. He had a beard and curly hair.
Policía: Muchas gracias. Por favor, no se vaya de la ciudad estos días: puede que necesitemos que venga a comisaría. | Thank you very much. Please don't leave the city these days: we may need you to come to the police station.
Policía (al inspector): Inspector, he hablado con un testigo. Dijo que estaba en la parada de enfrente y que eran las diez y cuarto. Aseguró que había visto a dos hombres con cascos, uno alto con chaqueta roja. Explicó que habían estado dentro dos o tres minutos y que se habían ido en una moto negra con una matrícula que terminaba en siete. Además, dijo que el alto se había quitado el casco y que tenía barba y el pelo rizado. Le pedí que no se fuera de la ciudad. | Inspector, I've spoken to a witness. He said he was at the bus stop opposite and it was quarter past ten. He assured me he had seen two men in helmets, a tall one in a red jacket. He explained they had been inside for two or three minutes and had left on a black motorbike with a number plate ending in seven. He also said the tall one had taken off his helmet and had a beard and curly hair. I asked him not to leave the city.`,
    q: [
      'm|Where was the witness?|*at the bus stop opposite|inside the shop|in a car',
      'm|What time was it?|*about 10:15|about 10:45|about 9:15',
      'm|How many robbers were there?|*two|three|one',
      'm|What was the tall one wearing?|*a red jacket|a black jacket|a blue helmet',
      'm|How long were they inside?|*two or three minutes|ten minutes|half an hour',
      'm|How did they escape?|*on a black motorbike|in a car|on foot',
      'm|What does the witness remember about the number plate?|*it ended in seven|it started with seven|nothing',
      'm|Why could he recognise the tall man?|*he took his helmet off at the corner|he knew him|he saw him on CCTV',
      'm|What did the officer ask the witness?|*not to leave the city|to come immediately to the station|to call him',
      'tf|El policía repite que el testigo "había visto" a dos hombres.|T'
    ]
  },
  production: {
    writing: `Report a conversation or interview (**220–250 words**): **A.** a real conversation you had (with a friend, relative, boss…), or **B.** an imaginary interview with a famous person. Use:
- at least ten reported verbs with correct tense changes (imperfecto, pluscuamperfecto, condicional)
- at least three reported questions and three reported orders/requests (imperfect subjunctive)
- at least six **different** reporting verbs (*aseguró, negó, confesó, me pidió, me advirtió, prometió…*)
- time/place changes (*al día siguiente, el día anterior, allí*)`,
    words: '220–250',
    model: `La semana pasada me encontré por casualidad con mi antiguo profesor de piano, el señor Martín, en una cafetería del centro. Hacía quince años que no lo veía.

Primero me preguntó si todavía tocaba el piano. Le confesé que lo había dejado al empezar la universidad y que me arrepentía muchísimo. Él se rió y me aseguró que nunca era tarde para volver a empezar. Después quiso saber dónde vivía y a qué me dedicaba. Le expliqué que trabajaba como enfermera en un hospital de Manchester y que había vuelto a mi ciudad para visitar a mis padres.

Entonces me contó que se había jubilado el año anterior y que ahora daba clases gratuitas a niños sin recursos. Le pregunté cómo había empezado ese proyecto y me respondió que se le había ocurrido después de la muerte de su mujer, porque necesitaba sentirse útil.

Antes de despedirnos, me pidió que fuera a su casa al día siguiente para tocar juntos, como en los viejos tiempos. Le advertí que se llevaría una decepción, pero él insistió en que no me preocupara. Me prometió que me prestaría sus partituras y me aconsejó que practicara media hora al día.

Al día siguiente fui. Toqué fatal, claro, pero él negó que hubiera sido un desastre. Al final me dijo que estaba orgulloso de mí. Ese mismo fin de semana me compré un teclado.`,
    checklist: ['Present → imperfecto; perfecto/indefinido → pluscuamperfecto; futuro → condicional', '*preguntar si / qué / dónde* (no *que si*)', 'Orders → imperfect subjunctive', '*negar que* + subjunctive'],
    speaking: `Watch a short interview in Spanish (or use the listening) and report it aloud in the past, as a journalist would, using at least eight different reporting verbs. Then play "broken telephone": remember the last conversation you had today and report everything that was said.`
  }
});
