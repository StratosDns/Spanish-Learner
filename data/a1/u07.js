SP.unit({
  id: 'a1u07',
  title: 'Mis hábitos: Routines and habits',
  time: '9–10 hours over one week',
  goals: [
    'Describe your daily routine with reflexive verbs (*me levanto, me ducho…*)',
    'Use stem-changing verbs: **e→ie** (*empezar*), **o→ue** (*volver*), **e→i** (*pedir*)',
    'Say how often you do things (*siempre, a menudo, nunca…*)',
    'Put the events of your day in order (*primero, después, luego…*)'
  ],
  culture: {
    title: 'The siesta: myth and reality',
    text: `The **siesta** (a short nap after lunch) is famous, but today most Spaniards who work full-time **don't** take one on weekdays. They are more common at weekends, in summer, in small towns and among retired people. A good siesta is short: 20–30 minutes on the sofa.

What *is* still very Spanish is the long lunch break (*la pausa para comer*) and the late timetable. A recent trend is the **jornada intensiva**: working 8:00–15:00 without a long break, especially in summer.`
  },
  vocab: `
# Reflexive verbs: routine
despertarse (e>ie) = to wake up
levantarse = to get up
ducharse = to have a shower
bañarse = to have a bath; to go swimming
lavarse = to wash (oneself)
lavarse los dientes = to brush one's teeth
peinarse = to comb one's hair
afeitarse = to shave
maquillarse = to put on make-up
vestirse (e>i) = to get dressed
acostarse (o>ue) = to go to bed
dormirse (o>ue) = to fall asleep
llamarse = to be called
quedarse = to stay
# Stem-changing verbs
empezar (e>ie) = to start, to begin
cerrar (e>ie) = to close
querer (e>ie) = to want; to love
preferir (e>ie) = to prefer
pensar (e>ie) = to think
entender (e>ie) = to understand
volver (o>ue) = to return, to come back
dormir (o>ue) = to sleep
poder (o>ue) = to be able to, can
costar (o>ue) = to cost
encontrar (o>ue) = to find
jugar (u>ue) = to play (a game or sport)
pedir (e>i) = to ask for, to order
repetir (e>i) = to repeat
servir (e>i) = to serve
# Frequency
siempre = always
casi siempre = almost always
normalmente = normally, usually
a menudo = often
muchas veces = often, many times
a veces = sometimes
de vez en cuando = from time to time
pocas veces = rarely
casi nunca = hardly ever
nunca = never
una vez a la semana = once a week
dos veces al día = twice a day
# Sequencing
primero = first
después = afterwards, then
luego = then, later
más tarde = later
antes de + infinitivo = before …ing
después de + infinitivo = after …ing
finalmente = finally
# Other
el despertador = alarm clock
la toalla = towel
el cepillo de dientes = toothbrush
la ropa = clothes
la siesta = nap, siesta
el desayuno rápido = quick breakfast
`,
  grammar: [
    {
      title: 'Reflexive verbs',
      explain: `
A **reflexive verb** describes an action you do **to yourself**. In the dictionary it ends in **-se**: *levantarse* (to get up, lit. "to raise oneself"). The reflexive pronoun changes with the person and goes **before** the conjugated verb.

| Pronoun | Reflexive pronoun | levantarse |
|---|---|---|
| yo | **me** | me levanto |
| tú | **te** | te levantas |
| él / ella / usted | **se** | se levanta |
| nosotros/as | **nos** | nos levantamos |
| vosotros/as | **os** | os levantáis |
| ellos / ellas / ustedes | **se** | se levantan |

>> Me levanto a las siete. | I get up at seven.
>> ¿A qué hora te acuestas? | What time do you go to bed?
>> Mi hermano se ducha por la noche. | My brother showers at night.
>> Nos vestimos rápido. | We get dressed quickly.

## Reflexive vs non-reflexive
Many verbs change meaning when they are reflexive:
>> Lavo el coche. / Me lavo. | I wash the car. / I wash (myself).
>> Llamo a Ana. / Me llamo Ana. | I call Ana. / My name is Ana.
>> Despierto a mis hijos. / Me despierto. | I wake my children. / I wake up.

## With an infinitive
The pronoun can go **before** the conjugated verb or **attached** to the infinitive:
>> Quiero ducharme. = Me quiero duchar. | I want to have a shower.
>> Antes de acostarme, leo. | Before going to bed, I read.
!> With body parts, Spanish uses **the**, not *my*: *Me lavo **los** dientes* (not ~~mis dientes~~).`,
      ex: [
        'f|Yo {me} levanto a las siete.|',
        'f|¿A qué hora {te} duchas?|',
        'f|Mi padre {se} afeita todos los días.|',
        'f|Nosotros {nos} acostamos tarde.|',
        'f|¿Vosotros {os} levantáis temprano?|',
        'f|Mis hijas {se} visten solas.|',
        'f|Yo me {ducho} por la mañana.|(ducharse)',
        'f|Tú te {peinas} delante del espejo.|(peinarse)',
        'f|Ellos se {lavan} las manos.|(lavarse)',
        'f|Antes de {acostarme}, leo un libro.|(acostarse, yo)',
        'm|"I wash the car" vs "I wash":|*Lavo el coche / Me lavo|Me lavo el coche / Lavo',
        'm|Which is correct?|*Me lavo los dientes.|Me lavo mis dientes.|Lavo me los dientes.',
        'm|Which is correct?|*Quiero ducharme.|Quiero me duchar.|Quiero duchar.',
        't|I get up at half past six.|Me levanto a las seis y media.',
        't|She has a shower in the evening.|Se ducha por la noche.|Ella se ducha por la noche.|Se ducha por la tarde.',
        't|We go to bed at eleven.|Nos acostamos a las once.',
        'o|Me lavo los dientes después de desayunar.|I brush my teeth after having breakfast.',
        'c|Yo se levanto temprano.|Yo me levanto temprano.|Me levanto temprano.',
        'c|Mis padres nos acostamos a las doce.|Mis padres se acuestan a las doce.|Mis padres y yo nos acostamos a las doce.|Nosotros nos acostamos a las doce.|Nos acostamos a las doce.'
      ]
    },
    {
      title: 'Stem-changing verbs: e→ie, o→ue, e→i',
      explain: `
In some verbs the **vowel of the stem** changes when it is stressed. The endings are regular. The **nosotros** and **vosotros** forms do **not** change (the stress falls on the ending). Because of their shape in the table, these verbs are sometimes called *boot verbs*.

| | e → ie: **empezar** | o → ue: **volver** | e → i: **pedir** |
|---|---|---|---|
| yo | emp**ie**zo | v**ue**lvo | p**i**do |
| tú | emp**ie**zas | v**ue**lves | p**i**des |
| él / ella / usted | emp**ie**za | v**ue**lve | p**i**de |
| nosotros/as | empezamos | volvemos | pedimos |
| vosotros/as | empezáis | volvéis | pedís |
| ellos / ustedes | emp**ie**zan | v**ue**lven | p**i**den |

| e → ie | o → ue | e → i |
|---|---|---|
| empezar, cerrar, pensar, querer, preferir, entender, despertarse | volver, dormir, poder, costar, encontrar, acostarse | pedir, repetir, servir, vestirse |

**Jugar** is special: **u → ue** (*juego, juegas, juega, jugamos, jugáis, juegan*).

>> La clase empieza a las nueve. | The class starts at nine.
>> ¿Cuándo vuelves a casa? | When are you coming home?
>> Duermo ocho horas. | I sleep eight hours.
>> ¿Puedes repetir, por favor? | Can you repeat, please?
>> Siempre pido una pizza. | I always order a pizza.
>> Mi hijo juega al fútbol los sábados. | My son plays football on Saturdays.
>> ¿Cuánto cuesta? | How much does it cost?

> Dictionaries and this course mark these verbs: *volver (ue)*, *pedir (i)*.`,
      ex: [
        'f|La película {empieza} a las ocho.|(empezar)',
        'f|Yo {quiero} un café, por favor.|(querer)',
        'f|¿Tú {entiendes} el ejercicio?|(entender)',
        'f|Nosotros {empezamos} a trabajar a las nueve.|(empezar)',
        'f|Las tiendas {cierran} a las nueve.|(cerrar)',
        'f|Yo {vuelvo} a casa a las seis.|(volver)',
        'f|Mi abuelo {duerme} la siesta.|(dormir)',
        'f|¿{Puedes} hablar más despacio?|(poder, tú)',
        'f|Nosotros {podemos} ir mañana.|(poder)',
        'f|¿Cuánto {cuesta} el libro?|(costar)',
        'f|El camarero {sirve} la comida.|(servir)',
        'f|Yo siempre {pido} la paella.|(pedir)',
        'f|Ellos {juegan} al tenis.|(jugar)',
        'f|¿Vosotros {preferís} té o café?|(preferir)',
        'f|Yo me {visto} muy rápido.|(vestirse)',
        'm|Which form does NOT change its stem?|*nosotros|yo|ellos',
        'm|Mi hermano ___ diez horas.|*duerme|dorme|duermen',
        't|I don\'t understand.|No entiendo.|Yo no entiendo.',
        't|Can you repeat, please? (informal)|¿Puedes repetir, por favor?',
        't|How much does it cost?|¿Cuánto cuesta?',
        'c|Yo volvo a las cinco.|Yo vuelvo a las cinco.|Vuelvo a las cinco.',
        'c|Nosotros queremos ir y ellos quieremos también.|Nosotros queremos ir y ellos quieren también.'
      ]
    },
    {
      title: 'Frequency adverbs and sequencing',
      explain: `
## How often?
| ←always | | | | never→ |
|---|---|---|---|---|
| siempre | normalmente / a menudo | a veces | casi nunca | nunca |

>> Siempre desayuno café con leche. | I always have white coffee for breakfast.
>> A veces me acuesto muy tarde. | Sometimes I go to bed very late.
>> Voy al gimnasio dos veces a la semana. | I go (*voy*, from *ir*) to the gym twice a week.

## Nunca: two positions
>> Nunca bebo café. | I never drink coffee.
>> No bebo café nunca. | I never drink coffee. (*no* + verb + *nunca*)
!> If **nunca** goes after the verb, you need **no** before the verb: Spanish uses double negatives.

## Putting events in order
>> Primero me ducho, después desayuno y luego me lavo los dientes. | First I shower, then I have breakfast and then I brush my teeth.
>> Antes de salir, cierro las ventanas. | Before going out, I close the windows.
>> Después de comer, duermo la siesta. | After eating, I have a nap.
> After **antes de / después de**, use the **infinitive** (not the *-ing* form as in English).`,
      ex: [
        'm|0% of the time =|*nunca|a veces|siempre',
        'm|100% of the time =|*siempre|a menudo|normalmente',
        'm|50% of the time =|*a veces|casi nunca|siempre',
        'm|Which is correct?|*No como carne nunca.|Como carne nunca.|Nunca no como carne.',
        'm|After having lunch, I sleep: ___ comer, duermo.|*Después de|Después|Antes de',
        'm|Before going out: Antes de ___|*salir|saliendo|salgo',
        'f|Voy al cine una {vez} al mes.|(once a month)',
        'f|Me lavo los dientes tres {veces} al día.|(three times a day)',
        'f|{Primero} me levanto, {después} me ducho.|(first… then…)',
        'f|No me acuesto tarde {nunca}.|(never)',
        't|I never watch TV.|Nunca veo la tele.|No veo la tele nunca.|Nunca miro la televisión.|Nunca veo la televisión.',
        't|Sometimes I cook.|A veces cocino.|Cocino a veces.',
        't|I go to the gym twice a week.|Voy al gimnasio dos veces a la semana.',
        't|After dinner, I read.|Después de cenar, leo.|Después de cenar leo.',
        'o|Normalmente me acuesto a las once y media.|I usually go to bed at half past eleven.',
        'c|Antes de ducharse, me afeito.|Antes de ducharme, me afeito.|Antes de ducharse, se afeita.'
      ]
    }
  ],
  reading: {
    title: 'Encuesta: ¿Eres madrugador o noctámbulo?',
    intro: 'A magazine asks two readers about their routines: one is an early bird (*madrugador*), the other a night owl (*noctámbulo*).',
    text: `RAQUEL, 34 años, enfermera: "Soy muy madrugadora. Me despierto a las cinco y media, sin despertador. Primero me ducho con agua fría, después hago yoga veinte minutos y luego desayuno: fruta, pan con tomate y un té verde. Empiezo a trabajar en el hospital a las siete. Por la tarde, normalmente vuelvo a casa a las cuatro. Casi nunca duermo la siesta: prefiero caminar por el parque. Me acuesto a las diez. ¡Los fines de semana también!"

ÓSCAR, 27 años, músico: "Yo soy noctámbulo. Trabajo en un bar de jazz y toco el piano hasta las dos de la mañana. Vuelvo a casa a las tres y me acuesto a las cuatro. Me levanto muy tarde, a la una del mediodía. Para mí, el desayuno es la comida. Por la tarde ensayo con mi grupo o compongo canciones. A veces quedo con amigos, pero es difícil: ellos trabajan por la mañana. Nunca me levanto antes de las once. ¿Mi momento favorito? La noche, claro. La ciudad está tranquila y puedo pensar."`,
    gloss: `
madrugador/a = early riser
noctámbulo/a = night owl
la encuesta = survey
sin = without
frío/a = cold
hago yoga = I do yoga
toco el piano = I play the piano
para mí = for me
ensayo = I rehearse
el grupo = band, group
compongo = I compose
quedo con = I meet up with
difícil = difficult`,
    q: [
      'm|What time does Raquel wake up?|*5:30|7:00|4:00',
      'tf|Raquel usa despertador.|F',
      'm|What does Raquel do first?|*she has a cold shower|she does yoga|she has breakfast',
      'm|What does Raquel prefer to a siesta?|*walking in the park|reading|yoga',
      'm|What time does Raquel go to bed at weekends?|*10 p.m.|midnight|the same as Óscar',
      'm|What is Óscar\'s job?|*musician in a jazz bar|nurse|waiter',
      'm|What time does Óscar go to bed?|*4 a.m.|2 a.m.|3 a.m.',
      'm|What is "breakfast" for Óscar?|*it is his lunch|he never eats|a coffee at 11',
      'm|Why is it difficult for Óscar to meet friends?|*they work in the morning|they live far away|he works at weekends',
      'tf|Óscar se levanta a veces antes de las once.|F'
    ]
  },
  listening: {
    title: 'Un compañero de piso nuevo',
    intro: 'Clara is interviewing a possible new flatmate, Hugo, about his habits.',
    script: `Clara: Bueno, Hugo, unas preguntas sobre tus hábitos. ¿A qué hora te levantas normalmente? | Well, Hugo, a few questions about your habits. What time do you usually get up?
Hugo: Entre semana me levanto a las siete. Empiezo a trabajar a las ocho y media. | On weekdays I get up at seven. I start work at half past eight.
Clara: ¿Y te duchas por la mañana o por la noche? | And do you shower in the morning or at night?
Hugo: Por la mañana, pero muy rápido: cinco minutos. | In the morning, but very quickly: five minutes.
Clara: ¡Perfecto! Solo hay un baño. ¿Cocinas? | Perfect! There's only one bathroom. Do you cook?
Hugo: Sí, a menudo. Me encanta cocinar. Pero siempre limpio la cocina después. | Yes, often. I love cooking. But I always clean the kitchen afterwards.
Clara: Muy bien. ¿Y por las noches? ¿Te acuestas tarde? | Very good. And at night? Do you go to bed late?
Hugo: No, casi nunca. Normalmente me acuesto a las once y media. | No, hardly ever. I usually go to bed at half past eleven.
Clara: ¿Tocas algún instrumento? El chico anterior toca la batería... | Do you play an instrument? The previous guy plays the drums...
Hugo: No, no toco nada. Pero a veces juego a videojuegos con auriculares. | No, I don't play anything. But sometimes I play video games with headphones.
Clara: ¿Y los fines de semana? | And at weekends?
Hugo: Los sábados juego al fútbol por la mañana y por la tarde visito a mis padres. Vuelvo el domingo por la noche. | On Saturdays I play football in the morning and in the afternoon I visit my parents. I come back on Sunday night.
Clara: ¡Eres el compañero ideal! | You're the ideal flatmate!`,
    q: [
      'm|What time does Hugo get up on weekdays?|*7:00|8:30|7:30',
      'm|How long is his shower?|*five minutes|fifteen minutes|half an hour',
      'm|Why is a short shower important for Clara?|*there is only one bathroom|water is expensive|she showers at the same time',
      'm|How often does Hugo cook?|*often|never|sometimes',
      'tf|Hugo siempre limpia la cocina después de cocinar.|T',
      'm|What time does he usually go to bed?|*11:30|midnight|10:30',
      'm|What did the previous flatmate do?|*play the drums|cook a lot|go to bed late',
      'm|What does Hugo do on Saturday mornings?|*plays football|visits his parents|plays video games',
      'm|When does he come back home at the weekend?|*Sunday night|Saturday night|Monday morning'
    ]
  },
  production: {
    writing: `Answer the magazine survey yourself: are you an early bird or a night owl? Write **80–100 words** about your routine:
- at least **five reflexive verbs** (*me despierto, me levanto…*)
- at least **three stem-changing verbs** (*empiezo, vuelvo, prefiero…*)
- frequency expressions (*siempre, a veces, nunca…*)
- sequence words (*primero, después, luego, antes de…*)`,
    words: '80–100',
    model: `Soy un poco noctámbula. Entre semana me despierto a las siete y media, pero me levanto a las ocho menos cuarto. Primero me ducho y me visto, y luego desayuno un café muy rápido. Empiezo a trabajar a las nueve. Vuelvo a casa a las seis. Por la tarde, a veces juego al tenis y casi siempre cocino. Después de cenar, leo o veo una serie. Nunca me acuesto antes de las doce. Los domingos duermo hasta las diez y no me pongo el despertador.`,
    checklist: ['Reflexive pronouns match the subject (*me levanto*, *se ducha*)', 'Stem changes in the right forms (not with *nosotros*)', '*no … nunca* when *nunca* goes after the verb', '*antes de / después de* + infinitive'],
    speaking: `Describe your perfect day aloud (*Mi día perfecto*): from the moment you wake up until you go to bed. Then describe the routine of someone you live with, using the third person (*se levanta, se ducha, vuelve…*).`
  }
});
