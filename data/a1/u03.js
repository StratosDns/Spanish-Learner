SP.unit({
  id: 'a1u03',
  title: 'Mi clase, mis cosas: Everyday objects',
  time: '8 hours over one week',
  goals: [
    'Name everyday objects in the classroom, at home and in your bag',
    'Use masculine/feminine nouns and make plurals',
    'Use definite (*el, la, los, las*) and indefinite (*un, una, unos, unas*) articles',
    'Say what there is with `hay`',
    'Describe objects with colours and count to 100'
  ],
  culture: {
    title: 'Coffee-shop Spanish: «¿Me pones un café?»',
    text: `In Spain and Latin America, everyday objects often have regional names. A mobile phone is **el móvil** in Spain but **el celular** in Latin America. A computer is **el ordenador** in Spain and **la computadora** (or *el computador*) in Latin America. A pen can be *el bolígrafo / el boli* (Spain), *la pluma* (Mexico) or *la birome* (Argentina).

> Don't worry: everybody understands both forms. This course mostly uses European Spanish forms and gives Latin American alternatives in the notes.`
  },
  vocab: `
# In the classroom
el libro = book
el cuaderno = notebook
el bolígrafo / el boli = pen ; Latin America: la pluma, el lapicero
el lápiz = pencil ; plural: los lápices
la goma = eraser, rubber
la mesa = table
la silla = chair
la pizarra = board (whiteboard/blackboard)
la ventana = window
la puerta = door
el diccionario = dictionary
la hoja = sheet of paper; leaf
la mochila = backpack
# Technology
el ordenador = computer ; Latin America: la computadora
el portátil = laptop
el móvil = mobile phone ; Latin America: el celular
la tableta = tablet
el cargador = charger
los auriculares = headphones
# Personal objects
las llaves = keys
la cartera = wallet
el bolso = handbag
las gafas = glasses ; Latin America: los lentes, los anteojos
el reloj = watch, clock
el paraguas = umbrella ; same form in singular and plural
la botella de agua = bottle of water
el bocadillo = sandwich (baguette)
la foto = photo ; feminine, short for la fotografía
el mapa = map ; masculine, although it ends in -a
el día = day ; masculine, although it ends in -a
la mano = hand ; feminine, although it ends in -o
# Colours
blanco/a = white
negro/a = black
rojo/a = red
amarillo/a = yellow
azul = blue
verde = green
gris = grey
marrón = brown
naranja = orange
rosa = pink
morado/a = purple
# Numbers 21–100
veintiuno = twenty-one
veintidós = twenty-two
treinta = thirty
treinta y uno = thirty-one
cuarenta = forty
cincuenta = fifty
sesenta = sixty
setenta = seventy
ochenta = eighty
noventa = ninety
cien = one hundred
# Useful words
hay = there is, there are
¿qué es esto? = what is this?
¿de qué color es? = what colour is it?
`,
  grammar: [
    {
      title: 'Gender of nouns and the articles',
      explain: `
Every Spanish noun is either **masculine** or **feminine**, even objects. You need to learn the gender with the word, so always learn the article together with it: *el libro*, *la mesa*.

## General rules
| Ending | Usually | Examples |
|---|---|---|
| **-o** | masculine | el libro, el cuaderno |
| **-a** | feminine | la mesa, la silla |
| **-ción, -sión, -dad, -tad** | feminine | la canción, la ciudad, la libertad |
| **-ma** (Greek origin) | masculine | el problema, el sistema, el idioma |
| -e or a consonant | either: learn it! | el café, la clase, el reloj, la luz |

!> Important exceptions: **el día**, **el mapa**, **el problema**, **la mano**, **la foto**, **la moto**, **la radio**.

## Definite articles (the)
| | Masculine | Feminine |
|---|---|---|
| singular | **el** libro | **la** mesa |
| plural | **los** libros | **las** mesas |

## Indefinite articles (a / an / some)
| | Masculine | Feminine |
|---|---|---|
| singular | **un** libro | **una** mesa |
| plural | **unos** libros | **unas** mesas |

>> el móvil, un móvil | the phone, a phone
>> la llave, una llave | the key, a key
>> los lápices, unos lápices | the pencils, some pencils

## Contractions
**a + el = al** and **de + el = del** (but *de la*, *a la* do not change).
>> la mochila del profesor | the teacher's backpack
>> el libro de la estudiante | the (female) student's book`,
      ex: [
        'm|___ libro|*el|la',
        'm|___ mesa|*la|el',
        'm|___ problema|*el|la',
        'm|___ mano|*la|el',
        'm|___ ciudad|*la|el',
        'm|___ día|*el|la',
        'm|___ canción|*la|el',
        'm|___ mapa|*el|la',
        'f|{Una} silla, {un} cuaderno, {una} ventana.|(a / an)',
        'f|{Los} libros y {las} llaves.|(the)',
        'f|Es el bolígrafo {del} profesor.|(de + el)',
        'f|Es la mochila {de} {la} profesora.|',
        'f|{Unas} gafas y {unos} auriculares.|(some)',
        'm|Which word is masculine?|*el idioma|la idioma',
        'm|"La foto" is feminine because it is short for…|*la fotografía|la fota',
        't|the window and the door|la ventana y la puerta',
        't|a book and a notebook|un libro y un cuaderno',
        'c|Es la móvil de Ana.|Es el móvil de Ana.',
        'c|Es el libro de el profesor.|Es el libro del profesor.'
      ]
    },
    {
      title: 'Plurals, colours and agreement',
      explain: `
## Making nouns plural
| Ending | Rule | Examples |
|---|---|---|
| vowel | add **-s** | libro → libro**s**, mesa → mesa**s**, café → café**s** |
| consonant | add **-es** | reloj → reloj**es**, móvil → móvil**es**, ordenador → ordenador**es** |
| -z | z → **c** + es | lápiz → lápi**ces**, luz → lu**ces** |
| -s (unstressed) | no change | el paraguas → los paraguas, el lunes → los lunes |

!> Watch the accents: **canción → canciones**, **inglés → ingleses**, but **examen → exámenes**. The stress stays on the same syllable, so the written accent may disappear or appear.

## Colours agree with the noun
Colours go **after** the noun. Colours ending in **-o** have four forms. Colours ending in **-e** or a consonant have two (singular and plural).
| | m. sing. | f. sing. | m. pl. | f. pl. |
|---|---|---|---|---|
| -o | el libro **rojo** | la mesa **roja** | los libros **rojos** | las mesas **rojas** |
| -e | el libro **verde** | la mesa **verde** | los libros **verdes** | las mesas **verdes** |
| consonant | el libro **azul** | la mesa **azul** | los libros **azules** | las mesas **azules** |

> **naranja** and **rosa** are often invariable: *los bolsos naranja*, but you will also hear *naranjas*.

>> Tengo una mochila negra y un móvil blanco. | I have a black backpack and a white phone.
>> Las sillas son azules. | The chairs are blue.
>> —¿De qué color es tu cartera? —Es marrón. | What colour is your wallet? It's brown.`,
      ex: [
        'f|un libro → dos {libros}|',
        'f|un reloj → dos {relojes}|',
        'f|un lápiz → tres {lápices}|',
        'f|una canción → dos {canciones}|',
        'f|un móvil → dos {móviles}|',
        'f|un paraguas → dos {paraguas}|',
        'f|una luz → muchas {luces}|',
        'f|La mochila es {roja}.|(rojo)',
        'f|Los cuadernos son {amarillos}.|(amarillo)',
        'f|Las sillas son {verdes}.|(verde)',
        'f|Tengo dos bolígrafos {azules}.|(azul)',
        'f|Las gafas de Marta son {negras}.|(negro)',
        'm|Which is correct?|*una casa blanca|una blanca casa|una casa blanco',
        'm|Which is correct?|*los coches grises|los coches gris|los coches grisos',
        't|a red pen|un bolígrafo rojo|un boli rojo',
        't|The doors are white.|Las puertas son blancas.',
        't|I have a black phone.|Tengo un móvil negro.|Tengo un celular negro.',
        'c|Tengo dos lápizes.|Tengo dos lápices.',
        'c|La mesa es blanco.|La mesa es blanca.'
      ]
    },
    {
      title: 'Hay (there is / there are) and numbers to 100',
      explain: `
## Hay
**Hay** means both *there is* and *there are*. It never changes.
>> En mi mochila hay un libro, dos cuadernos y unas llaves. | In my backpack there is a book, two notebooks and some keys.
>> ¿Hay un diccionario en la clase? | Is there a dictionary in the classroom?
>> No hay sillas. | There are no chairs.
>> —¿Qué hay en la mesa? —Hay un ordenador. | What's on the table? There's a computer.

!> After **hay** use **un/una/unos/unas**, a number, or no article. Never use *el/la/los/las* after hay: ~~Hay el libro~~ is wrong.

## Numbers 21–100
| | |
|---|---|
| 21 veintiuno | 30 treinta |
| 22 veintidós | 31 treinta y uno |
| 23 veintitrés | 40 cuarenta |
| 24 veinticuatro | 50 cincuenta |
| 25 veinticinco | 60 sesenta |
| 26 veintiséis | 70 setenta |
| 27 veintisiete | 80 ochenta |
| 28 veintiocho | 90 noventa |
| 29 veintinueve | 100 **cien** |
- 21–29 are written as **one word**: *veinti-*.
- From 31 they are written as **three words** with **y**: *treinta y dos, cuarenta y cinco, noventa y nueve*.
- **uno** becomes **un/una** before a noun: *veintiún libros, treinta y una sillas*.
>> En la clase hay treinta y dos sillas. | There are thirty-two chairs in the classroom.
>> Tengo cuarenta y cinco años. | I am forty-five.`,
      ex: [
        'f|En la mesa {hay} un portátil.|',
        'f|¿{Hay} un cargador en la clase?|',
        'm|In my bag ___ three pens.|*hay|son|es',
        'm|Which is correct?|*Hay una ventana.|Hay la ventana.|Es una ventana hay.',
        'm|Which is correct?|*No hay sillas.|No hay las sillas.|Hay no sillas.',
        'm|35|*treinta y cinco|treintaicinco|trescinco',
        'm|48|*cuarenta y ocho|cuarenta ocho|cuatro y ocho',
        'm|100|*cien|ciento|cento',
        'm|76|*setenta y seis|sesenta y seis|setenta seis',
        'f|22 = {veintidós}|',
        'f|50 = {cincuenta}|',
        'f|90 = {noventa}|',
        'f|Veinte más veinte son {cuarenta}.|(20 + 20)',
        'f|Treinta más treinta son {sesenta}.|(30 + 30)',
        't|There are twenty-one students.|Hay veintiún estudiantes.|Hay veintiun estudiantes.',
        't|Is there a dictionary?|¿Hay un diccionario?',
        't|There are no books on the table.|No hay libros en la mesa.',
        'o|En mi mochila hay dos cuadernos azules.|In my backpack there are two blue notebooks.'
      ]
    }
  ],
  reading: {
    title: 'Objetos perdidos',
    intro: 'Notices on the board of the "lost and found" office (*objetos perdidos*) at a university.',
    text: `OBJETOS PERDIDOS: Universidad de Salamanca

1. Una mochila negra con dos libros de Historia, un cuaderno rojo y un estuche verde. En el estuche hay tres bolígrafos azules, un lápiz y una goma. Aula 14.

2. Unas gafas de sol marrones. Son de mujer, de una marca italiana. Cafetería, mesa número 22.

3. Un móvil blanco con una funda rosa y un cargador. ¡No hay batería! Biblioteca, primer piso.

4. Un paraguas grande, gris y azul. Entrada principal.

5. Unas llaves con un llavero amarillo. Hay cinco llaves: dos son grandes y tres son pequeñas. Aparcamiento.

¿Es tu objeto? Ven a la oficina de Objetos Perdidos, número 57, de lunes a viernes. Teléfono: 923 29 44 00.`,
    gloss: `
perdido = lost
el estuche = pencil case
las gafas de sol = sunglasses
la marca = brand
la funda = phone case, cover
la batería = battery
la biblioteca = library
el primer piso = first floor
grande = big
pequeño/a = small
la entrada principal = main entrance
el llavero = key ring
el aparcamiento = car park
ven = come (command)
de lunes a viernes = Monday to Friday`,
    q: [
      'm|What colour is the backpack?|*black|red|green',
      'm|What is in the pencil case?|*three blue pens, a pencil and an eraser|two books and a notebook|keys and a phone',
      'm|Where are the sunglasses?|*in the cafeteria|in classroom 14|in the library',
      'tf|Las gafas son de hombre.|F',
      'm|What is the problem with the phone?|*it has no battery|it is broken|it has no case',
      'm|What colour is the umbrella?|*grey and blue|yellow|black and white',
      'm|How many keys are there?|*five|three|two',
      'tf|El llavero es amarillo.|T',
      'm|What number is the office?|*57|22|14',
      'm|When is the office open?|*Monday to Friday|every day|only Monday'
    ]
  },
  listening: {
    title: '¿Qué hay en tu mochila?',
    intro: 'Two classmates, Irene and Javi, are getting ready for class.',
    script: `Irene: Javi, ¿tienes un bolígrafo? | Javi, do you have a pen?
Javi: Sí, claro. ¿De qué color? ¿Azul o negro? | Yes, of course. What colour? Blue or black?
Irene: Azul, por favor. Gracias. Oye, ¿qué hay en tu mochila? ¡Es enorme! | Blue, please. Thanks. Hey, what's in your backpack? It's huge!
Javi: Pues... hay un portátil, el cargador, dos libros, tres cuadernos y mi bocadillo. | Well... there's a laptop, the charger, two books, three notebooks and my sandwich.
Irene: ¿Y el diccionario? | And the dictionary?
Javi: No, no hay diccionario. Está en el móvil. | No, there's no dictionary. It's on my phone.
Irene: Ah, claro. ¿Y esto qué es? | Ah, of course. And what is this?
Javi: Son unos auriculares. Son nuevos. | They're headphones. They're new.
Irene: ¡Qué bonitos! Son rojos y blancos. | How nice! They're red and white.
Javi: Sí. Y tú, ¿qué tienes en el bolso? | Yes. And you, what do you have in your bag?
Irene: Poca cosa: la cartera, las llaves, las gafas y una botella de agua. | Not much: my wallet, my keys, my glasses and a bottle of water.
Javi: ¿Y los libros? | And the books?
Irene: ¡Uy! Los libros están en casa. | Oops! The books are at home.`,
    q: [
      'm|What does Irene need?|*a pen|a notebook|a dictionary',
      'm|What colour pen does she want?|*blue|black|red',
      'm|How many notebooks are in Javi\'s backpack?|*three|two|four',
      'tf|En la mochila de Javi hay un diccionario.|F',
      'm|Where is Javi\'s dictionary?|*on his phone|at home|in his bag',
      'm|What colour are the headphones?|*red and white|black|blue and white',
      'm|What is NOT in Irene\'s bag?|*her books|her keys|her wallet',
      'm|Where are Irene\'s books?|*at home|in the classroom|in Javi\'s backpack',
      'm|"Poca cosa" means…|*not much|small things|a little thing'
    ]
  },
  production: {
    writing: `Write a lost-property notice for something you have lost (**40–60 words**), like those in the reading. Describe:
- the object (use the right article and gender)
- its colour(s) and what is inside or on it, using **hay**
- where it is (*en la clase, en la cafetería…*)
- a phone number written in words`,
    words: '40–60',
    model: `¡Ayuda! Es mi mochila azul y gris. En la mochila hay un portátil negro, un cargador blanco, dos cuadernos amarillos y unas gafas. También hay una cartera marrón con veinte euros. ¿Está en la biblioteca o en la cafetería? Mi número es el seis, treinta y cuatro, cincuenta y dos, noventa y uno.`,
    checklist: ['Every noun has the right article (*el/la, un/una*)', 'Colours agree in gender and number', 'I used `hay` with *un/una* or a number, not *el/la*', 'Numbers above 30 use **y**: *treinta y cuatro*'],
    speaking: `Empty your bag or backpack onto the table. Say aloud what there is: *En mi mochila hay…* Name each object with its colour. Then look around your room and count objects aloud: *Hay dos ventanas, una puerta, cuarenta libros…*`
  }
});
