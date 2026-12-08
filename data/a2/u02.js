SP.unit({
  id: 'a2u02',
  title: 'Vidas: Biographies',
  time: '10–11 hours over one week',
  goals: [
    'Form the **pretérito indefinido** of regular verbs',
    'Narrate finished events in the past: *ayer, el año pasado, en 1990…*',
    'Tell the life story of a person (yours or a famous one)',
    'Say years and dates; use *hace* + time (*ago*) and *durante*',
    'Choose between pretérito perfecto and indefinido'
  ],
  culture: {
    title: 'Great lives from the Spanish-speaking world',
    text: `- **Frida Kahlo** (México, 1907–1954): painter famous for her self-portraits, painted after a terrible bus accident.
- **Gabriel García Márquez** (Colombia, 1927–2014): Nobel Prize in Literature 1982, author of *Cien años de soledad*.
- **Rosalía de Castro** (España, 1837–1885): poet who wrote in Galician and Spanish.
- **Ernesto "Che" Guevara** (Argentina, 1928–1967): medical student, traveller and revolutionary.
- **Isabel Allende** (Chile, born in Peru, 1942): one of the most-read Spanish-language novelists in the world.

> Each of these people has a fascinating biography. Try reading short versions on Spanish Wikipedia: biographies are the classic A2 text type!`
  },
  vocab: `
# Life events
nacer = to be born
crecer = to grow up
morir (o>ue) = to die ; past: murió
estudiar = to study
terminar la carrera = to finish one's degree
graduarse = to graduate
empezar a trabajar = to start working
conseguir un trabajo = to get a job
casarse (con) = to get married (to)
divorciarse = to get divorced
separarse = to separate
tener un hijo = to have a child
mudarse = to move (house)
emigrar = to emigrate
jubilarse = to retire
viajar = to travel
recibir = to receive
ganar un premio = to win a prize
publicar = to publish
pintar = to paint
componer = to compose
inventar = to invent
descubrir = to discover
fundar = to found
luchar = to fight
cambiar = to change
# People & things
la vida = life
la infancia = childhood
la juventud = youth
la carrera = career; university degree
el título = degree, qualification; title
la boda = wedding
el nacimiento = birth
la muerte = death
el pintor / la pintora = painter
el escritor / la escritora = writer
el científico / la científica = scientist
el cantante / la cantante = singer
el actor / la actriz = actor / actress
el deportista / la deportista = sportsperson
el político / la política = politician
la obra = work (of art)
la novela = novel
el cuadro = painting
# Time expressions (past)
ayer = yesterday
anteayer = the day before yesterday
anoche = last night
el lunes pasado = last Monday
la semana pasada = last week
el mes pasado = last month
el año pasado = last year
hace dos años = two years ago
en 1998 = in 1998
el siglo = century
durante = during, for
desde … hasta … = from … until …
al año siguiente = the following year
después de + inf. = after …ing
años más tarde = years later
`,
  grammar: [
    {
      title: 'Pretérito indefinido: regular verbs',
      explain: `
The **pretérito indefinido** (also called *pretérito perfecto simple*) is used for **finished** actions in a **finished** period of time: *ayer, el año pasado, en 2010*. It is like the English simple past (*I spoke, I ate*).

| | habl**ar** | com**er** | viv**ir** |
|---|---|---|---|
| yo | habl**é** | com**í** | viv**í** |
| tú | habl**aste** | com**iste** | viv**iste** |
| él / ella / usted | habl**ó** | com**ió** | viv**ió** |
| nosotros/as | habl**amos** | com**imos** | viv**imos** |
| vosotros/as | habl**asteis** | com**isteis** | viv**isteis** |
| ellos / ustedes | habl**aron** | com**ieron** | viv**ieron** |

- **-er** and **-ir** verbs have **identical** endings.
- The accents on **-é, -í, -ó, -ió** are essential: *hablo* (I speak) vs **habló** (he/she spoke).
- **Nosotros** -ar and -ir forms are the same as the present: *hablamos, vivimos*. Context tells you which.

## Spelling changes (yo form) to keep the sound
| | | |
|---|---|---|
| -car → **-qué** | buscar → **busqué**, tocar → toqué | (c + é would sound "th/s") |
| -gar → **-gué** | llegar → **llegué**, jugar → jugué, pagar → pagué | (g + é would sound like j) |
| -zar → **-cé** | empezar → **empecé**, cruzar → crucé | (z is not written before e) |

## -er/-ir with a vowel before the ending: i → y
leer → **leyó, leyeron**; creer → **creyó**; oír → **oyó, oyeron**; construir → **construyó**.

>> Ayer trabajé hasta las nueve. | Yesterday I worked until nine.
>> ¿Cenaste en casa anoche? | Did you have dinner at home last night?
>> Picasso nació en Málaga en 1881. | Picasso was born in Málaga in 1881.
>> Mis abuelos se casaron en 1965. | My grandparents got married in 1965.
>> Llegué tarde y perdí el tren. | I arrived late and missed the train.`,
      ex: [
        'f|Ayer yo {trabajé} mucho.|(trabajar)',
        'f|¿Tú {estudiaste} anoche?|(estudiar)',
        'f|Cervantes {nació} en 1547.|(nacer)',
        'f|Nosotros {cenamos} en un restaurante el sábado.|(cenar)',
        'f|Mis padres se {casaron} en Lima.|(casarse)',
        'f|¿Vosotros {visteis} la película?|(ver)',
        'f|Yo {comí} paella el domingo.|(comer)',
        'f|Mi hermano {vivió} dos años en Chile.|(vivir)',
        'f|Ellos {escribieron} muchas cartas.|(escribir)',
        'f|¿{Bebiste} mucho en la fiesta?|(beber, tú)',
        'f|Yo {llegué} a las nueve.|(llegar)',
        'f|Yo {busqué} las llaves por toda la casa.|(buscar)',
        'f|Yo {empecé} a estudiar español en 2023.|(empezar)',
        'f|Ella {leyó} el libro en dos días.|(leer)',
        'f|¿{Oíste} la noticia?|(oír, tú)',
        'm|"He spoke" vs "I speak":|*habló / hablo|hablo / habló',
        'm|Which is correct?|*Yo pagué la cuenta.|Yo pagé la cuenta.|Yo pagó la cuenta.',
        'm|"Ellos ___ en 2010." (mudarse)|*se mudaron|se mudieron|se mudó',
        't|I was born in 1995.|Nací en 1995.|Nací en mil novecientos noventa y cinco.|Yo nací en 1995.',
        't|We lived in Madrid for two years.|Vivimos en Madrid durante dos años.|Vivimos dos años en Madrid.|Vivimos en Madrid dos años.',
        't|Did you call your mother yesterday? (informal)|¿Llamaste a tu madre ayer?|¿Ayer llamaste a tu madre?',
        'c|Ayer yo hablo con mi jefe.|Ayer yo hablé con mi jefe.|Ayer hablé con mi jefe.',
        'c|Ella nació en 1990 y crecí en Bogotá.|Ella nació en 1990 y creció en Bogotá.|Yo nací en 1990 y crecí en Bogotá.'
      ]
    },
    {
      title: 'Dates, years, hace and durante',
      explain: `
## Saying years
Years are said like normal numbers:
| | |
|---|---|
| 1492 | mil cuatrocientos noventa y dos |
| 1975 | mil novecientos setenta y cinco |
| 2008 | dos mil ocho |
| 2026 | dos mil veintiséis |
- **en** + year: *en 1992*. **el** + full date: *el 12 de octubre de 1492*.
- Decades: *los años ochenta* (the eighties). Centuries: *el siglo XX* (*veinte*), using Roman numerals.

## Hace + time = ago
>> Me mudé a Valencia hace tres años. | I moved to Valencia three years ago.
>> Hace un mes que la vi. / La vi hace un mes. | I saw her a month ago.
>> ¿Cuándo empezaste? —Hace dos semanas. | When did you start? Two weeks ago.

## Durante / desde… hasta… / de… a…
>> Trabajé en un banco durante cinco años. | I worked in a bank for five years.
>> Vivió en París desde 1920 hasta 1935. | She lived in Paris from 1920 until 1935.
>> Estudió de 2015 a 2019. | He studied from 2015 to 2019.

## Linking events in a biography
*primero, después, luego, más tarde, al año siguiente, dos años después, a los veinte años (at the age of 20), al terminar la carrera (on finishing the degree), finalmente.*
>> A los dieciocho años se fue a Madrid. Dos años después, conoció a su marido. | At eighteen she went to Madrid. Two years later, she met her husband.`,
      ex: [
        'm|1984|*mil novecientos ochenta y cuatro|diecinueve ochenta y cuatro|mil nueve ochenta y cuatro',
        'm|2015|*dos mil quince|veinte quince|dos mil y quince',
        'm|"three years ago"|*hace tres años|tres años hace|desde tres años',
        'm|"for five years" (finished)|*durante cinco años|hace cinco años|desde cinco años',
        'm|"at the age of twenty"|*a los veinte años|en veinte años|con veinte años de edad',
        'm|"the eighties"|*los años ochenta|las ochentas|los ochentas años',
        'f|Llegué a Londres {hace} dos meses.|(ago)',
        'f|Vivimos allí {durante} diez años.|(for)',
        'f|Trabajó en Roma {desde} 2001 {hasta} 2005.|(from… until…)',
        'f|Se casaron {en} 2012.|',
        'f|Colón llegó a América {el} 12 de octubre de 1492.|',
        'f|Picasso vivió en el siglo {veinte/XX}.|(20th)',
        't|I started university two years ago.|Empecé la universidad hace dos años.|Hace dos años empecé la universidad.',
        't|She worked there for three years.|Trabajó allí durante tres años.|Trabajó allí tres años.',
        't|At the age of 18, he moved to Madrid.|A los dieciocho años se mudó a Madrid.|A los 18 años se mudó a Madrid.',
        'c|Me casé antes tres años.|Me casé hace tres años.'
      ]
    },
    {
      title: 'Pretérito perfecto or indefinido?',
      explain: `
Both describe completed actions. The difference is **the time period**: does it include the present or not?

| Pretérito perfecto (*he hablado*) | Pretérito indefinido (*hablé*) |
|---|---|
| period **not finished**: *hoy, esta semana, este año* | period **finished**: *ayer, la semana pasada, en 2019* |
| experiences without a date: *¿Has estado en Perú?* | specific moment: *Estuve en Perú en 2019.* |
| *alguna vez, nunca, ya, todavía no* | *ayer, anoche, hace dos años, el lunes pasado* |

>> Este año he viajado mucho. El año pasado viajé poco. | This year I've travelled a lot. Last year I travelled little.
>> —¿Has estado alguna vez en Cuba? —Sí, estuve en 2018. | Have you ever been to Cuba? Yes, I was there in 2018.
>> Hoy he comido sopa. Ayer comí pescado. | Today I had soup. Yesterday I had fish.

> Remember the Latin American use (culture note, Unit 1): many speakers use the indefinido in both columns. In Spain, keep the two separate.`,
      ex: [
        'm|Ayer ___ al cine.|*fui|he ido',
        'm|Esta semana ___ mucho.|*he trabajado|trabajé',
        'm|En 2015 ___ a Japón.|*viajé|he viajado',
        'm|¿Alguna vez ___ el tequila?|*has probado|probaste',
        'm|Hace dos años ___ a mi novia.|*conocí|he conocido',
        'm|Hoy ___ temprano.|*me he levantado|me levanté',
        'm|El verano pasado ___ en la playa.|*estuvimos|hemos estado',
        'm|Todavía no ___ el libro.|*he terminado|terminé',
        'f|Anoche {cené} con Laura.|(cenar, yo; finished time: use indefinido)',
        'f|Este mes {he} {ahorrado} mucho dinero.|(ahorrar, yo)',
        'f|El lunes pasado mi hijo {empezó} el colegio.|(empezar)',
        'f|Nunca {he} {visto} un oso.|(ver, yo)',
        't|Yesterday I worked until eight.|Ayer trabajé hasta las ocho.',
        't|Today I have worked a lot.|Hoy he trabajado mucho.',
        't|Last year we travelled to Mexico.|El año pasado viajamos a México.',
        'c|Ayer he visto a tu hermano.|Ayer vi a tu hermano.',
        'c|Esta mañana bebí tres cafés y ahora estoy nervioso.|Esta mañana he bebido tres cafés y ahora estoy nervioso.'
      ]
    }
  ],
  reading: {
    title: 'Frida Kahlo: una vida de color y dolor',
    intro: 'A short biography from an encyclopedia for students.',
    text: `Frida Kahlo nació el 6 de julio de 1907 en Coyoacán, un barrio de la Ciudad de México, en la famosa Casa Azul. Su padre era un fotógrafo alemán y su madre era mexicana. A los seis años, Frida sufrió una enfermedad, la polio, y desde entonces tuvo una pierna más delgada que la otra.

En 1922 empezó a estudiar en la Escuela Nacional Preparatoria. Quería ser médica. Pero el 17 de septiembre de 1925, cuando tenía dieciocho años, sufrió un terrible accidente: el autobús en el que viajaba chocó con un tranvía. Frida pasó muchos meses en la cama. Allí, aburrida y con mucho dolor, empezó a pintar. Su madre le regaló un espejo especial para la cama y Frida pintó sus primeros autorretratos.

En 1929 se casó con el famoso pintor Diego Rivera, veinte años mayor que ella. Su relación fue muy complicada: se divorciaron en 1939 y se casaron otra vez un año después. Juntos vivieron en Estados Unidos y viajaron por Europa. En 1938 Frida presentó su primera exposición individual en Nueva York y en 1939 el museo del Louvre de París compró uno de sus cuadros.

Frida murió en la Casa Azul el 13 de julio de 1954, a los cuarenta y siete años. Pintó unas doscientas obras, más de cincuenta son autorretratos. Hoy la Casa Azul es un museo que visitan miles de personas cada año.`,
    gloss: `
era = was (description)
sufrir = to suffer
la enfermedad = illness
tuvo = she had (irregular)
quería = she wanted
cuando tenía = when she was (age)
en el que viajaba = in which she was travelling
chocar = to crash
el tranvía = tram
el dolor = pain
regalar = to give (as a present)
el autorretrato = self-portrait
mayor que = older than
fue = was (event)
otra vez = again
presentar = to present, to show
individual = solo
unas doscientas = about two hundred`,
    q: [
      'm|Where was Frida born?|*in Coyoacán, Mexico City|in Germany|in New York',
      'm|Where was her father from?|*Germany|Mexico|France',
      'm|What happened when she was six?|*she had polio|she started painting|she moved to the US',
      'm|What did she want to be?|*a doctor|a painter|a photographer',
      'm|What happened in 1925?|*she had a terrible bus accident|she got married|she had her first exhibition',
      'm|How did she start painting?|*in bed, with a special mirror her mother gave her|at school|with Diego Rivera',
      'tf|Diego Rivera era más joven que Frida.|F',
      'm|What happened in 1939?|*they divorced, and the Louvre bought one of her paintings|they got married for the first time|she died',
      'm|How many of her works are self-portraits?|*more than fifty|about two hundred|twenty',
      'tf|Hoy la Casa Azul es un museo.|T'
    ]
  },
  listening: {
    title: 'La historia de mis abuelos',
    intro: 'Tomás tells his friend Lena how his grandparents met.',
    script: `Lena: Tomás, ¿quiénes son las personas de esta foto antigua? | Tomás, who are the people in this old photo?
Tomás: Son mis abuelos, el día de su boda. Se casaron en mil novecientos sesenta y dos. | They're my grandparents, on their wedding day. They got married in 1962.
Lena: ¡Qué guapos! ¿Cómo se conocieron? | How good-looking! How did they meet?
Tomás: Es una historia bonita. Mi abuelo nació en un pueblo de Galicia, pero a los veinte años emigró a Argentina para trabajar. | It's a lovely story. My grandfather was born in a village in Galicia, but at twenty he emigrated to Argentina to work.
Lena: ¿Y tu abuela? | And your grandmother?
Tomás: Ella nació en Buenos Aires. Sus padres también emigraron desde España. Se conocieron en un baile de la comunidad gallega en mil novecientos cincuenta y nueve. | She was born in Buenos Aires. Her parents also emigrated from Spain. They met at a dance of the Galician community in 1959.
Lena: ¡Qué romántico! | How romantic!
Tomás: Sí. Bailaron toda la noche. Mi abuelo la invitó a un café al día siguiente y desde entonces no se separaron nunca. | Yes. They danced all night. My grandfather invited her for a coffee the next day and since then they never separated.
Lena: ¿Y cuándo volvieron a España? | And when did they come back to Spain?
Tomás: En mil novecientos setenta. Abrieron un restaurante en Vigo y trabajaron allí durante treinta años. | In 1970. They opened a restaurant in Vigo and worked there for thirty years.
Lena: ¿Todavía viven? | Are they still alive?
Tomás: Mi abuela sí, tiene ochenta y cinco años. Mi abuelo murió hace tres años. | My grandmother is, she's eighty-five. My grandfather died three years ago.
Lena: Lo siento. | I'm sorry.
Tomás: Gracias. Pero tuvieron una vida muy feliz. Y yo aprendí a cocinar en su restaurante. | Thanks. But they had a very happy life. And I learned to cook in their restaurant.`,
    q: [
      'm|When did Tomás\'s grandparents get married?|*1962|1959|1970',
      'm|Where was his grandfather born?|*in a village in Galicia|in Buenos Aires|in Vigo',
      'm|Why did his grandfather go to Argentina?|*to work|to study|to get married',
      'm|Where did they meet?|*at a dance of the Galician community|in a restaurant|at university',
      'm|What did his grandfather do the next day?|*invited her for a coffee|asked her to marry him|went back to Spain',
      'm|When did they return to Spain?|*1970|1962|1959',
      'm|What did they do in Vigo?|*they opened a restaurant|they worked in a bank|they taught dance',
      'm|How long did they work there?|*30 years|20 years|13 years',
      'tf|El abuelo de Tomás murió hace tres años.|T',
      'm|What did Tomás learn in the restaurant?|*to cook|to dance|to speak Galician'
    ]
  },
  production: {
    writing: `Write the biography of a person you admire, or of someone in your family (**90–110 words**). Use the indefinido and:
- birth (date and place), childhood and studies
- at least four important events with years or *hace…*
- linking words: *a los … años, dos años después, más tarde, al año siguiente, finalmente*
- one sentence about today, using the perfecto or the present`,
    words: '90–110',
    model: `Mi abuela Carmen nació el 3 de mayo de 1948 en un pueblo de Andalucía. Estudió solo hasta los catorce años porque empezó a trabajar en una fábrica de ropa. A los veintidós años se mudó a Barcelona y allí conoció a mi abuelo en el metro. Se casaron en 1972 y tuvieron tres hijos. En 1985 abrió su propia tienda de ropa y trabajó en ella durante treinta años. Se jubiló en 2015. Hace dos años aprendió a usar el móvil y ahora me escribe mensajes todos los días. Este año ha empezado clases de pintura. ¡Es una mujer increíble!`,
    checklist: ['Regular indefinido endings with accents (*nació, estudió, trabajó*)', 'Spelling changes: *llegué, empecé, busqué*', 'Years said correctly; *hace* + time = ago', 'Perfecto only for unfinished periods'],
    speaking: `Tell your own life story aloud in 2–3 minutes, from birth to today: where you were born, where you grew up, studies, jobs, moves, important moments. Use at least ten verbs in the indefinido. Then choose a famous person and tell their biography without notes.`
  }
});
