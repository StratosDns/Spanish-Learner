# Unit content format

Each unit is one file, `data/<level>/uNN.js` (for example `data/a1/u01.js`), that calls `SP.unit({...})`.
Add the file to `data/manifest.js` (`'a1/u01'`). Unit ids are `a1u01` … `b2u12`; the id must match the
position in `data/syllabus.js`.

```js
SP.unit({
  id: 'a1u01',
  title: '¡Hola! Greetings and introductions',
  time: '8 hours',                       // suggested study time
  goals: ['Greet people…', '…'],          // can-do list (inline markdown)
  culture: { title: '…', text: `markdown` },

  vocab: `
# Group name
hola = hello
el nombre = name ; note shown in amber
alto/a = tall                            // "-o/a" is accepted as either form in typed answers
`,

  grammar: [
    { title: 'The verb ser', explain: `markdown`, ex: [ …exercise strings… ] },
  ],

  reading: { title, intro?, text: `paragraphs separated by blank lines`, gloss?: `vocab format`, en?: `markdown translation`, q: [ …exercises… ] },
  listening: { title, intro?, script: `A: Spanish line | English line`, q: [ …exercises… ] },
  production: { writing: `markdown`, words: '60–80', model: `Spanish model text`, checklist: ['…'], speaking: `markdown` }
});
```

## Exercise notation (one string per exercise)

| Prefix | Type | Example |
|---|---|---|
| `f` | fill in the blank(s); `{answer/alt}`; optional `|hint|English translation` | `f|Yo {soy} estudiante.|(ser)|I am a student.` |
| `m` | multiple choice; `*` marks the right option | `m|¿Cómo ___ llamas?|*te|se|me` |
| `t` | translate EN→ES; several accepted answers | `t|I am Ana.|Soy Ana.|Yo soy Ana.` |
| `o` | put words in order; optional English | `o|Me llamo Pedro Sánchez.|My name is…` |
| `tf` | true/false (Verdadero/Falso); `T` or `F` | `tf|Ana es de Madrid.|F` |
| `c` | correct the error (typed) | `c|Yo es inglés.|Yo soy inglés.` |

Any exercise can end with ` ## explanation` (English, markdown). It is shown after the learner answers, right or wrong.
Add one whenever the answer depends on a rule that is not obvious from the question:
`m|Which sentence uses «un poco» naturally?|*Es un poco tímido.|Es un poco guapo. ## *Un poco* goes with negative qualities.`

Typed answers are compared case-insensitively, ignoring punctuation (¿?¡!.,). A missing accent is
accepted with a warning unless the learner turns on strict accents. For `t`, give several common
variants (with and without the subject pronoun, and so on). The learner can also override with "My answer was right too".

## Lesson markdown (`explain`, `culture.text`, `writing`, `speaking`)

- `## Heading`
- `| table | rows |` (the first row is the header; a `|---|` separator line is optional)
- `>> Spanish example | English`: an example line with a 🔊 button
- `> tip` (blue box), `!> warning` (amber box)
- `- bullet`, `**bold**`, `*italic*`, `` `spanish` `` (red, click to hear)

## Size targets per unit

| | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| Vocabulary items | 40–60 | 50–60 | 50–60 | 50–60 |
| Grammar lessons × exercises | 2–3 × 15–20 | 2–3 × 18–22 | 2–3 × 20 | 2–3 × 20 |
| Reading length | 120–200 words | 200–300 | 300–450 | 450–650 |
| Listening lines | 10–16 | 14–20 | 16–24 | 18–26 |
| Writing target | 40–60 words | 70–100 | 120–150 | 180–250 |

## How answers are checked
- **Word order (`o`)**: tiles show only the words. `¿ ? ¡ !` are separate tiles that the learner must add where needed. Commas and full stops are not required.
- **Translations (`t`, `c`) and review cards** accept equivalent answers automatically (`SP.canon` in `js/core.js`):
  - equivalent phrasings (*¿Cómo te llamas? = ¿Cuál es tu nombre?*, *¿Qué tal? = ¿Cómo estás?*, *Mi nombre es… = Me llamo…*)
  - optional subject pronouns (*Yo vivo… = Vivo…*), *por favor* anywhere, numbers as digits (*20 = veinte*)
  - clitic position (*Me puedes ayudar = Puedes ayudarme*, *Lo estoy haciendo = Estoy haciéndolo*)
  - Spain/Latin America synonyms (*móvil/celular, coche/carro/auto, zumo/jugo, echar de menos/extrañar…*)

  To add more, extend `EQUIV_PHRASES` in `js/core.js` (the first item of each group is the canonical one) and add a case to `tools/test-answers.js`.
- Fill-in blanks and dictation stay exact (accents are only warned about, unless strict accents are on).

## Listening voices
Each speaker gets a male or female voice, worked out from their name (*Sarah*, *Daniel*), title or role (*Sra.*, *Doctora*, *Camarero*), or how they introduce themselves (*Me llamo Sarah*, *encantada*). When the label gives no clue (*Turista*, *Paciente*, *Testigo*…), set it explicitly in the unit: `listening: { voices: { 'Turista': 'f' }, … }`. Lines that are stage directions in parentheses, e.g. *(Suena el timbre.)*, are shown but not read aloud.

## Gender of people in exercises
Learners cannot be expected to know whether a name (Carmen, Yoko, Sean…) is a man's or a woman's. Whenever the answer
depends on a person's gender (agreement, *lo/la*, *-o/-a*), say it in the hint or the question:
`f|Carmen es {española}.|(español · Carmen is a woman)`, `(two women)`, `(a man and a woman)`.


## Blanks must be answerable
A fill-in blank needs a hint whenever the sentence alone does not decide the word. Grammar words the lesson is about
(*hay/está*, *lo/la*, *por/para*, the verb named in the hint) need none. A content word (noun, adjective, verb,
idiom) does: give its English meaning, e.g. `f|Hans es alemán y Greta es {alemana}.|(German · Greta is a woman)`,
`f|El examen fue pan {comido}.|(a piece of cake)`. The 4th field (English translation) only appears after answering.

## Every word must be in the dictionary
Every Spanish word used in a reading, dialogue, model text, exercise or grammar example (`>> …`) must be findable in the
dictionary: in a unit word list, a reading glossary, `data/dictionary.js` or `data/syllabus.js`, or as a form of one of them
(plural, feminine, any verb form, pronouns attached to a verb, *-mente*, *-ísimo*). `npm test` runs
`tools/check-coverage.js`, which lists any word that is not, with where it appears. Add new words to the unit's `vocab`
if students should learn them, otherwise to the last section of `data/dictionary.js`. Names and English words quoted in
a Spanish sentence go in `tools/coverage-skip.txt`.
