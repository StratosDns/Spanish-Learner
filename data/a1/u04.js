SP.unit({
  id: 'a1u04',
  title: 'La familia: Family and descriptions',
  time: '8–9 hours over one week',
  goals: [
    'Talk about your family members',
    'Use possessives (*mi, tu, su, nuestro…*)',
    'Conjugate `tener` in all persons',
    'Describe physical appearance and personality with `ser` and `tener`',
    'Make adjectives agree with the noun'
  ],
  culture: {
    title: 'Two surnames',
    text: `In Spanish-speaking countries, people usually have **two surnames** (*dos apellidos*): the first comes from the father and the second from the mother. If Juan **García** López and María **Pérez** Ruiz have a daughter, she is called Lucía **García Pérez**. Since 2017, Spanish parents can also choose to put the mother's surname first.

Women do **not** change their surnames when they marry. In everyday life people often use only the first surname: *la señora García*.

Families are typically close: it is normal to eat with grandparents every Sunday, and many young adults live with their parents until their late twenties.`
  },
  vocab: `
# Family
la familia = family
los padres = parents
el padre = father
la madre = mother
el hijo = son
la hija = daughter
los hijos = children (sons and daughters)
el hermano = brother
la hermana = sister
los hermanos = siblings, brothers and sisters
el abuelo = grandfather
la abuela = grandmother
los abuelos = grandparents
el nieto = grandson
la nieta = granddaughter
el tío = uncle
la tía = aunt
el primo = cousin (male)
la prima = cousin (female)
el sobrino = nephew
la sobrina = niece
el marido = husband ; also: el esposo
la mujer = wife; woman ; also: la esposa
el novio = boyfriend; groom
la novia = girlfriend; bride
la pareja = partner, couple
el perro = dog
el gato = cat
mayor = older; elderly
menor = younger
hijo único / hija única = only child
casado/a = married
soltero/a = single
divorciado/a = divorced
# Physical description
alto/a = tall
bajo/a = short
delgado/a = slim, thin
gordo/a = fat ; can be rude: prefer «un poco gordito»
guapo/a = good-looking
feo/a = ugly
joven = young
una persona mayor = an elderly person ; polite: «es mayor» = he/she is elderly
moreno/a = dark-haired; dark-skinned
rubio/a = blond
pelirrojo/a = red-haired
el pelo = hair
los ojos = eyes
corto/a = short (length)
largo/a = long
liso = straight (hair)
rizado = curly
la barba = beard
el bigote = moustache
llevar gafas = to wear glasses
# Personality
simpático/a = nice, friendly
antipático/a = unfriendly
inteligente = intelligent
divertido/a = fun, funny
aburrido/a = boring
trabajador/a = hard-working
perezoso/a = lazy
tímido/a = shy
abierto/a = open, outgoing
serio/a = serious
cariñoso/a = affectionate
tranquilo/a = calm
`,
  grammar: [
    {
      title: 'Possessive adjectives',
      explain: `
Possessives go **before** the noun. They agree with the **thing owned** (singular/plural), **not** with the owner.

| Owner | singular noun | plural noun |
|---|---|---|
| yo | **mi** hermano | **mis** hermanos |
| tú | **tu** padre | **tus** padres |
| él / ella / usted | **su** madre | **sus** abuelos |
| nosotros/as | **nuestro** tío / **nuestra** tía | **nuestros** primos / **nuestras** primas |
| vosotros/as | **vuestro** hijo / **vuestra** hija | **vuestros** hijos / **vuestras** hijas |
| ellos / ellas / ustedes | **su** casa | **sus** casas |

> Only **nuestro** and **vuestro** have masculine and feminine forms.

>> Mi hermana se llama Inés. | My sister's name is Inés.
>> Mis padres son de Sevilla. | My parents are from Seville.
>> Nuestra abuela tiene noventa años. | Our grandmother is ninety.
>> ¿Cómo se llaman tus primos? | What are your cousins' names?

## Su is ambiguous
**Su** can mean *his, her, its, their* or *your (formal)*. Context usually makes it clear. If not, use **de + person**:
>> Es su perro. → Es el perro de Ana. | It's her dog. It's Ana's dog.
!> Spanish has no *'s*. "Pedro's mother" is **la madre de Pedro**.
!> **tu** (your) has no accent. **tú** (you) has one.`,
      ex: [
        'f|(yo) {Mi} padre es médico.|',
        'f|(yo) {Mis} abuelos viven en Toledo.|',
        'f|(tú) ¿Cómo se llama {tu} hermana?|',
        'f|(tú) ¿Dónde viven {tus} padres?|',
        'f|(nosotros) {Nuestra} casa es pequeña.|',
        'f|(nosotros) {Nuestros} primos son mexicanos.|',
        'f|(ella) {Su} marido es alemán.|',
        'f|(ellos) {Sus} hijos tienen diez y doce años.|',
        'f|(vosotros) ¿Es {vuestro} perro?|',
        'm|Pedro\'s mother = …|*la madre de Pedro|la Pedro\'s madre|la madre Pedro',
        'm|Possessives agree with…|*the thing owned|the owner',
        'm|(nosotros) ___ abuelas|*nuestras|nuestros|nuestra',
        'm|"Su perro" can mean…|*his, her, their or your (formal) dog|only his dog|only their dog',
        't|My brothers are tall.|Mis hermanos son altos.',
        't|Our mother is Spanish.|Nuestra madre es española.',
        't|It\'s María\'s cat.|Es el gato de María.',
        'c|Mi primos son de Lima.|Mis primos son de Lima.|Mi primo es de Lima.',
        'c|Nuestro casa es grande.|Nuestra casa es grande.'
      ]
    },
    {
      title: 'Tener: all forms; tener + noun',
      explain: `
**Tener** (to have) is irregular. You already know *tengo, tienes, tiene*.

| Pronoun | tener |
|---|---|
| yo | **tengo** |
| tú | **tienes** |
| él / ella / usted | **tiene** |
| nosotros/as | **tenemos** |
| vosotros/as | **tenéis** |
| ellos / ellas / ustedes | **tienen** |

> The vowel **e** becomes **ie** in the stressed forms (tienes, tiene, tienen), and *yo* takes **-go**. You will see this pattern in many verbs.

## Uses
>> Tengo dos hermanos y una hermana. | I have two brothers and one sister.
>> ¿Tienes hijos? —No, no tengo hijos. | Do you have children? No, I don't have children.
>> Mis abuelos tienen un perro. | My grandparents have a dog.
>> Mi madre tiene cincuenta y dos años. | My mother is fifty-two.
>> Marta tiene el pelo largo y los ojos verdes. | Marta has long hair and green eyes.

!> In negative sentences, Spanish usually drops the article: **No tengo hermanos** (not ~~No tengo unos hermanos~~).`,
      ex: [
        'f|Yo {tengo} tres primos.|(tener)',
        'f|¿Tú {tienes} hermanos?|(tener)',
        'f|Mi abuela {tiene} ochenta años.|(tener)',
        'f|Nosotros {tenemos} un gato negro.|(tener)',
        'f|¿Vosotros {tenéis} perro?|(tener)',
        'f|Mis tíos {tienen} cuatro hijos.|(tener)',
        'f|Usted {tiene} una familia muy grande.|(tener)',
        'f|Ana y yo {tenemos} los ojos azules.|(tener)',
        'm|"Do you have children?" (informal)|*¿Tienes hijos?|¿Eres hijos?|¿Tienes unos hijos?',
        'm|Which is the most natural?|*No tengo hermanos.|No tengo unos hermanos.|No tengo los hermanos.',
        'm|Ellos ___ una casa en la playa.|*tienen|tenen|tiene',
        't|I have one brother and two sisters.|Tengo un hermano y dos hermanas.',
        't|We don\'t have a dog.|No tenemos perro.|No tenemos un perro.',
        't|She has blue eyes.|Tiene los ojos azules.|Ella tiene los ojos azules.',
        'c|Yo teno dos hijos.|Yo tengo dos hijos.|Tengo dos hijos.',
        'c|Ellos tenen un gato.|Ellos tienen un gato.|Tienen un gato.'
      ]
    },
    {
      title: 'Describing people: ser, tener, llevar + adjective agreement',
      explain: `
## Three verbs to describe people
| Verb | For | Examples |
|---|---|---|
| **ser** + adjective | what someone **is like** (appearance, personality) | Es alto. Es simpática. |
| **tener** + noun | features someone **has** | Tiene el pelo rizado. Tiene barba. |
| **llevar** + noun | things someone **wears** | Lleva gafas. Lleva barba. |

>> Mi hermano es alto, moreno y muy divertido. | My brother is tall, dark-haired and very funny.
>> Mi abuela es mayor, tiene el pelo blanco y lleva gafas. | My grandmother is elderly, has white hair and wears glasses.
>> Mi novia tiene los ojos marrones y el pelo largo y rizado. | My girlfriend has brown eyes and long, curly hair.

## Adjective agreement: summary
| Ending | m. sg. | f. sg. | m. pl. | f. pl. |
|---|---|---|---|---|
| -o | alto | alt**a** | alto**s** | alta**s** |
| -e | inteligente | inteligente | inteligente**s** | inteligente**s** |
| consonant | joven | joven | jóven**es** | jóven**es** |
| -or | trabajador | trabajador**a** | trabajador**es** | trabajador**as** |

## Softening and intensifying
| | |
|---|---|
| muy | very: *muy simpático* |
| bastante | quite: *bastante alto* |
| un poco | a bit (with **negative** adjectives): *un poco tímido* |
| no … nada | not at all: *No es nada aburrido.* |

!> Use **un poco** with negative qualities only: *un poco perezoso* ✓, but ~~un poco guapo~~ ✗ (say *bastante guapo*).`,
      ex: [
        'f|Mi madre es {alta} y {rubia}.|(alto, rubio)',
        'f|Mis hermanas son muy {simpáticas}.|(simpático)',
        'f|Mi tío es {trabajador} y mi tía es {trabajadora}.|(trabajador)',
        'f|Mis primos son {jóvenes}.|(joven)',
        'f|Mis abuelos son {inteligentes} y {cariñosos}.|(inteligente, cariñoso)',
        'm|My father has a beard: Mi padre ___ barba.|*tiene|es|está',
        'm|My sister wears glasses: Mi hermana ___ gafas.|*lleva|es|tiene de',
        'm|She is tall: Ella ___ alta.|*es|tiene|lleva',
        'm|He has green eyes: ___ los ojos verdes.|*Tiene|Es|Lleva',
        'm|Which sentence uses «un poco» the way Spanish speakers do?|*Es un poco tímido.|Es un poco simpático.|Es un poco guapo. ## *Un poco* (a bit) goes with **negative** qualities: *un poco tímido, perezoso, serio*. For positive ones say *bastante* or *muy*: *bastante simpático, muy guapo*.',
        'm|Which is correct?|*Mis tías son morenas.|Mis tías son morenos.|Mis tías es morenas.',
        't|My brother is tall and slim.|Mi hermano es alto y delgado.',
        't|She has long, curly hair.|Tiene el pelo largo y rizado.|Ella tiene el pelo largo y rizado.',
        't|My grandfather wears glasses.|Mi abuelo lleva gafas.',
        't|My cousins (f.) are very funny.|Mis primas son muy divertidas.',
        'o|Mi padre tiene el pelo corto y lleva barba.|My father has short hair and has a beard.',
        'c|Mi madre es simpático.|Mi madre es simpática.|Mi padre es simpático.',
        'c|Mi hermano es el pelo largo.|Mi hermano tiene el pelo largo.'
      ]
    }
  ],
  reading: {
    title: 'La familia de Lucía',
    intro: 'Lucía, a 16-year-old from Valencia, writes about her family for an English-Spanish pen-pal project.',
    text: `¡Hola! Me llamo Lucía Martínez Soler y tengo dieciséis años. Vivo en Valencia con mi familia. Somos cinco: mis padres, mis dos hermanos y yo. ¡Y nuestro perro, Coco!

Mi padre se llama Andrés. Tiene cuarenta y ocho años y es profesor de matemáticas. Es alto, un poco gordito y tiene barba. Es muy divertido, pero en el instituto es bastante serio. Mi madre, Elena, es enfermera. Es baja y delgada, tiene el pelo rizado y lleva gafas. Es muy trabajadora y cariñosa.

Mi hermano mayor, Pablo, tiene diecinueve años y estudia en la universidad. Es moreno y guapo, pero un poco perezoso. Mi hermana menor se llama Carla y tiene once años. Es rubia, tiene los ojos azules y es muy tímida.

Los domingos comemos con mis abuelos. Mi abuelo Paco tiene setenta y seis años y es muy simpático. Mi abuela Rosa es la persona más importante de mi vida. ¿Y tú? ¿Cómo es tu familia?`,
    gloss: `
somos cinco = there are five of us
gordito = a bit chubby (affectionate)
el instituto = secondary school
la enfermera = nurse (f.)
estudia = he/she studies
los domingos = on Sundays
comemos = we eat (lunch)
más importante = most important
la vida = life`,
    q: [
      'm|How many people are in Lucía\'s family (without the dog)?|*five|four|six',
      'm|What is her father\'s job?|*maths teacher|nurse|doctor',
      'tf|El padre de Lucía tiene barba.|T',
      'm|What is her mother like physically?|*short and slim, with curly hair and glasses|tall and blond|a bit chubby with a beard',
      'tf|Pablo es el hermano menor.|F',
      'm|What is Pablo\'s negative quality?|*a bit lazy|very shy|boring',
      'm|How old is Carla?|*11|16|19',
      'm|What is Carla like?|*blond, blue-eyed and very shy|dark-haired and funny|tall and lazy',
      'm|When does the family eat with the grandparents?|*on Sundays|every day|on Saturdays',
      'tf|La abuela de Lucía se llama Elena.|F'
    ]
  },
  listening: {
    title: 'Las fotos de la boda',
    intro: 'Marta shows her friend Raúl photos from her cousin\'s wedding (*la boda*).',
    script: `Raúl: ¡Qué fotos tan bonitas! ¿De quién es la boda? | What lovely photos! Whose wedding is it?
Marta: Es la boda de mi prima Laura. Mira, esta es Laura, la novia. | It's my cousin Laura's wedding. Look, this is Laura, the bride.
Raúl: ¡Qué guapa! ¿Y el chico alto con barba? | How pretty! And the tall guy with the beard?
Marta: Es Diego, su marido. Es argentino y es muy simpático. | That's Diego, her husband. He's Argentinian and very nice.
Raúl: ¿Y estos señores mayores? | And these older people?
Marta: Son mis abuelos, Manuel y Pilar. Mi abuelo tiene noventa años. | They're my grandparents, Manuel and Pilar. My grandfather is ninety.
Raúl: ¡Noventa! ¡Qué bien está! | Ninety! He looks great!
Marta: Sí. Y esta mujer rubia con gafas es mi tía Carmen, la madre de Laura. | Yes. And this blond woman with glasses is my aunt Carmen, Laura's mother.
Raúl: ¿Y el niño pelirrojo? | And the red-haired boy?
Marta: Es mi sobrino Hugo, el hijo de mi hermano. Tiene seis años y es muy travieso. | That's my nephew Hugo, my brother's son. He's six and very naughty.
Raúl: ¿Tienes más hermanos? | Do you have more siblings?
Marta: No, solo tengo un hermano, Álvaro. Es este, el moreno de pelo corto. | No, I only have one brother, Álvaro. It's this one, the dark-haired guy with short hair.`,
    q: [
      'm|Whose wedding is it?|*Marta\'s cousin Laura\'s|Marta\'s sister\'s|Marta\'s aunt\'s',
      'm|Who is Diego?|*Laura\'s husband|Marta\'s brother|Marta\'s cousin',
      'm|Where is Diego from?|*Argentina|Spain|Mexico',
      'm|How old is Marta\'s grandfather?|*90|80|70',
      'm|Who is Carmen?|*Marta\'s aunt, Laura\'s mother|Marta\'s mother|Marta\'s grandmother',
      'tf|La tía Carmen es morena.|F',
      'm|Who is Hugo?|*Marta\'s nephew|Marta\'s son|Laura\'s son',
      'm|"Travieso" probably means…|*naughty|tall|tired',
      'm|How many siblings does Marta have?|*one brother|two brothers|a brother and a sister'
    ]
  },
  production: {
    writing: `Write about your family (or an imaginary or famous family) in **60–80 words**. Include:
- how many people are in your family (*Somos…*)
- at least three family members: name, age, job if you know it
- physical description using **ser**, **tener** and **llevar**
- personality (with *muy, bastante, un poco*)`,
    words: '60–80',
    model: `Mi familia es pequeña. Somos tres: mi madre, mi hermano y yo. Mi madre se llama Ruth y tiene cincuenta años. Es baja, tiene el pelo corto y gris y lleva gafas. Es muy inteligente y trabajadora. Mi hermano, Sam, tiene veintidós años. Es alto y delgado y tiene barba. Es divertido, pero un poco perezoso. También tenemos una gata, Luna. Es negra y muy tranquila.`,
    checklist: ['Possessives are correct (*mi/mis, nuestro/a…*)', '`tener` for age, hair, eyes; `llevar` for glasses or a beard', 'All adjectives agree (-o/-a, -s)', '*un poco* only with negative qualities'],
    speaking: `Find a family photo (or a photo of a famous family). Describe each person aloud for 1–2 minutes: who they are, their age, what they look like and what they are like. Then ask yourself questions: *¿Tienes hermanos? ¿Cómo es tu madre? ¿Cuántos años tiene tu abuelo?*`
  }
});
