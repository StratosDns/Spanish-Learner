SP.unit({
  id: 'a2u10',
  title: 'Salud y consejos: Health and advice',
  time: '10 hours over one week',
  goals: [
    'Describe symptoms, illnesses and healthy habits in more detail',
    'Form the **conditional** (*debería, podrías, sería*) and use it for advice and politeness',
    'Give advice with *deber, tener que, hay que, ¿por qué no…?, yo que tú…, lo mejor es…*',
    'Make polite requests: *¿Podría…? ¿Le importaría…? Me gustaría…*'
  ],
  culture: {
    title: 'The Mediterranean diet and healthy living',
    text: `Spain has one of the **highest life expectancies in the world** (about 84 years). Experts point to the **dieta mediterránea**: olive oil, vegetables, legumes (*legumbres*: lentils, chickpeas), fish, fruit, a little wine, and long shared meals.

Other healthy habits: walking everywhere (*pasear*), an active street life and strong family networks. Some unhealthy ones: late dinners, short sleep and (still) smoking on terraces.

> UNESCO declared the Mediterranean diet an **Intangible Cultural Heritage of Humanity** in 2010, together with Italy, Greece, Morocco and other countries.`
  },
  vocab: `
# Illness & symptoms
la enfermedad = illness, disease
el síntoma = symptom
el dolor = pain
el dolor de cabeza = headache
el dolor de muelas = toothache
el dolor de estómago = stomach ache
la fiebre = fever, temperature
la tos = cough
el resfriado = cold ; also: el catarro
la gripe = flu
la alergia = allergy
la herida = wound, injury
el esguince = sprain
la quemadura = burn
el insomnio = insomnia
el estrés = stress
la ansiedad = anxiety
mareado/a = dizzy
agotado/a = exhausted
estornudar = to sneeze
toser = to cough
vomitar = to vomit, to be sick
sangrar = to bleed
hacerse daño = to hurt oneself
torcerse (o>ue) el tobillo = to twist one's ankle
cortarse = to cut oneself
quemarse = to burn oneself
curarse = to get better, to heal
# Medical care
el centro de salud = health centre
urgencias = A&E, emergency room
la consulta = doctor's surgery; consultation
pedir cita = to make an appointment
el/la paciente = patient
el enfermero / la enfermera = nurse
el/la dentista = dentist
el medicamento = medicine (drug)
el antibiótico = antibiotic
la pomada = ointment
la tirita = plaster, band-aid
la venda = bandage
la vacuna = vaccine
el seguro médico = health insurance
recetar = to prescribe
# Healthy habits
la salud = health
sano/a = healthy (person, food)
saludable = healthy (habit)
la dieta equilibrada = balanced diet
las legumbres = pulses, legumes
los dulces = sweets
la comida basura = junk food
hacer ejercicio = to exercise
estirar = to stretch
relajarse = to relax
dormir bien = to sleep well
evitar = to avoid
fumar = to smoke
el alcohol = alcohol
el consejo = piece of advice
aconsejar = to advise
recomendar (e>ie) = to recommend
`,
  grammar: [
    {
      title: 'The conditional: form',
      explain: `
The **conditional** (*condicional simple*) is formed exactly like the future: **infinitive + endings**. The endings are the same as the imperfecto of -er/-ir verbs.

| | hablar | comer | vivir |
|---|---|---|---|
| yo | hablar**ía** | comer**ía** | vivir**ía** |
| tú | hablar**ías** | comer**ías** | vivir**ías** |
| él / usted | hablar**ía** | comer**ía** | vivir**ía** |
| nosotros | hablar**íamos** | comer**íamos** | vivir**íamos** |
| vosotros | hablar**íais** | comer**íais** | vivir**íais** |
| ellos / ustedes | hablar**ían** | comer**ían** | vivir**ían** |

## The same twelve irregular stems as the future
| | | |
|---|---|---|
| poder → **podr**ía | tener → **tendr**ía | hacer → **har**ía |
| saber → **sabr**ía | poner → **pondr**ía | decir → **dir**ía |
| querer → **querr**ía | salir → **saldr**ía | haber → **habr**ía |
| | venir → **vendr**ía | valer → **valdr**ía |

It translates English **would** (*I would eat*) and **could / should** with *poder / deber*:
>> Yo no haría eso. | I wouldn't do that.
>> ¿Podrías ayudarme? | Could you help me?
>> Deberías dormir más. | You should sleep more.
>> Me gustaría ser médico. | I'd like to be a doctor.`,
      ex: [
        'f|Yo {viviría} en el campo.|(vivir)',
        'f|¿Tú {comerías} insectos?|(comer)',
        'f|Nosotros {viajaríamos} más con más dinero.|(viajar)',
        'f|Me {gustaría} visitar Cuba.|(gustar)',
        'f|¿{Podrías} cerrar la ventana?|(poder, tú)',
        'f|Yo no {haría} eso nunca.|(hacer)',
        'f|Ellos {tendrían} que descansar.|(tener)',
        'f|¿Qué le {dirías} a tu jefe?|(decir, tú)',
        'f|Tú {deberías} ir al médico.|(deber)',
        'f|Nosotros {saldríamos} más tarde.|(salir)',
        'f|¿{Querrías} venir conmigo?|(querer, tú)',
        'f|Con este tiempo, {sería} mejor quedarse en casa.|(ser)',
        'm|The conditional of "poner" (yo):|*pondría|ponería|ponía',
        'm|"I would like…"|*Me gustaría…|Me gustaré…|Me gustaba…',
        'm|"Could you…?" (usted)|*¿Podría…?|¿Puede ría…?|¿Podía…?',
        't|You should rest. (tú)|Deberías descansar.',
        't|Could you help me? (tú)|¿Podrías ayudarme?|¿Me podrías ayudar?',
        't|I would never do that.|Nunca haría eso.|Yo nunca haría eso.|No haría eso nunca.',
        'c|Yo no podería vivir sin música.|Yo no podría vivir sin música.',
        'c|¿Te gustarías venir?|¿Te gustaría venir?'
      ]
    },
    {
      title: 'Giving advice',
      explain: `
| Structure | Strength | Example |
|---|---|---|
| **Deberías** + inf. | advice (soft) | *Deberías beber más agua.* |
| **Tienes que** + inf. | strong advice, obligation | *Tienes que ir al médico ya.* |
| **Debes** + inf. | firm advice | *Debes dejar de fumar.* |
| **Hay que** + inf. | general rule | *Hay que dormir ocho horas.* |
| **Podrías** + inf. | suggestion | *Podrías probar el yoga.* |
| **¿Por qué no** + present? | suggestion | *¿Por qué no te tomas unos días libres?* |
| **Yo que tú,** + conditional | "If I were you" | *Yo que tú, iría a urgencias.* |
| **Yo en tu lugar,** + conditional | "In your place" | *Yo en tu lugar, no comería eso.* |
| **Lo mejor es** + inf. | "The best thing is" | *Lo mejor es descansar.* |
| **Te aconsejo / recomiendo** + inf. | formal-ish | *Te recomiendo caminar cada día.* |
| Imperative | direct | *Bebe mucha agua y descansa.* |

>> —Me duele mucho la espalda. —Yo que tú, iría al fisioterapeuta. | My back really hurts. If I were you, I'd go to the physio.
>> —No puedo dormir. —¿Por qué no lees un poco antes de dormir? | I can't sleep. Why don't you read a little before bed?
>> Deberías comer menos dulces. | You should eat fewer sweets.

!> **Deber** + infinitive (no *de*) = must/should. *Deber **de*** + infinitive expresses probability in careful style: *Debe de estar enfermo* = He must be ill.`,
      ex: [
        'f|Yo que tú, {iría} al médico.|(ir)',
        'f|{Deberías} dormir más.|(deber, tú)',
        'f|¿Por {qué} no haces más deporte?|',
        'f|Lo {mejor} es descansar.|(the best thing)',
        'f|Yo en tu {lugar}, no comería eso.|(If I were you)',
        'f|Te {recomiendo} beber mucha agua.|(recomendar)',
        'f|Yo que tú, {tomaría} un ibuprofeno.|(tomar)',
        'f|Yo que tú, no {saldría} esta noche.|(salir)',
        'm|"If I were you, I would…"|*Yo que tú, …|Si yo fui tú, …|Yo como tú, …',
        'm|Strongest advice:|*Tienes que ir a urgencias.|Podrías ir a urgencias.|¿Por qué no vas a urgencias?',
        'm|"Why don\'t you rest?"|*¿Por qué no descansas?|¿Por qué no descansarías?|¿Por qué descansas no?',
        'm|"You should eat better."|*Deberías comer mejor.|Deberías a comer mejor.|Debes comiendo mejor.',
        't|You should go to the doctor. (tú)|Deberías ir al médico.',
        't|If I were you, I would rest.|Yo que tú, descansaría.|Yo en tu lugar, descansaría.',
        't|Why don\'t you drink more water? (tú)|¿Por qué no bebes más agua?',
        'c|Yo que tú, iré al dentista.|Yo que tú, iría al dentista.',
        'c|Deberías de beber más agua. (advice)|Deberías beber más agua.'
      ]
    },
    {
      title: 'Polite requests and wishes',
      explain: `
The conditional makes requests **softer and more polite**.

| Direct | Polite |
|---|---|
| ¿Puedes ayudarme? | ¿**Podrías** ayudarme? |
| ¿Puede abrir la ventana? | ¿**Podría** abrir la ventana? |
| Quiero una cita. | **Querría** / **Quería** / **Me gustaría** pedir una cita. |
| ¿Te importa…? | ¿Te **importaría**…? |

>> Perdone, ¿podría hablar más despacio? | Excuse me, could you speak more slowly?
>> ¿Le importaría cerrar la puerta? | Would you mind closing the door?
>> Me gustaría pedir una cita con la doctora López. | I'd like to make an appointment with Dr López.
>> ¿Sería posible cambiar la cita? | Would it be possible to change the appointment?

## Wishes and hypotheses
>> Me encantaría vivir junto al mar. | I'd love to live by the sea.
>> ¿Qué harías con un millón de euros? —Viajaría por todo el mundo. | What would you do with a million euros? I'd travel the world.
>> Sería genial tener más vacaciones. | It would be great to have more holidays.
> You will learn complete hypothetical sentences (*Si tuviera…, viajaría*) at B2.`,
      ex: [
        'f|¿{Podría} hablar más despacio, por favor?|(poder, usted)',
        'f|Me {gustaría} pedir una cita.|(gustar)',
        'f|¿Le {importaría} esperar un momento?|(importar)',
        'f|¿{Sería} posible cambiar la reserva?|(ser)',
        'f|Me {encantaría} vivir en Italia.|(encantar)',
        'f|Con un millón de euros, yo {compraría} una casa.|(comprar)',
        'f|¿Qué {harías} tú en mi lugar?|(hacer)',
        'm|The most polite request:|*¿Le importaría abrir la ventana?|¡Abra la ventana!|Quiero la ventana abierta.',
        'm|"I\'d love to…"|*Me encantaría…|Me encantaré…|Me encanto…',
        'm|"Would it be possible…?"|*¿Sería posible…?|¿Será posible ría…?|¿Es posible sería…?',
        't|I would like to make an appointment.|Me gustaría pedir una cita.|Quería pedir una cita.|Querría pedir una cita.',
        't|Could you repeat, please? (usted)|¿Podría repetir, por favor?',
        't|Would you mind waiting? (tú)|¿Te importaría esperar?',
        't|What would you do? (tú)|¿Qué harías?|¿Qué harías tú?',
        'c|¿Le importa ría esperar?|¿Le importaría esperar?'
      ]
    }
  ],
  reading: {
    title: 'Consultorio de salud: Pregunta a la doctora',
    intro: 'Readers write to Dr. Marta Soler, a GP who answers questions in a health magazine.',
    text: `CARTA DE ANDRÉS (31 años): Querida doctora: trabajo diez horas al día delante del ordenador y por la noche no puedo dormir. Me acuesto a la una, pero me despierto tres o cuatro veces. Por la mañana estoy agotado y bebo cinco o seis cafés para estar despierto. Además, me duelen el cuello y los ojos. ¿Qué debería hacer?

RESPUESTA: Querido Andrés: su caso es muy común. Primero, yo que usted, reduciría el café: no debería tomar más de dos al día, y nunca después de las cuatro de la tarde. Segundo, lo mejor es tener horarios regulares: acuéstese y levántese a la misma hora todos los días, también el fin de semana. Una hora antes de dormir, apague el móvil y el ordenador: la luz de las pantallas no deja descansar al cerebro. ¿Por qué no lee un libro o se da un baño caliente? Para el cuello y los ojos, debería hacer una pausa de cinco minutos cada hora: levántese, camine y mire por la ventana. Y por último, haga ejercicio: caminar treinta minutos al día le ayudaría mucho. Si en un mes no mejora, tendría que ir a su médico de cabecera.

CARTA DE INÉS (68 años): Doctora, mi nieto dice que soy demasiado mayor para correr. ¿Tiene razón?

RESPUESTA: Querida Inés: ¡en absoluto! Si usted está sana y su médico está de acuerdo, correr es excelente a cualquier edad. Eso sí, le aconsejaría empezar poco a poco, con zapatillas buenas, y estirar siempre después. ¡Y llévese a su nieto!`,
    gloss: `
despierto/a = awake
reducir = to reduce
regular = regular
la pantalla = screen
el cerebro = brain
darse un baño = to have a bath
la pausa = break
por último = lastly
mejorar = to improve, to get better
el médico de cabecera = GP, family doctor
¡en absoluto! = not at all!
a cualquier edad = at any age
eso sí = mind you, however
poco a poco = little by little`,
    q: [
      'm|How many hours a day does Andrés work at the computer?|*ten|eight|six',
      'm|What is his main problem?|*he can\'t sleep well|he has a cough|he is overweight',
      'm|How many coffees does he drink?|*five or six|two|ten',
      'm|What is the doctor\'s advice about coffee?|*no more than two a day, never after 4 p.m.|stop completely|drink tea instead',
      'm|What should he do one hour before sleeping?|*switch off his phone and computer|eat dinner|do exercise',
      'm|What should he do every hour at work?|*take a five-minute break|drink water|close his eyes',
      'm|When should he go to his GP?|*if he doesn\'t improve in a month|immediately|never',
      'm|What did Inés\'s grandson say?|*she is too old to run|she should run more|she should see a doctor',
      'tf|La doctora piensa que Inés no debería correr.|F',
      'm|What does the doctor advise Inés?|*start slowly, good trainers, stretch afterwards|run every day|run only with a doctor'
    ]
  },
  listening: {
    voices: { 'Recepcionista': 'f', 'Rubén': 'm' }, // speaker genders for text-to-speech
    title: 'Llamando al centro de salud',
    intro: 'Rubén phones his health centre to make an appointment.',
    script: `Recepcionista: Centro de salud La Paz, buenos días. | La Paz health centre, good morning.
Rubén: Buenos días. Me gustaría pedir una cita con el doctor Ramos, por favor. | Good morning. I'd like to make an appointment with Dr Ramos, please.
Recepcionista: ¿Me podría decir su nombre y su número de tarjeta sanitaria? | Could you tell me your name and your health card number?
Rubén: Rubén Castro. El número es el ochenta y dos, quince, cuarenta y siete. | Rubén Castro. The number is 82 15 47.
Recepcionista: Gracias. ¿Qué le pasa? | Thank you. What's the matter?
Rubén: Llevo tres días con fiebre y me duele mucho la garganta. Además, tengo mucha tos por las noches. | I've had a temperature for three days and my throat really hurts. I also cough a lot at night.
Recepcionista: El doctor Ramos no tiene citas hasta el jueves. ¿Le importaría ver a la doctora Vidal? Tiene un hueco hoy a las doce y media. | Dr Ramos has no appointments until Thursday. Would you mind seeing Dr Vidal? She has a slot today at half past twelve.
Rubén: Sí, perfecto. Hoy es mejor. | Yes, perfect. Today is better.
Recepcionista: Muy bien. Doce y media, consulta número seis, en el primer piso. | Very good. Half past twelve, surgery number six, on the first floor.
Rubén: Una pregunta: mientras tanto, ¿qué debería hacer? | A question: in the meantime, what should I do?
Recepcionista: Yo no soy médica, pero yo que usted bebería mucha agua y descansaría. Si la fiebre sube de treinta y nueve, tendría que ir a urgencias. | I'm not a doctor, but if I were you I'd drink lots of water and rest. If your temperature goes above 39, you should go to A&E.
Rubén: Entendido. Muchas gracias. | Understood. Thank you very much.
Recepcionista: A usted. ¡Que se mejore! | Thank you. Get well soon!`,
    q: [
      'm|Which doctor does Rubén ask for?|*Dr Ramos|Dr Vidal|Dr Paz',
      'm|What does the receptionist ask for?|*his name and health card number|his address|his age',
      'm|How long has he had a temperature?|*three days|one day|a week',
      'm|What are his other symptoms?|*sore throat and coughing at night|headache and dizziness|stomach ache',
      'm|Why can\'t he see Dr Ramos today?|*he has no appointments until Thursday|he is on holiday|he is ill',
      'm|When is his appointment?|*today at 12:30|Thursday at 12:30|today at 6',
      'm|Where is surgery number six?|*on the first floor|on the ground floor|on the sixth floor',
      'm|What does the receptionist advise?|*drink lots of water and rest|take antibiotics|go to work',
      'm|When should he go to A&E?|*if his temperature goes above 39|if his throat still hurts tomorrow|never'
    ]
  },
  production: {
    writing: `Write a letter to the health column describing a health problem or bad habit (**50 words**), then write the doctor's reply (**70–90 words**). In the reply use:
- at least three different structures for advice (*deberías / yo que tú / ¿por qué no…? / lo mejor es / tienes que…*)
- at least five verbs in the conditional, including two irregulars (*podría, haría, tendría…*)
- one polite request or a *si* + present sentence`,
    words: '120–140',
    model: `Querida doctora: tengo veinticinco años y estoy siempre estresada. Estudio y trabajo, como fatal y no tengo tiempo para hacer deporte. Por las noches duermo cinco horas. ¿Qué podría hacer?

Querida Laura: tu situación es muy difícil, pero tiene solución. Primero, deberías organizar mejor tu semana: yo que tú, haría un horario con tiempo para descansar. Lo mejor es dormir siete u ocho horas: sin dormir, no podrías estudiar bien. ¿Por qué no preparas la comida el domingo para toda la semana? Así comerías mejor y ahorrarías tiempo. También te recomendaría caminar media hora al día. Si en unas semanas todavía estás muy estresada, tendrías que hablar con tu médico.`,
    checklist: ['Conditional endings with accents (*-ía, -ías…*)', 'Irregular stems (*podr-, har-, tendr-, dir-*)', '*Yo que tú* + conditional', '*deber* + infinitive without *de* for advice'],
    speaking: `Role-play at the pharmacy or doctor's (both roles): describe three symptoms, get advice and make polite requests (*¿Podría…? Me gustaría…*). Then answer aloud: *¿Qué harías con un millón de euros? ¿Dónde te gustaría vivir? ¿Qué cambiarías de tu vida?*`
  }
});
