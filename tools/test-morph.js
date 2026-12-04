/* Morphology tests: node tools/test-morph.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console, document: { addEventListener() { } }, localStorage: { getItem() { return null; }, setItem() { } }, setInterval() { }, addEventListener() { } };
ctx.window = ctx; vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('js/core.js'); run('data/syllabus.js'); run('data/dictionary.js'); run('data/manifest.js');
ctx.SP.manifest.forEach((f) => run('data/' + f + '.js'));
run('js/morph.js'); run('js/english.js');
const M = ctx.SP.morph; const EN = ctx.SP.english;
let fail = 0, pass = 0;
const eq = (label, got, exp) => { if (JSON.stringify(got) === JSON.stringify(exp)) pass++; else { fail++; console.log('FAIL', label, '\n   got ', JSON.stringify(got), '\n   want', JSON.stringify(exp)); } };
const T = (inf, id) => M.verb(inf).tenses.find((t) => t.id === id).forms;
const V = {
  hablar: { pres: 'hablo hablas habla hablamos habláis hablan', pret: 'hablé hablaste habló hablamos hablasteis hablaron', spres: 'hable hables hable hablemos habléis hablen', sra: 'hablara hablaras hablara habláramos hablarais hablaran' },
  comer: { pret: 'comí comiste comió comimos comisteis comieron', impf: 'comía comías comía comíamos comíais comían' },
  vivir: { pres: 'vivo vives vive vivimos vivís viven', fut: 'viviré vivirás vivirá viviremos viviréis vivirán' },
  ser: { pres: 'soy eres es somos sois son', spres: 'sea seas sea seamos seáis sean', sra: 'fuera fueras fuera fuéramos fuerais fueran', imp: '- sé sea seamos sed sean' },
  ir: { pres: 'voy vas va vamos vais van', impf: 'iba ibas iba íbamos ibais iban', imp: '- ve vaya vamos id vayan' },
  estar: { pres: 'estoy estás está estamos estáis están', pret: 'estuve estuviste estuvo estuvimos estuvisteis estuvieron', spres: 'esté estés esté estemos estéis estén' },
  tener: { pres: 'tengo tienes tiene tenemos tenéis tienen', fut: 'tendré tendrás tendrá tendremos tendréis tendrán', spres: 'tenga tengas tenga tengamos tengáis tengan', imp: '- ten tenga tengamos tened tengan' },
  hacer: { pret: 'hice hiciste hizo hicimos hicisteis hicieron', fut: 'haré harás hará haremos haréis harán', imp: '- haz haga hagamos haced hagan' },
  decir: { pres: 'digo dices dice decimos decís dicen', pret: 'dije dijiste dijo dijimos dijisteis dijeron', sra: 'dijera dijeras dijera dijéramos dijerais dijeran' },
  venir: { pres: 'vengo vienes viene venimos venís vienen', pret: 'vine viniste vino vinimos vinisteis vinieron' },
  poder: { pres: 'puedo puedes puede podemos podéis pueden', cond: 'podría podrías podría podríamos podríais podrían' },
  querer: { pres: 'quiero quieres quiere queremos queréis quieren', pret: 'quise quisiste quiso quisimos quisisteis quisieron' },
  saber: { pres: 'sé sabes sabe sabemos sabéis saben', spres: 'sepa sepas sepa sepamos sepáis sepan' },
  dar: { pres: 'doy das da damos dais dan', pret: 'di diste dio dimos disteis dieron' },
  ver: { pres: 'veo ves ve vemos veis ven', impf: 'veía veías veía veíamos veíais veían', spres: 'vea veas vea veamos veáis vean' },
  oír: { pres: 'oigo oyes oye oímos oís oyen', pret: 'oí oíste oyó oímos oísteis oyeron', spres: 'oiga oigas oiga oigamos oigáis oigan' },
  leer: { pret: 'leí leíste leyó leímos leísteis leyeron' },
  caer: { pres: 'caigo caes cae caemos caéis caen', pret: 'caí caíste cayó caímos caísteis cayeron' },
  traer: { pret: 'traje trajiste trajo trajimos trajisteis trajeron' },
  pensar: { pres: 'pienso piensas piensa pensamos pensáis piensan', spres: 'piense pienses piense pensemos penséis piensen' },
  volver: { pres: 'vuelvo vuelves vuelve volvemos volvéis vuelven' },
  dormir: { pret: 'dormí dormiste durmió dormimos dormisteis durmieron', spres: 'duerma duermas duerma durmamos durmáis duerman' },
  pedir: { pres: 'pido pides pide pedimos pedís piden', pret: 'pedí pediste pidió pedimos pedisteis pidieron', spres: 'pida pidas pida pidamos pidáis pidan' },
  sentir: { pret: 'sentí sentiste sintió sentimos sentisteis sintieron', spres: 'sienta sientas sienta sintamos sintáis sientan' },
  seguir: { pres: 'sigo sigues sigue seguimos seguís siguen', spres: 'siga sigas siga sigamos sigáis sigan' },
  jugar: { pres: 'juego juegas juega jugamos jugáis juegan', pret: 'jugué jugaste jugó jugamos jugasteis jugaron', spres: 'juegue juegues juegue juguemos juguéis jueguen' },
  empezar: { pret: 'empecé empezaste empezó empezamos empezasteis empezaron', spres: 'empiece empieces empiece empecemos empecéis empiecen' },
  buscar: { pret: 'busqué buscaste buscó buscamos buscasteis buscaron' },
  llegar: { spres: 'llegue llegues llegue lleguemos lleguéis lleguen' },
  conocer: { pres: 'conozco conoces conoce conocemos conocéis conocen', spres: 'conozca conozcas conozca conozcamos conozcáis conozcan' },
  conducir: { pres: 'conduzco conduces conduce conducimos conducís conducen', pret: 'conduje condujiste condujo condujimos condujisteis condujeron' },
  traducir: { pret: 'traduje tradujiste tradujo tradujimos tradujisteis tradujeron' },
  construir: { pres: 'construyo construyes construye construimos construís construyen', pret: 'construí construiste construyó construimos construisteis construyeron' },
  enviar: { pres: 'envío envías envía enviamos enviáis envían', spres: 'envíe envíes envíe enviemos enviéis envíen' },
  continuar: { pres: 'continúo continúas continúa continuamos continuáis continúan' },
  coger: { pres: 'cojo coges coge cogemos cogéis cogen' },
  vencer: { pres: 'venzo vences vence vencemos vencéis vencen' },
  elegir: { pres: 'elijo eliges elige elegimos elegís eligen', spres: 'elija elijas elija elijamos elijáis elijan' },
  oler: { pres: 'huelo hueles huele olemos oléis huelen' },
  reír: { pres: 'río ríes ríe reímos reís ríen', pret: 'reí reíste rio reímos reísteis rieron' },
  sonreír: { pres: 'sonrío sonríes sonríe sonreímos sonreís sonríen', pret: 'sonreí sonreíste sonrió sonreímos sonreísteis sonrieron' },
  detener: { pres: 'detengo detienes detiene detenemos detenéis detienen', imp: '- detén detenga detengamos detened detengan' },
  proponer: { pret: 'propuse propusiste propuso propusimos propusisteis propusieron' },
  prever: { pres: 'preveo prevés prevé prevemos prevéis prevén' },
  satisfacer: { pres: 'satisfago satisfaces satisface satisfacemos satisfacéis satisfacen', pret: 'satisfice satisficiste satisfizo satisficimos satisficisteis satisficieron' },
  averiguar: { spres: 'averigüe averigües averigüe averigüemos averigüéis averigüen' },
  cocer: { pres: 'cuezo cueces cuece cocemos cocéis cuecen' },
  prohibir: { pres: 'prohíbo prohíbes prohíbe prohibimos prohibís prohíben' },
  avergonzar: { pres: 'avergüenzo avergüenzas avergüenza avergonzamos avergonzáis avergüenzan' },
  haber: { pres: 'he has ha hemos habéis han', fut: 'habré habrás habrá habremos habréis habrán' },
  caber: { pres: 'quepo cabes cabe cabemos cabéis caben' },
  levantarse: { imp: '- levántate levántese levantémonos levantaos levántense' },
  irse: { imp: '- vete váyase vámonos idos váyanse' },
  vestirse: { imp: '- vístete vístase vistámonos vestíos vístanse' },
  ponerse: { perf: 'me he puesto te has puesto se ha puesto nos hemos puesto os habéis puesto se han puesto' }
};
for (const [inf, ts] of Object.entries(V)) for (const [id, s] of Object.entries(ts)) {
  const want = id === 'imp' ? s.split(' ').map((x) => (x === '-' ? null : x)) : id === 'perf' ? s.match(/\S+ \S+ \S+/g) : s.split(' ');
  eq(inf + ' ' + id, T(inf, id), want);
}
const nf = (inf, k) => M.verb(inf)[k];
eq('ger leer', nf('leer', 'ger'), 'leyendo'); eq('ger dormir', nf('dormir', 'ger'), 'durmiendo'); eq('ger decir', nf('decir', 'ger'), 'diciendo'); eq('ger ir', nf('ir', 'ger'), 'yendo');
eq('part escribir', nf('escribir', 'part'), 'escrito'); eq('part describir', nf('describir', 'part'), 'descrito'); eq('part devolver', nf('devolver', 'part'), 'devuelto'); eq('part leer', nf('leer', 'part'), 'leído'); eq('part descubrir', nf('descubrir', 'part'), 'descubierto'); eq('part construir', nf('construir', 'part'), 'construido');
eq('pres levantarse', T('levantarse', 'pres'), ['me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan']);
eq('ger levantarse', M.verb('levantarse').nonfinite.ger, 'levantándose');
eq('vos tener', M.verb('tener').vos.pres, 'tenés'); eq('vos imp hablar', M.verb('hablar').vos.imp, 'hablá'); eq('vos imp levantarse', M.verb('levantarse').vos.imp, 'levantate');
// nouns
const pl = { libro: 'libros', canción: 'canciones', examen: 'exámenes', joven: 'jóvenes', luz: 'luces', lápiz: 'lápices', autobús: 'autobuses', lunes: 'lunes', país: 'países', mes: 'meses', rey: 'reyes', café: 'cafés', árbol: 'árboles', crisis: 'crisis', carácter: 'caracteres', 'tarjeta de embarque': 'tarjetas de embarque', reloj: 'relojes', jersey: 'jerséis' };
for (const [s, p] of Object.entries(pl)) eq('plural ' + s, M.plural(s), p);
eq('gender agua', M.noun('agua').rows[0].def, 'el agua'); eq('gender aguas', M.noun('agua').rows[1].def, 'las aguas');
eq('gender mano', M.noun('mano').g, 'f'); eq('gender problema', M.noun('problema').g, 'm');
eq('dim casa', M.diminutive('casa', 'f'), 'casita'); eq('dim amigo', M.diminutive('amigo', 'm'), 'amiguito'); eq('dim taza', M.diminutive('taza', 'f'), 'tacita'); eq('dim café', M.diminutive('café', 'm'), 'cafecito'); eq('dim pan', M.diminutive('pan', 'm'), 'panecito'); eq('dim camión', M.diminutive('camión', 'm'), 'camioncito'); eq('dim agua', M.diminutive('agua', 'f'), 'agüita');
// adjectives
const A = (w) => M.adjective(w);
eq('adj alto', A('alto').forms, { ms: 'alto', fs: 'alta', mp: 'altos', fp: 'altas' });
eq('adj inglés', A('inglés').forms, { ms: 'inglés', fs: 'inglesa', mp: 'ingleses', fp: 'inglesas' });
eq('adj feliz', A('feliz').forms, { ms: 'feliz', fs: 'feliz', mp: 'felices', fp: 'felices' });
eq('adj trabajador', A('trabajador').forms.fs, 'trabajadora'); eq('adj mayor', A('mayor').forms.fs, 'mayor');
eq('sup rico', M.superlative('rico'), ['riquísimo']); eq('sup largo', M.superlative('largo'), ['larguísimo']); eq('sup fácil', M.superlative('fácil'), ['facilísimo']); eq('sup amable', M.superlative('amable'), ['amabilísimo']); eq('sup notable', M.superlative('notable'), ['notabilísimo']); eq('sup limpio', M.superlative('limpio'), ['limpísimo']); eq('sup feroz', M.superlative('feroz'), ['ferocísimo']);
eq('adv rápido', A('rápido').adverb, 'rápidamente'); eq('adv fácil', A('fácil').adverb, 'fácilmente');
eq('adj from fem', A('altas').word, 'alto');
// English
const ev = (g, id, p) => EN.verbForm(EN.verbSense(g), id, p);
eq('en have pres 3', ev('to have', 'pres', 2), 'he/she has'); eq('en be pret 0', ev('to be', 'pret', 0), 'I was'); eq('en be sra', ev('to be', 'sra', 0), '(if) I were');
eq('en get up perf', ev('to get up', 'perf', 3), 'we have got up'); eq('en go plusc', ev('to go', 'plusc', 0), 'I had gone'); eq('en stop pret', ev('to stop', 'pret', 0), 'I stopped');
eq('en study pres3', ev('to study', 'pres', 2), 'he/she studies'); eq('en watch pres3', ev('to look at, to watch', 'pres', 2), 'he/she looks at'); eq('en imp nos', ev('to eat', 'imp', 3), "let's eat!");
eq('en impn', ev('to lie', 'impn', 1), "don't lie!"); eq('en can', ev('to be able to, can', 'fut', 0), 'I will be able to'); eq('en usually', ev('to usually do', 'pres', 2), 'he/she usually does');
eq('en ing make', EN.ing('make'), 'making'); eq('en ing run', EN.ing('run'), 'running'); eq('en ing begin', EN.ing('begin'), 'beginning'); eq('en ing visit', EN.ing('visit'), 'visiting'); eq('en ing die', EN.ing('die'), 'dying');
eq('en plural', [EN.plural('city'), EN.plural('knife'), EN.plural('bottle of water'), EN.plural('box'), EN.plural('glasses')], ['cities', 'knives', 'bottles of water', 'boxes', 'glasses']);
eq('en noun water', EN.nounPhrases('water').sgIndef, '(some) water'); eq('en noun apple', EN.nounPhrases('apple').sgIndef, 'an apple');
eq('en comp', [EN.comparison('tall').comp, EN.comparison('big').comp, EN.comparison('happy').sup, EN.comparison('interesting').comp, EN.comparison('good').sup], ['taller', 'bigger', 'the happiest', 'more interesting', 'the best']);
eq('en adv', [EN.adverb('quick'), EN.adverb('easy'), EN.adverb('good'), EN.adverb('gentle')], ['quickly', 'easily', 'well', 'gently']);
// analyse
const an = (w) => M.analyse(w).map((x) => x.lemma + ':' + x.desc);
console.log('analyse tuviera →', an('tuviera').slice(0, 3)); console.log('analyse fuimos →', an('fuimos').slice(0, 4)); console.log('analyse canciones →', an('canciones')); console.log('analyse altas →', an('altas'));
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
