SP.unit({
  id: 'a1u06',
  title: 'Un día normal: Daily life and time',
  time: '9–10 hours over one week',
  goals: [
    'Conjugate regular **-ar, -er, -ir** verbs in the present tense',
    'Talk about what you do on a normal day: work, study, meals',
    'Tell the time and say at what time things happen',
    'Use the days of the week and parts of the day',
    'Ask about other people\'s routines'
  ],
  culture: {
    title: 'Spanish time is different',
    text: `Spain runs on a famously late schedule:
| Meal | Typical time in Spain |
|---|---|
| **el desayuno** (breakfast) | 7:30–9:00 (light: coffee and toast) |
| **el almuerzo** (mid-morning snack) | 11:00 |
| **la comida** (lunch: the main meal) | 14:00–15:30 |
| **la merienda** (afternoon snack) | 18:00 |
| **la cena** (dinner) | 21:00–22:30 |

Many shops close at lunchtime (14:00–17:00) and reopen until 20:30 or 21:00. In Latin America schedules are usually closer to those in the US or UK, and *el almuerzo* often means lunch.

> The 24-hour clock is used for timetables (*el tren sale a las 18:45*), but in conversation people say *a las siete menos cuarto de la tarde*.`
  },
  vocab: `
# Regular verbs -ar
trabajar = to work
estudiar = to study
hablar = to speak, to talk
llegar = to arrive
desayunar = to have breakfast
cenar = to have dinner
cocinar = to cook
escuchar = to listen (to)
mirar = to look (at), to watch
tomar = to take; to have (food/drink)
comprar = to buy
llamar = to call
terminar = to finish
descansar = to rest
caminar = to walk
# Regular verbs -er
comer = to eat; to have lunch
beber = to drink
leer = to read
aprender = to learn
comprender = to understand
correr = to run
ver = to see, to watch ; irregular «yo»: veo
# Regular verbs -ir
vivir = to live
escribir = to write
abrir = to open
compartir = to share
subir = to go up, to upload
recibir = to receive
# Time & days
la hora = hour; time (on the clock)
¿qué hora es? = what time is it?
¿a qué hora…? = at what time…?
en punto = o'clock (exactly)
y cuarto = quarter past
y media = half past
menos cuarto = quarter to
el mediodía = midday, noon
la medianoche = midnight
por la mañana = in the morning
por la tarde = in the afternoon/evening
por la noche = at night
el lunes = Monday
el martes = Tuesday
el miércoles = Wednesday
el jueves = Thursday
el viernes = Friday
el sábado = Saturday
el domingo = Sunday
el fin de semana = the weekend
todos los días = every day
temprano = early
tarde = late
# Meals & daily life
el desayuno = breakfast
la comida = lunch; food
la cena = dinner
la oficina = office
el trabajo = work, job
el colegio = (primary) school
los deberes = homework
el autobús = bus
`,
  grammar: [
    {
      title: 'Present tense: regular -ar, -er, -ir verbs',
      explain: `
Spanish verbs are listed in the **infinitive**, which ends in **-ar, -er** or **-ir**. To conjugate a regular verb, remove the ending and add the endings for each person.

| | habl**ar** | com**er** | viv**ir** |
|---|---|---|---|
| yo | habl**o** | com**o** | viv**o** |
| tú | habl**as** | com**es** | viv**es** |
| él / ella / usted | habl**a** | com**e** | viv**e** |
| nosotros/as | habl**amos** | com**emos** | viv**imos** |
| vosotros/as | habl**áis** | com**éis** | viv**ís** |
| ellos / ellas / ustedes | habl**an** | com**en** | viv**en** |

> **-er** and **-ir** verbs share all endings except *nosotros* (*-emos / -imos*) and *vosotros* (*-éis / -ís*).
> The *yo* form always ends in **-o**.

The Spanish present tense covers three English forms: *hablo* = "I speak", "I'm speaking" or "I do speak". It is also often used for the near future: *Mañana trabajo* = "I'm working tomorrow".

>> Trabajo en un banco. | I work in a bank.
>> ¿Comes en casa o en el trabajo? | Do you eat at home or at work?
>> Mis hijos aprenden inglés en el colegio. | My children learn English at school.
>> Vivimos en el centro. | We live in the centre.
>> ¿Qué estudiáis vosotros? | What are you (all) studying?

## Negatives and questions
>> No bebo café. | I don't drink coffee.
>> ¿Escribes muchos correos? | Do you write a lot of emails?
>> ¿Dónde trabaja tu madre? | Where does your mother work?`,
      ex: [
        'f|Yo {trabajo} en una oficina.|(trabajar)',
        'f|¿Tú {estudias} medicina?|(estudiar)',
        'f|Mi padre {cocina} muy bien.|(cocinar)',
        'f|Nosotros {cenamos} a las nueve.|(cenar)',
        'f|Ellos {hablan} tres idiomas.|(hablar)',
        'f|Yo no {bebo} alcohol.|(beber)',
        'f|¿Qué {lees} ahora?|(leer, tú)',
        'f|Mis amigos {comen} en un restaurante.|(comer)',
        'f|Nosotros {aprendemos} español.|(aprender)',
        'f|¿Dónde {vives}?|(vivir, tú)',
        'f|Mi hermana {escribe} novelas.|(escribir)',
        'f|Nosotros {vivimos} en Bilbao.|(vivir)',
        'f|¿Vosotros {compartís} piso?|(compartir)',
        'f|La tienda {abre} a las diez.|(abrir)',
        'f|¿Vosotros {habláis} francés?|(hablar)',
        'm|"Mañana trabajo" means…|*I\'m working tomorrow|I worked yesterday|I work every morning',
        'm|Nosotros ___ en un piso pequeño.|*vivimos|vivemos|vivamos',
        'm|Ellas ___ mucho.|*leen|lean|leyen',
        't|I don\'t eat meat.|No como carne.|Yo no como carne.',
        't|Where do you work? (informal)|¿Dónde trabajas?|¿Dónde trabajas tú?',
        't|We study Spanish on Mondays.|Estudiamos español los lunes.|Nosotros estudiamos español los lunes.',
        'c|Yo vivo en Londres y trabaja en un hotel.|Yo vivo en Londres y trabajo en un hotel.|Vivo en Londres y trabajo en un hotel.|Él vive en Londres y trabaja en un hotel.|Ella vive en Londres y trabaja en un hotel.',
        'c|Nosotros comimos a las dos todos los días.|Nosotros comemos a las dos todos los días.|Comemos a las dos todos los días.|Nosotros comíamos a las dos todos los días.|Comíamos a las dos todos los días.'
      ]
    },
    {
      title: 'Telling the time',
      explain: `
## ¿Qué hora es? (What time is it?)
Use **es la una** for 1 o'clock and **son las…** for all other hours.
| Time | Spanish |
|---|---|
| 1:00 | Es **la una** (en punto). |
| 2:00 | Son **las dos** (en punto). |
| 3:05 | Son las tres **y cinco**. |
| 4:15 | Son las cuatro **y cuarto**. |
| 5:30 | Son las cinco **y media**. |
| 6:40 | Son las siete **menos veinte**. |
| 7:45 | Son las ocho **menos cuarto**. |
| 12:00 | Son las doce. / Es **mediodía**. / Es **medianoche**. |

> After half past, Spanish counts **down to the next hour**: 6:40 = "seven minus twenty".

## ¿A qué hora…? (At what time…?)
Use **a la / a las**:
>> —¿A qué hora empieza la clase? —A las nueve y media. | What time does the class start? At half past nine.
>> Como a la una y cuarto. | I have lunch at quarter past one.

## Parts of the day
With a time: **de la mañana / de la tarde / de la noche**. Without a time: **por la mañana / por la tarde / por la noche**.
>> Trabajo por la mañana. | I work in the morning.
>> Llego a casa a las siete de la tarde. | I get home at seven in the evening.
>> Ceno a las diez de la noche. | I have dinner at ten at night.
!> "Tarde" covers both **afternoon and early evening** (until about 8–9 p.m.).`,
      ex: [
        'm|1:00|*Es la una.|Son las una.|Es el uno.',
        'm|3:15|*Son las tres y cuarto.|Son las tres menos cuarto.|Es las tres y quince.',
        'm|8:30|*Son las ocho y media.|Son las nueve menos media.|Son las ocho y medio.',
        'm|9:45|*Son las diez menos cuarto.|Son las nueve menos cuarto.|Son las nueve y cuarenta y cinco minutos.',
        'm|5:40|*Son las seis menos veinte.|Son las cinco menos veinte.|Son las seis y veinte.',
        'm|10:10|*Son las diez y diez.|Son las once menos diez.|Es las diez y diez.',
        'f|(2:00) Son las {dos} en punto.|',
        'f|(7:20) Son las siete y {veinte}.|',
        'f|(11:50) Son las doce {menos} diez.|',
        'f|(1:30) {Es} la una y {media}.|',
        'f|La clase empieza {a} {las} nueve.|',
        'f|Desayuno a las ocho de la {mañana}.|(in the morning)',
        'f|Trabajo {por} la tarde.|(no specific time)',
        'm|"Ceno a las diez ___"|*de la noche|por la noche|en la noche',
        't|What time is it?|¿Qué hora es?',
        't|It\'s half past four.|Son las cuatro y media.',
        't|At what time do you have dinner? (informal)|¿A qué hora cenas?|¿A qué hora cenas tú?',
        'c|Son la una y cuarto.|Es la una y cuarto.'
      ]
    },
    {
      title: 'Days of the week and frequency',
      explain: `
## Days
| | |
|---|---|
| lunes | Monday |
| martes | Tuesday |
| miércoles | Wednesday |
| jueves | Thursday |
| viernes | Friday |
| sábado | Saturday |
| domingo | Sunday |
- Days are **masculine** and written with a **small letter**.
- To say "on Monday" use **el**: *El lunes tengo un examen* (this coming Monday).
- To say "on Mondays" (every Monday) use **los**: *Los lunes trabajo en casa*.
- Days ending in **-s** don't change in the plural: *el lunes → los lunes*. *Sábado* and *domingo* add **-s**: *los sábados, los domingos*.
!> Don't use "en": ~~en lunes~~ ✗ → **el lunes** ✓.

## Expressions of time
| | |
|---|---|
| todos los días | every day |
| todas las mañanas / tardes / noches | every morning / afternoon / night |
| de lunes a viernes | from Monday to Friday |
| el fin de semana / los fines de semana | (at) the weekend / at weekends |
| desde … hasta … | from … until … |
| de … a … | from … to … |
>> Trabajo de lunes a viernes, de nueve a cinco. | I work Monday to Friday, nine to five.
>> Los sábados como con mis padres. | On Saturdays I have lunch with my parents.
>> Todos los días leo el periódico. | I read the newspaper every day.`,
      ex: [
        'm|The day after Monday is…|*martes|miércoles|jueves',
        'm|The day before Sunday is…|*sábado|viernes|lunes',
        'm|"On Fridays I go to the gym": ___ voy al gimnasio.|*Los viernes|En viernes|El viernes',
        'm|"This Thursday I have an exam": ___ tengo un examen.|*El jueves|Los jueves|En jueves',
        'm|Plural of "el sábado"|*los sábados|los sábado|las sábados',
        'f|Trabajo de lunes {a} viernes.|',
        'f|{Los} domingos descanso.|(every Sunday)',
        'f|Desayuno café {todos} {los} días.|(every day)',
        'f|La tienda abre {de} nueve {a} dos.|(from 9 to 2)',
        'f|Hoy es lunes, mañana es {martes}.|',
        'f|Hoy es jueves, mañana es {viernes}.|',
        'f|Hoy es sábado, mañana es {domingo}.|',
        't|I work at weekends.|Trabajo los fines de semana.|Trabajo el fin de semana.',
        't|On Tuesdays I study Spanish.|Los martes estudio español.|Estudio español los martes.',
        't|Every morning I run in the park.|Todas las mañanas corro en el parque.|Corro en el parque todas las mañanas.',
        'c|En lunes trabajo en casa.|Los lunes trabajo en casa.|El lunes trabajo en casa.',
        'c|Trabajo de Lunes a Viernes.|Trabajo de lunes a viernes.'
      ]
    }
  ],
  reading: {
    title: 'Un día en la vida de Carmen',
    intro: 'An article from a magazine series about people\'s daily lives. This week: a baker in Seville.',
    text: `Carmen Ruiz tiene cuarenta y dos años y es panadera. Vive en Sevilla con su marido, Antonio, y sus dos hijos. Su día empieza muy temprano: a las cuatro de la mañana. Toma un café y camina a la panadería, que está a cinco minutos de su casa.

Desde las cuatro y media hasta las siete, Carmen y su compañero preparan el pan. A las siete abren la tienda. Muchos vecinos compran pan y cruasanes antes de trabajar. "Es mi momento favorito del día", dice Carmen. "Hablo con todo el mundo".

Carmen termina de trabajar a las dos de la tarde. Come en casa con su familia, normalmente a las tres. Después descansa una hora en el sofá. Por la tarde ayuda a sus hijos con los deberes, lee o escucha la radio.

La familia cena a las nueve, más temprano que muchas familias españolas. "Mi día empieza a las cuatro, ¡no ceno a las diez y media!", explica Carmen. Los domingos la panadería no abre y Carmen duerme hasta las diez.`,
    gloss: `
la panadera = baker (f.)
la panadería = bakery
empieza = it starts
el compañero = colleague, partner
preparan = they prepare
el pan = bread
el cruasán = croissant
antes de = before
el momento = moment
todo el mundo = everybody
después = afterwards
ayuda = helps
más temprano que = earlier than
duerme = sleeps
explica = explains`,
    q: [
      'm|What is Carmen\'s job?|*baker|nurse|teacher',
      'm|What time does she get up?|*4 a.m.|7 a.m.|2 a.m.',
      'm|How does she get to work?|*she walks|by bus|by car',
      'tf|La tienda abre a las siete de la mañana.|T',
      'm|What is her favourite moment of the day?|*when she talks to customers in the morning|lunch|the evening',
      'm|What time does she finish work?|*2 p.m.|3 p.m.|7 p.m.',
      'tf|Carmen come en la panadería.|F',
      'm|What does she do in the afternoon?|*helps her children with homework, reads or listens to the radio|works again|goes to the gym',
      'm|Why does the family have dinner at nine?|*because Carmen starts work very early|because the children have school|because Antonio works at night',
      'tf|Los domingos Carmen trabaja.|F'
    ]
  },
  listening: {
    title: 'Horarios diferentes',
    intro: 'Two flatmates, Nico and Bea, try to find a time to have dinner together this week.',
    script: `Nico: Bea, ¿cenamos juntos esta semana? | Bea, shall we have dinner together this week?
Bea: ¡Vale! Pero es difícil. Yo trabajo por la tarde, de tres a diez. | OK! But it's difficult. I work in the afternoon, from three to ten.
Nico: ¿Todos los días? | Every day?
Bea: De lunes a jueves. El viernes termino a las seis. | Monday to Thursday. On Friday I finish at six.
Nico: Pues yo los viernes tengo clase de guitarra a las siete y media. | Well, on Fridays I have a guitar class at half past seven.
Bea: ¿Y a qué hora terminas? | And what time do you finish?
Nico: A las nueve menos cuarto. Llego a casa a las nueve y cuarto, más o menos. | At quarter to nine. I get home at quarter past nine, more or less.
Bea: Perfecto. Entonces el viernes cenamos a las nueve y media. | Perfect. So on Friday we have dinner at half past nine.
Nico: ¡Genial! ¿Quién cocina? | Great! Who's cooking?
Bea: Tú, claro. Yo compro el vino. | You, of course. I'll buy the wine.
Nico: Vale, cocino yo. ¿Comemos pasta? | OK, I'll cook. Shall we have pasta?
Bea: Uf, no, como pasta todos los días en el trabajo. ¿Una tortilla? | Ugh, no, I eat pasta every day at work. A Spanish omelette?
Nico: ¡Hecho! | Deal!`,
    q: [
      'm|What are Bea\'s working hours Monday to Thursday?|*3 p.m. to 10 p.m.|9 a.m. to 3 p.m.|3 p.m. to 6 p.m.',
      'm|What time does Bea finish on Friday?|*6 p.m.|10 p.m.|7:30 p.m.',
      'm|What does Nico do on Fridays?|*a guitar class|works late|cooks',
      'm|What time does Nico\'s class finish?|*8:45|9:15|7:30',
      'm|When will they have dinner?|*Friday at 9:30|Thursday at 9|Friday at 7:30',
      'm|Who is going to cook?|*Nico|Bea|both',
      'tf|Bea compra el vino.|T',
      'm|Why doesn\'t Bea want pasta?|*she eats it every day at work|she doesn\'t like it|it\'s expensive',
      'm|"¡Hecho!" means…|*Deal!|Done cooking!|Hurry up!'
    ]
  },
  production: {
    writing: `Describe a normal weekday and a normal Sunday in your life (**70–90 words**). Use at least **eight different regular verbs** and give times:
- when you get to work/school, have meals, finish
- what you do in the afternoon and evening
- what you do differently on Sundays (*Los domingos…*)`,
    words: '70–90',
    model: `De lunes a viernes trabajo en una oficina en el centro. Desayuno a las siete y media y llego al trabajo a las nueve menos cuarto. Normalmente como un bocadillo a la una. Termino a las cinco y media. Por la tarde camino en el parque o estudio español. Ceno a las ocho y miro la tele. Los domingos no trabajo: desayuno tarde, leo el periódico y como con mi familia. Por la noche llamo a mis amigos.`,
    checklist: ['At least eight regular verbs, correctly conjugated', 'Times with *a la una / a las…*', '*por la mañana/tarde/noche* vs *de la mañana…*', '*Los domingos…* for habits; days in lower case'],
    speaking: `Interview yourself, answering aloud in full sentences: *¿A qué hora desayunas? ¿Dónde comes? ¿Qué haces por la tarde? ¿A qué hora cenas? ¿Qué haces los sábados?* Then say the time aloud every hour of your day today: *Son las…*`
  }
});
