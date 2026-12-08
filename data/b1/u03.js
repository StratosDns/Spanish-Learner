SP.unit({
  id: 'b1u03',
  title: '¡No lo hagas! Advice and prohibitions',
  time: '12 hours over one week',
  goals: [
    'Form the **negative imperative** for all persons (*no hables, no comáis…*)',
    'Place pronouns correctly in negative commands (*no lo hagas, no te preocupes*)',
    'Give advice, warnings and instructions, and state rules and prohibitions',
    'Use alternatives to the imperative: *está prohibido, no se puede, hay que, conviene…*'
  ],
  culture: {
    title: 'Social rules: what (not) to do in Spain',
    text: `- **No llegues puntual a una fiesta en casa**: arriving 15–30 minutes late is normal. But **be on time** for work, the doctor and official appointments.
- **No pidas un café con leche después de comer** if you want to look like a local: Spaniards usually have a *cortado* or *café solo* after lunch.
- **No te sorprendas** if people interrupt each other: overlapping in conversation shows interest, not rudeness.
- **No dejes propinas enormes**: a few coins or rounding up is enough.
- **No te pierdas la sobremesa**: leaving immediately after a meal can seem cold.
- **Saluda** when you enter a lift or a small shop, and **di adiós** when you leave.`
  },
  vocab: `
# Rules & prohibitions
la norma = rule, regulation
la regla = rule
prohibir = to forbid, to ban
está prohibido = it is forbidden
la prohibición = ban
permitir = to allow
está permitido = it is allowed
no se puede = you can't, it's not allowed
obligatorio/a = compulsory
la multa = fine
poner una multa = to give a fine
respetar = to respect
cumplir (las normas) = to obey, to comply with (the rules)
saltarse (una norma) = to break, to skip (a rule)
el cartel = sign, poster
la señal = sign, signal
# Warnings
¡cuidado! = careful!
¡ojo! = watch out!
¡atención! = attention!
¡peligro! = danger!
el riesgo = risk
arriesgarse = to take a risk
evitar = to avoid
olvidar / olvidarse de = to forget
preocuparse = to worry
asustarse = to get scared
quejarse = to complain
equivocarse = to make a mistake
rendirse (e>i) = to give up
# Advice & tips
el consejo = piece of advice
aconsejar = to advise
el truco = trick, tip
conviene = it's advisable
vale la pena = it's worth it
no merece la pena = it's not worth it
la entrevista = interview
el examen = exam
el estrés = stress
confiar en = to trust
fiarse de = to trust
mentir (e>ie) = to lie
la mentira = lie
gastar = to spend
malgastar = to waste
compartir = to share
la contraseña = password
el ordenador = computer
la red social = social network
publicar = to post, to publish
descargar = to download
el enlace = link
# Travel safety
la cartera = wallet
el carterista = pickpocket
vigilar = to keep an eye on
el seguro de viaje = travel insurance
la fotocopia = photocopy
llevar encima = to carry (on you)
de noche = at night
el barrio peligroso = dangerous area
`,
  grammar: [
    {
      title: 'The negative imperative',
      explain: `
The **negative imperative** for **all** persons uses the **present subjunctive**, preceded by **no**:

| | hablar | comer | escribir | hacer | ir |
|---|---|---|---|---|---|
| tú | **no hables** | **no comas** | **no escribas** | **no hagas** | **no vayas** |
| usted | no hable | no coma | no escriba | no haga | no vaya |
| vosotros | **no habléis** | **no comáis** | **no escribáis** | **no hagáis** | **no vayáis** |
| ustedes | no hablen | no coman | no escriban | no hagan | no vayan |

Compare affirmative and negative for *tú* and *vosotros*:
| Affirmative | Negative |
|---|---|
| ¡Habla! | ¡No hables! |
| ¡Ven! | ¡No vengas! |
| ¡Hazlo! | ¡No lo hagas! |
| ¡Hablad! | ¡No habléis! |
| ¡Id! | ¡No vayáis! |
> *Usted/ustedes* forms are the same in both: *hable / no hable*.

>> No llegues tarde. | Don't be late.
>> No toquéis eso. | Don't touch that. (vosotros)
>> No se preocupe. | Don't worry. (usted)
>> No digas tonterías. | Don't talk nonsense.
>> No pongas los pies en la mesa. | Don't put your feet on the table.

Remember the spelling changes: *no busques, no llegues, no empieces, no cojas*.`,
      ex: [
        'f|(tú, hablar) No {hables} tan alto.|',
        'f|(tú, comer) No {comas} tanto chocolate.|',
        'f|(tú, abrir) No {abras} la ventana.|',
        'f|(tú, hacer) No {hagas} ruido.|',
        'f|(tú, ir) No {vayas} solo.|',
        'f|(tú, decir) No {digas} eso.|',
        'f|(tú, salir) No {salgas} esta noche.|',
        'f|(tú, llegar) No {llegues} tarde.|',
        'f|(tú, ser) No {seas} tonto.|',
        'f|(vosotros, gritar) No {gritéis}.|',
        'f|(vosotros, beber) No {bebáis} agua del grifo.|',
        'f|(vosotros, venir) No {vengáis} antes de las ocho.|',
        'f|(usted, fumar) No {fume} aquí, por favor.|',
        'f|(ustedes, tocar) No {toquen} los cuadros.|',
        'f|(tú, empezar) No {empieces} sin mí.|',
        'm|"Don\'t come!" (tú)|*¡No vengas!|¡No ven!|¡No vienes!',
        'm|"Don\'t go!" (vosotros)|*¡No vayáis!|¡No id!|¡No vais!',
        'm|"Don\'t do it!" (tú)|*¡No lo hagas!|¡No hazlo!|¡No lo haces!',
        't|Don\'t worry. (usted)|No se preocupe.',
        't|Don\'t be late. (tú)|No llegues tarde.',
        't|Don\'t touch anything. (vosotros)|No toquéis nada.',
        'c|¡No hablas en clase!|¡No hables en clase!',
        'c|¡No id a la playa hoy!|¡No vayáis a la playa hoy!'
      ]
    },
    {
      title: 'Pronouns with affirmative and negative commands',
      explain: `
| Affirmative: pronouns **attached** | Negative: pronouns **before** the verb |
|---|---|
| Dímelo. | **No me lo** digas. |
| Siéntate. | **No te** sientes. |
| Cómpralo. | **No lo** compres. |
| Levantaos. | **No os** levantéis. |
| Dáselo. | **No se lo** des. |
| Pruébeselo. (usted) | **No se lo** pruebe. |

>> —¿Llamo a Pedro? —No, no lo llames. Llámalo mañana. | Shall I call Pedro? No, don't call him. Call him tomorrow.
>> No te preocupes, todo saldrá bien. | Don't worry, everything will be fine.
>> No os olvidéis de las llaves. | Don't forget the keys. (vosotros)
>> No se lo digas a nadie. | Don't tell anyone.
>> No me hagas reír. | Don't make me laugh.

## Very common negative commands
| | |
|---|---|
| No te preocupes. | Don't worry. |
| No te olvides de… | Don't forget to… |
| No te enfades. | Don't get angry. |
| No te rindas. | Don't give up. |
| No me digas. | No way! (lit. "don't tell me") |
| No te pierdas… | Don't miss… |`,
      ex: [
        'f|(preocuparse, tú) No {te} {preocupes}.|',
        'f|(olvidarse, tú) No {te} {olvides} de llamarme.|',
        'f|(enfadarse, vosotros) No {os} {enfadéis}.|',
        'f|(sentarse, usted) No {se} {siente} ahí, está mojado.|',
        'f|(comprarlo, tú) No {lo} {compres}, es muy caro.|',
        'f|(decírselo, tú) No {se} {lo} {digas} a nadie.|',
        'f|(rendirse, tú) No {te} {rindas}.|',
        'f|(levantarse, vosotros) No {os} {levantéis} tarde.|',
        'm|"Don\'t tell me!" (tú)|*¡No me lo digas!|¡No dímelo!|¡No me dilo!',
        'm|Affirmative of "No te sientes":|*Siéntate.|Te sienta.|Siéntete.',
        'm|Negative of "Cómpralas" (tú):|*No las compres.|No cómpralas.|No las compras.',
        'm|Negative of "Dáselo" (tú):|*No se lo des.|No dáselo.|No le lo des.',
        'm|"Don\'t miss this film!" (tú)|*¡No te pierdas esta película!|¡No pierdas te esta película!|¡No te pierdes esta película!',
        't|Don\'t forget the passport. (tú)|No te olvides del pasaporte.|No olvides el pasaporte.',
        't|Don\'t give up! (tú)|¡No te rindas!',
        't|Don\'t tell him. (tú)|No se lo digas.|No le digas.',
        'c|No te lo digas a nadie.|No se lo digas a nadie.',
        'c|No preocúpate.|No te preocupes.'
      ]
    },
    {
      title: 'Rules and prohibitions: other ways to say it',
      explain: `
The imperative is not the only way to give rules and advice.

## Prohibitions and rules (signs, regulations)
| | |
|---|---|
| **Prohibido** + infinitive | *Prohibido fumar. Prohibido el paso.* |
| **Está prohibido** + inf. | *Está prohibido aparcar aquí.* |
| **No se puede** + inf. | *No se puede entrar con perros.* |
| **No está permitido** + inf. | *No está permitido hacer fotos.* |
| **Se prohíbe** + inf. / noun | *Se prohíbe la entrada a menores.* |
| **Es obligatorio** + inf. | *Es obligatorio llevar casco.* |
| **Hay que** + inf. | *Hay que apagar el móvil.* |
| **No** + infinitive (signs, instructions) | *No tocar. No fumar.* |

## Softer advice
| | |
|---|---|
| **Es mejor que** + subj. | *Es mejor que no lleves mucho dinero.* |
| **Te aconsejo / recomiendo que** + subj. | *Te aconsejo que no vayas solo.* |
| **Conviene (que)** + inf. / subj. | *Conviene llevar agua.* |
| **Más vale que** + subj. | *Más vale que te des prisa.* (You'd better hurry.) |
| **Deberías / No deberías** + inf. | *No deberías fiarte de él.* |
| **Yo que tú, no** + conditional | *Yo que tú, no lo haría.* |

## Conditions + advice
>> Si vas a Madrid en agosto, no olvides la crema solar. | If you go to Madrid in August, don't forget sunscreen.
>> Si tienes dudas, pregúntame. | If you have questions, ask me.`,
      ex: [
        'f|{Prohibido} fumar en todo el edificio.|(forbidden)',
        'f|No se {puede} entrar con comida.|(you cannot)',
        'f|Es {obligatorio} llevar el cinturón de seguridad.|(compulsory)',
        'f|Es mejor que no {lleves} mucho dinero encima. (llevar, tú)|',
        'f|Más vale que te {des} prisa. (dar, tú)|',
        'f|Te aconsejo que no {confíes} en él. (confiar)|',
        'f|Si vas a la playa, no {olvides} la crema. (olvidar, tú)|',
        'f|Si tienes dudas, {pregúntame}. (preguntar + me, tú)|',
        'm|A museum sign:|*No está permitido hacer fotos.|No haces fotos.|No hagáis fotos tú.',
        'm|"You\'d better hurry." (tú)|*Más vale que te des prisa.|Más vale que te das prisa.|Mejor vale darte prisa.',
        'm|"It\'s advisable to book."|*Conviene reservar.|Conviene que reservar.|Convenga reservar.',
        'm|"If I were you, I wouldn\'t do it."|*Yo que tú, no lo haría.|Yo que tú, no lo haga.|Yo que tú, no lo hago.',
        't|Smoking is forbidden here.|Está prohibido fumar aquí.|Aquí está prohibido fumar.|Se prohíbe fumar aquí.',
        't|You can\'t park here.|No se puede aparcar aquí.|Aquí no se puede aparcar.',
        't|It\'s better that you don\'t go alone. (tú)|Es mejor que no vayas solo.|Es mejor que no vayas sola.',
        'c|Es mejor que no vas de noche.|Es mejor que no vayas de noche.'
      ]
    }
  ],
  reading: {
    title: 'Diez consejos para no ser "ese turista"',
    intro: 'A humorous article from a travel website with advice for visitors to Spain.',
    text: `1. No pidas paella para cenar. Los españoles la comen al mediodía, sobre todo los domingos. Y si alguien te ofrece "paella" con chorizo, sonríe, pero no le digas a un valenciano que la has comido.

2. No vayas a cenar a las siete de la tarde. Encontrarás los restaurantes vacíos o cerrados. Ten paciencia: la cocina suele abrir a las ocho y media o a las nueve.

3. No te pongas chanclas y bañador para pasear por el centro de la ciudad. En algunas ciudades, como Barcelona o Palma, ¡te pueden poner una multa!

4. No grites "¡Olé!" cada vez que ves algo español. Guárdalo para los conciertos de flamenco.

5. Cuida tus cosas. En las zonas turísticas hay carteristas. No lleves la cartera en el bolsillo de atrás y vigila tu mochila en el metro.

6. No pienses que todos los españoles bailan flamenco ni que todos van a los toros. España es muy diversa: cada región tiene sus tradiciones.

7. Aprende unas palabras de español. No te preocupes si cometes errores: la gente agradece mucho el esfuerzo.

8. No te enfades si la gente habla alto o te interrumpe. No es mala educación: es pasión.

9. Prueba las tapas, pero no pidas todo el menú de una vez. Pide poco a poco, como hacen los españoles.

10. Y lo más importante: no tengas prisa. Disfruta de la sobremesa, pasea y vive al ritmo español.`,
    gloss: `
sonreír = to smile
vacío/a = empty
las chanclas = flip-flops
el bañador = swimsuit
guardar = to keep, to save
el bolsillo = pocket
los toros = bullfighting
diverso/a = diverse
cometer errores = to make mistakes
agradecer = to appreciate, to thank
el esfuerzo = effort
la mala educación = bad manners
de una vez = all at once
al ritmo = at the pace`,
    q: [
      'm|When do Spaniards typically eat paella?|*at midday, especially on Sundays|for dinner|for breakfast',
      'm|What should you not say to someone from Valencia?|*that you\'ve eaten paella with chorizo|that you like paella|that you are a tourist',
      'm|Why shouldn\'t you go to dinner at 7 p.m.?|*restaurants will be empty or closed|it\'s too expensive|it\'s rude',
      'm|What can happen in Barcelona or Palma if you walk in a swimsuit?|*you can get a fine|nothing|you can\'t enter shops',
      'm|Where should you NOT carry your wallet?|*in your back pocket|in your bag|in your hand',
      'm|What stereotype does the article criticise?|*that all Spaniards dance flamenco and go to bullfights|that Spaniards eat late|that Spaniards speak loudly',
      'm|How do people react to your Spanish mistakes?|*they appreciate the effort|they laugh|they switch to English',
      'tf|Según el artículo, hablar alto es mala educación en España.|F',
      'm|How should you order tapas?|*little by little|all at once|only one',
      'm|What is the most important tip?|*don\'t be in a hurry|learn flamenco|always book restaurants'
    ]
  },
  listening: {
    title: 'Consejos antes del examen',
    intro: 'Nacho is nervous before his driving test. His older sister Elena gives him advice.',
    script: `Nacho: Elena, mañana tengo el examen práctico del carné de conducir y estoy de los nervios. | Elena, tomorrow I have my practical driving test and I'm a nervous wreck.
Elena: Tranquilo, no te preocupes. Has dado muchas clases. Seguro que lo haces bien. | Relax, don't worry. You've had lots of lessons. I'm sure you'll do well.
Nacho: ¿Qué hago esta noche? ¿Estudio las señales otra vez? | What should I do tonight? Shall I study the signs again?
Elena: No, no estudies más. Cena algo ligero y acuéstate temprano. Y no tomes café mañana: te pondrá más nervioso. | No, don't study any more. Have something light for dinner and go to bed early. And don't drink coffee tomorrow: it'll make you more nervous.
Nacho: Vale. ¿Y durante el examen? | OK. And during the test?
Elena: Escucha bien al examinador y, si no entiendes algo, pregúntale. No tengas vergüenza. | Listen carefully to the examiner and, if you don't understand something, ask him. Don't be embarrassed.
Nacho: ¿Y si me equivoco? | And what if I make a mistake?
Elena: Si cometes un error pequeño, no te pongas nervioso y sigue conduciendo con calma. Un error no significa que suspendas. | If you make a small mistake, don't get nervous and keep driving calmly. One mistake doesn't mean you fail.
Nacho: Mi amigo Rubén suspendió porque no miró el espejo. | My friend Rubén failed because he didn't look in the mirror.
Elena: Pues mira siempre los espejos, exagera un poco el movimiento de la cabeza para que el examinador lo vea. Y no corras: es mejor que vayas un poco despacio. | Well always look in the mirrors, exaggerate the head movement a bit so the examiner sees it. And don't speed: it's better to go a bit slowly.
Nacho: ¿Algo más? | Anything else?
Elena: Sí: no te olvides del DNI. ¡Sin el carné de identidad no te dejan hacer el examen! | Yes: don't forget your ID card. Without your ID they won't let you take the test!
Nacho: ¡Uf! Menos mal que me lo dices. | Phew! Good thing you told me.`,
    q: [
      'm|What exam does Nacho have tomorrow?|*his practical driving test|a university exam|a job interview',
      'm|What does Elena tell him to do tonight?|*have a light dinner and go to bed early|study the signs again|go out with friends',
      'm|Why shouldn\'t he drink coffee?|*it will make him more nervous|it\'s bad for sleep tonight|the test is early',
      'm|What should he do if he doesn\'t understand something?|*ask the examiner|guess|stop the car',
      'm|What should he do after a small mistake?|*stay calm and keep driving|apologise|stop and start again',
      'm|Why did Rubén fail?|*he didn\'t look in the mirror|he drove too fast|he forgot his ID',
      'm|What advice does Elena give about speed?|*better to go a little slowly|drive at the limit|drive fast to show confidence',
      'tf|Nacho necesita llevar el DNI al examen.|T',
      'm|"Estoy de los nervios" means…|*I\'m a nervous wreck|I\'m very tired|I\'m excited'
    ]
  },
  production: {
    writing: `Write a list of **ten tips** (**150–170 words** in total) for **one** of these: a) a foreigner coming to live in your city; b) a student starting their first year at university; c) someone going to their first job interview. Use:
- at least five **negative** imperatives, with at least three pronouns (*no te preocupes, no lo hagas…*)
- at least three affirmative imperatives
- at least two other structures (*es mejor que, está prohibido, conviene, más vale que…*)`,
    words: '150–170',
    model: `Diez consejos para tu primera entrevista de trabajo:
1. Infórmate sobre la empresa antes. No llegues sin saber nada de ella.
2. No te pongas ropa demasiado informal. Es mejor que vayas un poco elegante.
3. Sal de casa con tiempo y no llegues tarde. Conviene llegar diez minutos antes.
4. Apaga el móvil. No lo mires durante la entrevista.
5. Saluda con una sonrisa y mira a los ojos.
6. No hables mal de tu jefe anterior, aunque sea verdad.
7. Prepara ejemplos concretos de tu experiencia: cuéntalos con seguridad.
8. Si no entiendes una pregunta, no te pongas nervioso: pide que te la repitan.
9. No mientas en el currículum. Más vale que digas la verdad.
10. Al final, haz alguna pregunta sobre el puesto. Y no te olvides de dar las gracias.
¡Y sobre todo, no te rindas si no te eligen la primera vez!`,
    checklist: ['Negative commands = *no* + subjunctive', 'Pronouns before the verb in negative commands, attached in affirmative ones', '*vosotros* negative: *no habléis* (never *no hablad*)', 'At least two non-imperative structures'],
    speaking: `Play "the strict parent": give ten orders and prohibitions to an imaginary teenager (*No llegues tarde. Haz la cama. No te pongas eso…*). Then play "the cool aunt/uncle" and give the opposite advice. Finally, read aloud the signs around you (or invent them) using *Prohibido…, No se puede…, Es obligatorio…*`
  }
});
