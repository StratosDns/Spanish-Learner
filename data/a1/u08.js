SP.unit({
  id: 'a1u08',
  title: '¡A comer! Food and restaurants',
  time: '9–10 hours over one week',
  goals: [
    'Name common foods and drinks',
    'Express likes, dislikes and preferences with `gustar`, `encantar`, `preferir`',
    'Agree and disagree with *también / tampoco / a mí sí / a mí no*',
    'Order food and drink in a bar or restaurant',
    'Talk about what you eat at each meal'
  ],
  culture: {
    title: 'Tapas, menú del día and the bill',
    text: `- **Tapas** are small portions to share, eaten standing at the bar or at a table. In some cities (Granada, León, Almería…) you get a free tapa with every drink!
- At lunchtime on weekdays, most restaurants offer a **menú del día**: starter (*primer plato*), main course (*segundo plato*), dessert or coffee (*postre o café*), bread and a drink, for a fixed price (around 12–16 €).
- To call the waiter, people say *¡Perdone!* or just make eye contact. To ask for the bill: **La cuenta, por favor.**
- Tipping (*la propina*) is not obligatory in Spain: people leave small change or 5–10% for good service. In Mexico and other countries 10–15% is expected.`
  },
  vocab: `
# Food
la comida = food; lunch
el pan = bread
el arroz = rice
la pasta = pasta
la carne = meat
el pollo = chicken
el cerdo = pork
la ternera = beef, veal
el jamón = ham
el pescado = fish (as food)
el marisco = seafood
los huevos = eggs
el queso = cheese
la verdura = vegetables
la ensalada = salad
las patatas = potatoes ; Latin America: las papas
las patatas fritas = chips, French fries; crisps
el tomate = tomato
la cebolla = onion
el ajo = garlic
la fruta = fruit
la manzana = apple
la naranja = orange
el plátano = banana ; Latin America: la banana
las fresas = strawberries
el chocolate = chocolate
el helado = ice cream
el pastel = cake
la sopa = soup
la tortilla (de patatas) = Spanish omelette ; in Mexico: a corn/flour tortilla
# Drinks
el agua = water ; feminine, but «el agua» (el + stressed a-)
el agua con gas / sin gas = sparkling / still water
el café con leche = white coffee
el café solo = espresso
el té = tea
la leche = milk
el zumo = juice ; Latin America: el jugo
el vino tinto / blanco = red / white wine
la cerveza = beer
el refresco = soft drink
# At the restaurant
el camarero / la camarera = waiter / waitress ; Latin America: el mesero, el mozo
la carta = menu
el menú del día = set lunch menu
de primero = as a starter
de segundo = as a main course
de postre = for dessert
la cuenta = the bill
la propina = tip
la mesa = table
el plato = dish; plate
el vaso = glass (for water)
la copa = (wine) glass
la cuchara = spoon
el tenedor = fork
el cuchillo = knife
la servilleta = napkin
# Verbs & expressions
gustar = to be pleasing (to like)
encantar = to love (things)
preferir (e>ie) = to prefer
tomar = to have (food or drink)
probar (o>ue) = to try, to taste
¿qué me recomienda? = what do you recommend?
para mí… = for me…
¿me trae…? = could you bring me…?
rico/a = tasty, delicious
picante = spicy
soy vegetariano/a = I'm vegetarian
tengo hambre = I'm hungry
tengo sed = I'm thirsty
`,
  grammar: [
    {
      title: 'Gustar and encantar',
      explain: `
**Gustar** works "back to front" compared with English. Literally, *Me gusta el café* means "Coffee **is pleasing to me**". The thing you like is the **subject**, so the verb agrees with **it**, not with you.

| (optional emphasis) | pronoun | verb | thing liked |
|---|---|---|---|
| (a mí) | **me** | **gusta** | el chocolate / bailar |
| (a ti) | **te** | **gusta** | la fruta |
| (a él / a ella / a usted) | **le** | **gustan** | los tomates |
| (a nosotros/as) | **nos** | **gustan** | las fresas |
| (a vosotros/as) | **os** | **gusta** | cocinar |
| (a ellos / a ellas / a ustedes) | **les** | **gusta** | el pescado |

- **gusta** + singular noun or infinitive: *Me gusta el queso. Me gusta cocinar.*
- **gustan** + plural noun: *Me gustan las patatas.*
- The noun takes the **article**: *Me gusta **el** café* (not ~~Me gusta café~~).

>> Me gusta mucho la comida mexicana. | I really like Mexican food.
>> No me gustan los huevos. | I don't like eggs.
>> ¿Te gusta cocinar? | Do you like cooking?
>> A mi madre le gusta el té verde. | My mother likes green tea.
>> A mis hijos les gustan las pizzas. | My children like pizzas.

## Encantar (to love)
Same structure: *Me encanta el chocolate. Me encantan las fresas.*
!> Never use *muy* or *mucho* with encantar: ~~Me encanta mucho~~. It is already very strong.

## Degrees
| | |
|---|---|
| Me encanta(n) | I love |
| Me gusta(n) mucho | I like … a lot |
| Me gusta(n) | I like |
| No me gusta(n) mucho | I don't really like |
| No me gusta(n) nada | I don't like … at all |
| Odio… | I hate… |`,
      ex: [
        'f|Me {gusta} el chocolate.|(gustar)',
        'f|Me {gustan} las fresas.|(gustar)',
        'f|¿Te {gusta} cocinar?|(gustar)',
        'f|A Pedro {le} gusta el fútbol.|',
        'f|A nosotros {nos} gustan los tacos.|',
        'f|A mis padres {les} gusta el vino tinto.|',
        'f|¿A vosotros {os} gusta el pescado?|',
        'f|Me {encantan} las patatas fritas.|(encantar)',
        'f|No me gustan {nada} los huevos.|(not at all)',
        'm|Which is correct?|*Me gusta el café.|Me gusta café.|Yo gusto el café.',
        'm|Which is correct?|*Me gustan los plátanos.|Me gusta los plátanos.|Me gustan el plátano.',
        'm|A Ana ___ gustan las manzanas.|*le|les|la',
        'm|Which is NOT correct?|*Me encanta mucho la pizza.|Me encanta la pizza.|Me gusta mucho la pizza.',
        'm|A ellos ___ encanta bailar.|*les|le|los',
        't|I like cheese.|Me gusta el queso.|A mí me gusta el queso.',
        't|Do you like strawberries? (informal)|¿Te gustan las fresas?|¿A ti te gustan las fresas?',
        't|My sister loves chocolate.|A mi hermana le encanta el chocolate.',
        't|We don\'t like spicy food.|No nos gusta la comida picante.|A nosotros no nos gusta la comida picante.',
        'c|Yo gusto la paella.|Me gusta la paella.|A mí me gusta la paella.',
        'c|A mis amigos le gusta el jamón.|A mis amigos les gusta el jamón.|A mi amigo le gusta el jamón.'
      ]
    },
    {
      title: 'Agreeing and disagreeing: también, tampoco, a mí sí, a mí no',
      explain: `
When someone tells you their likes, you can react:

| They say | You agree | You disagree |
|---|---|---|
| Me gusta el café. (positive) | **A mí también.** (me too) | **A mí no.** (I don't) |
| No me gusta el café. (negative) | **A mí tampoco.** (me neither) | **A mí sí.** (I do) |

>> —Me encanta la paella. —¡A mí también! | I love paella. Me too!
>> —No me gusta el marisco. —A mí tampoco. | I don't like seafood. Me neither.
>> —No me gustan los gatos. —Pues a mí sí. | I don't like cats. Well, I do.

With normal verbs (not gustar-type), use the subject pronoun: **yo también / yo tampoco / yo sí / yo no**.
>> —Soy vegetariano. —Yo también. | I'm vegetarian. Me too.
>> —No bebo alcohol. —Yo tampoco. | I don't drink alcohol. Me neither.

> Remember: with *gustar* → **A mí** también; with other verbs → **Yo** también.`,
      ex: [
        'm|—Me gusta el queso. —(you agree) ___|*A mí también.|A mí tampoco.|Yo también.',
        'm|—No me gusta el ajo. —(you agree) ___|*A mí tampoco.|A mí también.|A mí sí.',
        'm|—Me gustan los perros. —(you disagree) ___|*A mí no.|A mí sí.|A mí tampoco.',
        'm|—No me gusta la cerveza. —(you disagree) ___|*A mí sí.|A mí no.|A mí también.',
        'm|—Hablo francés. —(you agree) ___|*Yo también.|A mí también.|Yo tampoco.',
        'm|—No como carne. —(you agree) ___|*Yo tampoco.|Yo también.|A mí tampoco.',
        'm|—Me encanta cocinar. —(you agree) ___|*A mí también.|Yo también.|A mí sí.',
        'm|—No tengo hambre. —(you disagree) ___|*Yo sí.|Yo no.|A mí sí.',
        'f|—No me gustan las verduras. —A mí {tampoco}.|(me neither)',
        'f|—Me encanta el helado. —A mí {también}.|(me too)',
        'f|—No me gusta el té. —A mí {sí}.|(I do)',
        'f|—Vivo en el centro. —{Yo} también.|',
        't|Me too! (reacting to "Me gusta el vino.")|¡A mí también!|A mí también',
        't|Me neither. (reacting to "No bebo café.")|Yo tampoco.',
        'c|—Me gusta el pescado. —Yo también.|A mí también.'
      ]
    },
    {
      title: 'Ordering in a restaurant: querer, preferir, tomar',
      explain: `
## Useful verbs
| | querer (e>ie) | preferir (e>ie) | tomar |
|---|---|---|---|
| yo | quiero | prefiero | tomo |
| tú | quieres | prefieres | tomas |
| él / usted | quiere | prefiere | toma |
| nosotros | queremos | preferimos | tomamos |
| ellos / ustedes | quieren | prefieren | toman |

## The waiter says…
>> ¿Qué van a tomar? | What will you have?
>> ¿Qué quiere de primero? | What would you like as a starter?
>> ¿Y de segundo? | And as a main course?
>> ¿Para beber? | To drink?
>> ¿Algo más? | Anything else?

## You say…
>> De primero, quiero una ensalada mixta. | As a starter, I'd like a mixed salad.
>> Para mí, el pollo con patatas. | For me, the chicken with potatoes.
>> ¿Me trae agua sin gas, por favor? | Could you bring me still water, please?
>> ¿Qué me recomienda? | What do you recommend?
>> ¿Tienen platos vegetarianos? | Do you have vegetarian dishes?
>> La cuenta, por favor. | The bill, please.

> In Spain, **ponerse** is very common in bars: *¿Me pones un café?* ("Can you get me a coffee?"). It is friendly and informal. *Quiero…* is fine, and *Quería…* (I wanted…) is a very polite option you will learn in A2.

## Preferences
>> —¿Prefieres vino o cerveza? —Prefiero agua. | Do you prefer wine or beer? I prefer water.
>> Prefiero el té al café. | I prefer tea to coffee.`,
      ex: [
        'f|Yo {quiero} una cerveza, por favor.|(querer)',
        'f|¿Tú {prefieres} vino o agua?|(preferir)',
        'f|Nosotros {queremos} el menú del día.|(querer)',
        'f|Mi hija {prefiere} la pasta.|(preferir)',
        'f|¿Qué van a {tomar}?|(to have)',
        'f|De {primero}, una sopa. De {segundo}, pescado.|(starter… main course…)',
        'f|De {postre}, un helado de chocolate.|(for dessert)',
        'f|La {cuenta}, por favor.|(the bill)',
        'm|The waiter asks what you want to drink: ___|*¿Para beber?|¿De postre?|¿La cuenta?',
        'm|You want a recommendation: ___|*¿Qué me recomienda?|¿Qué hora es?|¿Cuánto cuesta?',
        'm|"Para mí, el pollo" means…|*The chicken for me|I am the chicken|I prefer chicken',
        'm|Waiter: "¿Algo más?" You don\'t want anything else: ___|*No, gracias. Nada más.|Sí, la cuenta tampoco.|De primero.',
        't|I\'d like a white coffee, please.|Quiero un café con leche, por favor.|Un café con leche, por favor.',
        't|The bill, please.|La cuenta, por favor.',
        't|Do you have vegetarian dishes? (to a waiter, plural "you")|¿Tienen platos vegetarianos?',
        't|I prefer tea.|Prefiero té.|Prefiero el té.|Yo prefiero el té.',
        'o|De segundo quiero el pescado con verduras.|As a main course I\'d like the fish with vegetables.',
        'c|Yo prefero el agua sin gas.|Yo prefiero el agua sin gas.|Prefiero el agua sin gas.'
      ]
    }
  ],
  reading: {
    title: 'Restaurante La Abuela: Menú del día',
    intro: 'Read the set menu of a traditional restaurant in Madrid and the review of a customer.',
    text: `RESTAURANTE LA ABUELA. Menú del día: 14,50 €. De lunes a viernes, de 13:00 a 16:00.

Primeros platos: sopa castellana, ensalada mixta, gazpacho andaluz (sopa fría de tomate) o macarrones con tomate.

Segundos platos: pollo asado con patatas, merluza a la plancha con verduras, filete de ternera o tortilla de patatas con ensalada.

Postres: flan casero, fruta del tiempo, arroz con leche o café. Pan, agua o una copa de vino incluidos.

Opinión de Marta G.: "Me encanta este restaurante. La comida es casera, como en casa de mi abuela. Siempre pido el gazpacho de primero: es fresco y muy rico. De segundo, mi marido prefiere la carne, pero a mí me gusta más el pescado. La merluza es excelente. ¿Lo malo? El restaurante es pequeño y siempre hay mucha gente a las dos. Llegad temprano. ¡Ah! Los camareros son muy simpáticos, pero la cuenta tarda un poco."`,
    gloss: `
asado/a = roast
la merluza = hake
a la plancha = grilled
el filete = steak
casero/a = homemade
el flan = crème caramel
fruta del tiempo = seasonal fruit
el arroz con leche = rice pudding
incluido/a = included
fresco/a = fresh, cool
me gusta más = I like … more
lo malo = the bad thing
llegad = arrive (command, vosotros)
tarda = takes (time)`,
    q: [
      'm|How much is the set menu?|*€14.50|€13|€16',
      'm|When is the menu available?|*Monday to Friday, 1 p.m.–4 p.m.|every day|only at weekends',
      'm|What is gazpacho?|*a cold tomato soup|a rice dish|a salad',
      'tf|El vino está incluido en el menú.|T',
      'm|What does Marta always order as a starter?|*gazpacho|soup|salad',
      'm|What does Marta\'s husband prefer?|*meat|fish|vegetables',
      'tf|A Marta le gusta más la carne.|F',
      'm|What is the bad thing about the restaurant?|*it is small and crowded at 2 p.m.|the food is expensive|the waiters are unfriendly',
      'm|What is a bit slow?|*the bill|the food|the drinks',
      'm|"Casero" means…|*homemade|cheap|traditional dish'
    ]
  },
  listening: {
    title: 'En el restaurante',
    intro: 'Two friends, Sofía and Adrián, have lunch in a restaurant in Valencia.',
    script: `Camarero: Buenas tardes. ¿Qué van a tomar? | Good afternoon. What will you have?
Sofía: Buenas tardes. Dos menús del día, por favor. ¿Qué hay de primero? | Good afternoon. Two set menus, please. What is there for starters?
Camarero: Hoy tenemos paella, sopa de pescado o ensalada valenciana. | Today we have paella, fish soup or Valencian salad.
Sofía: Para mí, la paella. ¡Me encanta! | For me, the paella. I love it!
Adrián: Yo prefiero la ensalada. No me gusta mucho el arroz. | I prefer the salad. I don't really like rice.
Camarero: Muy bien. ¿Y de segundo? Hay pollo al ajillo o dorada a la plancha. | Very good. And as a main? There's garlic chicken or grilled sea bream.
Adrián: ¿La dorada es pescado? | Is sea bream a fish?
Camarero: Sí, es un pescado del Mediterráneo, muy fresco. | Yes, it's a fish from the Mediterranean, very fresh.
Adrián: Entonces la dorada, por favor. | Then the sea bream, please.
Sofía: Y para mí, el pollo. ¿Es picante? | And for me, the chicken. Is it spicy?
Camarero: No, no es picante. ¿Para beber? | No, it's not spicy. To drink?
Sofía: Agua con gas para mí. | Sparkling water for me.
Adrián: Y una cerveza, por favor. | And a beer, please.
Camarero: Perfecto. De postre hay flan, helado o fruta. | Perfect. For dessert there's crème caramel, ice cream or fruit.
Adrián: Helado de chocolate. ¿Y tú, Sofía? | Chocolate ice cream. And you, Sofía?
Sofía: Yo nada, gracias. Solo un café solo. ¡Y la cuenta, por favor! | Nothing for me, thanks. Just an espresso. And the bill, please!`,
    q: [
      'm|What do they order?|*two set menus|tapas|one menu to share',
      'm|What does Sofía have as a starter?|*paella|salad|fish soup',
      'm|Why doesn\'t Adrián choose paella?|*he doesn\'t really like rice|it\'s too expensive|he is vegetarian',
      'm|What is "dorada"?|*a Mediterranean fish|a type of chicken|a dessert',
      'tf|El pollo es picante.|F',
      'm|What does Sofía drink?|*sparkling water|beer|wine',
      'm|What does Adrián have for dessert?|*chocolate ice cream|crème caramel|fruit',
      'm|What does Sofía have instead of dessert?|*an espresso|nothing at all|a white coffee',
      'tf|Adrián bebe cerveza.|T'
    ]
  },
  production: {
    writing: `Write a short restaurant review for a website, or describe your eating habits (**80–100 words**). Include:
- what you usually have for breakfast, lunch and dinner
- what you love, like, don't like and hate (use **gustar/encantar** with singular and plural nouns)
- what your family or friends like (*A mi padre le gusta…*)
- your favourite restaurant and what you order there (*siempre pido…*)`,
    words: '80–100',
    model: `Para desayunar normalmente tomo un café con leche y pan con tomate. Como a la una y media en el trabajo, casi siempre una ensalada o un bocadillo. Ceno en casa a las ocho. Me encanta la comida italiana y me gustan mucho las verduras, pero no me gusta nada el marisco. A mi novio le encantan las hamburguesas, pero a mí no. Mi restaurante favorito es un mexicano pequeño en mi barrio. Siempre pido tacos de pollo y un zumo de naranja. ¡Son muy ricos y un poco picantes!`,
    checklist: ['*gusta* + singular/infinitive, *gustan* + plural', 'Article after gustar: *me gusta **el** queso*', 'Indirect pronoun with other people: *A mi padre **le**…*', 'Restaurant language: *de primero, de segundo, de postre*'],
    speaking: `Role-play a full restaurant scene aloud, playing both roles: greet the waiter, ask what there is, order a starter, main course, drink and dessert, ask if something is spicy, and ask for the bill. Then tell a friend (imaginary) about your likes: say five things you love and five you don't like, and react to their likes with *a mí también / tampoco / sí / no*.`
  }
});
