SP.unit({
  id: 'a2u08',
  title: 'Me parece que…: Opinions and reactions',
  time: '10–11 hours over one week',
  goals: [
    'Use **indirect object pronouns** (*me, te, le, nos, os, les*)',
    'Combine two pronouns: *me lo, te la, **se lo***',
    'Use verbs like *gustar*: *parecer, interesar, molestar, importar, quedar, apetecer, preocupar*',
    'Give simple opinions (*me parece que…, para mí…, creo que…*)',
    'Talk about gifts, favours and personal preferences'
  ],
  culture: {
    title: 'Giving and receiving gifts',
    text: `- In Spain and Latin America, it is polite to **open a gift immediately** in front of the person and to show enthusiasm: *¡Qué bonito! ¡Me encanta! ¡No tenías que molestarte!*
- When invited to someone's home, bring something: wine, a dessert (*un postre*), pastries or flowers.
- Spanish children traditionally receive their Christmas presents on **6 January** from **los Reyes Magos** (the Three Wise Men), although today many also get presents from **Papá Noel** on 25 December.
- In Mexico and other countries, a big celebration is **la quinceañera**, a girl's fifteenth birthday.`
  },
  vocab: `
# Gifts & favours
el regalo = present, gift
regalar = to give (as a present)
dar = to give
prestar = to lend
pedir prestado = to borrow
devolver (o>ue) = to give back, to return
enviar / mandar = to send
enseñar = to show; to teach
explicar = to explain
contar (o>ue) = to tell (a story)
preguntar = to ask (a question)
contestar / responder = to answer
recomendar (e>ie) = to recommend
ofrecer = to offer
traer = to bring
llevar = to take, to carry
el favor = favour
hacer un favor = to do a favour
envolver (o>ue) = to wrap
la tarjeta regalo = gift card
el ramo de flores = bunch of flowers
la caja de bombones = box of chocolates
el perfume = perfume
la joya = piece of jewellery
el collar = necklace
los pendientes = earrings
la pulsera = bracelet
# Verbs like gustar
parecer = to seem, to think (opinion)
interesar = to interest, to be interested in
molestar = to bother, to annoy
importar = to matter, to mind
preocupar = to worry
apetecer = to feel like, to fancy
quedar bien / mal = to suit / not suit
quedar grande / pequeño = to be too big / small (clothes)
faltar = to be missing, to lack
sobrar = to be left over
doler (o>ue) = to hurt
fascinar = to fascinate
aburrir = to bore
# Opinions
la opinión = opinion
en mi opinión = in my opinion
para mí = for me, in my view
me parece que… = I think that…
creo que… = I think / believe that…
estar de acuerdo = to agree
no estar de acuerdo = to disagree
tener razón = to be right
¡qué buena idea! = what a good idea!
¡qué horror! = how awful!
me da igual = I don't mind, it's all the same to me
no me importa = I don't mind
¿te importa…? = do you mind…?
¿qué te parece? = what do you think (of it)?
genial = great
horrible = horrible
original = original
útil = useful
inútil = useless
práctico/a = practical
`,
  grammar: [
    {
      title: 'Indirect object pronouns',
      explain: `
The **indirect object** is the person who **receives** something or **benefits** from the action: *I give the book **to Ana***.

| | Indirect pronoun |
|---|---|
| (to/for) me | **me** |
| (to/for) you | **te** |
| (to/for) him, her, you (usted) | **le** |
| (to/for) us | **nos** |
| (to/for) you (vosotros) | **os** |
| (to/for) them, you (ustedes) | **les** |

## Position: same rules as direct pronouns
- **Before** a conjugated verb: *Le doy el libro.*
- **Attached** to an infinitive, gerund or affirmative command: *Quiero darle el libro. / Estoy escribiéndole. / Dale el libro.*

>> Le regalé un perfume a mi madre. | I gave my mother a perfume.
>> ¿Me prestas tu bici? | Will you lend me your bike?
>> Les escribo a mis abuelos todas las semanas. | I write to my grandparents every week.
>> Nos explicaron el problema. | They explained the problem to us.

## Redundant pronoun
Spanish usually uses **both** the pronoun **and** the noun (*le… a mi madre*). This is normal and correct, even if it looks repetitive!
>> Le pregunté a Juan. | I asked Juan.
>> ¿Les has dicho a tus padres la verdad? | Have you told your parents the truth?

## Direct or indirect?
| Direct (lo/la/los/las) | Indirect (le/les) |
|---|---|
| ¿El libro? **Lo** compré ayer. | **Le** compré un libro a Pedro. |
| ¿A Marta? **La** vi en el parque. | **Le** di un beso a Marta. |`,
      ex: [
        'f|Mi novio {me} regaló flores. (to me)|',
        'f|¿{Te} gustó el regalo? (to you)|',
        'f|{Le} di mi número a Carlos.|',
        'f|El profesor {nos} explicó la lección.|(to us)',
        'f|{Les} mandé una postal a mis padres.|',
        'f|¿{Os} han traído algo los Reyes?|(to you all)',
        'f|Voy a escribir{le} un correo a la directora.|',
        'f|Dime la verdad: ¿{le} contaste el secreto a Laura?|',
        'm|"I lent him my car."|*Le presté mi coche.|Lo presté mi coche.|Él presté mi coche.',
        'm|"Ask your mother." (tú)|*Pregúntale a tu madre.|Pregúntala a tu madre.|Le pregunta a tu madre.',
        'm|"I saw her yesterday."|*La vi ayer.|Le vi a ella ayer regalo.|Le vio ayer.',
        'm|"I gave her a kiss."|*Le di un beso.|La di un beso.|Di le un beso.',
        't|I gave my sister a book.|Le regalé un libro a mi hermana.|Le di un libro a mi hermana.',
        't|Can you lend me your pen? (informal)|¿Me prestas tu bolígrafo?|¿Me puedes prestar tu bolígrafo?|¿Me prestas tu boli?',
        't|Tell me. (tú)|Dime.',
        't|I wrote to them yesterday.|Les escribí ayer.',
        'c|Mandé un mensaje a mi madre ayer y la dije que estoy bien.|Mandé un mensaje a mi madre ayer y le dije que estoy bien.',
        'c|Lo di las llaves a Pedro.|Le di las llaves a Pedro.'
      ]
    },
    {
      title: 'Two pronouns together: me lo, te la, se lo',
      explain: `
When you have **both** an indirect and a direct pronoun, the **indirect comes first**: "**me** (to me) **lo** (it)".

| Indirect + Direct | Example |
|---|---|
| me lo / me la / me los / me las | *¿El libro? Me lo regaló Ana.* |
| te lo / te la… | *¿La foto? Te la mando ahora.* |
| nos lo / nos la… | *Nos lo explicó el profesor.* |
| os lo / os la… | *Os lo digo mañana.* |

## The famous rule: le / les + lo/la/los/las → se lo / se la…
Spanish never says ~~le lo~~ or ~~les la~~. **Le** and **les** become **se**:
>> ¿Le diste el regalo a tu madre? —Sí, **se lo** di ayer. | Did you give your mother the present? Yes, I gave it to her yesterday.
>> ¿Les has enviado las fotos a tus amigos? —Sí, **se las** he enviado. | Have you sent the photos to your friends? Yes, I've sent them to them.
> **Se** can mean *to him / to her / to you (usted) / to them / to you (ustedes)*. Add *a él, a ella, a usted…* to clarify: *Se lo di **a ella**.*

## Position
Before the conjugated verb, or attached to infinitives, gerunds and affirmative commands (add an accent!):
>> Te lo voy a explicar. = Voy a explicártelo. | I'm going to explain it to you.
>> Dámelo. | Give it to me.
>> Pásaselo. | Pass it to him/her.
>> Estoy preparándotela. | I'm preparing it for you.`,
      ex: [
        'f|—¿Quién te regaló el reloj? —{Me} {lo} regaló mi abuelo.|',
        'f|—¿Me prestas la bici? —Sí, {te} {la} presto.|',
        'f|—¿Le diste las llaves a Juan? —Sí, {se} {las} di.|',
        'f|—¿Les contaste la noticia a tus padres? —Sí, {se} {la} conté.|',
        'f|—¿Nos traes el postre? —Sí, ahora {os} {lo} traigo.|',
        'f|¿El libro? Dá{melo}, por favor.|(to me + it)',
        'f|Voy a explicár{selo} a Pedro.|(to him + it)',
        'm|"I gave it to her." (el regalo)|*Se lo di.|Le lo di.|La lo di.',
        'm|"Give it to me." (la carta, tú)|*Dámela.|Dámelo.|Me la da.',
        'm|"I\'m going to send them to you." (las fotos, tú)|*Te las voy a mandar.|Las te voy a mandar.|Te los voy a mandar.',
        'm|"Did you tell them?" (la verdad)|*¿Se la dijiste?|¿Les la dijiste?|¿Se lo dijiste ellos?',
        't|I\'ll give it to you tomorrow. (el libro, tú)|Te lo doy mañana.|Mañana te lo doy.',
        't|She explained it to us.|Nos lo explicó.|Ella nos lo explicó.',
        't|Give it to him. (el dinero, tú)|Dáselo.',
        'c|Le lo di a mi hermano.|Se lo di a mi hermano.',
        'c|Los me regalaron mis padres.|Me los regalaron mis padres.'
      ]
    },
    {
      title: 'Verbs like gustar; giving opinions',
      explain: `
Many verbs work like **gustar**: (a + person) + **me/te/le/nos/os/les** + verb (agreeing with the **thing**) + subject.

| Verb | Meaning | Example |
|---|---|---|
| **parecer** + adj. | to seem / to think of | *¿Qué **te parece** el regalo? —**Me parece** precioso.* |
| **interesar** | to interest | *Me **interesan** mucho las culturas antiguas.* |
| **molestar** | to bother | *Me **molesta** el ruido.* |
| **importar** | to matter, to mind | *No me **importa** esperar.* |
| **preocupar** | to worry | *Nos **preocupa** el clima.* |
| **apetecer** | to fancy | *¿Te **apetece** un café?* |
| **quedar** | to fit / suit | *Esa camisa te **queda** muy bien.* |
| **faltar** | to be missing | *Me **faltan** dos euros.* |
| **doler** | to hurt | *Le **duelen** los pies.* |

>> A mis padres les preocupa mi futuro. | My parents are worried about my future.
>> ¿Os molesta si abro la ventana? | Do you mind if I open the window?
>> Estos pantalones me quedan grandes. | These trousers are too big for me.

## Giving opinions
| | |
|---|---|
| **Me parece** que… / **Creo** que… | I think that… |
| **Para mí**, … / **En mi opinión**, … | For me / In my opinion… |
| **Me parece** + adjective | I find it… |
| (No) **estoy de acuerdo** (contigo / con…) | I (dis)agree (with you / with…) |
| **Tienes razón.** | You're right. |
| **Me da igual.** | I don't mind. |
>> —¿Qué te parece la nueva profesora? —Me parece muy simpática. | What do you think of the new teacher? I think she's very nice.
>> Me parece que vas a tener problemas. | I think you're going to have problems.
!> **Creer** is a normal verb: *Creo que…*, not ~~Me creo que…~~.`,
      ex: [
        'f|¿Qué te {parece} mi corte de pelo?|(parecer)',
        'f|Me {parecen} muy caros estos zapatos.|(parecer)',
        'f|A mi hermano le {interesa} la historia.|(interesar)',
        'f|Me {molestan} los ruidos por la noche.|(molestar)',
        'f|¿Te {importa} cerrar la puerta?|(importar)',
        'f|Nos {preocupa} la situación.|(preocupar)',
        'f|¿Os {apetece} ir al cine?|(apetecer)',
        'f|La chaqueta te {queda} muy bien.|(quedar)',
        'f|Me {faltan} tres páginas para terminar.|(faltar)',
        'm|"Do you mind…?" (tú)|*¿Te importa…?|¿Importas…?|¿Te importas…?',
        'm|"I think it\'s a good idea." (opinion)|*Me parece una buena idea.|Me parezco una buena idea.|Yo parezco buena idea.',
        'm|"I think that…" (two correct options: choose the most natural)|*Creo que…|Me creo que…|Pienso de que…',
        'm|"I don\'t mind." (it\'s all the same)|*Me da igual.|No me igual.|Me es igual de.',
        'm|"These jeans are too small for me."|*Estos vaqueros me quedan pequeños.|Estos vaqueros me quedo pequeño.|Estos vaqueros soy pequeños.',
        't|What do you think of the film? (informal)|¿Qué te parece la película?|¿Qué te pareció la película?',
        't|I\'m interested in politics.|Me interesa la política.',
        't|You\'re right. (informal)|Tienes razón.',
        'c|A mí me interesan el arte.|A mí me interesa el arte.',
        'c|Me creo que es verdad.|Creo que es verdad.'
      ]
    }
  ],
  reading: {
    title: 'Consultorio: «¿Qué le regalo?»',
    intro: 'An advice column (*consultorio*) in a magazine. Readers ask for gift ideas.',
    text: `PREGUNTA DE NURIA (Zaragoza): El mes que viene es el cumpleaños de mi suegra y nunca sé qué regalarle. El año pasado le regalé un pañuelo de seda y no le gustó nada: me lo dijo mi marido. Tiene sesenta y cinco años, le encanta cocinar y le interesan mucho las plantas. ¿Qué le puedo comprar?

RESPUESTA: Querida Nuria: no te preocupes, a muchas personas les pasa lo mismo. A mí me parece que lo mejor es regalarle una experiencia, no un objeto. ¿Por qué no le regalas un curso de cocina de otro país, como la cocina japonesa o la tailandesa? Si le interesan las plantas, otra idea es una visita a un jardín botánico. Y un consejo: pregúntale a tu marido qué cosas le faltan en casa. ¡Los hijos saben más de lo que parece!

PREGUNTA DE ÁLEX (Valencia): Mi novia y yo cumplimos un año juntos el sábado. A ella le fascinan los libros y le molestan los regalos "típicos", como las flores o los bombones. No tengo mucho dinero. ¿Me ayudas?

RESPUESTA: Querido Álex: ¡qué bonito! Para mí, el mejor regalo no es el más caro, es el más personal. Escríbele una carta con los mejores momentos de vuestro año juntos. Después, busca una librería de segunda mano y cómprale un libro antiguo de su autor favorito. Escribe una dedicatoria en la primera página y envuélvelo tú mismo. Seguro que le encanta. Y si no sabes cuál es su autor favorito... ¡pregúntaselo a su mejor amiga!`,
    gloss: `
el consultorio = advice column
la suegra = mother-in-law
el pañuelo = scarf (light), handkerchief
la seda = silk
lo mismo = the same thing
lo mejor = the best thing
el curso = course
el jardín botánico = botanical garden
saben más de lo que parece = know more than it seems
cumplir un año = to celebrate one year
la librería de segunda mano = second-hand bookshop
el autor = author
la dedicatoria = dedication
envolver = to wrap
seguro que = surely, I'm sure that`,
    q: [
      'm|Whose birthday is it?|*Nuria\'s mother-in-law\'s|Nuria\'s mother\'s|Nuria\'s husband\'s',
      'm|What happened with last year\'s gift?|*she didn\'t like the silk scarf|she lost it|she loved it',
      'm|How did Nuria find out?|*her husband told her|her mother-in-law told her|she saw it in the bin',
      'm|What does the columnist recommend for Nuria?|*an experience, like a cooking course or a garden visit|a new scarf|plants',
      'm|Who should Nuria ask about missing things at home?|*her husband|her mother-in-law|a shop assistant',
      'm|Why is Álex looking for a gift?|*it\'s his first anniversary with his girlfriend|it\'s her birthday|it\'s Christmas',
      'm|What does his girlfriend dislike?|*typical gifts like flowers or chocolates|books|letters',
      'tf|Álex tiene mucho dinero.|F',
      'm|What does the columnist suggest for Álex?|*a letter and an old book with a dedication|an expensive necklace|a trip abroad',
      'm|Who should Álex ask about the favourite author?|*his girlfriend\'s best friend|his girlfriend|the bookseller'
    ]
  },
  listening: {
    title: 'Buscando un regalo',
    intro: 'Two siblings, Mateo and Carla, are looking for a present for their father\'s 60th birthday.',
    script: `Carla: Mateo, ¿qué le regalamos a papá? Solo faltan tres días. | Mateo, what shall we give Dad? There are only three days left.
Mateo: No sé. ¿Qué te parece una corbata? | I don't know. What do you think of a tie?
Carla: ¡Qué aburrido! Además, ya tiene veinte corbatas y nunca se las pone. | How boring! Besides, he already has twenty ties and never wears them.
Mateo: Tienes razón. ¿Y un reloj? El suyo está roto. | You're right. And a watch? His is broken.
Carla: Mmm, me parece buena idea, pero los relojes buenos son carísimos. ¿Cuánto dinero tenemos? | Hmm, I think it's a good idea, but good watches are really expensive. How much money do we have?
Mateo: Unos ciento cincuenta euros entre los dos. | About a hundred and fifty euros between the two of us.
Carla: Pues no nos llega. Oye, a papá le interesa mucho la música de los setenta, ¿no? | Well, that's not enough. Hey, Dad is really interested in seventies music, isn't he?
Mateo: ¡Sí! Le encantan los Rolling Stones. | Yes! He loves the Rolling Stones.
Carla: ¡Pues ya está! Le regalamos un tocadiscos y un disco de los Rolling. | Well, that's it! We'll give him a record player and a Rolling Stones record.
Mateo: ¡Genial! Pero, ¿no le molesta a mamá el ruido? | Great! But doesn't the noise bother Mum?
Carla: No creo. A ella también le gusta esa música. Además, la idea es de ella: me lo dijo ayer. | I don't think so. She likes that music too. Besides, it's her idea: she told me yesterday.
Mateo: ¡Ja! ¿Y por qué no me lo dijiste antes? | Ha! And why didn't you tell me before?
Carla: Porque me interesaba tu opinión... ¡y tus setenta y cinco euros! | Because I was interested in your opinion... and your seventy-five euros!`,
    q: [
      'm|What is the occasion?|*their father\'s 60th birthday|Father\'s Day|Christmas',
      'm|How many days are left?|*three|ten|one',
      'm|Why not a tie?|*he has twenty and never wears them|it\'s too expensive|he hates ties',
      'm|What is the problem with the watch idea?|*good watches are very expensive|he has a new one|he doesn\'t wear watches',
      'm|How much money do they have together?|*about €150|about €75|about €300',
      'm|What kind of music does their father like?|*music from the seventies|jazz|classical music',
      'm|What do they decide to buy?|*a record player and a Rolling Stones record|concert tickets|a CD',
      'tf|A la madre le molesta esa música.|F',
      'm|Whose idea was the present originally?|*their mother\'s|Mateo\'s|Carla\'s'
    ]
  },
  production: {
    writing: `Write to the advice column (*consultorio*) asking for help with a present for someone (**60 words**), **and** write the columnist's answer (**60–80 words**). Use:
- indirect pronouns (*le, les, me…*) and at least two **se lo / se la** or **me lo / te la** combinations
- at least four verbs like *gustar* (*interesar, molestar, parecer, encantar, quedar…*)
- opinion language (*me parece que…, para mí…, en mi opinión…*)`,
    words: '120–140',
    model: `Pregunta: Mi mejor amigo, Ben, se va a vivir a Chile y quiero regalarle algo especial. Le interesa mucho la fotografía y le encanta la montaña, pero le molesta llevar muchas cosas en la maleta. ¿Qué le compro?

Respuesta: Querida Sara: me parece una situación muy bonita. En mi opinión, un regalo pequeño y personal es lo mejor. ¿Por qué no le regalas un álbum digital con vuestras fotos? Puedes enviárselo por correo electrónico antes del viaje. Otra idea: si le gustan las montañas, cómprale una guía de los Andes. Pero no se la des en el aeropuerto: dásela antes, en una cena de despedida. ¡Seguro que le encanta!`,
    checklist: ['*le/les* for "to him/her/them"', '*se lo / se la* (never *le lo*)', 'gustar-type verbs agree with the thing (*le interesan las fotos*)', 'Pronouns attached to infinitives and commands, with accents'],
    speaking: `Talk about the best and worst presents you have ever received and given (*Mi tía me regaló… Me pareció… Se lo di a…*). Then give your opinion aloud on five topics (social media, your city, a recent film, fast food, working from home), using *me parece que, para mí, me molesta, me preocupa*.`
  }
});
