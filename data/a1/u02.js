SP.unit({
  id: 'a1u02',
  title: '¿De dónde eres? Countries and languages',
  time: '8 hours over one week',
  goals: [
    'Say where you are from and ask others',
    'Talk about nationalities and the languages you speak',
    'Count from 0 to 20 and say your age with `tener`',
    'Use the plural forms of `ser`',
    'Ask questions with *qué, quién, cómo, dónde, cuántos*'
  ],
  culture: {
    title: 'The Spanish-speaking world',
    text: `Spanish is the official language of **21 countries** and is spoken by about **500 million native speakers**, more than English. Mexico has the largest number of speakers, followed by Colombia, Spain and Argentina. The USA has more than 40 million Spanish speakers.

- In **Spain**, people say *vosotros* for "you all" (informal). In **Latin America**, *ustedes* is used for everyone.
- Spain also has other official languages in some regions: **catalán**, **gallego** and **euskera** (Basque).
- In Spanish, nationalities and languages are written with a **small letter**: *español, inglés, francesa*. Countries take a capital: *España, Inglaterra*.`
  },
  vocab: `
# Countries
España = Spain
México = Mexico
Argentina = Argentina
Colombia = Colombia
Chile = Chile
Perú = Peru
Cuba = Cuba
Estados Unidos = United States
Inglaterra = England
el Reino Unido = the United Kingdom
Irlanda = Ireland
Francia = France
Alemania = Germany
Italia = Italy
Portugal = Portugal
China = China
Japón = Japan
Brasil = Brazil
Canadá = Canada
# Nationalities
español/española = Spanish ; *española* for a woman
mexicano/a = Mexican
argentino/a = Argentinian
colombiano/a = Colombian
estadounidense = American (from the USA) ; same form for men and women
inglés/inglesa = English
británico/a = British
irlandés/irlandesa = Irish
francés/francesa = French
alemán/alemana = German
italiano/a = Italian
chino/a = Chinese
japonés/japonesa = Japanese
brasileño/a = Brazilian
canadiense = Canadian
# Languages
el idioma = language
la lengua = language, tongue
el español / el castellano = Spanish (the language) / a Spaniard (el español)
el inglés = English (the language) / an Englishman
el francés = French (the language) / a Frenchman
el alemán = German (the language) / a German man
hablar = to speak
un poco = a little
# Numbers 0–20
cero = zero
uno = one
dos = two
tres = three
cuatro = four
cinco = five
seis = six
siete = seven
ocho = eight
nueve = nine
diez = ten
once = eleven
doce = twelve
trece = thirteen
catorce = fourteen
quince = fifteen
dieciséis = sixteen
diecisiete = seventeen
dieciocho = eighteen
diecinueve = nineteen
veinte = twenty
# Useful words
¿de dónde eres? = where are you from? (informal)
¿de dónde es usted? = where are you from? (formal)
¿cuántos años tienes? = how old are you?
tengo … años = I am … years old
vivir en = to live in
la ciudad = city
el país = country
el número de teléfono = phone number
`,
  grammar: [
    {
      title: 'Ser de + origin; ser in the plural',
      explain: `
## Ser: the complete present tense
| Pronoun | ser |
|---|---|
| yo | soy |
| tú | eres |
| él / ella / usted | es |
| nosotros / nosotras | **somos** |
| vosotros / vosotras | **sois** (Spain only) |
| ellos / ellas / ustedes | **son** |

> *Nosotras, vosotras, ellas*: use them for groups of women only. A mixed group always takes the masculine form: *nosotros, vosotros, ellos*.

## "You all": vosotros or ustedes?
English has one "you" for one person or many. Spanish has two words for **more than one person**, and which one you use depends on **where** you are:

| Talking to two or more people… | Spain | Latin America |
|---|---|---|
| friends, family, classmates (informal) | **vosotros / vosotras** + **sois** | **ustedes** + **son** |
| strangers, customers, older people (formal) | **ustedes** + **son** | **ustedes** + **son** |

- **In Latin America, "you all" is always *ustedes***, for friends and strangers alike. *Vosotros* is not used there (people understand it, but it sounds like Spain).
- **In Spain**, *vosotros* is the everyday informal plural; *ustedes* is the formal plural.
- *Ustedes* takes the **same verb form as *ellos*** (*son*), just as *usted* takes the same form as *él* (*es*).

>> ¿Vosotros sois de Madrid? | Are you (all) from Madrid? (Spain, friends)
>> ¿Ustedes son de Madrid? | Are you (all) from Madrid? (Latin America / formal)
>> ¿De dónde sois? | Where are you (all) from? (Spain, informal)
>> ¿De dónde son ustedes? | Where are you (all) from? (Latin America / formal)

> Tip: if you learn Latin American Spanish, you can skip *vosotros* when speaking, but learn to recognise it: you will hear it in films and series from Spain.

## Origin: ser de + place
>> Soy de Irlanda. | I'm from Ireland.
>> ¿De dónde eres? | Where are you from?
>> ¿De dónde es usted? | Where are you from? (formal)
>> Somos de Buenos Aires. | We're from Buenos Aires.
>> Ellos son de México, de Guadalajara. | They're from Mexico, from Guadalajara.

## Nationality: ser + adjective (no article!)
>> Soy inglés. / Soy inglesa. | I'm English. (male / female)
>> Mis amigos son colombianos. | My friends are Colombian.

## Vivir en: where you live
>> Soy de Chile, pero vivo en España. | I'm from Chile, but I live in Spain.
>> ¿Dónde vives? —Vivo en Londres. | Where do you live? I live in London.`,
      ex: [
        'f|Nosotros {somos} de Perú.|(ser)',
        'f|Ellas {son} de Italia.|(ser)',
        'f|¿Vosotros {sois} españoles?|(ser)',
        'f|Ustedes {son} de Canadá, ¿verdad?|(ser)',
        'f|Yo {soy} de Dublín y mi amiga {es} de Londres.|(ser)',
        'f|—¿De {dónde} eres? —Soy de Japón.|',
        'f|Soy de Inglaterra, pero {vivo} en Madrid.|(vivir: I live)',
        'm|Ana and María (two women) talking about themselves: ___ somos de Cuba.|*Nosotras|Nosotros|Ellas',
        'm|Pedro and Lucía (a man and a woman): ___ son de Chile.|*Ellos|Ellas',
        'm|In Latin America, "you all" is…|*ustedes|vosotros',
        'm|In Spain, asking two friends: ¿De dónde ___?|*sois|son|somos',
        'm|¿De dónde ___ usted?|*es|eres|son',
        'm|Which is correct?|*Somos de Colombia.|Somos en Colombia.|Estamos de Colombia.',
        't|We are from Mexico.|Somos de México.|Nosotros somos de México.',
        't|Where are you from? (informal)|¿De dónde eres?|¿De dónde eres tú?',
        't|They are from Germany.|Son de Alemania.|Ellos son de Alemania.|Ellas son de Alemania.',
        't|I\'m from Spain but I live in France.|Soy de España, pero vivo en Francia.|Soy de España pero vivo en Francia.',
        'o|Mis amigos son de Argentina.|My friends are from Argentina.',
        'c|Nosotros es de Irlanda.|Nosotros somos de Irlanda.|Somos de Irlanda.|Nosotras somos de Irlanda.|Él es de Irlanda.|Ella es de Irlanda.|Usted es de Irlanda.',
        'c|Ellos sois de Chile.|Ellos son de Chile.|Son de Chile.|Ellas son de Chile.|Vosotros sois de Chile.|Vosotras sois de Chile.'
      ]
    },
    {
      title: 'Nationality adjectives: masculine, feminine, plural',
      explain: `
Adjectives in Spanish **agree** with the person they describe: masculine or feminine, singular or plural.

## Rule 1: -o → -a
| | Masculine | Feminine |
|---|---|---|
| singular | mexican**o** | mexican**a** |
| plural | mexican**os** | mexican**as** |

## Rule 2: consonant → add -a (and the accent disappears!)
| | Masculine | Feminine |
|---|---|---|
| singular | ingl**és** | ingl**esa** |
| plural | ingl**eses** | ingl**esas** |
| singular | españo**l** | españo**la** |
| singular | alem**án** | alem**ana** |

## Rule 3: -e or -a → no change
| Masculine & feminine | Plural |
|---|---|
| canadiens**e** | canadiens**es** |
| estadounidens**e** | estadounidens**es** |
| belg**a** | belg**as** |

>> Él es francés y ella es francesa. | He is French and she is French.
>> Pedro y Juan son españoles. | Pedro and Juan are Spanish.
>> Mis amigas son alemanas. | My (female) friends are German.
>> John y Mary son canadienses. | John and Mary are Canadian.

!> Why does *inglés* lose its accent in *inglesa*? Because the word now ends in a vowel, so the stress naturally falls on the second-to-last syllable: in-GLE-sa. No accent is needed.

## Languages
The name of the language is usually the **masculine singular** nationality: *el español, el inglés, el francés, el alemán, el italiano, el chino, el japonés*.

> Careful: many countries speak a language named after **another** country. The nationality is not the language: a Brazilian (*brasileño*) speaks **portugués**, a Mexican (*mexicano*) or an Argentinian (*argentino*) speaks **español**, an American (*estadounidense*) speaks **inglés**.
>> Hablo inglés y un poco de español. | I speak English and a little Spanish.
>> ¿Hablas francés? | Do you speak French?`,
      ex: [
        'f|Carmen es {española}.|(español · Carmen is a woman)',
        'f|Hans es alemán y Greta es {alemana}.|(German · Hans is a man, Greta is a woman)',
        'f|Sophie es {francesa}.|(francés · Sophie is a woman)',
        'f|Yoko y Kaori son {japonesas}.|(japonés · two women)',
        'f|Liam y Sean son {irlandeses}.|(irlandés · two men)',
        'f|Emily es {canadiense}.|(canadiense)',
        'f|Diego y Lucía son {argentinos}.|(argentino, mixed group)',
        'f|Marco y Giulia son {italianos}.|(italiano · a man and a woman)',
        'f|Ellas son {mexicanas}.|(mexicano)',
        'm|Paul (a man) is from England. Paul es…|*inglés|inglesa|ingles',
        'm|Anna (a woman) is from England. Anna es…|*inglesa|inglésa|inglés',
        'm|My friends (all women) are Spanish: Mis amigas son…|*españolas|españoles|española',
        'm|In Brazil people speak…|*portugués|español|italiano',
        'm|Which nationality has the same form for men and women?|*estadounidense|americano|mexicano',
        't|She is German.|Es alemana.|Ella es alemana.',
        't|They are Mexican. (mixed group)|Son mexicanos.|Ellos son mexicanos.',
        't|I speak English and a little Spanish.|Hablo inglés y un poco de español.|Yo hablo inglés y un poco de español.',
        'c|Ella es inglés.|Ella es inglesa.|Es inglesa.|Él es inglés.|Es inglés.',
        'c|Ellos son francéses.|Ellos son franceses.|Son franceses.'
      ]
    },
    {
      title: 'Numbers 0–20, age with tener, and question words',
      explain: `
## Numbers 0–20
| | | | |
|---|---|---|---|
| 0 cero | 6 seis | 11 once | 16 dieciséis |
| 1 uno | 7 siete | 12 doce | 17 diecisiete |
| 2 dos | 8 ocho | 13 trece | 18 dieciocho |
| 3 tres | 9 nueve | 14 catorce | 19 diecinueve |
| 4 cuatro | 10 diez | 15 quince | 20 veinte |
| 5 cinco | | | |

> 16–19 are "ten and six", "ten and seven"…, written as one word: *dieci-séis*.

## Age: tener + number + años
In Spanish you don't "are" an age: you **have** years.
| Pronoun | tener |
|---|---|
| yo | tengo |
| tú | tienes |
| él / ella / usted | tiene |
| nosotros | tenemos |
| vosotros | tenéis |
| ellos / ustedes | tienen |
>> —¿Cuántos años tienes? —Tengo diecinueve años. | How old are you? I'm nineteen.
>> Mi hermano tiene doce años. | My brother is twelve.
!> Never say ~~Soy 20 años~~. Say **Tengo 20 años**.

## Question words (all have a written accent)
| Word | Meaning | Example |
|---|---|---|
| ¿qué? | what? | ¿Qué idiomas hablas? |
| ¿quién? / ¿quiénes? | who? | ¿Quién es ella? |
| ¿cómo? | how? / what (name)? | ¿Cómo te llamas? |
| ¿dónde? | where? | ¿Dónde vives? |
| ¿de dónde? | where from? | ¿De dónde eres? |
| ¿cuántos? / ¿cuántas? | how many? | ¿Cuántos años tienes? |
| ¿cuál? | which? / what? | ¿Cuál es tu número de teléfono? |
>> ¿Cuál es tu número de teléfono? —Es el seis, uno, cuatro… | What's your phone number? It's 6, 1, 4…`,
      ex: [
        'm|7 + 8 = ?|*quince|catorce|dieciséis',
        'm|20 − 3 = ?|*diecisiete|dieciséis|trece',
        'm|How do you write 12?|*doce|dos|dose',
        'm|How do you write 16?|*dieciséis|diez y seis|sesenta',
        'f|Cinco más seis son {once}.|(5 + 6)',
        'f|Diez más tres son {trece}.|(10 + 3)',
        'f|Nueve más nueve son {dieciocho}.|(9 + 9)',
        'f|—¿Cuántos años {tienes}? —{Tengo} veinte años.|(tener)',
        'f|Mi hermana {tiene} catorce años.|(tener)',
        'f|Nosotros {tenemos} dieciocho años.|(tener)',
        'f|¿{Dónde} vives? —Vivo en Sevilla.|',
        'f|¿{Quién} es él? —Es mi profesor.|',
        'f|¿{Qué/Cuáles} idiomas hablas?|(what?)|What languages do you speak?',
        'f|¿{Cuál} es tu número de teléfono?|',
        'm|How do you say "I\'m 15"?|*Tengo quince años.|Soy quince años.|Estoy quince años.',
        't|How old are you? (informal)|¿Cuántos años tienes?|¿Cuántos años tienes tú?',
        't|She is eleven years old.|Tiene once años.|Ella tiene once años.',
        't|What languages do you speak? (informal)|¿Qué idiomas hablas?|¿Qué lenguas hablas?',
        'c|Soy veinte años.|Tengo veinte años.'
      ]
    }
  ],
  reading: {
    title: 'Un grupo internacional',
    intro: 'A Spanish teacher in Barcelona describes the students in her class.',
    text: `Me llamo Pilar y soy profesora de español en Barcelona. Mi clase es muy internacional. Tengo diez estudiantes de siete países diferentes.

Tom y Sarah son estadounidenses, de Chicago. Tienen veinte años y son estudiantes de universidad. Yuki es japonesa, de Osaka. Tiene diecinueve años y habla japonés, inglés y un poco de español. Pierre es francés, pero vive en Barcelona con su novia, Nuria. Ella es española.

Ahmed es de Marruecos y habla árabe, francés y bastante español. Las dos chicas brasileñas, Ana y Beatriz, hablan portugués, claro, y entienden mucho español porque las dos lenguas son similares.

En clase hablamos español, pero a veces los estudiantes hablan inglés entre ellos. ¡Yo hablo catalán y español, y un poco de inglés!`,
    gloss: `
la profesora = teacher (f.)
diferente = different
la universidad = university
la novia = girlfriend
Marruecos = Morocco
el árabe = Arabic
bastante = quite a lot, fairly
la chica = girl
claro = of course
entienden = they understand
similar = similar
a veces = sometimes
entre ellos = among themselves
el catalán = Catalan`,
    q: [
      'm|What is Pilar\'s job?|*Spanish teacher|student|doctor',
      'm|How many students does she have?|*ten|seven|twenty',
      'm|Where are Tom and Sarah from?|*Chicago|Barcelona|Osaka',
      'tf|Yuki tiene diecinueve años.|T',
      'm|What languages does Yuki speak?|*Japanese, English and a little Spanish|only Japanese|Japanese and French',
      'm|Who is Nuria?|*Pierre\'s girlfriend, who is Spanish|a French student|the teacher',
      'tf|Ahmed habla árabe y francés.|T',
      'm|Why do Ana and Beatriz understand a lot of Spanish?|*Portuguese and Spanish are similar|they live in Spain|their mother is Spanish',
      'tf|Pilar habla catalán.|T',
      'tf|En clase todos hablan siempre español.|F'
    ]
  },
  listening: {
    title: 'En una fiesta de intercambio',
    intro: 'Two people meet at a language exchange party (*un intercambio*) in Madrid.',
    script: `Lucas: ¡Hola! ¿Qué tal? Me llamo Lucas. | Hi! How's it going? My name is Lucas.
Hanna: Hola, Lucas. Yo soy Hanna. Mucho gusto. | Hi Lucas. I'm Hanna. Nice to meet you.
Lucas: Encantado. ¿De dónde eres, Hanna? | Pleased to meet you. Where are you from, Hanna?
Hanna: Soy alemana, de Berlín. ¿Y tú? ¿Eres español? | I'm German, from Berlin. And you? Are you Spanish?
Lucas: No, no soy español. Soy argentino, de Córdoba, pero vivo en Madrid. | No, I'm not Spanish. I'm Argentinian, from Córdoba, but I live in Madrid.
Hanna: ¡Qué bien! ¿Qué idiomas hablas? | Great! What languages do you speak?
Lucas: Hablo español, inglés y un poco de alemán. | I speak Spanish, English and a little German.
Hanna: ¿De verdad? ¡Hablas alemán! | Really? You speak German!
Lucas: Un poco, solo un poco. ¿Cuántos años tienes? | A little, just a little. How old are you?
Hanna: Tengo veinte años. Soy estudiante de medicina. ¿Y tú? | I'm twenty. I'm a medical student. And you?
Lucas: Yo tengo diecisiete... ¡es broma! Tengo dieciocho. | I'm seventeen... just kidding! I'm eighteen.
Hanna: ¡Ja, ja! Oye, ¿cuál es tu número de teléfono? | Ha ha! Hey, what's your phone number?
Lucas: Es el seis, cero, nueve, catorce, dieciocho, trece. | It's 6, 0, 9, 14, 18, 13.`,
    q: [
      'm|Where is Hanna from?|*Berlin, Germany|Madrid, Spain|Córdoba, Argentina',
      'tf|Lucas es español.|F',
      'm|Where does Lucas live?|*Madrid|Córdoba|Berlin',
      'm|Which languages does Lucas speak?|*Spanish, English and a little German|Spanish and French|Only Spanish',
      'm|How old is Hanna?|*20|18|17',
      'm|What does Hanna study?|*medicine|languages|music',
      'm|How old is Lucas really?|*18|17|20',
      'm|What does "¡Es broma!" mean?|*Just kidding!|How nice!|Really?',
      'm|Lucas\'s phone number is…|*609 14 18 13|609 40 80 30|619 14 18 13'
    ]
  },
  production: {
    writing: `Fill in an online profile for a language exchange website (**50–70 words**). Write in full sentences:
- name, age, nationality and city where you live
- the languages you speak (and how well: *bien, un poco…*)
- why you want an exchange partner, for example *Quiero practicar español* ("I want to practise Spanish")
- a question for the reader`,
    words: '50–70',
    model: `¡Hola! Me llamo Olivia y tengo diecinueve años. Soy irlandesa, de Cork, pero vivo en Londres. Soy estudiante de arte. Hablo inglés, francés bastante bien y un poco de español. Quiero practicar español con una persona de España o de México. Y tú, ¿qué idiomas hablas? ¿De dónde eres?`,
    checklist: ['I used `soy de` + country and `soy` + nationality', 'Nationality agrees with me (-o/-a)', 'Age: `tengo … años`', 'Languages: `hablo` + language (no capital letter)', 'At least one question with ¿…?'],
    speaking: `Make the profile into a 1-minute oral presentation. Then imagine you are at an *intercambio* and ask a partner **five questions**: name, origin, where they live, age, languages. Answer them for an imaginary person: choose a nationality from this unit and a number from 0 to 20 for their phone number.`
  }
});
