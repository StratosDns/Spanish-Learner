SP.unit({
  id: 'a2u06',
  title: 'Comparaciones: Comparing',
  time: '10 hours over one week',
  goals: [
    'Compare people, places and things (*más… que, menos… que, tan… como*)',
    'Use irregular comparatives (*mejor, peor, mayor, menor*)',
    'Use superlatives (*el más… de*) and the absolute superlative (*-ísimo*)',
    'Compare quantities (*tanto/a/os/as… como*) and actions (*tanto como*)',
    'Talk about cities, countries and lifestyles'
  ],
  culture: {
    title: 'Superlatives of the Spanish-speaking world',
    text: `- **The highest capital city**: La Paz (Bolivia), the seat of government, at about 3,640 m.
- **The driest non-polar desert**: Atacama (Chile). Some weather stations there have never recorded rain.
- **The highest waterfall**: Salto Ángel (Venezuela), 979 m.
- **The largest Spanish-speaking city**: Mexico City (more than 21 million people in the metropolitan area).
- **The oldest university in the Spanish-speaking world** still running: Salamanca (Spain), founded in 1218.
- **The widest avenue**: Avenida 9 de Julio, Buenos Aires (about 140 m).`
  },
  vocab: `
# Adjectives for places
grande = big
pequeño/a = small
moderno/a = modern
antiguo/a = old, ancient
tranquilo/a = quiet, calm
ruidoso/a = noisy
animado/a = lively
aburrido/a = boring
limpio/a = clean
sucio/a = dirty
seguro/a = safe
peligroso/a = dangerous
caro/a = expensive
barato/a = cheap
contaminado/a = polluted
verde = green (with parks)
cosmopolita = cosmopolitan
acogedor/a = welcoming, cosy
poblado/a = populated
alto/a = high, tall
bajo/a = low, short
largo/a = long
ancho/a = wide
profundo/a = deep
seco/a = dry
húmedo/a = humid, damp
famoso/a = famous
# Comparatives
más … que = more … than
menos … que = less … than
tan … como = as … as
tanto/a … como = as much … as
tantos/as … como = as many … as
mejor = better
peor = worse
mayor = older; bigger
menor = younger; smaller
igual de … que = just as … as
el / la más … de = the most … in
el / la menos … de = the least … in
el / la mejor = the best
el / la peor = the worst
# Geography & society
el habitante = inhabitant
la población = population
la capital = capital city
el clima = climate
la calidad de vida = quality of life
el transporte público = public transport
el tráfico = traffic
el alquiler = rent
el sueldo = salary
el coste de la vida = cost of living
la contaminación = pollution
el ambiente = atmosphere
la ventaja = advantage
la desventaja = disadvantage
el campo = countryside
la ciudad = city
la montaña = mountain
el kilómetro = kilometre
el metro (de altura) = metre (in height)
`,
  grammar: [
    {
      title: 'Comparatives: más/menos… que, tan… como',
      explain: `
## Superiority and inferiority
| | | |
|---|---|---|
| **más** + adj./adv./noun + **que** | more … than | *Madrid es **más** grande **que** Sevilla.* |
| **menos** + adj./adv./noun + **que** | less … than | *El tren es **menos** rápido **que** el avión.* |
>> Mi hermano es más alto que yo. | My brother is taller than me.
>> Barcelona tiene más turistas que Valencia. | Barcelona has more tourists than Valencia.
>> Hablas español más rápido que yo. | You speak Spanish faster than me.

## Equality with adjectives and adverbs: tan… como
>> Lima es tan grande como Bogotá. | Lima is as big as Bogotá.
>> No estoy tan cansado como ayer. | I'm not as tired as yesterday.

## Comparing a verb: más que / menos que / tanto como
>> Trabajo más que tú. | I work more than you.
>> Mi hija lee tanto como yo. | My daughter reads as much as I do.

## Numbers: más de / menos de
With **numbers** use **de**, not *que*:
>> Bogotá tiene más de siete millones de habitantes. | Bogotá has more than seven million inhabitants.
>> Cuesta menos de cien euros. | It costs less than a hundred euros.

## Pronouns after que / como
Use **yo** and **tú** (subject pronouns), not ~~mí / ti~~:
>> Eres más alto que yo. | You are taller than me.
>> Corro tan rápido como tú. | I run as fast as you.`,
      ex: [
        'f|Madrid es {más} grande {que} Toledo.|(+)',
        'f|El metro es {menos} caro {que} el taxi.|(−)',
        'f|Ana es {tan} alta {como} su madre.|(=)',
        'f|Mi ciudad es {más} tranquila {que} la capital.|(+)',
        'f|Este libro es {menos} interesante {que} el otro.|(−)',
        'f|La Paz tiene {más} {de} un millón de habitantes.|(+ number)',
        'f|Mi hermano trabaja {más} {que} yo.|(+ verb)',
        'f|No duermo {tanto} {como} antes.|(= verb)',
        'm|"You are taller than me."|*Eres más alto que yo.|Eres más alto que mí.|Eres más alto de yo.',
        'm|"more than 100 people"|*más de cien personas|más que cien personas|más cien personas',
        'm|"as expensive as"|*tan caro como|tanto caro como|tan caro que',
        'm|"I don\'t eat as much as you."|*No como tanto como tú.|No como tan como tú.|No como tanto que tú.',
        't|Spanish is easier than German.|El español es más fácil que el alemán.',
        't|My flat is as small as yours.|Mi piso es tan pequeño como el tuyo.|Mi apartamento es tan pequeño como el tuyo.',
        't|The bus is slower than the train.|El autobús es más lento que el tren.|El autobús es menos rápido que el tren.',
        'o|Valencia es menos cara que Barcelona.|Valencia is less expensive than Barcelona.',
        'c|Mi casa es más grande de tu casa.|Mi casa es más grande que tu casa.',
        'c|Ella es tan inteligente que su hermano.|Ella es tan inteligente como su hermano.|Ella es más inteligente que su hermano.|Ella es menos inteligente que su hermano.'
      ]
    },
    {
      title: 'Irregular comparatives and tanto/a/os/as',
      explain: `
## Irregular comparatives
| Adjective/adverb | Comparative | |
|---|---|---|
| bueno / bien | **mejor** | better |
| malo / mal | **peor** | worse |
| grande (age) / viejo | **mayor** | older |
| pequeño (age) / joven | **menor** | younger |
>> Este restaurante es mejor que el otro. | This restaurant is better than the other one.
>> Hoy me encuentro peor que ayer. | Today I feel worse than yesterday.
>> Mi hermana es mayor que yo. | My sister is older than me.
!> Never say ~~más bueno~~ for quality: *Este vino es **mejor***. (*más bueno* is only possible for kindness, colloquially.)
> For **size**, use *más grande / más pequeño*: *Mi casa es más grande que la tuya.* *Mayor/menor* are used for age, and in formal style for size: *la mayor parte* (the greater part).

## Tanto/a/os/as + noun + como (as much / as many … as)
**Tanto** agrees with the noun:
| | |
|---|---|
| tanto dinero como | as much money as |
| tanta gente como | as many people as |
| tantos libros como | as many books as |
| tantas horas como | as many hours as |
>> Madrid no tiene tantos rascacielos como Nueva York. | Madrid doesn't have as many skyscrapers as New York.
>> Ahora no tengo tanto tiempo como antes. | Now I don't have as much time as before.

## Summary of "as … as"
| + adjective/adverb | + noun | + verb |
|---|---|---|
| **tan** … como | **tanto/a/os/as** … como | … **tanto como** |`,
      ex: [
        'f|Este café es {mejor} que el de ayer.|(bueno +)',
        'f|Hoy hace {peor} tiempo que ayer.|(malo +)',
        'f|Mi abuelo es {mayor} que mi abuela.|(older)',
        'f|Soy el hermano {menor}.|(youngest/younger)',
        'f|No tengo {tanto} dinero como tú.|(as much)',
        'f|Hay {tanta} gente como el año pasado.|(as many)',
        'f|Mi ciudad no tiene {tantos} parques como la tuya.|(as many)',
        'f|Hoy no tengo {tantas} clases como ayer.|(as many)',
        'f|Ella canta {mejor} que yo.|(bien +)',
        'm|"This film is better."|*Esta película es mejor.|Esta película es más buena.|Esta película es más mejor.',
        'm|"My sister is younger than me."|*Mi hermana es menor que yo.|Mi hermana es más menor que yo.|Mi hermana es menos mayor que yo.',
        'm|No hay ___ turistas como en agosto.|*tantos|tan|tantas',
        'm|Este ejercicio es ___ difícil como el otro.|*tan|tanto|tanta',
        't|My Spanish is better than my French.|Mi español es mejor que mi francés.',
        't|I don\'t have as many friends as you. (informal)|No tengo tantos amigos como tú.|Yo no tengo tantos amigos como tú.',
        't|He is older than her.|Es mayor que ella.|Él es mayor que ella.',
        'c|Este hotel es más malo que el otro.|Este hotel es peor que el otro.',
        'c|No tengo tanta problemas como antes.|No tengo tantos problemas como antes.'
      ]
    },
    {
      title: 'Superlatives: el más… de and -ísimo',
      explain: `
## Relative superlative: the most / the least … in
**el / la / los / las** + (noun) + **más / menos** + adjective + **de**
>> El Aconcagua es la montaña más alta de América. | Aconcagua is the highest mountain in America.
>> Es el restaurante más caro de la ciudad. | It's the most expensive restaurant in the city.
>> Pedro es el menos trabajador del equipo. | Pedro is the least hard-working in the team.
!> "in" after a superlative is **de**, not *en*: *el más alto **de** la clase*.

With irregular forms:
>> Es el mejor libro del año. | It's the best book of the year.
>> Fue el peor día de mi vida. | It was the worst day of my life.
>> Mi hijo mayor vive en Chile. | My eldest son lives in Chile.

## Absolute superlative: -ísimo (very, extremely)
Add **-ísimo/a/os/as** to the adjective (dropping the final vowel):
| | |
|---|---|
| guapo → **guapísimo** | caro → **carísimo** |
| fácil → **facilísimo** | interesante → **interesantísimo** |
| rico → **riquísimo** (c → qu) | largo → **larguísimo** (g → gu) |
| feliz → **felicísimo** (z → c) | mucho → **muchísimo** |
>> La paella estaba riquísima. | The paella was absolutely delicious.
>> Es un examen facilísimo. | It's a really easy exam.
>> Muchísimas gracias. | Thank you very, very much.
> *-ísimo* is stronger than *muy*: *muy bonito* < ***bonitísimo***.`,
      ex: [
        'f|El Nilo es uno de los ríos {más} largos {del} mundo.|',
        'f|Es la ciudad más bonita {de} España.|',
        'f|Es el {mejor} restaurante de la ciudad.|(the best)',
        'f|Fue el {peor} día de mi vida.|(the worst)',
        'f|Este vestido es {carísimo}.|(caro, extremely)',
        'f|La sopa está {riquísima}.|(rica, extremely)',
        'f|El examen fue {facilísimo}.|(fácil, extremely)',
        'f|Hay {muchísima} gente en la playa.|(mucha, extremely)',
        'f|El camino es {larguísimo}.|(largo, extremely)',
        'm|"the tallest building in the city"|*el edificio más alto de la ciudad|el edificio más alto en la ciudad|el más alto edificio de la ciudad',
        'm|"the least expensive"|*el menos caro|el más barato menos|el menos de caro',
        'm|"extremely happy" (feliz)|*felicísimo|felizísimo|muy felicísimo',
        'm|"my eldest daughter"|*mi hija mayor|mi hija más grande|mi más mayor hija',
        't|It\'s the best day of my life.|Es el mejor día de mi vida.',
        't|Thank you very much! (absolute superlative)|¡Muchísimas gracias!|Muchísimas gracias',
        't|She is the tallest in the class.|Es la más alta de la clase.|Ella es la más alta de la clase.',
        'c|Es el hotel más caro en Madrid.|Es el hotel más caro de Madrid.',
        'c|La película fue muy interesantísima.|La película fue interesantísima.|La película fue muy interesante.'
      ]
    }
  ],
  reading: {
    title: '¿Madrid o Barcelona?',
    intro: 'A forum post on a website for people moving to Spain. Kevin asks for advice and two users answer.',
    text: `KEVIN: Hola a todos. Soy ingeniero informático y tengo dos ofertas de trabajo: una en Madrid y otra en Barcelona. Los sueldos son casi iguales. ¿Qué ciudad es mejor para vivir? ¡Necesito ayuda!

LUCÍA_MAD: ¡Madrid, claro! Bueno, soy madrileña, así que no soy objetiva. Madrid es más grande que Barcelona y tiene más vida cultural: museos como el Prado, teatros, conciertos... La gente es abierta y acogedora: aquí nadie es de Madrid, ¡todos somos de fuera! Además, el alquiler es un poco más barato que en Barcelona. Lo malo: no hay mar y en verano hace muchísimo calor, a veces más de cuarenta grados. Pero tenemos el parque del Retiro, uno de los parques más bonitos de Europa.

JORDI_BCN: Yo vivo en Barcelona desde hace diez años y para mí es la mejor ciudad de España. Tiene playa, montaña y una arquitectura increíble: la Sagrada Familia, el Park Güell... El clima es más suave que en Madrid: no hace tanto calor en verano ni tanto frío en invierno. Es una ciudad muy cosmopolita. Las desventajas: hay demasiados turistas, sobre todo en el centro, y los pisos son carísimos. Ah, y aquí se habla catalán y castellano. No es un problema, pero es bueno aprender un poco de catalán.

LUCÍA_MAD: Jordi tiene razón en una cosa: Barcelona es más bonita para pasear junto al mar. Pero Madrid tiene más vida nocturna. ¡Aquí la gente cena a las once!

KEVIN: ¡Gracias a los dos! Ahora tengo más dudas que antes. 😅`,
    gloss: `
la oferta = offer
igual = equal, the same
objetivo/a = objective
de fuera = from elsewhere
además = besides, moreover
lo malo = the bad thing
desde hace diez años = for ten years (and still)
suave = mild
demasiados = too many
sobre todo = above all, especially
tener razón = to be right
junto al mar = by the sea
la vida nocturna = nightlife
la duda = doubt`,
    q: [
      'm|What is Kevin\'s job?|*computer engineer|teacher|architect',
      'm|How do the two salaries compare?|*they are almost the same|Madrid pays more|Barcelona pays more',
      'm|According to Lucía, where is rent slightly cheaper?|*Madrid|Barcelona|it is the same',
      'm|What is the bad thing about Madrid, according to Lucía?|*no sea and very hot summers|too many tourists|expensive flats',
      'm|How long has Jordi lived in Barcelona?|*ten years|all his life|two years',
      'm|How is Barcelona\'s climate compared to Madrid\'s?|*milder|hotter|colder',
      'tf|Según Jordi, en Barcelona hay pocos turistas.|F',
      'm|What language advice does Jordi give?|*it\'s good to learn a little Catalan|you must speak Catalan|nobody speaks Spanish',
      'm|What does Lucía admit about Barcelona?|*it is nicer for walking by the sea|it has better nightlife|it is cheaper',
      'm|How does Kevin feel at the end?|*he has more doubts than before|he has decided on Madrid|he has decided on Barcelona'
    ]
  },
  listening: {
    title: 'Un concurso en la radio',
    intro: 'A radio quiz show with questions about geography of the Spanish-speaking world.',
    script: `Presentador: ¡Buenas tardes y bienvenidos a "Sabelotodo"! Hoy tenemos a Marina, de Zaragoza. ¡Hola, Marina! | Good afternoon and welcome to "Know-it-all"! Today we have Marina, from Zaragoza. Hi, Marina!
Marina: ¡Hola! Estoy nerviosísima. | Hi! I'm super nervous.
Presentador: Tranquila. Primera pregunta: ¿cuál es la montaña más alta de América? | Relax. First question: what is the highest mountain in America?
Marina: El Aconcagua, en Argentina. | Aconcagua, in Argentina.
Presentador: ¡Correcto! Tiene casi siete mil metros. Segunda pregunta: ¿qué país es más grande: Chile o Perú? | Correct! It's almost seven thousand metres high. Second question: which country is bigger, Chile or Peru?
Marina: Mmm... Chile es larguísimo, pero creo que Perú es más grande. | Hmm... Chile is extremely long, but I think Peru is bigger.
Presentador: ¡Muy bien! Perú es casi dos veces más grande que Chile. Tercera pregunta: ¿cuál es la ciudad más poblada de España: Madrid o Barcelona? | Very good! Peru is almost twice as big as Chile. Third question: which is the most populated city in Spain: Madrid or Barcelona?
Marina: Madrid. Tiene más de tres millones de habitantes. | Madrid. It has more than three million inhabitants.
Presentador: ¡Correcto otra vez! Cuarta pregunta: ¿el lago Titicaca es tan grande como el lago de Ginebra? | Correct again! Fourth question: is Lake Titicaca as big as Lake Geneva?
Marina: No, es mucho más grande. ¡Y es el lago navegable más alto del mundo! | No, it's much bigger. And it's the highest navigable lake in the world!
Presentador: ¡Fantástico! Última pregunta, para mil euros: ¿qué río es más largo, el Amazonas o el Nilo? | Fantastic! Last question, for a thousand euros: which river is longer, the Amazon or the Nile?
Marina: Uf... es dificilísima. Los científicos no están de acuerdo... Digo... ¡el Amazonas! | Phew... it's really difficult. Scientists don't agree... I'll say... the Amazon!
Presentador: Según los últimos estudios... ¡es el Amazonas! ¡Marina gana mil euros! | According to the latest studies... it's the Amazon! Marina wins a thousand euros!
Marina: ¡Es el mejor día de mi vida! | It's the best day of my life!`,
    q: [
      'm|Where is Marina from?|*Zaragoza|Madrid|Argentina',
      'm|How does Marina feel at the beginning?|*very nervous|bored|confident',
      'm|What is the highest mountain in America?|*Aconcagua|Everest|Chimborazo',
      'm|Which country is bigger?|*Peru (almost twice as big as Chile)|Chile|they are the same',
      'm|How many inhabitants does Madrid have?|*more than three million|less than one million|ten million',
      'tf|El lago Titicaca es más pequeño que el lago de Ginebra.|F',
      'm|What is special about Lake Titicaca?|*it is the highest navigable lake in the world|it is the deepest lake|it is in Spain',
      'm|What was the last question about?|*the Amazon and the Nile|two mountains|two cities',
      'm|How much does Marina win?|*€1,000|€100|€10,000'
    ]
  },
  production: {
    writing: `Compare the city or town where you live with another city you know (**100–120 words**). Include:
- at least four comparatives (*más/menos… que, tan… como*), including **mejor/peor**
- one comparison with **tanto/a/os/as** + noun
- at least two superlatives (*el/la más… de*) and two words with **-ísimo**
- your conclusion: which do you prefer and why?`,
    words: '100–120',
    model: `Vivo en Mánchester, pero antes viví dos años en Valencia. Mánchester es más grande que Valencia y tiene más vida nocturna, pero el clima es muchísimo peor: llueve casi todos los días. Valencia es tan animada como Mánchester, pero más tranquila. En Valencia no hay tantos atascos como aquí y el transporte público es más barato. La comida valenciana es riquísima: para mí, la paella valenciana es el mejor plato de España. Lo malo de Valencia es que los sueldos son más bajos. Mánchester tiene uno de los equipos de fútbol más famosos del mundo. Al final, prefiero Valencia porque la calidad de vida es mejor y la playa está cerquísima del centro.`,
    checklist: ['*que* after más/menos, *como* after tan/tanto', '*mejor/peor/mayor/menor* (not *más bueno*)', '*de* after superlatives (*el más… **de***)', '*-ísimo* spelling (*riquísimo, larguísimo*)'],
    speaking: `Compare yourself with two people in your family aloud (age, height, character, habits). Then talk for two minutes about "the best and the worst": the best film you've seen, the worst trip, the most beautiful place you know, the most difficult exam you've taken.`
  }
});
