SP.unit({
  id: 'a1u09',
  title: 'De compras: Shopping and clothes',
  time: '9 hours over one week',
  goals: [
    'Name clothes, materials and shops',
    'Ask for sizes, colours and prices; pay',
    'Point things out with demonstratives (*este, ese, aquel*)',
    'Avoid repetition with direct object pronouns (*lo, la, los, las*)',
    'Use numbers from 100 to 1,000,000'
  ],
  culture: {
    title: 'Las rebajas',
    text: `In Spain, the big sales (**las rebajas**) traditionally start on **7 January**, right after the Three Kings (*los Reyes Magos*, 6 January: the day children receive presents), and again on **1 July**. Shops fill with signs such as *¡Rebajas!*, *-50 %*, *2 × 1* (two for one) and *liquidación* (clearance).

Clothes sizes: Spain uses European sizes (*la talla 38, 40, 42…*) and shoe sizes (*el número 37, 42…*). Many Latin American countries use US sizes or the letters S, M, L (*chica, mediana, grande*).

> **Prices:** Spain uses the euro (*el euro*, *los céntimos*). Mexico uses the *peso*, Argentina the *peso argentino*, Peru the *sol*, Colombia the *peso colombiano*. In writing, Spanish uses a **comma for decimals**: 14,50 € = fourteen euros fifty.`
  },
  vocab: `
# Clothes
la ropa = clothes
la camisa = shirt
la camiseta = T-shirt
el jersey = jumper, sweater ; Latin America: el suéter
la chaqueta = jacket
el abrigo = coat
los pantalones = trousers
los vaqueros = jeans ; Latin America: los jeans
la falda = skirt
el vestido = dress
los pantalones cortos = shorts
el traje = suit
la corbata = tie
los calcetines = socks
los zapatos = shoes
las zapatillas (de deporte) = trainers; slippers
las botas = boots
las sandalias = sandals
el bolso = handbag
la bufanda = scarf
el gorro = woollen hat
el sombrero = hat (with a brim)
los guantes = gloves
el cinturón = belt
el pijama = pyjamas
el bañador = swimsuit
# Materials & patterns
de algodón = (made of) cotton
de lana = (made of) wool
de cuero / de piel = (made of) leather
de seda = (made of) silk
de rayas = striped
de cuadros = checked
liso/a = plain
# In the shop
la tienda de ropa = clothes shop
la zapatería = shoe shop
el centro comercial = shopping centre
el probador = fitting room
la talla = size (clothes)
el número = size (shoes)
el precio = price
barato/a = cheap
caro/a = expensive
las rebajas = the sales
el descuento = discount
la tarjeta = card
en efectivo = in cash
pagar = to pay
probarse (o>ue) = to try on
llevar = to wear; to take
quedar bien / mal = to fit / suit well / badly
¿cuánto cuesta? = how much is it?
¿cuánto cuestan? = how much are they?
¿qué talla tiene? = what size are you?
¿me lo puedo probar? = can I try it on?
me lo llevo = I'll take it
estrecho/a = tight
ancho/a = loose, wide
# Numbers 100+
cien = 100
ciento uno = 101
doscientos = 200
trescientos = 300
quinientos = 500
setecientos = 700
novecientos = 900
mil = 1,000
dos mil = 2,000
un millón = 1,000,000
`,
  grammar: [
    {
      title: 'Demonstratives: este, ese, aquel',
      explain: `
Spanish has **three** levels of distance:
| | Masc. sing. | Fem. sing. | Masc. pl. | Fem. pl. | Neuter |
|---|---|---|---|---|---|
| here (near me) | **este** | **esta** | **estos** | **estas** | **esto** |
| there (near you) | **ese** | **esa** | **esos** | **esas** | **eso** |
| over there (far from both) | **aquel** | **aquella** | **aquellos** | **aquellas** | **aquello** |

These words go with the adverbs **aquí** (here), **ahí** (there) and **allí** (over there).

>> Este jersey es muy bonito. | This jumper is very nice.
>> ¿Cuánto cuesta esa chaqueta? | How much is that jacket (near you)?
>> Me gustan aquellos zapatos. | I like those shoes (over there).
>> Estas camisetas son de algodón. | These T-shirts are cotton.

## Used alone (as pronouns)
They can replace the noun:
>> —¿Qué falda prefieres? —Esta. | Which skirt do you prefer? This one.
>> No quiero estos pantalones, quiero esos. | I don't want these trousers, I want those.

## Neuter: esto, eso, aquello
Use them for things you **can't name** or for ideas. They never go with a noun.
>> ¿Qué es esto? | What is this?
>> Eso es muy caro. | That's very expensive.`,
      ex: [
        'f|(near me) {Este} abrigo es caro.|',
        'f|(near me) {Esta} camisa es muy bonita.|',
        'f|(near me) {Estos} calcetines son de lana.|',
        'f|(near me) {Estas} botas son de piel.|',
        'f|(near you) ¿Cuánto cuesta {esa} falda?|',
        'f|(near you) Me gustan {esos} vaqueros.|',
        'f|(far) {Aquel} sombrero es precioso.|',
        'f|(far) ¿Ves {aquellas} sandalias?|',
        'f|¿Qué es {esto}? —Es un regalo para ti.|(this thing)',
        'm|The scarf you are holding: ___ bufanda|*esta|esa|aquella',
        'm|The shoes the shop assistant is holding: ___ zapatos|*esos|estos|aquellos',
        'm|The coat on the far wall: ___ abrigo|*aquel|ese|este',
        'm|"¿Qué es esto?" means…|*What is this?|Which is this one?|What is that over there?',
        'm|—¿Qué vestido quieres? —___ (this one)|*Este.|Esto.|Esta.',
        't|This T-shirt is cheap.|Esta camiseta es barata.',
        't|I like those boots. (near you)|Me gustan esas botas.',
        't|How much are these trousers?|¿Cuánto cuestan estos pantalones?',
        'c|Esto jersey es muy caro.|Este jersey es muy caro.',
        'c|Me gusta aquel camisa.|Me gusta aquella camisa.'
      ]
    },
    {
      title: 'Direct object pronouns: lo, la, los, las',
      explain: `
A **direct object** is the person or thing that receives the action: *I buy **the shirt***. To avoid repeating it, use a pronoun: *I buy **it***.

| Replaces | Pronoun | Example |
|---|---|---|
| masc. sing. | **lo** | el jersey → **lo** compro |
| fem. sing. | **la** | la falda → **la** compro |
| masc. pl. | **los** | los zapatos → **los** compro |
| fem. pl. | **las** | las botas → **las** compro |

(The full set also includes **me, te, nos, os**: *¿Me ves? Te llamo mañana.*)

## Position
**Before** the conjugated verb:
>> —¿Compras el abrigo? —Sí, lo compro. | Are you buying the coat? Yes, I'm buying it.
>> —¿Dónde están mis gafas? —No las veo. | Where are my glasses? I can't see them.
>> —¿Te gusta la chaqueta? —Sí, me la llevo. | Do you like the jacket? Yes, I'll take it.

**Attached** to an infinitive, or before the conjugated verb (both are correct):
>> ¿Puedo probarlo? = ¿Lo puedo probar? | Can I try it on?
>> Quiero comprarlas. = Las quiero comprar. | I want to buy them.

!> The pronoun agrees with the **noun it replaces**, not with the meaning: *los pantalones* (plural in Spanish!) → **los**: *Me los pruebo*.`,
      ex: [
        'f|—¿Compras la camiseta? —Sí, {la} compro.|',
        'f|—¿Tienes el libro? —No, no {lo} tengo.|',
        'f|—¿Te pruebas los vaqueros? —Sí, me {los} pruebo.|',
        'f|—¿Dónde compras las zapatillas? —{Las} compro en internet.|',
        'f|—¿Llevas el abrigo? —Sí, {lo} llevo.|',
        'f|—¿Quieres estas botas? —Sí, quiero comprar{las}.|',
        'f|—¿Me llamas mañana? —Sí, {te} llamo a las diez.|',
        'm|—¿Te gusta el vestido? —Sí, me ___ llevo.|*lo|la|le',
        'm|—¿Ves a Marta? —No, no ___ veo. (Marta is a woman)|*la|lo|le',
        'm|—¿Y los pantalones? —___ pruebo ahora.|*Me los|Me las|Me lo',
        'm|Which is correct?|*Quiero probarlo.|Quiero lo probar.|Lo quiero probarlo.',
        'm|Which is correct?|*No la tengo.|No tengo la.|La no tengo.',
        't|I\'ll take it. (el jersey)|Me lo llevo.',
        't|Can I try them on? (las botas)|¿Puedo probármelas?|¿Me las puedo probar?|¿Puedo probarlas?',
        't|I don\'t have it. (la tarjeta)|No la tengo.',
        'o|—¿Y la bufanda? —La compro también.|And the scarf? I\'m buying it too.',
        'c|—¿Compras los calcetines? —Sí, las compro.|Sí, los compro.',
        'c|—¿Tienes la llave? —Sí, tengo la.|Sí, la tengo.'
      ]
    },
    {
      title: 'Numbers from 100 to a million; prices',
      explain: `
| | | |
|---|---|---|
| 100 **cien** | 200 doscientos/as | 600 seiscientos/as |
| 101 **ciento** uno | 300 trescientos/as | 700 **setecientos**/as |
| 110 ciento diez | 400 cuatrocientos/as | 800 ochocientos/as |
| 150 ciento cincuenta | 500 **quinientos**/as | 900 **novecientos**/as |
| 1.000 **mil** | 2.000 dos mil | 1.000.000 **un millón** |

- **cien** is used only for exactly 100 (and *cien mil*). From 101 it is **ciento**: *ciento veinte*.
- Watch the irregular ones: **quinientos** (500), **setecientos** (700), **novecientos** (900).
- Hundreds **agree** with feminine nouns: *doscient**as** personas*, *quinient**as** libras*.
- **mil** never takes *un* and doesn't become plural: *mil euros, tres mil euros* (not ~~un mil~~, ~~tres miles~~).
- **millón** takes **de** before a noun: *un millón **de** personas*.
- Spanish uses a **point** for thousands and a **comma** for decimals: 1.250,75 €.
- Spanish never says ~~"y"~~ between hundreds and tens: *ciento veinte* (not ~~ciento y veinte~~). The *y* only appears between tens and units: *ciento veinti**s**iete*, *trescientos cuarenta **y** dos*.

>> —¿Cuánto cuesta este abrigo? —Ciento cincuenta euros. | How much is this coat? A hundred and fifty euros.
>> El ordenador cuesta mil doscientos noventa y nueve euros. | The computer costs €1,299.
>> Las botas cuestan ochenta y nueve euros con noventa y cinco. | The boots cost €89.95.

## Paying
>> ¿Puedo pagar con tarjeta? | Can I pay by card?
>> ¿Aceptan efectivo? | Do you accept cash?`,
      ex: [
        'm|100|*cien|ciento|un cien',
        'm|105|*ciento cinco|cien cinco|cien y cinco',
        'm|500|*quinientos|cincocientos|quiñentos',
        'm|700|*setecientos|sietecientos|setentacientos',
        'm|900|*novecientos|nuevecientos|noventacientos',
        'm|1,000|*mil|un mil|miles',
        'm|200 people (personas, f.)|*doscientas personas|doscientos personas|dos cientos personas',
        'm|1,000,000 inhabitants|*un millón de habitantes|un millón habitantes|un mil mil habitantes',
        'f|300 = {trescientos}|',
        'f|450 = cuatrocientos {cincuenta}|',
        'f|2.000 = dos {mil}|',
        'f|1.500 = mil {quinientos}|',
        'f|—¿Cuánto {cuesta} el bolso? —Noventa euros.|',
        'f|—¿Cuánto {cuestan} los zapatos? —Ciento veinte euros.|',
        't|How much is it?|¿Cuánto cuesta?|¿Cuánto es?',
        't|Can I pay by card?|¿Puedo pagar con tarjeta?',
        't|It costs one hundred and twenty euros.|Cuesta ciento veinte euros.',
        'c|Cuesta ciento y veinte euros.|Cuesta ciento veinte euros.'
      ]
    }
  ],
  reading: {
    title: 'Ropa para un viaje a Buenos Aires',
    intro: 'A travel blog post: what to pack for Buenos Aires in July (winter in the southern hemisphere!).',
    text: `¡Hola, viajeros! Muchos me preguntan: "¿Qué ropa llevo a Buenos Aires en julio?". Atención: en Argentina, julio es invierno. No hace tanto frío como en Europa del norte, pero las mañanas y las noches son frías.

Mi lista básica: un abrigo o una chaqueta gruesa, dos jerséis de lana, unos vaqueros, unos pantalones elegantes y cuatro o cinco camisetas de manga larga. También llevo una bufanda, un gorro y guantes. Para los pies, unas botas cómodas para caminar por la ciudad y unos zapatos para salir por la noche.

¿Y si no tienes un buen abrigo? ¡No hay problema! En Buenos Aires hay muchas tiendas y centros comerciales. La ropa allí es bastante barata para los europeos. Un jersey de lana cuesta unos veinte mil pesos, más o menos veinte euros. Y si te gusta el cuero, la Argentina es famosa por sus chaquetas y bolsos de piel.

Un consejo final: los porteños (la gente de Buenos Aires) se visten bastante bien. Si vas a un restaurante elegante o a un espectáculo de tango, no llevas zapatillas de deporte.`,
    gloss: `
el viajero = traveller
el invierno = winter
no hace tanto frío como = it isn't as cold as
grueso/a = thick
de manga larga = long-sleeved
los pies = feet
salir = to go out
más o menos = more or less, about
el consejo = piece of advice
el espectáculo = show
se visten = they dress`,
    q: [
      'm|What season is it in Buenos Aires in July?|*winter|summer|spring',
      'tf|En julio hace más frío en Buenos Aires que en el norte de Europa.|F',
      'm|How many wool jumpers does the blogger take?|*two|one|four',
      'm|What does she take for her feet?|*comfortable boots and shoes for going out|only trainers|sandals and boots',
      'm|What does she say about clothes in Buenos Aires?|*they are fairly cheap for Europeans|they are very expensive|there are not many shops',
      'm|How much is a wool jumper, approximately?|*20,000 pesos (about €20)|2,000 pesos|200 euros',
      'm|Argentina is famous for…|*leather jackets and bags|wool hats|cheap trainers',
      'm|Who are "los porteños"?|*the people of Buenos Aires|shop assistants|tango dancers',
      'tf|Según el blog, las zapatillas de deporte son buenas para un espectáculo de tango.|F'
    ]
  },
  listening: {
    title: 'En la tienda de ropa',
    intro: 'Daniel is shopping for a jacket for a job interview.',
    script: `Dependienta: Hola, buenos días. ¿Le puedo ayudar? | Hello, good morning. Can I help you?
Daniel: Sí, gracias. Busco una chaqueta para una entrevista de trabajo. | Yes, thanks. I'm looking for a jacket for a job interview.
Dependienta: Muy bien. ¿Qué talla tiene? | Very good. What size are you?
Daniel: La cincuenta, creo. | Fifty, I think.
Dependienta: Tenemos estas chaquetas aquí, en azul marino, gris y negro. | We have these jackets here, in navy blue, grey and black.
Daniel: Me gusta esa, la gris. ¿De qué es? | I like that one, the grey one. What is it made of?
Dependienta: Es de lana. Es muy elegante. | It's wool. It's very elegant.
Daniel: ¿Me la puedo probar? | Can I try it on?
Dependienta: Claro. El probador está allí, al fondo a la derecha. | Of course. The fitting room is over there, at the back on the right.
Daniel: Mmm... Me queda un poco estrecha. ¿Tiene la cincuenta y dos? | Hmm... It's a bit tight on me. Do you have a fifty-two?
Dependienta: Sí, aquí la tiene. | Yes, here you are.
Daniel: Esta me queda perfecta. ¿Cuánto cuesta? | This one fits perfectly. How much is it?
Dependienta: Ciento ochenta y nueve euros, pero hoy tiene un veinte por ciento de descuento. | One hundred and eighty-nine euros, but today it has a twenty percent discount.
Daniel: ¡Genial! Me la llevo. ¿Puedo pagar con tarjeta? | Great! I'll take it. Can I pay by card?
Dependienta: Sí, por supuesto. ¿Algo más? ¿Una corbata, una camisa? | Yes, of course. Anything else? A tie, a shirt?
Daniel: No, gracias. Ya tengo camisa... ¡y no me gustan las corbatas! | No, thanks. I already have a shirt... and I don't like ties!`,
    q: [
      'm|Why does Daniel need a jacket?|*for a job interview|for a wedding|for the winter',
      'm|Which colour does he choose?|*grey|black|navy blue',
      'm|What is the jacket made of?|*wool|cotton|leather',
      'm|Where is the fitting room?|*at the back on the right|next to the door|on the left',
      'm|What is the problem with the first jacket?|*it is a bit tight|it is too long|it is too expensive',
      'm|What size does he finally take?|*52|50|48',
      'm|What is the original price?|*€189|€180|€198',
      'm|What discount is there today?|*20%|10%|50%',
      'tf|Daniel compra también una corbata.|F'
    ]
  },
  production: {
    writing: `You are going to spend a week somewhere (choose a place and a season). Write a packing list and explain your choices (**80–100 words**):
- at least eight items of clothing with colours and materials
- one item you need to buy, with its price in words
- use **lo/la/los/las** at least twice to avoid repetition (*Tengo un abrigo negro, pero no lo llevo porque…*)
- use demonstratives to talk about one item in a photo (*Este jersey…*)`,
    words: '80–100',
    model: `En agosto voy una semana a la playa en Cádiz. Hace mucho calor, entonces llevo ropa ligera: cuatro camisetas de algodón, dos pantalones cortos, un vestido blanco y dos bañadores. También llevo unas sandalias y unas zapatillas. Tengo un jersey azul de lana, pero no lo llevo: ¡no lo necesito! Necesito unas gafas de sol nuevas. Las compro mañana en el centro comercial. Cuestan unos cuarenta y cinco euros. ¿Y este sombrero de la foto? ¡Me encanta! Es de mi madre, pero lo llevo también.`,
    checklist: ['Colours and materials agree / use *de + material*', 'Object pronouns agree with the noun (*los pantalones → los*)', 'Prices in words, with *cien / ciento* used correctly', 'Demonstratives match gender and number'],
    speaking: `Role-play in a clothes shop, playing both roles: you want a pair of trousers. Ask about colours and sizes, try them on (they are too loose), ask for another size, ask the price and pay. Then look at your wardrobe and describe aloud what you are wearing today: *Hoy llevo unos vaqueros azules y…*`
  }
});
