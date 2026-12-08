SP.unit({
  id: 'a1u12',
  title: 'Ahora mismo: Now, feelings and health',
  time: '10 hours over one week (including A1 review)',
  goals: [
    'Say what is happening right now with `estar` + gerund',
    'Express how you feel (*estoy cansado, nervioso, contento…*)',
    'Master the basic difference between `ser` and `estar`',
    'Talk about pain and simple health problems with `doler`',
    'Review all of A1 before the level exam'
  ],
  culture: {
    title: 'Going to the doctor and the pharmacy',
    text: `In Spain, the **farmacia** (marked with a green cross ✚) is often the first stop for minor health problems: pharmacists give advice and many medicines are sold there. There is always a **farmacia de guardia** (duty pharmacy) open at night and on holidays.

For an appointment with your GP (*el médico de cabecera*) at the health centre (*el centro de salud*), you ask for **una cita**. In an emergency, go to **Urgencias** at a hospital or call **112** (in the whole EU).

> Useful phrase: *Me encuentro mal* ("I feel unwell"). And when someone sneezes, say **¡Jesús!** or **¡Salud!**`
  },
  vocab: `
# Feelings and states (estar)
cansado/a = tired
contento/a = happy, pleased
triste = sad
enfadado/a = angry ; Latin America: enojado/a
nervioso/a = nervous
preocupado/a = worried
aburrido/a = bored (with estar)
ocupado/a = busy
tranquilo/a = calm, relaxed
enfermo/a = ill, sick
sano/a = healthy
estresado/a = stressed
sorprendido/a = surprised
enamorado/a = in love
listo/a = ready (with estar)
# Body
el cuerpo = body
la cabeza = head
la cara = face
los ojos = eyes
la nariz = nose
la boca = mouth
los dientes = teeth
la muela = molar, back tooth
el oído = (inner) ear, hearing
la oreja = (outer) ear
la garganta = throat
el cuello = neck
la espalda = back
el brazo = arm
la mano = hand
el dedo = finger, toe
el estómago = stomach
la barriga = belly, tummy
la pierna = leg
la rodilla = knee
el pie = foot
# Health
doler (o>ue) = to hurt, to ache
me duele la cabeza = I have a headache
tener fiebre = to have a temperature
tener tos = to have a cough
estar resfriado/a = to have a cold
la gripe = flu
el médico / la médica = doctor
la cita = appointment
la receta = prescription
la pastilla = pill, tablet
el jarabe = syrup (medicine)
descansar = to rest
beber mucha agua = to drink lots of water
¿qué te pasa? = what's the matter (with you)?
¿qué le pasa? = what's the matter? (formal)
me encuentro mal = I feel unwell
¡que te mejores! = get well soon!
# Now
ahora = now
ahora mismo = right now
en este momento = at this moment
todavía = still
`,
  grammar: [
    {
      title: 'Estar + gerund: what is happening now',
      explain: `
To describe an action **in progress** at this moment, use **estar** + **gerund** (the *-ing* form).

## Forming the gerund
| Verb type | Ending | Examples |
|---|---|---|
| -ar | **-ando** | hablar → habl**ando**, trabajar → trabaj**ando** |
| -er | **-iendo** | comer → com**iendo**, hacer → hac**iendo** |
| -ir | **-iendo** | vivir → viv**iendo**, escribir → escrib**iendo** |

## Irregular gerunds
| | |
|---|---|
| leer → **leyendo** | oír → **oyendo** |
| dormir → **durmiendo** | morir → **muriendo** |
| pedir → **pidiendo** | decir → **diciendo** |
| vestir → **vistiendo** | ir → **yendo** |
> -ir verbs with a stem change (e→i, o→u) keep a small change in the gerund: *pedir → pidiendo, dormir → durmiendo*.

## Estar + gerund
>> Estoy estudiando español. | I'm studying Spanish.
>> ¿Qué estás haciendo? —Estoy cocinando. | What are you doing? I'm cooking.
>> Los niños están durmiendo. | The children are sleeping.
>> Está lloviendo. | It's raining.
>> No puedo hablar, estoy conduciendo. | I can't talk, I'm driving.

## Reflexive and object pronouns
Before *estar* or attached to the gerund (with an accent!):
>> Me estoy duchando. = Estoy duchándome. | I'm having a shower.

!> Spanish uses *estar + gerund* **only** for actions in progress. For future plans use the present or *ir a*: "I'm leaving tomorrow" = *Me voy mañana* / *Voy a salir mañana* (not ~~Estoy saliendo mañana~~).`,
      ex: [
        'f|Yo estoy {hablando} por teléfono.|(hablar)',
        'f|Ana está {comiendo} en la cocina.|(comer)',
        'f|Mis padres están {viendo} la tele.|(ver)',
        'f|¿Qué estás {haciendo}?|(hacer)',
        'f|Estamos {escribiendo} un correo.|(escribir)',
        'f|El bebé está {durmiendo}.|(dormir)',
        'f|Estoy {leyendo} un libro muy bueno.|(leer)',
        'f|El camarero está {sirviendo} las mesas.|(servir)',
        'f|Ahora mismo {está} lloviendo.|(estar)',
        'f|Nosotros {estamos} aprendiendo mucho.|(estar)',
        'f|Juan se está {duchando}.|(ducharse)',
        'm|"I\'m leaving tomorrow."|*Me voy mañana.|Estoy saliendo mañana.|Estoy yendo mañana.',
        'm|Gerund of "pedir"|*pidiendo|pediendo|pedando',
        'm|Gerund of "ir"|*yendo|iendo|ando',
        'm|Which is correct?|*Estoy duchándome.|Estoy duchandome me.|Me estoy duchándome.',
        't|What are you doing? (informal)|¿Qué estás haciendo?|¿Qué haces?',
        't|I\'m working.|Estoy trabajando.',
        't|It\'s snowing.|Está nevando.',
        't|They are sleeping.|Están durmiendo.|Ellos están durmiendo.',
        'c|Yo estoy comendo.|Yo estoy comiendo.|Estoy comiendo.'
      ]
    },
    {
      title: 'Ser vs estar: the essentials',
      explain: `
You have used both verbs all through A1. Here is the summary.

| SER: what something **is** | ESTAR: how or where something **is** |
|---|---|
| identity, name: *Soy Ana.* | location: *Estoy en casa.* |
| origin, nationality: *Es de Perú. Es peruano.* | temporary states, feelings: *Estoy cansado.* |
| profession: *Es médica.* | actions in progress: *Está comiendo.* |
| permanent characteristics: *Es alta. Es simpática.* | results of a change: *La tienda está cerrada.* |
| time and dates: *Son las tres. Es lunes.* | *estar bien / mal* (well, fine / unwell) |
| material, owner: *Es de algodón. Es de Luis.* | |
| where an **event** takes place: *La fiesta es en mi casa.* | |

>> Mi hermano es muy tranquilo, pero hoy está nervioso: tiene un examen. | My brother is very calm, but today he's nervous: he has an exam.
>> La sopa está fría. | The soup is cold (it has gone cold).
>> El concierto es en el parque. | The concert takes place in the park.

## Adjectives that change meaning
| | ser | estar |
|---|---|---|
| aburrido | boring | bored |
| listo | clever | ready |
| malo | bad (person, thing) | ill; bad (taste) |
| bueno | good | tasty; attractive (colloquial) |
| rico | rich | delicious |
>> Esta clase es aburrida. / Estoy aburrido. | This class is boring. / I'm bored.
>> Mi hija es muy lista. / ¿Estás lista? | My daughter is very clever. / Are you ready?
>> La paella está muy rica. | The paella is delicious.

!> **Bien / mal** always go with *estar*: *Estoy bien* (never ~~soy bien~~). *Ser bueno/malo* describes quality: *Es un buen médico.*`,
      ex: [
        'f|Hoy {estoy} muy cansado.|(ser/estar)',
        'f|Mi madre {es} profesora.|(ser/estar)',
        'f|¿Dónde {están} mis llaves?|(ser/estar)',
        'f|Lima {está} en Perú.|(ser/estar)',
        'f|Mi amigo {es} de Ecuador.|(ser/estar)',
        'f|{Son} las diez de la noche.|(ser/estar)',
        'f|La puerta {está} abierta.|(ser/estar)',
        'f|La fiesta {es} en casa de Luis.|(ser/estar)',
        'f|¿Qué tal {estás}? —{Estoy} bien, gracias.|(ser/estar)',
        'f|Mi abuela {es} muy simpática.|(ser/estar)',
        'f|Laura {está} triste porque su perro {está} enfermo.|(ser/estar)',
        'm|"I\'m bored."|*Estoy aburrido.|Soy aburrido.',
        'm|"He\'s clever."|*Es listo.|Está listo.',
        'm|"The food is delicious."|*La comida está muy rica.|La comida es muy rica.',
        'm|"The exam is in room 4."|*El examen es en el aula 4.|El examen está en el aula 4.',
        'm|"The jacket is made of leather."|*La chaqueta es de piel.|La chaqueta está de piel.',
        't|We are ready.|Estamos listos.|Estamos listas.',
        't|She is tall but today she is tired.|Es alta pero hoy está cansada.|Ella es alta, pero hoy está cansada.',
        'c|Soy muy bien, gracias.|Estoy muy bien, gracias.',
        'c|Mi casa es en el centro.|Mi casa está en el centro.'
      ]
    },
    {
      title: 'Doler and talking about health',
      explain: `
**Doler** (to hurt) works like **gustar**: the part of the body that hurts is the subject. It is a stem-changing verb (o→ue).

| | | |
|---|---|---|
| me / te / le / nos / os / les | **duele** | la cabeza / el estómago / la espalda |
| me / te / le / nos / os / les | **duelen** | los pies / las piernas / los ojos |

>> Me duele la cabeza. | I've got a headache. (lit. "the head hurts me")
>> ¿Te duelen los pies? | Do your feet hurt?
>> A mi hijo le duele la garganta. | My son has a sore throat.
!> Use **the** with body parts, not *my*: *Me duele **la** espalda* (not ~~mi espalda~~).

## Other ways to describe symptoms
| | |
|---|---|
| **tener** fiebre / tos / gripe | to have a temperature / a cough / flu |
| **tener** dolor de cabeza / de muelas | to have a headache / toothache |
| **estar** resfriado/a / enfermo/a / mareado/a | to have a cold / be ill / feel dizzy |
| **encontrarse** mal / fatal / mejor | to feel unwell / awful / better |

## At the doctor's
>> —¿Qué le pasa? —Me encuentro mal. Me duele mucho la garganta y tengo fiebre. | What's the matter? I feel unwell. My throat really hurts and I have a temperature.
>> Tiene que descansar y beber mucha agua. | You have to rest and drink a lot of water.
>> Tome estas pastillas tres veces al día. | Take these tablets three times a day.
>> ¡Que te mejores! | Get well soon!`,
      ex: [
        'f|Me {duele} la cabeza.|(doler)',
        'f|Me {duelen} las piernas.|(doler)',
        'f|¿Te {duele} la espalda?|(doler)',
        'f|A Marta {le} duele el estómago.|',
        'f|A mis hijos {les} duelen los oídos.|',
        'f|Tengo {fiebre}: treinta y nueve grados.|(temperature)',
        'f|Estoy {resfriado}: tengo tos.|(I have a cold, m.)',
        'f|—¿Qué te {pasa}? —Me encuentro mal.|(What\'s wrong?)',
        'm|"My back hurts."|*Me duele la espalda.|Me duele mi espalda.|Mi espalda me duelen.',
        'm|"My feet hurt."|*Me duelen los pies.|Me duele los pies.|Tengo dolor los pies.',
        'm|"I have a cough."|*Tengo tos.|Estoy tos.|Soy tos.',
        'm|Someone is ill. You say…|*¡Que te mejores!|¡Que aproveche!|¡Salud y dinero!',
        'm|The doctor asks (formal): "What\'s the matter?"|*¿Qué le pasa?|¿Qué te pasa?|¿Qué pasas?',
        't|I have a headache.|Me duele la cabeza.|Tengo dolor de cabeza.',
        't|Does your throat hurt? (informal)|¿Te duele la garganta?',
        't|You have to rest. (general)|Hay que descansar.|Tienes que descansar.|Tiene que descansar.',
        'c|Me duelen la cabeza.|Me duele la cabeza.',
        'c|Yo duelo el pie.|Me duele el pie.'
      ]
    },
    {
      title: 'A1 review: the big picture',
      explain: `
Before the A1 exam, check that you can do everything in this table **without notes**.

| Area | You should know |
|---|---|
| Present tense | regular -ar/-er/-ir; stem-changers (e>ie, o>ue, e>i); irregular yo forms (hago, salgo, tengo, vengo, sé, conozco…); ser, estar, ir, tener |
| Reflexive verbs | me levanto, te duchas, se acuesta… |
| Nouns & adjectives | gender, plurals, agreement; articles el/la/un/una |
| Possessives & demonstratives | mi/tu/su/nuestro; este/ese/aquel |
| Pronouns | subject pronouns; lo/la/los/las; me/te/le with gustar/doler |
| Key structures | hay vs está; ir a + inf.; tener que / hay que; estar + gerund; gustar; ser vs estar |
| Numbers & time | 0–1,000,000; the time; dates, days, months |

## Most frequent A1 mistakes
>> ✗ Soy 20 años. → ✓ Tengo 20 años. | Age uses tener.
>> ✗ Me gusta los perros. → ✓ Me gustan los perros. | gustan + plural.
>> ✗ Hay el museo en la plaza. → ✓ El museo está en la plaza. | hay + un/una; está + el/la.
>> ✗ Estoy de Inglaterra. → ✓ Soy de Inglaterra. | origin uses ser.
>> ✗ Soy un profesor. → ✓ Soy profesor. | no article with professions.
>> ✗ La problema → ✓ El problema | -ma words are often masculine.

> The exercises below mix everything. If you score under 70%, go back to the units where you made mistakes before taking the level exam.`,
      ex: [
        'm|Mi hermana ___ veinticinco años.|*tiene|es|está',
        'm|A nosotros nos ___ las películas de terror.|*gustan|gusta|gustamos',
        'm|En mi barrio ___ dos supermercados.|*hay|están|son',
        'm|El supermercado ___ al lado del banco.|*está|hay|es',
        'm|Yo ___ los deberes después de cenar.|*hago|haco|hace',
        'm|Mis amigos ___ de Colombia.|*son|están|tienen',
        'm|¿A qué hora ___ (tú, acostarse)?|*te acuestas|te acostas|se acuesta',
        'm|Este fin de semana ___ a visitar a mis abuelos.|*voy|vamos a|estoy',
        'm|Para entrar ___ que tener entrada.|*hay|tiene|es',
        'm|___ chaqueta (near you) es muy bonita.|*Esa|Ese|Eso',
        'm|—¿Compras las manzanas? —Sí, ___ compro.|*las|los|les',
        'f|Nosotros {vivimos} en un piso pequeño.|(vivir)',
        'f|Mis padres {vuelven} a casa a las siete.|(volver)',
        'f|¿Tú {conoces} a mi novio?|(conocer)',
        'f|Mi abuela {es} muy cariñosa, pero hoy {está} preocupada.|(ser/estar)',
        'f|{Son} las cinco y media.|',
        'f|Ahora mismo estoy {escuchando} música.|(escuchar)',
        't|I don\'t like coffee.|No me gusta el café.|A mí no me gusta el café.',
        't|Where is the bathroom?|¿Dónde está el baño?',
        't|We are going to travel to Mexico in August.|Vamos a viajar a México en agosto.|En agosto vamos a viajar a México.',
        'c|Mi amiga es muy cansada hoy.|Mi amiga está muy cansada hoy.'
      ]
    }
  ],
  reading: {
    title: 'Mensajes de un día complicado',
    intro: 'WhatsApp messages that Nerea sends to different people during one difficult day.',
    text: `8:15. A su jefe: Buenos días, Ramón. Lo siento, hoy no voy a la oficina. Estoy enferma: tengo fiebre y me duele mucho la garganta. Ahora mismo estoy esperando al médico en el centro de salud. Mañana le escribo.

10:40. A su madre: Mamá, no te preocupes, no es nada grave. Es una gripe. El médico dice que tengo que descansar y beber mucha agua. Estoy volviendo a casa en taxi.

13:30. A su hermano: ¡Hola, Iker! ¿Qué estás haciendo? ¿Puedes ir a la farmacia por mí? Necesito estas pastillas (te mando la foto de la receta). La farmacia de la esquina está abierta hasta las dos. ¡Gracias!

17:05. A su amiga Paula: Hola, guapa. Lo siento mucho, pero no puedo ir a tu cumpleaños esta noche. Estoy en la cama con gripe. ¡Qué rabia! Estoy muy triste porque es una fiesta muy especial. ¡Muchas felicidades! Te llamo el fin de semana.

21:50. A su hermano: Iker, muchas gracias por las pastillas y la sopa. ¡Estaba buenísima! Ya me encuentro un poco mejor. Ahora estoy viendo una serie en el sofá. ¡Eres el mejor hermano del mundo!`,
    gloss: `
el jefe = boss
esperar = to wait (for)
el centro de salud = health centre
no te preocupes = don't worry
grave = serious
volver = to return
mandar = to send
la receta = prescription
¡qué rabia! = how annoying!
¡muchas felicidades! = happy birthday! / congratulations!
estaba buenísima = it was delicious (past)
ya = now, already
mejor = better`,
    q: [
      'm|Why doesn\'t Nerea go to the office?|*she is ill|she is on holiday|she is late',
      'm|What are her symptoms?|*a temperature and a very sore throat|a headache and a cough|a stomach ache',
      'm|Where is she at 8:15?|*at the health centre|at home in bed|at the pharmacy',
      'm|What does the doctor say?|*she has flu and must rest and drink lots of water|she must go to hospital|it is nothing',
      'm|How does she go home?|*by taxi|on foot|by bus',
      'm|What does she ask Iker to do?|*go to the pharmacy for her|call her boss|go to Paula\'s party',
      'm|Until what time is the pharmacy open?|*2 p.m.|1:30 p.m.|8 p.m.',
      'm|Why is Nerea sad at 17:05?|*she can\'t go to Paula\'s birthday party|Paula is angry|she has to work',
      'tf|Por la noche Nerea se encuentra un poco mejor.|T',
      'm|What did Iker bring her?|*the tablets and soup|a cake|flowers'
    ]
  },
  listening: {
    voices: { 'Doctora': 'f', 'Paciente': 'm' }, // speaker genders for text-to-speech
    title: 'En la consulta del médico',
    intro: 'Mr. Álvarez goes to see his doctor.',
    script: `Doctora: Buenos días, señor Álvarez. Siéntese, por favor. ¿Qué le pasa? | Good morning, Mr. Álvarez. Sit down, please. What's the matter?
Paciente: Buenos días, doctora. Me encuentro fatal. Me duele mucho la espalda. | Good morning, doctor. I feel awful. My back really hurts.
Doctora: ¿Desde cuándo? | Since when?
Paciente: Desde el lunes. Estoy trabajando muchas horas delante del ordenador. | Since Monday. I'm working long hours in front of the computer.
Doctora: Ya veo. ¿Le duele también el cuello? | I see. Does your neck hurt too?
Paciente: Sí, un poco. Y a veces me duele la cabeza por la tarde. | Yes, a little. And sometimes I get a headache in the afternoon.
Doctora: ¿Hace deporte? | Do you do any sport?
Paciente: Pues... no. Nunca tengo tiempo. Estoy muy estresado. | Well... no. I never have time. I'm very stressed.
Doctora: Bueno, no es grave. Pero tiene que cambiar algunos hábitos. Hay que levantarse del ordenador cada hora y caminar un poco. | Well, it's not serious. But you have to change some habits. You need to get up from the computer every hour and walk a little.
Paciente: Vale. ¿Y para el dolor? | OK. And for the pain?
Doctora: Le doy una receta para unas pastillas. Tome una pastilla dos veces al día, después de comer y después de cenar. | I'll give you a prescription for some tablets. Take one tablet twice a day, after lunch and after dinner.
Paciente: ¿Durante cuántos días? | For how many days?
Doctora: Cinco días. Y le recomiendo nadar dos veces a la semana. Es muy bueno para la espalda. | Five days. And I recommend swimming twice a week. It's very good for the back.
Paciente: Muchas gracias, doctora. | Thank you very much, doctor.
Doctora: De nada. ¡Que se mejore! | You're welcome. Get well soon!`,
    q: [
      'm|What is Mr. Álvarez\'s main problem?|*back pain|a sore throat|a temperature',
      'm|Since when has he had the problem?|*since Monday|for a month|since yesterday',
      'm|What is the cause, probably?|*working many hours at the computer|playing sport|sleeping badly',
      'm|What other symptoms does he have?|*a slightly sore neck and afternoon headaches|a cough|a stomach ache',
      'tf|El señor Álvarez hace mucho deporte.|F',
      'tf|La doctora dice que es grave.|F',
      'm|What should he do every hour?|*get up and walk a little|take a tablet|drink water',
      'm|How often should he take the tablets?|*twice a day, after lunch and after dinner|three times a day|once a day',
      'm|What does the doctor recommend?|*swimming twice a week|running every day|resting in bed'
    ]
  },
  production: {
    writing: `Write three short messages (**90–120 words in total**), like the reading:
1. To your teacher or boss: you can't come today. Say what's wrong (*estoy…, me duele…, tengo…*) and where you are right now (*estoy* + gerund).
2. To a friend: describe what you are doing right now and how you feel.
3. To a family member: describe what someone in your family is like (**ser**) and how they are today (**estar**).`,
    words: '90–120',
    model: `1. Buenos días, Carmen. Lo siento, hoy no puedo ir a clase. Estoy resfriada: tengo tos y me duele mucho la cabeza. Ahora mismo estoy esperando en la farmacia.

2. ¡Hola, Tomás! ¿Qué tal? Yo estoy en el sofá. Estoy leyendo una novela y bebiendo un té con miel. Estoy un poco aburrida, pero tranquila.

3. Mamá, el abuelo es muy fuerte y siempre está contento, pero hoy está cansado y un poco triste. ¿Por qué no lo llamas esta tarde? Está viendo la tele en casa.`,
    checklist: ['*estar* + gerund for actions now', '*ser* for characteristics, *estar* for states and location', '*doler* like *gustar*: *me duele / me duelen*', 'Articles with body parts: *la cabeza*, not *mi cabeza*'],
    speaking: `Role-play a visit to the doctor (both roles), describing three symptoms. Then, as a final A1 speaking test, talk for **3 minutes** without stopping about yourself: name, origin, age, family, home, daily routine, likes, plans for the weekend and how you feel today. Record it and keep it: you will compare it with your B2 recording at the end of the course!`
  }
});
