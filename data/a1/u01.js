SP.unit({
  id: 'a1u01',
  title: '¡Hola! Greetings and introductions',
  time: '7–8 hours over one week',
  goals: [
    'Greet people and say goodbye at different times of day',
    'Introduce yourself: name, how you are, where you live',
    'Spell your name using the Spanish alphabet',
    'Use the verb `ser` and `llamarse` in the singular',
    'Choose between `tú` (informal) and `usted` (formal)'
  ],
  culture: {
    title: 'Two kisses or a handshake?',
    text: `In Spain, friends and family usually greet each other with **dos besos** (two light kisses on the cheeks, right cheek first). In most of Latin America it is **un beso** (one kiss). Between men, and in professional situations, a **handshake** (*un apretón de manos*) is normal.

Spanish speakers also greet each other *a lot*: when you enter a small shop, a lift or a waiting room, it is polite to say **¡Hola!** or **¡Buenos días!**, and **¡Adiós!** or **¡Hasta luego!** when you leave.

> *Hasta luego* literally means "until later", but people say it even when they will never see you again. It is simply a friendly "bye".`
  },
  vocab: `
# Greetings
hola = hello, hi
buenos días = good morning
buenas tardes = good afternoon / good evening ; used from about 2 p.m. until dark
buenas noches = good evening / good night
¿qué tal? = how's it going?
¿cómo estás? = how are you? (informal)
¿cómo está usted? = how are you? (formal)
bien = well, fine
muy bien = very well
regular = so-so
mal = bad, badly
gracias = thank you
muchas gracias = thank you very much
¿y tú? = and you? (informal)
¿y usted? = and you? (formal)
# Goodbyes
adiós = goodbye
hasta luego = see you later
hasta mañana = see you tomorrow
hasta pronto = see you soon
chao = bye ; very common in Latin America, also used in Spain
nos vemos = see you
# Introductions
¿cómo te llamas? = what's your name? (informal)
¿cómo se llama usted? = what's your name? (formal)
me llamo… = my name is… (lit. I call myself)
soy… = I am…
el nombre = name, first name
el apellido = surname
mucho gusto = nice to meet you
encantado/a = pleased to meet you ; -o if you are male, -a if you are female
igualmente = likewise
este es… = this is… (introducing a man)
esta es… = this is… (introducing a woman)
# People & polite words
el señor = Mr., gentleman
la señora = Mrs., lady
la señorita = Miss, young lady
el amigo = friend (male)
la amiga = friend (female)
el profesor = teacher (male)
la profesora = teacher (female)
el estudiante = student (male)
la estudiante = student (female)
por favor = please
perdón = sorry, excuse me
de nada = you're welcome
sí = yes
no = no
¿cómo se escribe? = how do you spell it?
¿cómo se dice … en español? = how do you say … in Spanish?
no entiendo = I don't understand
más despacio, por favor = more slowly, please
`,
  grammar: [
    {
      title: 'Spanish sounds and the alphabet',
      explain: `
Spanish is a **phonetic** language: once you know the rules, you can pronounce almost any word you read. Vowels are short and pure, and always sound the same.

## The five vowels
| Letter | Sound | Example |
|---|---|---|
| a | like *a* in "father" | \`casa\` |
| e | like *e* in "bed" | \`mesa\` |
| i | like *ee* in "see" | \`sí\` |
| o | like *o* in "not" (pure, no "ow") | \`no\` |
| u | like *oo* in "food" | \`uno\` |

## Consonants that differ from English
| Letter | Rule | Examples |
|---|---|---|
| h | always **silent** | \`hola\`, \`hasta\` |
| j | strong throaty *h* (like Scottish *loch*) | \`José\`, \`jamón\` |
| g + e/i | same throaty sound as **j** | \`gente\`, \`Gibraltar\` |
| g + a/o/u | hard *g* as in "go" | \`gato\`, \`amigo\` |
| c + e/i | *th* in Spain, *s* in Latin America | \`cena\`, \`gracias\` |
| c + a/o/u | hard *k* | \`casa\`, \`cómo\` |
| z | *th* in Spain, *s* in Latin America | \`zapato\` |
| ll / y | like *y* in "yes" | \`me llamo\`, \`yo\` |
| ñ | like *ny* in "canyon" | \`España\`, \`mañana\` |
| r | a single tap of the tongue (like *tt* in American "butter") | \`pero\`, \`señora\` |
| rr / initial r | rolled r | \`perro\`, \`Roma\` |
| v | same as **b** | \`vale\`, \`vivir\` |
| qu | *k* (the u is silent) | \`qué\`, \`aquí\` |

## The alphabet (el abecedario)
| | | | | |
|---|---|---|---|---|
| A a | B be | C ce | D de | E e |
| F efe | G ge | H hache | I i | J jota |
| K ka | L ele | M eme | N ene | Ñ eñe |
| O o | P pe | Q cu | R erre | S ese |
| T te | U u | V uve | W uve doble | X equis |
| Y ye (i griega) | Z zeta | | | |

## Stress and written accents
- Words ending in a **vowel, -n or -s** are stressed on the **second-to-last** syllable: *ca*-sa, *ha*-blan.
- Words ending in **any other consonant** are stressed on the **last** syllable: es-pa-*ñol*, se-*ñor*.
- A written accent (´) marks an exception: *José*, *están*, *música*. It also distinguishes words: *tú* (you) vs *tu* (your), *sí* (yes) vs *si* (if).
>> ¿Cómo se escribe "Juan"? Jota, u, a, ene. | How do you spell "Juan"? J, U, A, N.
>> ¿Cómo se escribe tu apellido? | How do you spell your surname?
> Spanish questions and exclamations open with an upside-down mark: **¿…?** and **¡…!**`,
      ex: [
        'm|In Spanish, the letter **h** in `hola` is…|*silent|like English h|like j',
        'm|Which word has the throaty "j" sound?|*gente|gato|amigo',
        'm|How is **ll** in `me llamo` usually pronounced?|*like y in "yes"|like l in "love"|like j',
        'm|How do you say the letter **ñ**?|*eñe|ene|ñu',
        'm|Which letter is called **jota**?|*J|G|H',
        'm|Which letter is called **uve**?|*V|U|W',
        'm|In `qué`, the letter u is…|*silent|pronounced "oo"|pronounced "w"',
        'm|The stress in `señor` falls on…|*the last syllable (se-ÑOR)|the first syllable (SE-ñor)',
        'm|The stress in `hablan` falls on…|*HA-blan|ha-BLAN',
        'm|Which word means **yes**?|*sí|si',
        'm|Which word means **you** (subject)?|*tú|tu',
        'm|"G" before e or i (as in `gente`) sounds like…|*Spanish j|English g in "go"|English g in "gem"',
        'm|Which word has a rolled **rr**?|*perro|pero|señora',
        'm|Which is the correct way to write a question in Spanish?|*¿Cómo te llamas?|Cómo te llamas?|?Cómo te llamas¿',
        'f|The letter Z is called {zeta}.|',
        'f|The letter Q is called {cu}.|'
      ]
    },
    {
      title: 'Subject pronouns and the verb ser (singular)',
      explain: `
## Subject pronouns
| Spanish | English |
|---|---|
| yo | I |
| tú | you (informal: friends, family, children, people your age) |
| él / ella | he / she |
| usted (Ud.) | you (formal: older people, strangers in formal settings, customers) |

> **usted** uses the *same verb form as él/ella*, because it originally meant "your grace".

## Ser (to be): singular forms
| Pronoun | ser | Example |
|---|---|---|
| yo | **soy** | Soy Ana. |
| tú | **eres** | ¿Eres Pedro? |
| él / ella / usted | **es** | Ella es profesora. |

>> Soy Laura. | I'm Laura.
>> ¿Eres estudiante? | Are you a student?
>> Él es Carlos, mi amigo. | He is Carlos, my friend.
>> Usted es la señora García, ¿verdad? | You are Mrs. García, right?

## Pronouns are usually dropped
The verb ending already shows who the subject is, so Spanish speakers usually **leave out** *yo, tú, él…*. Use the pronoun only for emphasis or contrast.
>> Soy estudiante. (rather than "Yo soy estudiante.") | I'm a student.
>> Yo soy de Madrid, y tú, ¿de dónde eres? | I'm from Madrid, and you, where are you from?

## Negatives and questions
Put **no** before the verb. A yes/no question uses the same word order as a statement, with a rising intonation.
>> No soy profesor. | I'm not a teacher.
>> ¿Es usted el señor López? | Are you Mr. López?
>> —¿Eres Marta? —No, no soy Marta. Soy Lucía. | Are you Marta? No, I'm not Marta. I'm Lucía.

!> Professions take **no article** after ser: *Soy profesor* (not ~~Soy un profesor~~).`,
      ex: [
        'f|Yo {soy} Elena.|(ser)|I am Elena.',
        'f|¿Tú {eres} el profesor?|(ser)|Are you the teacher?',
        'f|Ella {es} mi amiga.|(ser)|She is my friend.',
        'f|Usted {es} el señor Martín, ¿verdad?|(ser)|You are Mr. Martín, right?',
        'f|—¿Eres estudiante? —Sí, {soy} estudiante.|(ser)',
        'f|Él {es} Pablo y ella {es} Carmen.|(ser)',
        'f|—¿Eres Marta? —No, {no} soy Marta.|',
        'm|You are talking to your new boss, who is 60. You say: ¿Cómo está ___?|*usted|tú',
        'm|You are talking to a 7-year-old child. You use…|*tú|usted',
        'm|"Usted" uses the same verb form as…|*él / ella|tú|yo',
        'm|___ es profesora.|*Ella|Yo|Tú',
        'm|Which is correct?|*Soy profesor.|Soy un profesor.|Es profesor yo.',
        't|I am Tom.|Soy Tom.|Yo soy Tom.',
        't|Are you Ana? (informal)|¿Eres Ana?|¿Tú eres Ana?|¿Eres tú Ana?',
        't|She is a student.|Es estudiante.|Ella es estudiante.',
        't|I am not a teacher. (male)|No soy profesor.|Yo no soy profesor.',
        'o|Ella es mi amiga Sara.|She is my friend Sara.',
        'c|Yo es Miguel.|Yo soy Miguel.|Soy Miguel.|Él es Miguel.',
        'c|Tú es mi amigo.|Tú eres mi amigo.|Eres mi amigo.|Él es mi amigo.|Usted es mi amigo.'
      ]
    },
    {
      title: 'Llamarse: saying your name',
      explain: `
**Llamarse** literally means "to call oneself". It is the most natural way to give your name.

| Pronoun | llamarse | Meaning |
|---|---|---|
| yo | **me llamo** | my name is |
| tú | **te llamas** | your name is |
| él / ella / usted | **se llama** | his / her / your (formal) name is |

>> —¿Cómo te llamas? —Me llamo Julia. | What's your name? My name is Julia.
>> —¿Cómo se llama usted? —Me llamo Antonio Ruiz. | What's your name (formal)? My name is Antonio Ruiz.
>> Mi amigo se llama Diego. | My friend's name is Diego.
>> ¿Cómo se llama ella? | What's her name?

## Three ways to introduce yourself
>> Me llamo Ana. | My name is Ana.
>> Soy Ana. | I'm Ana.
>> Mi nombre es Ana. | My name is Ana (more formal, e.g. on the phone).

## Introducing other people
>> Este es Marcos. | This is Marcos.
>> Esta es mi amiga Isabel. | This is my friend Isabel.
>> —Mucho gusto. —Encantada. | Nice to meet you. Pleased to meet you (said by a woman).

> The little word **me / te / se** goes **before** the verb: *me llamo*, never ~~llamo me~~.

## Asking people to repeat or spell
>> Perdón, ¿cómo te llamas? | Sorry, what's your name?
>> ¿Cómo se escribe? | How do you spell it?
>> Más despacio, por favor. | More slowly, please.`,
      ex: [
        'f|—¿Cómo te {llamas}? —Me llamo Pedro.|',
        'f|Yo {me} llamo Sofía.|',
        'f|¿Cómo {se} llama usted?|',
        'f|Mi profesor {se} llama Javier.|',
        'f|—¿Cómo se llama ella? —{Se} {llama} Lucía.|',
        'f|{Esta} es mi amiga Paula.|(introducing a woman)',
        'f|{Este} es mi amigo Raúl.|(introducing a man)',
        'm|A woman says "nice to meet you": ___|*Encantada.|Encantado.',
        'm|Someone says "Mucho gusto". You answer…|*Igualmente.|De nada.|Adiós.',
        'm|Formal: ¿Cómo ___ llama usted?|*se|te|me',
        'm|"¿Cómo se escribe?" means…|*How do you spell it?|How are you?|What\'s your name?',
        't|My name is Carlos.|Me llamo Carlos.|Mi nombre es Carlos.|Soy Carlos.',
        't|What\'s your name? (informal)|¿Cómo te llamas?|¿Cómo te llamas tú?',
        't|What\'s your name? (formal)|¿Cómo se llama usted?|¿Cómo se llama?',
        't|Her name is Marta.|Se llama Marta.|Ella se llama Marta.',
        'o|¿Cómo se llama tu amigo?|What\'s your friend\'s name?',
        'o|Me llamo Laura y soy estudiante.|My name is Laura and I am a student.',
        'c|Llamo me Andrés.|Me llamo Andrés.'
      ]
    },
    {
      title: 'Greetings: register and time of day',
      explain: `
## When to use each greeting
| Greeting | When |
|---|---|
| **Hola** | any time, informal; also combined: *Hola, buenos días* |
| **Buenos días** | morning, until lunch (about 2 p.m.) |
| **Buenas tardes** | after lunch until it gets dark |
| **Buenas noches** | evening and night: hello **and** goodbye |

## Informal vs formal
| Informal (tú) | Formal (usted) |
|---|---|
| ¿Cómo estás? | ¿Cómo está usted? |
| ¿Qué tal? | ¿Qué tal? (works for both) |
| ¿Y tú? | ¿Y usted? |
| ¿Cómo te llamas? | ¿Cómo se llama usted? |

>> —Hola, ¿qué tal? —Muy bien, ¿y tú? —Bien, gracias. | Hi, how's it going? Very well, and you? Fine, thanks.
>> —Buenos días, señora Pérez. ¿Cómo está usted? —Bien, gracias. ¿Y usted? | Good morning, Mrs. Pérez. How are you? Fine, thanks. And you?
>> —Adiós, hasta mañana. —¡Hasta mañana! | Bye, see you tomorrow. See you tomorrow!

> In Spain, *tú* is used much more widely than in many Latin American countries. If in doubt, start with *usted*. People will tell you *"puedes tutearme"* ("you can use tú with me").`,
      ex: [
        'm|It is 9 a.m. You say…|*Buenos días.|Buenas noches.|Buenas tardes.',
        'm|It is 5 p.m. You say…|*Buenas tardes.|Buenos días.|Buenas noches.',
        'm|It is 10 p.m. and you are leaving. You say…|*Buenas noches.|Buenos días.|Buenas tardes.',
        'm|—¿Qué tal? —Muy bien, ¿y ___? (to a friend)|*tú|usted|yo',
        'm|To an elderly neighbour: ¿Cómo ___ usted?|*está|estás|es',
        'm|—Gracias. —___|*De nada.|Por favor.|Perdón.',
        'm|You will see someone tomorrow. You say…|*Hasta mañana.|Hasta luego.|Buenas tardes.',
        'f|—Hola, ¿qué {tal}? —Bien, gracias.|(How are you?)',
        'f|Muchas {gracias}.|(thank you very much)',
        'f|—¿Cómo {estás}? —Regular.|(informal)',
        't|Good morning, Mr. López.|Buenos días, señor López.',
        't|Very well, thank you. And you? (formal)|Muy bien, gracias. ¿Y usted?|Muy bien, gracias, ¿y usted?',
        't|See you later!|¡Hasta luego!|Hasta luego',
        'o|Hola, buenas tardes, ¿qué tal?|Hello, good afternoon, how are things?'
      ]
    }
  ],
  reading: {
    title: 'Mensajes en el primer día de clase',
    intro: 'Three students write short messages in the chat group of their new Spanish class.',
    text: `¡Hola a todos! Me llamo Emma y soy estudiante. Soy de Londres, pero ahora vivo en Valencia. Mi apellido es Clarke: ce, ele, a, erre, ka, e. ¡Encantada!

Buenas tardes. Soy Kenji, mucho gusto. Soy ingeniero y vivo en Valencia también. Mi profesora de español se llama Rosa. Ella es muy simpática. ¿Cómo se dice "weekend" en español?

¡Hola, Kenji! Se dice "fin de semana". Yo me llamo Marco. Soy italiano, de Roma. No soy estudiante, soy médico. Emma, ¿eres de Inglaterra? ¡Mi madre es inglesa! Bueno, hasta mañana. ¡Nos vemos en clase!`,
    gloss: `
vivo = I live
ahora = now
pero = but
ingeniero = engineer
simpática = nice, friendly
médico = doctor
la madre = mother
inglesa = English (f.)
Inglaterra = England
italiano = Italian
la clase = class
fin de semana = weekend`,
    en: `Hello everyone! My name is Emma and I'm a student. I'm from London, but now I live in Valencia. My surname is Clarke: C, L, A, R, K, E. Pleased to meet you!

Good afternoon. I'm Kenji, nice to meet you. I'm an engineer and I live in Valencia too. My Spanish teacher is called Rosa. She is very nice. How do you say "weekend" in Spanish?

Hi Kenji! You say "fin de semana". My name is Marco. I'm Italian, from Rome. I'm not a student, I'm a doctor. Emma, are you from England? My mother is English! Well, see you tomorrow. See you in class!`,
    q: [
      'm|Where is Emma from?|*London|Valencia|Rome',
      'm|What is Emma\'s surname?|*Clarke|Clark|Clarque',
      'tf|Kenji es estudiante.|F',
      'm|What is Kenji\'s job?|*engineer|doctor|teacher',
      'm|What is the name of Kenji\'s teacher?|*Rosa|Emma|Marco',
      'm|How do you say "weekend" in Spanish?|*fin de semana|hasta mañana|buenas tardes',
      'tf|Marco es de Italia.|T',
      'tf|Marco es estudiante.|F',
      'm|Who is English in Marco\'s family?|*his mother|his father|his friend',
      'm|"Nos vemos en clase" means…|*See you in class|We are in class|Good class'
    ]
  },
  listening: {
    voices: { 'Recepcionista': 'm', 'Estudiante': 'f' }, // speaker genders for text-to-speech
    title: 'En la recepción de la escuela',
    intro: 'A new student arrives at the reception desk of a language school in Salamanca.',
    script: `Recepcionista: Buenos días. ¿Qué tal? | Good morning. How are you?
Estudiante: Buenos días. Bien, gracias. | Good morning. Fine, thanks.
Recepcionista: ¿Cómo se llama usted? | What is your name?
Estudiante: Me llamo Sarah Wilson. | My name is Sarah Wilson.
Recepcionista: Perdón, ¿cómo se escribe su apellido? | Sorry, how do you spell your surname?
Estudiante: Uve doble, i, ele, ese, o, ene. | W, I, L, S, O, N.
Recepcionista: Muy bien. ¿Es usted estudiante de nivel A1? | Very good. Are you an A1-level student?
Estudiante: Sí, soy principiante. | Yes, I'm a beginner.
Recepcionista: Perfecto. Su profesor se llama Daniel. Es muy simpático. | Perfect. Your teacher's name is Daniel. He is very nice.
Estudiante: ¡Gracias! ¿Cómo se dice "classroom" en español? | Thanks! How do you say "classroom" in Spanish?
Recepcionista: Se dice "aula". Su aula es la número tres. | You say "aula". Your classroom is number three.
Estudiante: Muchas gracias. Adiós. | Thank you very much. Goodbye.
Recepcionista: De nada. ¡Hasta luego! | You're welcome. See you later!`,
    q: [
      'm|What time of day is it?|*morning|afternoon|night',
      'm|What is the student\'s first name?|*Sarah|Daniel|Wilson',
      'm|How does she spell her surname?|*W-I-L-S-O-N|V-I-L-S-O-N|W-I-L-L-S-O-N',
      'tf|Sarah es principiante.|T',
      'm|What is the teacher\'s name?|*Daniel|Sarah|Salamanca',
      'tf|El profesor es muy simpático.|T',
      'm|"Aula" means…|*classroom|teacher|level',
      'm|Which classroom is hers?|*number 3|number 2|number 1',
      'm|Does the receptionist use tú or usted?|*usted|tú'
    ]
  },
  production: {
    writing: `Write a short message (**40–60 words**) introducing yourself to your new Spanish class chat group, like the messages in the reading. Include:
- a greeting
- your name, and how to spell your surname
- your job or *soy estudiante*
- a question for the group (for example *¿Cómo se dice … en español?*)
- a goodbye`,
    words: '40–60',
    model: `¡Hola a todos! Buenas tardes. Me llamo David y mi apellido es Brown: be, erre, o, uve doble, ene. Soy profesor de música. Vivo en Madrid, pero no soy español, soy de Escocia. ¿Cómo se dice "homework" en español? ¡Muchas gracias y hasta mañana!`,
    checklist: ['I started with a greeting (*¡Hola!*, *Buenos días*…)', 'I used `me llamo` or `soy` correctly', 'I spelled my surname with Spanish letter names', 'I used ¿ at the start of my question', 'I finished with a goodbye (*Hasta luego*, *Hasta mañana*…)'],
    speaking: `Practise these two role-plays aloud. Play both parts.
- **Informal:** you meet a new classmate at a party. Greet them, ask their name and how they are, and introduce your friend (*Este/Esta es…*).
- **Formal:** you arrive at a hotel reception in the evening. Greet the receptionist, give your name, spell your surname and say goodbye.`
  }
});
