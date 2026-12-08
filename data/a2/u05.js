SP.unit({
  id: 'a2u05',
  title: 'Contar historias: Telling stories',
  time: '11–12 hours over one week',
  goals: [
    'Combine **indefinido** (events) and **imperfecto** (background) in a story',
    'Use *estaba* + gerund for interrupted actions',
    'Structure a story: *un día, de repente, entonces, al final…*',
    'React to stories (*¡No me digas! ¡Qué miedo! ¿Y qué pasó?*)'
  ],
  culture: {
    title: 'Urban legends and "leyendas"',
    text: `Every Spanish-speaking country has its traditional legends (*leyendas*), told from generation to generation:
- **La Llorona** (Mexico and Central America): the ghost of a woman who cries at night by rivers, looking for her children.
- **El Coco** (Spain and Latin America): the monster that parents mention to make children go to sleep. *¡Que viene el Coco!*
- **La Santa Compaña** (Galicia): a procession of souls that walks through the forests at night.
- **El Cadejo** (Central America): a magical dog, white to protect travellers or black to scare them.

> Ghost stories are a perfect way to practise the past tenses: *Era una noche oscura y llovía… De repente, alguien llamó a la puerta.*`
  },
  vocab: `
# Story structure
una vez = once
un día = one day
hace unos años = a few years ago
aquel día = that day
de repente = suddenly
de pronto = suddenly
en ese momento = at that moment
entonces = then, so
luego = then, later
más tarde = later
mientras = while
cuando = when
al principio = at first
al final = in the end
por fin = finally, at last
al día siguiente = the next day
total, que… = so, anyway… (colloquial)
resulta que… = it turns out that…
# Reacting
¡no me digas! = no way! you don't say!
¡qué miedo! = how scary!
¡qué susto! = what a fright!
¡qué vergüenza! = how embarrassing!
¡qué mala suerte! = what bad luck!
¡qué suerte! = how lucky!
¡qué fuerte! = that's crazy! (colloquial)
¿y qué pasó? = and what happened?
¿y qué hiciste? = and what did you do?
¿en serio? = really?
# Events & accidents
pasar / ocurrir = to happen
suceder = to happen
el accidente = accident
caerse = to fall over ; past: se cayó
chocar = to crash
romperse = to break
perderse (e>ie) = to get lost
encontrar (o>ue) = to find
olvidar = to forget
darse cuenta (de) = to realise
gritar = to shout
llorar = to cry
reírse (e>i) = to laugh
asustarse = to get scared
correr = to run
huir = to run away, to flee
esconderse = to hide
llamar a la policía = to call the police
el ladrón / la ladrona = thief
robar = to steal, to rob
el ruido = noise
la sombra = shadow
el fantasma = ghost
oscuro/a = dark
la tormenta = storm
el relámpago = lightning
el trueno = thunder
# Feelings
nervioso/a = nervous
asustado/a = scared
avergonzado/a = embarrassed
aliviado/a = relieved
sorprendido/a = surprised
tener miedo = to be afraid
`,
  grammar: [
    {
      title: 'Indefinido vs imperfecto in narratives',
      explain: `
In a story, the two tenses work as a team, like a film:
| IMPERFECTO: the **scenery** | INDEFINIDO: the **action** |
|---|---|
| description: time, weather, place, people | events that happen and move the story forward |
| what **was happening** (background) | what **happened** (completed actions) |
| habits | single, specific actions |
| *Era de noche, llovía y yo estaba solo en casa.* | *De repente, sonó el teléfono.* |

>> Hacía sol y los niños jugaban en el parque. De repente, empezó a llover. | It was sunny and the children were playing in the park. Suddenly, it started to rain.
>> Cuando era estudiante, vivía en Salamanca. Allí conocí a mi mujer. | When I was a student, I lived in Salamanca. That's where I met my wife.
>> No fui a clase porque estaba enfermo. | I didn't go to class because I was ill.

## Test: can you answer "and then what?"
- If the verb answers **"what happened next?"** → **indefinido**.
- If it describes **the situation at that moment** → **imperfecto**.

## Same verb, two meanings
| | imperfecto | indefinido |
|---|---|---|
| conocer | *Conocía a Ana.* I knew Ana. | *Conocí a Ana.* I **met** Ana. |
| saber | *Sabía la verdad.* I knew the truth. | *Supe la verdad.* I **found out** the truth. |
| querer | *Quería ir.* I wanted to go. | *No quiso ir.* He **refused** to go. |
| poder | *Podía nadar.* I could (was able to) swim. | *Pude abrir la puerta.* I **managed** to open the door. |
| tener | *Tenía 20 años.* I was 20. | *Tuve un accidente.* I **had** an accident. |`,
      ex: [
        'm|___ las diez de la noche cuando sonó el teléfono.|*Eran|Fueron',
        'm|Ayer ___ un accidente con la moto.|*tuve|tenía',
        'm|Cuando ___ pequeño, vivía en Perú.|*era|fui',
        'm|Mientras yo dormía, el ladrón ___ en la casa.|*entró|entraba',
        'm|El año pasado ___ a mi novia en una fiesta.|*conocí|conocía',
        'm|No fui a trabajar porque ___ muy cansado.|*estaba|estuve',
        'm|Hacía buen tiempo y ___ muchos turistas en la playa.|*había|hubo',
        'm|Ayer ___ la verdad: ¡el regalo era para mí!|*supe|sabía',
        'f|{Llovía} mucho y no {había} nadie en la calle.|(llover, haber)',
        'f|Cuando {llegué} a casa, mi hermano {veía} la tele.|(llegar, yo / ver)',
        'f|{Eran} las tres cuando {empezó} la tormenta.|(ser / empezar)',
        'f|La casa {era} vieja y {tenía} muchas ventanas.|(ser / tener)',
        'f|Ella {tenía} veinte años cuando se {casó}.|(tener / casarse)',
        'f|Ayer no {fui} a clase porque {estaba} enferma.|(ir / estar)',
        't|It was raining when I left the house.|Llovía cuando salí de casa.|Estaba lloviendo cuando salí de casa.',
        't|When I was young, I lived in Madrid.|Cuando era joven, vivía en Madrid.|De joven vivía en Madrid.',
        't|I met my husband in 2010.|Conocí a mi marido en 2010.|Conocí a mi esposo en 2010.',
        'c|Ayer hacía mis deberes y después fui al cine.|Ayer hice mis deberes y después fui al cine.',
        'c|Cuando fui niño, tenía un perro.|Cuando era niño, tenía un perro.'
      ]
    },
    {
      title: 'Interrupted actions: estaba + gerund, mientras, cuando',
      explain: `
## Estaba + gerund (pretérito imperfecto continuo)
To describe an action **in progress** in the past (often interrupted by another):
| estar (imperfecto) | gerund |
|---|---|
| estaba | cocinando |
| estabas | durmiendo |
| estaba | leyendo |
| estábamos | hablando |
| estabais | comiendo |
| estaban | viendo |

>> Estaba duchándome cuando llamaste. | I was having a shower when you called.
>> ¿Qué estabas haciendo a las ocho? | What were you doing at eight?
>> Estábamos cenando cuando se fue la luz. | We were having dinner when the power went off.

## Cuando vs mientras
- **cuando** + indefinido introduces the interruption: *Estaba leyendo **cuando** oí un ruido.*
- **mientras** + imperfecto introduces the background: ***Mientras** yo cocinaba, mi hijo puso la mesa.*
- Two actions in parallel, both imperfecto: ***Mientras** yo cocinaba, mi marido **leía**.*

> *Estaba leyendo* and *leía* are often interchangeable. *Estaba + gerund* puts more emphasis on the action being **in progress** at that exact moment.`,
      ex: [
        'f|Yo {estaba} durmiendo cuando sonó el despertador.|',
        'f|¿Qué {estabas} haciendo ayer a las nueve?|',
        'f|Estábamos {comiendo} cuando llegó Pedro.|(comer)',
        'f|Ellos estaban {viendo} una película cuando se fue la luz.|(ver)',
        'f|Mi madre estaba {leyendo} cuando oyó el ruido.|(leer)',
        'f|{Mientras} yo trabajaba, mis hijos jugaban.|(while)',
        'f|Estaba en el autobús {cuando} vi a mi exnovio.|(when)',
        'm|"I was cooking when the phone rang."|*Estaba cocinando cuando sonó el teléfono.|Estuve cocinando cuando sonaba el teléfono.|Cociné cuando el teléfono sonaba.',
        'm|Mientras ella ___, yo limpiaba la cocina.|*dormía|durmió',
        'm|Estaba conduciendo cuando ___ el accidente.|*vi|veía',
        'm|Which form is correct?|*Estábamos hablando.|Estuvimos hablandos.|Estábamos hablado.',
        't|What were you doing? (informal)|¿Qué estabas haciendo?|¿Qué hacías?',
        't|I was sleeping when you called.|Estaba durmiendo cuando llamaste.|Dormía cuando llamaste.',
        't|While I was studying, my brother was watching TV.|Mientras yo estudiaba, mi hermano veía la tele.|Mientras yo estudiaba, mi hermano estaba viendo la tele.|Mientras estudiaba, mi hermano veía la televisión.',
        'c|Estaba duchando cuando llamaste.|Me estaba duchando cuando llamaste.|Estaba duchándome cuando llamaste.'
      ]
    },
    {
      title: 'Telling and reacting to stories',
      explain: `
## A story in four steps
| Step | Function | Typical language |
|---|---|---|
| 1. Introduction | set the scene (imperfecto) | *Una vez… / Hace unos años… / Era un día… / Yo estaba en…* |
| 2. Event | what happened (indefinido) | *De repente… / En ese momento… / Resulta que…* |
| 3. Development | reactions, consequences | *Entonces… / Luego… / Al principio… pero después…* |
| 4. Ending | outcome, evaluation | *Al final… / Por fin… / ¡Fue increíble! / ¡Qué susto!* |

>> Una vez, hace unos años, estaba en Roma con unos amigos. Era muy tarde y no había taxis. De repente, un señor mayor paró su coche y nos preguntó si necesitábamos ayuda. Al principio teníamos un poco de miedo, pero al final nos llevó al hotel. ¡Era el abuelo del recepcionista! | Once, a few years ago, I was in Rome with some friends. It was very late and there were no taxis. Suddenly, an old man stopped his car and asked if we needed help. At first we were a bit scared, but in the end he took us to the hotel. He was the receptionist's grandfather!

## Listening and reacting
| Surprise | Emotion | Asking for more |
|---|---|---|
| ¡No me digas! | ¡Qué miedo! / ¡Qué susto! | ¿Y qué pasó? |
| ¿En serio? / ¿De verdad? | ¡Qué vergüenza! | ¿Y qué hiciste? |
| ¡Qué fuerte! | ¡Qué mala suerte! / ¡Qué suerte! | ¿Y luego? |
> **¡Qué + noun/adjective!** is the standard exclamation: *¡Qué bonito! ¡Qué miedo! ¡Qué pena!*`,
      ex: [
        'm|To set the scene you use…|*the imperfecto|the indefinido|the present',
        'm|Your friend says: "I lost my passport at the airport." You react:|*¡Qué mala suerte!|¡Qué suerte!|¡Qué bonito!',
        'm|Your friend says: "I won €1,000 in the lottery!" You react:|*¡Qué suerte!|¡Qué vergüenza!|¡Qué susto!',
        'm|Your friend says: "I fell over in front of my boss." You react:|*¡Qué vergüenza!|¡Qué suerte!|¡Qué rico!',
        'm|To ask what happened next:|*¿Y qué pasó?|¿Qué pasa contigo?|¿Qué ha pasado mañana?',
        'm|"Suddenly" =|*de repente|de vez en cuando|después',
        'm|"In the end" =|*al final|en el final|a fin',
        'm|"Resulta que…" means…|*It turns out that…|The result is…|It seems that…',
        'f|{De} repente, alguien abrió la puerta.|(suddenly)',
        'f|Al {principio} no entendía nada, pero después sí.|(at first)',
        'f|¡No me {digas}! ¿Y qué hiciste?|(No way! / You don’t say!)',
        'f|Por {fin} llegamos al hotel a las tres de la mañana.|(finally)',
        't|What a fright!|¡Qué susto!',
        't|And what did you do? (informal)|¿Y qué hiciste?|¿Y qué hiciste tú?',
        'o|Era de noche y de repente oímos un ruido.|It was night and suddenly we heard a noise.'
      ]
    }
  ],
  reading: {
    title: 'La noche del apagón',
    intro: 'A short story published in a creative writing magazine for Spanish learners.',
    text: `Era el último día de noviembre. Hacía mucho frío y llovía sin parar. Clara estaba sola en casa: sus padres estaban de viaje en Lisboa y su hermano Javier dormía en casa de un amigo. Eran las once de la noche y ella estaba viendo una película de terror en el sofá, con una manta y un chocolate caliente.

De repente, se fue la luz. Todo el edificio se quedó a oscuras. Clara buscó su móvil, pero tenía solo un tres por ciento de batería. Encendió la linterna del teléfono y fue a la cocina a buscar velas.

Mientras buscaba en los cajones, oyó un ruido en la puerta. Alguien estaba intentando abrirla. Clara se quedó inmóvil. El corazón le latía muy fuerte. "¿Quién es?", gritó. Nadie contestó. Entonces la puerta se abrió lentamente y apareció una sombra alta y oscura.

Clara cogió una sartén y, sin pensar, corrió hacia la sombra gritando como una loca. En ese momento volvió la luz... y vio a su hermano Javier, con la cara blanca de miedo y las manos en alto.

—¡Clara, soy yo! ¡Soy yo! —dijo él—. Mi amigo estaba enfermo y decidí volver a casa. ¡No podía encontrar la llave en la oscuridad!

Al final los dos se rieron mucho. Pero aquella noche, Clara no terminó de ver la película.`,
    gloss: `
el apagón = power cut
sin parar = non-stop
la manta = blanket
se fue la luz = the power went off
a oscuras = in the dark
encender = to switch on
la linterna = torch
la vela = candle
el cajón = drawer
intentar = to try
quedarse inmóvil = to freeze, to stay still
latir = to beat (heart)
lentamente = slowly
aparecer = to appear
la sartén = frying pan
como una loca = like a madwoman
con las manos en alto = with his hands up
decidir = to decide`,
    q: [
      'm|What was the weather like that night?|*very cold and rainy|snowy|warm',
      'm|Where were Clara\'s parents?|*on a trip in Lisbon|asleep|at a friend\'s house',
      'm|What was Clara doing at 11 p.m.?|*watching a horror film on the sofa|sleeping|cooking',
      'm|Why couldn\'t she use her phone for long?|*it only had 3% battery|it was broken|there was no signal',
      'm|What was she looking for in the kitchen?|*candles|a knife|food',
      'm|What did she hear?|*someone trying to open the door|a scream|the telephone',
      'm|What did Clara grab?|*a frying pan|a candle|her phone',
      'm|Who was the shadow?|*her brother Javier|a thief|her father',
      'm|Why did Javier come home?|*his friend was ill|he forgot something|there was a power cut',
      'tf|Clara terminó de ver la película esa noche.|F'
    ]
  },
  listening: {
    title: '¡No me digas!',
    intro: 'Two colleagues, Sergio and Patricia, chat on Monday morning about their weekends.',
    script: `Patricia: Buenos días, Sergio. ¿Qué tal el fin de semana? | Good morning, Sergio. How was your weekend?
Sergio: Uf, ¡increíble! Pero no por lo que piensas. ¿Sabes qué me pasó el sábado? | Phew, incredible! But not for the reason you think. Do you know what happened to me on Saturday?
Patricia: No, ¿qué? | No, what?
Sergio: Pues estaba en el supermercado haciendo la compra, tan tranquilo, cuando de repente vi a una señora muy mayor que se cayó al suelo. | Well, I was at the supermarket doing the shopping, very relaxed, when suddenly I saw a very old lady fall to the floor.
Patricia: ¡Qué susto! ¿Y qué hiciste? | What a fright! And what did you do?
Sergio: Corrí a ayudarla. Estaba bien, pero no podía levantarse sola. Entonces llamé a una ambulancia y esperé con ella. | I ran to help her. She was all right, but she couldn't get up on her own. So I called an ambulance and waited with her.
Patricia: ¡Qué amable eres! | How kind you are!
Sergio: Espera, que hay más. Mientras esperábamos, empezamos a hablar y... resulta que era la abuela de mi jefe. | Wait, there's more. While we were waiting, we started to talk and... it turns out she was my boss's grandmother.
Patricia: ¡No me digas! ¿En serio? | No way! Seriously?
Sergio: Sí, en serio. Y esta mañana, cuando llegué a la oficina, había una caja de bombones en mi mesa con una tarjeta de mi jefe. | Yes, seriously. And this morning, when I arrived at the office, there was a box of chocolates on my desk with a card from my boss.
Patricia: ¡Qué fuerte! ¿Y qué decía la tarjeta? | That's crazy! And what did the card say?
Sergio: "Gracias por cuidar de mi abuela. Te debo una". | "Thank you for taking care of my grandmother. I owe you one."
Patricia: ¡Qué suerte! Yo el sábado limpié la casa y vi tres capítulos de una serie. Nada más. | How lucky! On Saturday I cleaned the house and watched three episodes of a series. Nothing else.`,
    q: [
      'm|Where was Sergio on Saturday?|*at the supermarket|at the office|at home',
      'm|What happened?|*an old lady fell to the floor|someone stole his wallet|there was a fire',
      'm|What was the lady\'s condition?|*she was all right but couldn\'t get up alone|she was badly hurt|she was unconscious',
      'm|What did Sergio do?|*called an ambulance and waited with her|took her home|called her family',
      'm|Who was the lady?|*his boss\'s grandmother|his neighbour|Patricia\'s mother',
      'm|What did Sergio find on his desk this morning?|*a box of chocolates and a card|flowers|a pay rise letter',
      'm|What did the card say?|*Thank you, I owe you one|Happy birthday|See me in my office',
      'm|What did Patricia do on Saturday?|*cleaned the house and watched a series|went shopping|visited her grandmother',
      'm|Which tense does Sergio use for "estaba en el supermercado"?|*imperfect (background)|preterite (event)|present'
    ]
  },
  production: {
    writing: `Write a story (**120–140 words**), true or invented, with the title **"Un día inolvidable"** or **"¡Qué susto!"**. Follow the four steps:
1. Setting: when, where, the weather, how you felt (imperfecto)
2. Event: what happened (indefinido, *de repente…*)
3. Development: at least one interrupted action (*estaba* + gerund *cuando…*)
4. Ending and evaluation`,
    words: '120–140',
    model: `Hace tres años estaba de vacaciones en Edimburgo con mi novia. Era agosto, pero hacía frío y estaba nublado. Una tarde estábamos paseando por el centro cuando empezó a llover muchísimo. Entramos corriendo en una librería antigua para escondernos de la lluvia. Mientras mi novia miraba los libros, yo encontré un libro viejo de poemas en español. Lo abrí y, de repente, vi un nombre escrito a mano: ¡era el nombre de mi abuelo! Al principio no lo podía creer. Le pregunté al librero y me dijo que el libro venía de una casa de Galicia. Resulta que mi abuelo vivió en Escocia en los años sesenta. Al final compré el libro, claro. Ahora está en mi casa y es mi tesoro.`,
    checklist: ['Imperfecto for setting, indefinido for events', 'At least one *estaba* + gerund … *cuando* + indefinido', 'Connectors: *de repente, entonces, al principio, al final*', 'An evaluation or exclamation at the end'],
    speaking: `Tell your story aloud without reading it, in 2 minutes. Then practise the "listener" role: play the listening again and react aloud after each line (*¡No me digas! ¿Y qué pasó? ¡Qué susto!*). Finally, invent a scary story starting with *Era una noche oscura y…*`
  }
});
