SP.unit({
  id: 'b2u12',
  title: 'Hablar como un nativo: Idioms',
  time: '16 hours over one week (including B2 review)',
  goals: [
    'Understand and use frequent **idioms** (*estar en las nubes, meter la pata, tomar el pelo…*)',
    'Use common **collocations** (*tomar una decisión, cometer un error, dar un paseo…*)',
    'Recognise **colloquial register** and regional variation (Spain / Latin America)',
    'Use intensifiers and fillers to sound natural (*pues, bueno, o sea, la verdad es que…*)',
    'Review all of B2 before the final exam'
  ],
  culture: {
    title: 'One language, many varieties',
    text: `The same idea can sound very different across the Spanish-speaking world:
| Meaning | Spain | Mexico | Argentina | Colombia |
|---|---|---|---|---|
| cool! | ¡Qué guay! | ¡Qué padre! | ¡Qué copado! / ¡Qué bueno! | ¡Qué chévere! |
| mate, dude | tío/tía | güey | che, boludo | parce |
| money | pasta | lana | guita | plata |
| work | curro | chamba | laburo | camello |
| car | coche | carro | auto | carro |
| bus | autobús | camión | colectivo, bondi | bus, buseta |

All varieties are equally correct. As a learner, choose one as your base, be consistent, and learn to **understand** the others. Watching series from different countries (*La casa de papel*, *Club de Cuervos*, *Okupas*, *Narcos*…) is the best training.`
  },
  vocab: `
# Idioms with body parts
estar hasta las narices = to be fed up
no tener pelos en la lengua = to be outspoken
tomar el pelo a alguien = to pull someone's leg
costar un ojo de la cara = to cost an arm and a leg
echar una mano = to lend a hand
meter la pata = to put one's foot in it
no pegar ojo = not to sleep a wink
ser uña y carne = to be inseparable
hablar por los codos = to talk nineteen to the dozen
tener la cabeza en las nubes / estar en las nubes = to be daydreaming
írsele a uno la olla = to lose it, go crazy (Spain, colloq.)
# Idioms with food & animals
ser pan comido = to be a piece of cake
importar un pimiento / un pepino = not to care at all
estar como una cabra = to be crazy
dar gato por liebre = to rip someone off
ponerse como un tomate = to go red as a beetroot
ser la gallina de los huevos de oro = to be the goose that lays the golden eggs
estar en su salsa = to be in one's element
ir al grano = to get to the point
dar calabazas = to turn someone down
ser un ratón de biblioteca = to be a bookworm
# Other idioms
estar sin blanca = to be broke
consultar con la almohada = to sleep on it
tirar la toalla = to throw in the towel
quedarse de piedra = to be stunned
llover a cántaros = to pour with rain
hacer la pelota = to suck up to
dar en el clavo = to hit the nail on the head
estar al loro = to be alert, in the know (Spain, colloq.)
pasarlo bomba = to have a great time
no dar pie con bola = to get everything wrong
# Collocations
tomar una decisión = to make a decision
cometer un error = to make a mistake
dar un paseo = to go for a walk
hacer caso a = to pay attention to, to listen to
echar de menos = to miss
pedir perdón = to apologise
poner de acuerdo = to make agree
llevarse bien / mal = to get on well / badly
correr un riesgo = to take a risk
# Fillers & colloquial
pues = well
bueno = well, OK
o sea = I mean
la verdad es que = the truth is
en plan = like (Spain, very colloquial)
¿sabes? = you know?
vamos = I mean, basically
`,
  grammar: [
    {
      title: 'Idioms: understanding and using them',
      explain: `
Idioms (*modismos, frases hechas*) are fixed expressions whose meaning isn't literal. At B2 you should **understand** many and **use** some naturally.

## Grammar of idioms
- The verb is conjugated normally: *Siempre **meto** la pata. **Metiste** la pata. ¡No **metas** la pata!*
- Pronouns change with the person: ***Me** estás tomando el pelo. ¿**Le** echas una mano?*
- Some take *a* + person: *tomar el pelo **a** alguien, echar una mano **a** alguien, dar calabazas **a** alguien.*
- Some are impersonal: *Llueve a cántaros.*

>> No le hagas caso, te está tomando el pelo. | Don't listen to him, he's pulling your leg.
>> El examen fue pan comido. | The exam was a piece of cake.
>> Ese coche te habrá costado un ojo de la cara. | That car must have cost you an arm and a leg.
>> Mi abuela no tiene pelos en la lengua: dice lo que piensa. | My grandmother is very outspoken: she says what she thinks.
>> Ana y Lucía son uña y carne. | Ana and Lucía are inseparable.
>> ¿Me echas una mano con la mudanza? | Can you give me a hand with the move?
>> Anoche no pegué ojo por el ruido. | I didn't sleep a wink last night because of the noise.

## Careful with register
Many idioms are **informal**. Avoid them in formal letters. Some are fine in any context (*echar una mano, dar en el clavo, consultar con la almohada*); others are very colloquial or regional (*írsele la olla, estar al loro*).`,
      ex: [
        'f|Me has {tomado} el pelo: ¡no es verdad! (tomar)|',
        'f|Lo siento, he {metido} la pata: le conté tu secreto. (meter)|',
        'f|El examen fue pan {comido}.|(a piece of cake)',
        'f|Este bolso me ha costado un ojo de la {cara}.|(an arm and a leg)',
        'f|¿Me {echas} una mano con las maletas? (echar, tú)|',
        'f|Anoche no {pegué} ojo. (pegar, yo)|',
        'f|Mi jefe no tiene pelos en la {lengua}.|(doesn\'t mince his words)',
        'f|Estoy hasta las {narices} de este ruido.|(I\'m fed up with)',
        'f|No me importa un {pimiento} lo que digan.|(I couldn\'t care less)',
        'f|Antes de decidir, voy a consultarlo con la {almohada}.|(sleep on it)',
        'm|"Está en las nubes" means…|*he\'s daydreaming|he\'s on a plane|he\'s very happy',
        'm|"Habla por los codos" means…|*he talks a lot|he speaks with his hands|he speaks badly',
        'm|"Le dio calabazas" means…|*she turned him down|she gave him a present|she cooked for him',
        'm|"Está como una cabra" means…|*he\'s crazy|he\'s hungry|he\'s stubborn',
        'm|"Llueve a cántaros" means…|*it\'s pouring with rain|it\'s drizzling|it\'s about to rain',
        'm|"Tirar la toalla" means…|*to give up|to have a shower|to go to the beach',
        't|It was a piece of cake.|Fue pan comido.|Era pan comido.',
        't|I put my foot in it.|Metí la pata.|He metido la pata.',
        't|Can you give me a hand? (tú)|¿Me echas una mano?|¿Me puedes echar una mano?|¿Me echas un cable?',
        'c|Me estás tomando la pelo.|Me estás tomando el pelo.'
      ]
    },
    {
      title: 'Collocations and natural colloquial speech',
      explain: `
## Collocations: words that "go together"
Translating word by word often produces unnatural Spanish. Learn these combinations:
| English | ✗ | ✓ Spanish |
|---|---|---|
| make a decision | ~~hacer una decisión~~ | **tomar** una decisión |
| make a mistake | ~~hacer un error~~ | **cometer** un error / **equivocarse** |
| take a walk | ~~tomar un paseo~~ | **dar** un paseo |
| pay attention | ~~pagar atención~~ | **prestar** atención |
| take a photo | ~~tomar una foto~~ (LatAm OK) | **hacer / sacar** una foto |
| have a shower | ~~tener una ducha~~ | **darse / tomar** una ducha |
| take an exam | ~~tomar un examen~~ (LatAm OK) | **hacer / presentarse a** un examen |
| ask a question | ~~preguntar una pregunta~~ | **hacer** una pregunta |
| keep a promise | | **cumplir** una promesa |
| run a risk | | **correr** un riesgo |
| give a speech | | **dar / pronunciar** un discurso |
| listen to (advice) | | **hacer caso a** |

## Fillers and discourse particles (spoken Spanish)
| | Function | Example |
|---|---|---|
| **pues** | starting an answer, hesitation | *—¿Qué tal? —**Pues** bien, aquí estamos.* |
| **bueno** | accepting, changing topic | ***Bueno**, vale, como quieras.* |
| **o sea** | reformulating | *Llega a las diez, **o sea**, tarde.* |
| **la verdad (es que)** | being honest | ***La verdad es que** no me apetece.* |
| **vamos** | summarising, emphasising | *No me gusta nada, **vamos**.* |
| **¿sabes? / ¿no? / ¿vale?** | checking understanding | *Es complicado, **¿sabes?*** |
| **es que** | excuse, justification | ***Es que** no tengo tiempo.* |
| **hombre / mujer** | emphasis (Spain) | ***Hombre**, claro que sí.* |
| **anda / venga** | surprise / encouragement | ***¡Anda!** ¿Tú por aquí? / **¡Venga!** ¡Tú puedes!* |`,
      ex: [
        'f|Tengo que {tomar} una decisión importante.|(make a decision)',
        'f|Todos {cometemos} errores.|(make mistakes)',
        'f|¿Vamos a {dar} un paseo por el parque?|(take a walk)',
        'f|Por favor, {prestad} atención. (vosotros)|',
        'f|¿Puedo {hacer} una pregunta?|(ask a question)',
        'f|Siempre {cumple} sus promesas.|(keep)',
        'f|No me hizo {caso} y ahora tiene problemas.|(didn\'t listen to me)',
        'f|—¿Qué tal el examen? —{Pues} no sé, creo que bien.|(filler)',
        'm|"to make a decision"|*tomar una decisión|hacer una decisión|dar una decisión',
        'm|"to run a risk"|*correr un riesgo|hacer un riesgo|tomar un riesgo de',
        'm|"to pay attention"|*prestar atención|pagar atención|hacer atención',
        'm|To reformulate in speech:|*o sea|pues|¡anda!',
        'm|To introduce an excuse:|*es que|o sea|vamos',
        'm|Surprise at meeting someone:|*¡Anda! ¿Tú por aquí?|¡Venga! ¿Tú por aquí?|O sea, ¿tú por aquí?',
        't|I made a mistake.|Cometí un error.|Me equivoqué.|He cometido un error.',
        't|Let\'s go for a walk.|Vamos a dar un paseo.|Demos un paseo.',
        't|He never listens to me.|Nunca me hace caso.',
        'c|Tengo que hacer una decisión.|Tengo que tomar una decisión.',
        'c|Me gustaría preguntar una pregunta.|Me gustaría hacer una pregunta.'
      ]
    },
    {
      title: 'B2 final review',
      explain: `
## The complete subjunctive picture
| Tense | Form | Typical use |
|---|---|---|
| Present | *hable* | wishes, influence, emotions, doubt, future time clauses (present/future main verb) |
| Perfect | *haya hablado* | recent past after present main verb: *Me alegra que hayas venido* |
| Imperfect | *hablara / hablase* | past main verb, unreal *si*, *ojalá* (unlikely), *como si* |
| Pluperfect | *hubiera hablado* | unreal past (*si hubiera…*), regrets (*ojalá hubiera…*) |

## Conditional sentences
| | |
|---|---|
| Real | *Si **tengo** tiempo, te **llamo / llamaré**.* |
| Unreal present | *Si **tuviera** tiempo, te **llamaría**.* |
| Unreal past | *Si **hubiera tenido** tiempo, te **habría llamado**.* |
| Mixed | *Si **hubiera estudiado**, ahora **sería** médico.* |

## Reported speech in the past
*"Vendré" → Dijo que **vendría**. "He terminado" → Dijo que **había terminado**. "Ven" → Me dijo que **fuera**.*

## Other B2 essentials
- Concessives: *aunque* + ind./subj., *por mucho que*, *por muy… que*, *pase lo que pase*
- Conditions: *siempre que, con tal de que, a no ser que, en caso de que* + subj.
- Passive: *fue construido por* / *se construyó* / *está construido*
- Verbs of change: *ponerse, volverse, quedarse, hacerse, convertirse en, llegar a ser*
- Relatives: *el cual, cuyo, lo cual*; neuter *lo*
- Discourse markers for writing

## Most common B2 mistakes
>> ✗ Si tendría tiempo… → ✓ Si tuviera tiempo… | no conditional after si
>> ✗ Me pidió que le ayude ayer. → ✓ Me pidió que le ayudara. | sequence of tenses
>> ✗ Aunque llovería… → ✓ Aunque llueva / lloviera… | no conditional after aunque
>> ✗ Se convirtió famoso. → ✓ Se hizo famoso. | convertirse en + noun
>> ✗ Es un hombre que su hijo… → ✓ Es un hombre cuyo hijo… | cuyo in formal writing
>> ✗ No es caro pero barato. → ✓ No es caro, sino barato. | sino after a negative`,
      ex: [
        'm|Si ___ más dinero, viajaría más.|*tuviera|tendría|tengo',
        'm|Si me ___ avisado, habría venido.|*hubieras|habrías|habías',
        'm|Ojalá ___ aquí ahora. (impossible)|*estuvieras|estés|estarías',
        'm|Me pidió que la ___ al día siguiente.|*llamara|llame mañana|llamaré',
        'm|Dijo que ___ a las ocho.|*vendría|vendrá ayer|venga',
        'm|Aunque ___ mañana, iremos a la playa.|*llueva|llovería|lloverá',
        'm|Te lo presto siempre que me lo ___ pronto.|*devuelvas|devuelves|devolverás',
        'm|Habla como si lo ___ todo.|*supiera|sabe|sabría',
        'm|El puente ___ construido en 1890.|*fue|estuvo|se',
        'm|Después de ganar el premio, se ___ muy famosa.|*hizo|convirtió|puso',
        'm|Es una escritora ___ novelas se leen en todo el mundo.|*cuyas|cuyos|que sus',
        'm|No es un problema, ___ una oportunidad.|*sino|pero|sino que',
        'f|De haberlo {sabido}, no habría ido. (saber)|',
        'f|Por muy cansado que {esté}, siempre me ayuda. (estar)|',
        'f|No creo que lo {hiciera/hiciese} a propósito ayer. (hacer)|',
        'f|Llegó tarde, lo {cual} molestó a todos.|',
        'f|No sabes lo {difícil} que fue.|(how difficult)',
        'f|Me he quedado de {piedra} con la noticia.|(stunned)',
        't|If I had known, I would have come.|Si lo hubiera sabido, habría venido.|Si lo hubiese sabido, habría venido.|Si lo hubiera sabido, hubiera venido.',
        't|She told me to wait.|Me dijo que esperara.|Me dijo que esperase.',
        't|Whatever happens, I\'ll help you. (tú)|Pase lo que pase, te ayudaré.|Pase lo que pase, te voy a ayudar.',
        'c|Si sería rico, compraría una isla.|Si fuera rico, compraría una isla.|Si fuese rico, compraría una isla.',
        'c|Me alegró que vienes a mi fiesta.|Me alegró que vinieras a mi fiesta.|Me alegró que vinieses a mi fiesta.|Me alegra que vengas a mi fiesta.'
      ]
    }
  ],
  reading: {
    title: 'Diario de un estudiante de español',
    intro: 'The last entry in the blog of Ben, an English learner who has just passed his DELE B2 exam, two years after starting from zero.',
    text: `¡Lo he conseguido! Ayer recibí los resultados del DELE B2 y he aprobado con un 78. Todavía estoy en las nubes. Si hace dos años alguien me hubiera dicho que hoy escribiría este blog en español, me habría reído en su cara.

Empecé sin saber decir ni "hola". Mi primer día de clase metí la pata nada más entrar: quise decir "estoy avergonzado" y dije "estoy embarazado". La profesora se rió tanto que se puso como un tomate. Lo bueno es que desde entonces nunca he olvidado la diferencia.

Al principio la gramática me parecía pan comido: los verbos regulares, los artículos, "ser" y "estar"... bueno, eso último no tanto. Pero cuando llegó el subjuntivo, estuve a punto de tirar la toalla. Por mucho que estudiaba, no daba pie con bola. Mi profesora me decía que tuviera paciencia, que un día lo entendería de golpe. Y tenía razón: no fue de golpe, pero poco a poco las piezas fueron encajando.

¿Mis consejos? Primero, hacedles caso a vuestros profesores, aunque a veces parezca que os están tomando el pelo con tantas excepciones. Segundo, no tengáis miedo de cometer errores: cada vez que metáis la pata, aprenderéis algo. Tercero, consumid español a todas horas: yo veía series mexicanas, escuchaba podcasts argentinos y leía novelas españolas. Por eso ahora mi español es una mezcla curiosa: digo "guay", "chévere" y "padre", ¡a veces en la misma frase!

Y, sobre todo, buscad conversaciones reales. Mi intercambio con Lucía, una chica de Sevilla que no tiene pelos en la lengua y me corregía sin piedad, me ayudó más que cualquier libro. Ahora somos uña y carne.

¿Y ahora qué? Pues el C1, claro. Dicen que cuesta un ojo de la cara y que es mucho más difícil. Pero, pase lo que pase, ya no hay vuelta atrás: el español se ha convertido en parte de mí.`,
    gloss: `
reírse en la cara de alguien = to laugh in someone's face
nada más entrar = as soon as I came in
avergonzado/a = embarrassed
embarazado/a = pregnant (!)
de golpe = all of a sudden
encajar = to fit together
la excepción = exception
a todas horas = all the time
la mezcla = mix
sin piedad = mercilessly
no hay vuelta atrás = there's no going back`,
    q: [
      'm|What score did Ben get in the DELE B2?|*78|60|87',
      'm|How long ago did he start learning Spanish?|*two years ago|five years ago|one year ago',
      'm|What mistake did he make on his first day?|*he said "embarazado" instead of "avergonzado"|he called the teacher "tú"|he arrived late',
      'm|What part of grammar almost made him give up?|*the subjunctive|ser and estar|the articles',
      'm|What did his teacher tell him?|*to be patient; one day he would understand|to study more hours|to change course',
      'm|What is his advice about mistakes?|*don\'t be afraid of them; you learn from them|avoid them|ignore them',
      'm|Why is his Spanish "a curious mix"?|*he consumed media from different countries|his teachers were from different countries|he lived in several countries',
      'm|Who helped him most?|*Lucía, his exchange partner from Seville|his teacher|a podcast host',
      'm|What does "somos uña y carne" mean here?|*they are inseparable|they argue a lot|they are a couple',
      'tf|Ben no piensa seguir estudiando español.|F'
    ]
  },
  listening: {
    title: '¡Me estás tomando el pelo!',
    intro: 'Two friends, Sara and Diego, chat in a café in Madrid in very colloquial Spanish.',
    script: `Sara: ¡Anda, Diego! ¿Tú por aquí? ¡Cuánto tiempo! | Hey, Diego! What are you doing here? Long time no see!
Diego: ¡Sara! Pues nada, aquí, tomando un café antes del curro. ¿Qué es de tu vida? | Sara! Well, nothing much, just having a coffee before work. What have you been up to?
Sara: Pues la verdad es que muchas novedades. ¿Sabes que me voy a vivir a Buenos Aires? | Well, actually lots of news. Did you know I'm moving to Buenos Aires?
Diego: ¡Venga ya! ¿Me estás tomando el pelo? | No way! Are you pulling my leg?
Sara: Que no, hombre, en serio. Me han ofrecido un trabajo en una editorial. Lo consulté con la almohada una semana y al final dije que sí. | No, seriously. I've been offered a job at a publisher. I slept on it for a week and in the end I said yes.
Diego: ¡Qué guay! Bueno, aunque te voy a echar muchísimo de menos, ¿eh? ¿Y Pablo qué dice? | How cool! Well, although I'm going to miss you loads, you know? And what does Pablo say?
Sara: Uf, no me hables de Pablo. Metí la pata hasta el fondo: se lo conté a su madre antes que a él. | Ugh, don't talk to me about Pablo. I really put my foot in it: I told his mother before him.
Diego: ¡No me digas! ¿Y se enfadó? | No way! And did he get angry?
Sara: Se puso como un tomate y estuvo dos días sin hablarme. Pero ya está, ya hemos hecho las paces. Viene conmigo en enero. | He went red as a beetroot and didn't speak to me for two days. But that's it, we've made up. He's coming with me in January.
Diego: Menos mal. Oye, ¿y la casa? Los alquileres allí, ¿cuestan un ojo de la cara? | Thank goodness. Listen, and the flat? Are rents there sky-high?
Sara: Depende del barrio. Pero mi jefa nos va a echar una mano para buscar piso. | It depends on the neighbourhood. But my boss is going to give us a hand finding a flat.
Diego: Pues nada, ¡a disfrutar! Y ya sabes: cuando vuelvas, me tienes que decir "che" y "boludo". | Well then, enjoy! And you know: when you come back, you'll have to say "che" and "boludo" to me.
Sara: ¡Ja, ja! Eso está hecho. ¡Venga, que llegas tarde al curro! | Ha ha! Consider it done. Go on, you'll be late for work!`,
    q: [
      'm|Where is Diego going after the coffee?|*to work|home|to university',
      'm|What is Sara\'s big news?|*she is moving to Buenos Aires|she is getting married|she lost her job',
      'm|Why is she moving?|*she was offered a job at a publisher|her boyfriend lives there|to study',
      'm|How long did she think about it?|*a week|a day|a month',
      'm|What mistake did Sara make?|*she told Pablo\'s mother before telling Pablo|she forgot Pablo\'s birthday|she didn\'t tell Pablo at all',
      'm|How did Pablo react?|*he went red and didn\'t talk to her for two days|he laughed|he broke up with her',
      'm|When is Pablo going to Buenos Aires?|*in January|next week|he isn\'t going',
      'm|Who will help them find a flat?|*Sara\'s boss|Diego|Pablo\'s mother',
      'm|What does "curro" mean?|*work|coffee|bus',
      'm|What jokingly does Diego ask Sara to say when she comes back?|*"che" and "boludo"|"guay" and "tío"|"chévere" and "parce"'
    ]
  },
  production: {
    writing: `**Final B2 writing task** (**250–300 words**). Write a blog post, like Ben's, titled **"Mi camino al B2"** (real or imagined): tell your journey learning Spanish, your mistakes, what helped you, and your advice. Show off everything you have learned:
- at least four idioms and four correct collocations
- unreal conditionals (types 2, 3 and mixed)
- a range of past tenses and reported speech in the past
- concessive and conditional connectors; *ojalá*; relatives (*cuyo, lo cual*); neuter *lo*
- discourse markers to structure the text`,
    words: '250–300',
    model: `Mi camino al B2

Hace casi un año abrí por primera vez esta aplicación sin saber decir ni "buenos días". Si alguien me hubiera dicho entonces que hoy escribiría un texto de trescientas palabras en español, le habría dicho que estaba como una cabra.

Al principio todo parecía pan comido: los saludos, los números, los colores... Lo difícil llegó con los tiempos del pasado. Recuerdo que una vez, en una videollamada con mi intercambio, quise contarle que había conocido a su hermano y dije que "lo había conocido bíblicamente". Me puse como un tomate. Ella, cuya paciencia es infinita, se rió y me explicó que había metido la pata hasta el fondo. Desde entonces, presto mucha atención a cada palabra.

Por mucho que estudiara, el subjuntivo se me resistía. Más de una vez estuve a punto de tirar la toalla. Sin embargo, decidí seguir, aunque solo fuera media hora al día, lo cual, al final, marcó la diferencia. Si no hubiera sido tan constante, ahora no entendería las series que veo sin subtítulos.

¿Qué me ha ayudado más? En primer lugar, las repeticiones diarias del vocabulario. En segundo lugar, cometer errores sin miedo y hacerle caso a quien me corregía. Por último, consumir español a todas horas: podcasts, música, noticias.

Mi consejo es sencillo: no tengáis prisa, siempre que estudiéis cada día. Ojalá hubiera empezado antes, pero lo importante es que ya no hay vuelta atrás. Pase lo que pase, el español se ha convertido en parte de mi vida. ¿Y ahora? Pues el C1, claro. ¡Que no cunda el pánico!`,
    checklist: ['At least four idioms used naturally', 'Correct collocations (*tomar una decisión, cometer un error, prestar atención*)', 'Unreal conditionals of all types', 'A clear structure with discourse markers'],
    speaking: `**Final B2 speaking test: record it!** Speak for **5 minutes** without notes about your Spanish journey: how you started, difficulties, funny mistakes, what you would do differently (*si pudiera empezar de nuevo…*), and your future plans. Then listen to your A1, A2 and B1 recordings. ¡Enhorabuena, has llegado al B2!`
  }
});
