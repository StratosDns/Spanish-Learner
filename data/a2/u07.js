SP.unit({
  id: 'a2u07',
  title: 'Instrucciones: Recipes and directions',
  time: '10–11 hours over one week',
  goals: [
    'Form the **affirmative imperative** for *tú, usted, vosotros, ustedes*',
    'Learn the irregular *tú* commands (*ven, haz, pon, sal, ten, di, ve, sé*)',
    'Attach pronouns to commands (*dímelo, siéntese, pásalo*)',
    'Give instructions, recipes, directions and advice; make offers and grant permission'
  ],
  culture: {
    title: 'La cocina española en cinco platos',
    text: `- **Tortilla de patatas**: potatoes, eggs, olive oil and (debate alert!) onion or no onion. Spaniards argue passionately about it.
- **Gazpacho**: cold soup of raw tomato, pepper, cucumber, garlic, bread, oil and vinegar from Andalusia.
- **Paella valenciana**: rice with chicken, rabbit and green beans, cooked in a wide, flat pan. Real Valencians say seafood paella is "rice with things".
- **Cocido madrileño**: a slow-cooked chickpea stew with meat and vegetables, eaten in three courses (*vuelcos*).
- **Pulpo a la gallega**: boiled octopus with paprika (*pimentón*), olive oil and salt, served on a wooden plate.`
  },
  vocab: `
# In the kitchen
la receta = recipe
los ingredientes = ingredients
la sartén = frying pan
la olla = pot, saucepan
la cazuela = casserole dish
el horno = oven
el microondas = microwave
el cuchillo = knife
la tabla = chopping board
el bol = bowl
la cucharada = tablespoonful
la cucharadita = teaspoonful
la pizca = pinch
el aceite (de oliva) = (olive) oil
la sal = salt
la pimienta = pepper (spice)
el azúcar = sugar
la harina = flour
la mantequilla = butter
el pimiento = (bell) pepper
el pepino = cucumber
la zanahoria = carrot
el limón = lemon
el vinagre = vinegar
# Cooking verbs
pelar = to peel
cortar = to cut
picar = to chop finely
lavar = to wash
mezclar = to mix
batir = to beat (eggs)
añadir = to add
echar = to put in, to pour, to throw
freír (e>i) = to fry ; participle: frito
hervir (e>ie) = to boil
cocer (o>ue) = to cook (in water), to boil
asar = to roast
calentar (e>ie) = to heat
remover (o>ue) = to stir
dar la vuelta = to turn over
servir (e>i) = to serve
dejar enfriar = to leave to cool
a fuego lento = on a low heat
a fuego fuerte = on a high heat
durante diez minutos = for ten minutes
# Instructions & requests
seguir (e>i) = to follow, to continue
apagar = to switch off
encender (e>ie) = to switch on
abrir = to open
cerrar (e>ie) = to close
rellenar = to fill in (a form)
firmar = to sign
pasar = to come in; to pass
sentarse (e>ie) = to sit down
tener cuidado = to be careful
¡adelante! = come in! / go ahead!
¡pasa, pasa! = come in!
¡sírvete! = help yourself!
claro, cógelo = of course, take it
`,
  grammar: [
    {
      title: 'Affirmative imperative: regular forms',
      explain: `
The imperative gives **instructions, orders, advice, invitations and permission**.

| | hablar | comer | escribir |
|---|---|---|---|
| tú | **habla** | **come** | **escribe** |
| usted | **hable** | **coma** | **escriba** |
| vosotros/as | **hablad** | **comed** | **escribid** |
| ustedes | **hablen** | **coman** | **escriban** |

## How to form them
- **tú** = the *él/ella* form of the present: *(él) habla → **¡habla!***. Stem changes are kept: *cierra, vuelve, pide, sigue*.
- **vosotros** = infinitive with **-r** replaced by **-d**: *hablar → **hablad***, *venir → **venid***. No exceptions!
- **usted / ustedes** = take the *yo* form of the present, drop the **-o**, and add the "opposite" vowel: **-ar → -e/-en**, **-er/-ir → -a/-an**.

| yo form | usted | ustedes |
|---|---|---|
| hablo → habl- | **hable** | **hablen** |
| pongo → pong- | **ponga** | **pongan** |
| hago → hag- | **haga** | **hagan** |
| vuelvo → vuelv- | **vuelva** | **vuelvan** |
| pido → pid- | **pida** | **pidan** |
Irregular *usted* forms: **sea** (ser), **vaya** (ir), **sepa** (saber), **esté** (estar), **dé** (dar).
Spelling: *busque, llegue, empiece* (c→qu, g→gu, z→c before e).

>> Pela las patatas y córtalas en rodajas. | Peel the potatoes and cut them into slices.
>> Siga todo recto y gire a la derecha. | Go straight on and turn right. (usted)
>> ¡Escuchad! | Listen! (vosotros)
>> Pasen, por favor. | Come in, please. (ustedes)
>> Abre la ventana, por favor. | Open the window, please.`,
      ex: [
        'f|(tú, hablar) {Habla} más despacio, por favor.|',
        'f|(tú, comer) {Come} más fruta.|',
        'f|(tú, escribir) {Escribe} tu nombre aquí.|',
        'f|(tú, cerrar) {Cierra} la puerta.|',
        'f|(tú, volver) {Vuelve} pronto.|',
        'f|(tú, seguir) {Sigue} todo recto.|',
        'f|(vosotros, escuchar) {Escuchad} con atención.|',
        'f|(vosotros, abrir) {Abrid} los libros.|',
        'f|(vosotros, venir) {Venid} a mi fiesta.|',
        'f|(usted, girar) {Gire} a la izquierda.|',
        'f|(usted, tomar) {Tome} esta pastilla.|',
        'f|(usted, poner) {Ponga} la maleta aquí.|',
        'f|(usted, hacer) {Haga} el favor de esperar.|',
        'f|(ustedes, pasar) {Pasen}, por favor.|',
        'f|(ustedes, leer) {Lean} el texto.|',
        'f|(usted, ir) {Vaya} a la recepción.|',
        'm|The *tú* imperative of "pedir":|*pide|pida|pedí',
        'm|The *vosotros* imperative of "tener":|*tened|tenéis|tengáis',
        'm|The *usted* imperative of "buscar":|*busque|busca|buske',
        't|Peel the potatoes. (tú)|Pela las patatas.',
        't|Turn right. (usted)|Gire a la derecha.',
        't|Come in, please. (ustedes)|Pasen, por favor.',
        'c|(command, tú) Cierras la puerta, por favor.|Cierra la puerta, por favor.'
      ]
    },
    {
      title: 'Irregular tú commands and pronouns with the imperative',
      explain: `
## Eight irregular tú commands
| Infinitive | tú | Infinitive | tú |
|---|---|---|---|
| venir | **ven** | salir | **sal** |
| hacer | **haz** | tener | **ten** |
| poner | **pon** | decir | **di** |
| ir | **ve** | ser | **sé** |
>> Ven aquí. | Come here.
>> Haz los deberes. | Do your homework.
>> Pon la mesa, por favor. | Set the table, please.
>> Sé bueno. | Be good.
> A memory trick: **Ven Di Sal Haz Ten Ve Pon Sé**.

## Pronouns are attached at the end
In **affirmative** commands, reflexive and object pronouns go **after** the verb, written as one word. Order: **reflexive/indirect** + **direct**.
| | |
|---|---|
| sentarse (tú) | **siéntate** |
| sentarse (usted) | **siéntese** |
| decírmelo (tú) | **dímelo** |
| dar + le + lo | **dáselo** (le → se before lo) |
| lavarse las manos (vosotros) | **lavaos** (the -d disappears) |

## Accents
When you add pronouns, the stress stays in the same place, so you often need a written accent:
*pasa → pá**sa**la*, *come → có**me**telo*, *escribe → escrí**be**me*.
(One-syllable forms with one pronoun don't need it: *dime, ponlo, hazlo*.)

>> ¿El pan? Córtalo en rebanadas. | The bread? Cut it into slices.
>> Llámame mañana. | Call me tomorrow.
>> Siéntese, por favor. | Sit down, please. (usted)
>> Dímelo. | Tell me (it).`,
      ex: [
        'f|(venir) ¡{Ven} aquí ahora mismo!|(tú)',
        'f|(hacer) {Haz} la cama, por favor.|(tú)',
        'f|(poner) {Pon} la sal en la mesa.|(tú)',
        'f|(salir) {Sal} de ahí.|(tú)',
        'f|(tener) {Ten} cuidado con el cuchillo.|(tú)',
        'f|(decir) {Di} la verdad.|(tú)',
        'f|(ir) {Ve} al supermercado.|(tú)',
        'f|(ser) {Sé} paciente.|(tú)',
        'f|(sentarse, tú) {Siéntate}.|',
        'f|(sentarse, usted) {Siéntese}, por favor.|',
        'f|(llamar + me, tú) {Llámame} esta noche.|',
        'f|(decir + me + lo, tú) {Dímelo}.|',
        'f|(levantarse, vosotros) {Levantaos}, ¡es tarde!|',
        'm|"Do it!" (tú)|*¡Hazlo!|¡Hácelo!|¡Haz lo!',
        'm|"Tell me." (tú)|*Dime.|Díme.|Me di.',
        'm|"Give it to him." (tú, the book)|*Dáselo.|Dálelo.|Dalo le.',
        'm|"Wash your hands" (vosotros)|*Lavaos las manos.|Lavados las manos.|Lavad os las manos.',
        't|Come with me. (tú)|Ven conmigo.',
        't|Sit down, please. (usted)|Siéntese, por favor.',
        't|Call me. (tú)|Llámame.',
        'c|Haces los deberes ahora. (command)|Haz los deberes ahora.',
        'c|Me dilo.|Dímelo.'
      ]
    },
    {
      title: 'Uses of the imperative: recipes, offers, permission, advice',
      explain: `
The imperative in Spanish is **not rude**. It is used much more than in English, especially with *por favor* and the right intonation.

## 1. Instructions and recipes
>> Pela y corta las patatas. Calienta el aceite en una sartén y fríelas a fuego lento. | Peel and cut the potatoes. Heat the oil in a frying pan and fry them on a low heat.
> Recipes also often use the impersonal **se**: *Se pelan las patatas* (the potatoes are peeled). You'll see this in B1.

## 2. Offers and invitations
>> ¡Pasa, pasa! Siéntate. | Come in, come in! Sit down.
>> Toma un poco más de tarta. | Have some more cake.
>> Sírvete tú mismo. | Help yourself.

## 3. Granting permission: the double imperative
>> —¿Puedo abrir la ventana? —Sí, sí, ábrela. | Can I open the window? Yes, open it.
>> —¿Puedo usar tu móvil? —Claro, cógelo / tómalo. | Can I use your phone? Of course, take it.

## 4. Advice
>> Bebe mucha agua y descansa. | Drink lots of water and rest.
>> Prueba el gazpacho, está buenísimo. | Try the gazpacho, it's delicious.

## 5. Getting attention
>> Oye, ¿tienes un minuto? (tú) / Oiga, perdone… (usted) | Hey, have you got a minute? / Excuse me…
>> Mira, te explico. / Mire, le explico. | Look, I'll explain.
>> Perdona / Perdone. | Excuse me / Sorry.

!> Negative commands (*don't…*) use a different form (the subjunctive): *¡No **hables**!* You will learn this in B1, Unit 3. For now, use *no tienes que…* or *mejor no…*.`,
      ex: [
        'm|Your friend asks "¿Puedo usar el baño?". You say:|*Sí, claro, úsalo.|Sí, claro, lo uses.|Sí, usarlo.',
        'm|To get a stranger\'s attention (formal):|*Oiga, perdone…|Oye, perdona…|Escucha tú…',
        'm|To get a friend\'s attention:|*Oye…|Oiga…|Oíd…',
        'm|A guest arrives. You say:|*¡Pasa, pasa! Siéntate.|¡Pasas! Te sientas.|¡Pasar! Sentarte.',
        'm|"Have another biscuit." (tú)|*Toma otra galleta.|Tomas otra galleta.|Tome otra galletas.',
        'f|Primero, {pela} las patatas.|(pelar, tú)',
        'f|Después, {bate} los huevos en un bol.|(batir, tú)',
        'f|{Añade} un poco de sal.|(añadir, tú)',
        'f|{Calienta} el aceite en la sartén.|(calentar, tú)',
        'f|{Mezcla} todo bien.|(mezclar, tú)',
        'f|—¿Puedo coger una manzana? —Sí, claro, {cógela}.|(coger + la, tú)',
        'f|{Mire}, le explico el problema.|(mirar, usted)',
        't|Try the gazpacho. (tú)|Prueba el gazpacho.',
        't|Help yourself. (tú)|Sírvete.|Sírvete tú mismo.|Sírvete tú misma.',
        't|Drink lots of water and rest. (tú)|Bebe mucha agua y descansa.',
        'c|—¿Puedo abrir la ventana? —Sí, la abre.|Sí, ábrela.|Sí, claro, ábrela.'
      ]
    }
  ],
  reading: {
    title: 'Receta: la auténtica tortilla de patatas',
    intro: 'A recipe from a Spanish food blog. The writer, Mari Carmen, learned it from her grandmother.',
    text: `INGREDIENTES (para 4 personas): 5 patatas medianas, 6 huevos, 1 cebolla (opcional, ¡pero recomendada!), aceite de oliva y sal.

PREPARACIÓN:

1. Pela las patatas, lávalas y sécalas bien. Córtalas en láminas finas. Pica la cebolla.

2. Calienta abundante aceite en una sartén grande. Echa las patatas y la cebolla con una pizca de sal. Fríelas a fuego lento durante unos veinte minutos. Remueve de vez en cuando. Ojo: las patatas tienen que quedar blandas, no crujientes.

3. Mientras tanto, bate los huevos en un bol grande con un poco de sal.

4. Saca las patatas de la sartén y escúrrelas bien. Después, añádelas a los huevos y mézclalo todo. Déjalo reposar cinco minutos.

5. Quita casi todo el aceite de la sartén: deja solo una cucharada. Pon la sartén a fuego medio y echa la mezcla.

6. ¡Ahora viene lo difícil! Después de tres o cuatro minutos, pon un plato grande encima de la sartén y dale la vuelta a la tortilla con un movimiento rápido. Desliza la tortilla otra vez en la sartén y cocínala dos minutos más.

7. Sírvela caliente o fría, sola o con pan. ¡Que aproveche!

CONSEJO DE MI ABUELA: No tengas prisa. Una buena tortilla necesita tiempo y cariño. Y si te sale mal la primera vez, ¡no pasa nada! Inténtalo otra vez.`,
    gloss: `
mediano/a = medium-sized
secar = to dry
la lámina = slice, thin layer
fino/a = thin
abundante = plenty of
ojo = careful! watch out!
blando/a = soft
crujiente = crunchy, crispy
sacar = to take out
escurrir = to drain
reposar = to rest, to stand
quitar = to remove
lo difícil = the difficult part
encima de = on top of
deslizar = to slide
¡que aproveche! = enjoy your meal!
no tengas prisa = don't hurry (negative command)
el cariño = love, affection
salir mal = to turn out badly`,
    q: [
      'm|How many people is the recipe for?|*four|five|six',
      'm|What is Mari Carmen\'s opinion about the onion?|*it\'s optional but recommended|it\'s forbidden|it\'s essential',
      'm|How should you cut the potatoes?|*in thin slices|in cubes|in halves',
      'm|How long do you fry the potatoes?|*about 20 minutes on a low heat|5 minutes on a high heat|an hour',
      'm|How should the potatoes be?|*soft, not crispy|crispy|raw',
      'm|What do you do while the potatoes are frying?|*beat the eggs with salt|chop the onion|heat the oven',
      'm|How much oil do you leave in the pan in step 5?|*one tablespoon|none|all of it',
      'm|What is "the difficult part"?|*turning the omelette over with a plate|beating the eggs|peeling the potatoes',
      'tf|La tortilla se puede comer fría.|T',
      'm|What is the grandmother\'s advice?|*Don\'t hurry; and if it goes wrong, try again|Use lots of onion|Always eat it hot'
    ]
  },
  listening: {
    title: 'Instrucciones para la vecina',
    intro: 'Alicia is going on holiday and gives instructions to her neighbour Rosa, who will look after her flat and her cat.',
    script: `Alicia: Rosa, muchísimas gracias por ayudarme. Mira, te explico todo. | Rosa, thank you so much for helping me. Look, I'll explain everything.
Rosa: Tranquila, dime. | Don't worry, tell me.
Alicia: Esta es la llave grande, para el portal, y esta pequeña es para la puerta del piso. Ciérrala siempre con dos vueltas. | This is the big key, for the main entrance, and this small one is for the flat door. Always lock it with two turns.
Rosa: Vale, con dos vueltas. | OK, two turns.
Alicia: El gato se llama Bigotes. Dale de comer dos veces al día: por la mañana y por la noche. La comida está en el armario de la cocina. | The cat's called Bigotes. Feed him twice a day: in the morning and at night. The food is in the kitchen cupboard.
Rosa: ¿Cuánta comida le pongo? | How much food do I give him?
Alicia: Medio vaso, más o menos. Y cámbiale el agua todos los días, por favor. | Half a glass, more or less. And change his water every day, please.
Rosa: Entendido. ¿Y las plantas? | Understood. And the plants?
Alicia: Riégalas los lunes y los jueves. Pero el cactus no, ¡el cactus déjalo tranquilo! | Water them on Mondays and Thursdays. But not the cactus, leave the cactus alone!
Rosa: Ja, ja. ¿Algo más? | Ha ha. Anything else?
Alicia: Sí, recoge el correo del buzón, por favor. Y si hay algún problema, llama a mi hermano. Su número está en la nevera. | Yes, pick up the post from the letterbox, please. And if there's any problem, call my brother. His number is on the fridge.
Rosa: Perfecto. Y tú, ¡disfruta mucho de las vacaciones! Mándame fotos. | Perfect. And you, really enjoy your holiday! Send me photos.
Alicia: ¡Claro! Ah, y si quieres, coge fruta de la nevera. ¡No quiero tirarla! | Of course! Oh, and if you want, take some fruit from the fridge. I don't want to throw it away!`,
    q: [
      'm|What is the small key for?|*the flat door|the main entrance|the letterbox',
      'm|How should Rosa lock the door?|*with two turns|with one turn|it doesn\'t matter',
      'm|What is the cat\'s name?|*Bigotes|Rosa|Cactus',
      'm|How often should Rosa feed the cat?|*twice a day|once a day|three times a day',
      'm|Where is the cat food?|*in the kitchen cupboard|on the fridge|in the bathroom',
      'm|When should she water the plants?|*Mondays and Thursdays|every day|at weekends',
      'tf|Rosa tiene que regar el cactus.|F',
      'm|Who should Rosa call if there is a problem?|*Alicia\'s brother|the police|the vet',
      'm|What does Alicia offer Rosa?|*fruit from the fridge|money|a key to the car',
      'm|What does Rosa ask Alicia to do?|*send her photos|bring her a present|call her every day'
    ]
  },
  production: {
    writing: `Choose **one** (**100–120 words**):
- **A.** Write the recipe of a dish from your country (ingredients + at least eight steps), using *tú* commands and at least three pronouns attached (*córtalas, añádelo…*).
- **B.** You are going on holiday. Write a note for a friend who will stay in your home: keys, pets or plants, rules, what to do if there's a problem, and what they can use (*coge, usa, come…*).`,
    words: '100–120',
    model: `Hola, Marcos: ¡bienvenido a mi casa! Aquí tienes las instrucciones. La llave pequeña es para la puerta: ciérrala siempre bien. La comida de la perra está en el armario de la cocina. Dale de comer a las ocho y a las seis. Sácala a pasear tres veces al día, y por la noche ponle el abrigo porque hace frío. Riega las plantas de la terraza los martes. Si quieres, usa mi bicicleta: está en el garaje. Come todo lo que quieras de la nevera. Si hay algún problema, llama a mi vecina, la señora Pérez: vive en el tercero B. Y sobre todo, ¡disfruta de la ciudad! Un abrazo, Laura.`,
    checklist: ['Correct *tú* forms (*= él* present) with stem changes', 'Irregular forms: *ven, haz, pon, sal, ten, di, ve, sé*', 'Pronouns attached with accents (*córtalas, dámelo*)', 'Polite softeners: *por favor, si quieres…*'],
    speaking: `Cook something simple (or pretend) and narrate every step aloud with commands, as if you were presenting a TV cooking show: *Primero, coged un bol. Después, batid los huevos…* (use *vosotros* for your "audience"). Then give directions from your home to a place nearby using *usted* (*Salga del portal, gire…*).`
  }
});
