/* Camino al B2: English inflection for translations on the Word forms page.
   Turns a gloss like "to get up" into "I got up", "(if) you had got up", "let's get up!"… */
(function () {
  'use strict';
  const SP = window.SP = window.SP || {};
  const E = SP.english = {};

  const IRR = {};
  ('arise arose arisen;be was been;bear bore borne;beat beat beaten;become became become;begin began begun;bend bent bent;bet bet bet;bind bound bound;bite bit bitten;bleed bled bled;blow blew blown;break broke broken;bring brought brought;build built built;burn burnt burnt;buy bought bought;catch caught caught;choose chose chosen;come came come;cost cost cost;creep crept crept;cut cut cut;deal dealt dealt;dig dug dug;do did done;draw drew drawn;dream dreamt dreamt;drink drank drunk;drive drove driven;eat ate eaten;fall fell fallen;feed fed fed;feel felt felt;fight fought fought;find found found;flee fled fled;fly flew flown;forbid forbade forbidden;forget forgot forgotten;forgive forgave forgiven;freeze froze frozen;get got got;give gave given;go went gone;grind ground ground;grow grew grown;hang hung hung;have had had;hear heard heard;hide hid hidden;hit hit hit;hold held held;hurt hurt hurt;keep kept kept;kneel knelt knelt;know knew known;lay laid laid;lead led led;lean leant leant;learn learnt learnt;leave left left;lend lent lent;let let let;light lit lit;lose lost lost;make made made;mean meant meant;meet met met;mistake mistook mistaken;overcome overcame overcome;pay paid paid;put put put;quit quit quit;read read read;rid rid rid;ride rode ridden;ring rang rung;rise rose risen;run ran run;say said said;see saw seen;seek sought sought;sell sold sold;send sent sent;set set set;sew sewed sewn;shake shook shaken;shine shone shone;shoot shot shot;show showed shown;shrink shrank shrunk;shut shut shut;sing sang sung;sink sank sunk;sit sat sat;sleep slept slept;slide slid slid;smell smelt smelt;speak spoke spoken;spell spelt spelt;spend spent spent;spill spilt spilt;spin spun spun;split split split;spoil spoilt spoilt;spread spread spread;spring sprang sprung;stand stood stood;steal stole stolen;stick stuck stuck;sting stung stung;stink stank stunk;strike struck struck;swear swore sworn;sweep swept swept;swim swam swum;swing swung swung;take took taken;teach taught taught;tear tore torn;tell told told;think thought thought;throw threw thrown;understand understood understood;undo undid undone;upset upset upset;wake woke woken;wear wore worn;weep wept wept;win won won;wind wound wound;withdraw withdrew withdrawn;write wrote written')
    .split(';').forEach((x) => { const [b, p, pp] = x.split(' '); IRR[b] = { past: p, pp }; });
  const DOUBLE = new Set('begin forget prefer refer occur admit permit commit regret control travel cancel label model patrol compel expel propel equip submit omit upset forbid transfer quarrel level signal'.split(' '));
  const VOW = 'aeiou';

  const isCVC = (b) => /^[^aeiou]*[aeiou][bcdfgklmnprstvz]$/.test(b) || DOUBLE.has(b);
  E.third = (b) => (b === 'have' ? 'has' : b === 'be' ? 'is' : /(s|sh|ch|x|z|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's');
  E.ing = (b) => {
    if (b === 'be' || b === 'see' || b === 'flee' || b === 'agree') return b + 'ing';
    if (/ie$/.test(b)) return b.slice(0, -2) + 'ying';
    if (/[^aeiouy]e$/.test(b) || /ue$/.test(b)) return b.slice(0, -1) + 'ing';
    if (isCVC(b)) return b + b.slice(-1) + 'ing';
    return b + 'ing';
  };
  const regPast = (b) => (/e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : isCVC(b) ? b + b.slice(-1) + 'ed' : b + 'ed');
  E.past = (b) => (IRR[b] ? IRR[b].past : regPast(b));
  E.pp = (b) => (IRR[b] ? IRR[b].pp : regPast(b));

  /* parse a dictionary gloss into a verb phrase {adv, head, rest} */
  E.verbSense = function (gloss) {
    if (!gloss) return null;
    const senses = gloss.replace(/\(.*?\)/g, '').split(/[;,]/).map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean);
    let s = senses.find((x) => /^to\s/.test(x)) || senses[0];
    if (!s) return null;
    s = s.replace(/^to\s+/, '');
    const words = s.split(' ');
    let adv = '';
    if (words.length > 1 && /ly$/.test(words[0])) adv = words.shift();
    return { adv, head: words[0], rest: words.slice(1).join(' '), text: s };
  };
  const SUBJ = ['I', 'you', 'he/she', 'we', 'you (pl.)', 'they'];
  const BE_PRES = ['am', 'are', 'is', 'are', 'are', 'are'], BE_PAST = ['was', 'were', 'was', 'were', 'were', 'were'];
  /* English equivalent of a Spanish form: tense id (see SP.morph.TENSES) and person index 0–5 */
  E.verbForm = function (sense, id, p) {
    if (!sense) return '';
    const h = sense.head, isBe = h === 'be';
    const tail = (sense.rest ? ' ' + sense.rest : '');
    const vp = (form) => (sense.adv ? sense.adv + ' ' : '') + form + tail;
    const S = SUBJ[p];
    const pres = isBe ? BE_PRES[p] : p === 2 ? E.third(h) : h;
    const past = isBe ? BE_PAST[p] : E.past(h);
    const pp = E.pp(h);
    const hasHave = p === 2 ? 'has' : 'have';
    switch (id) {
      case 'pres': return S + ' ' + vp(pres);
      case 'pret': return S + ' ' + vp(past);
      case 'impf': return S + ' used to ' + vp(h);
      case 'fut': return S + ' will ' + vp(h);
      case 'cond': return S + ' would ' + vp(h);
      case 'perf': return S + ' ' + hasHave + ' ' + vp(pp);
      case 'plusc': case 'ant': return S + ' had ' + vp(pp);
      case 'futp': return S + ' will have ' + vp(pp);
      case 'condp': return S + ' would have ' + vp(pp);
      case 'spres': return '(that) ' + S + ' ' + vp(pres);
      case 'sra': case 'sse': return '(if) ' + S + ' ' + vp(isBe ? 'were' : past);
      case 'sperf': return '(that) ' + S + ' ' + hasHave + ' ' + vp(pp);
      case 'splra': case 'splse': return '(if) ' + S + ' had ' + vp(pp);
      case 'sfut': return '(if) ' + S + ' ' + vp(pres);
      case 'sfutp': return '(if) ' + S + ' ' + hasHave + ' ' + vp(pp);
      case 'imp': return ['', vp(h) + '!', vp(h) + '! (formal)', "let's " + vp(h) + '!', vp(h) + '! (you all)', vp(h) + '! (you all, formal)'][p];
      case 'impn': return ['', "don't " + vp(h) + '!', "don't " + vp(h) + '! (formal)', "let's not " + vp(h) + '!', "don't " + vp(h) + '! (you all)', "don't " + vp(h) + '! (you all, formal)'][p];
      case 'cont': return S + ' ' + BE_PRES[p] + ' ' + vp(E.ing(h));
      case 'pastcont': return S + ' ' + BE_PAST[p] + ' ' + vp(E.ing(h));
      case 'goingto': return S + ' ' + BE_PRES[p] + ' going to ' + vp(h);
      default: return '';
    }
  };
  E.nonfinite = (sense) => {
    if (!sense) return null;
    const tail = sense.rest ? ' ' + sense.rest : '', adv = sense.adv ? sense.adv + ' ' : '';
    return { inf: 'to ' + sense.text, ger: adv + E.ing(sense.head) + tail, part: adv + E.pp(sense.head) + tail, compInf: 'to have ' + adv + E.pp(sense.head) + tail, compGer: 'having ' + adv + E.pp(sense.head) + tail };
  };

  /* ---------- nouns ---------- */
  const NPL = { man: 'men', woman: 'women', child: 'children', person: 'people', foot: 'feet', tooth: 'teeth', mouse: 'mice', goose: 'geese', knife: 'knives', wife: 'wives', life: 'lives', leaf: 'leaves', half: 'halves', shelf: 'shelves', wolf: 'wolves', thief: 'thieves', loaf: 'loaves', calf: 'calves', sheep: 'sheep', fish: 'fish', deer: 'deer', series: 'series', species: 'species', potato: 'potatoes', tomato: 'tomatoes', hero: 'heroes', echo: 'echoes', crisis: 'crises', analysis: 'analyses', thesis: 'theses', ox: 'oxen', 'Mr.': 'Messrs.' };
  const UNCOUNT = new Set('water bread money information advice furniture news rice milk sugar salt meat music luggage weather work homework traffic love peace hunger health luck air oil wine beer coffee tea juice snow rain heat fear knowledge equipment pollution rubbish time sand gold silver wood paper art blood happiness beauty freedom madness laughter youth nature reality truth evil harm power hope trust confidence attention help joy pain death life'.split(' '));
  const PLURAL_ONLY = /(glasses|clothes|trousers|jeans|scissors|pyjamas|shorts|headphones|people|police|stairs|sunglasses|goods|thanks)$/;
  E.plural = function (phrase) {
    if (PLURAL_ONLY.test(phrase)) return phrase;
    const ofIdx = phrase.indexOf(' of ');
    const head = ofIdx > 0 ? phrase.slice(0, ofIdx) : phrase;
    const tail = ofIdx > 0 ? phrase.slice(ofIdx) : '';
    const ws = head.split(' '); const last = ws.pop();
    let pl;
    if (NPL[last]) pl = NPL[last];
    else if (/(s|sh|ch|x|z)$/.test(last)) pl = last + 'es';
    else if (/[^aeiou]y$/.test(last)) pl = last.slice(0, -1) + 'ies';
    else pl = last + 's';
    return ws.concat(pl).join(' ') + tail;
  };
  const article = (w) => (/^(uni|use|eu|one|once)/.test(w) ? 'a' : /^(hour|honest|honour|heir)/.test(w) || /^[aeiou]/.test(w) ? 'an' : 'a');
  E.nounSense = function (gloss) {
    if (!gloss) return null;
    const s = gloss.replace(/\(.*?\)/g, '').split(/[;,]/).map((x) => x.trim()).filter(Boolean)[0];
    return s ? s.replace(/^(the|a|an)\s+/i, '').trim() : null;
  };
  E.nounPhrases = function (gloss, spanishPluralOnly) {
    const n = E.nounSense(gloss); if (!n) return null;
    const unc = UNCOUNT.has(n.split(' ').pop());
    const pl = spanishPluralOnly ? n : E.plural(n);
    return {
      sgDef: 'the ' + n, sgIndef: unc ? '(some) ' + n : article(n) + ' ' + n,
      plDef: 'the ' + pl, plIndef: 'some ' + pl, uncountable: unc
    };
  };

  /* ---------- adjectives ---------- */
  const ADJ_IRR = { good: ['better', 'the best'], bad: ['worse', 'the worst'], far: ['further', 'the furthest'], little: ['less', 'the least'], much: ['more', 'the most'], many: ['more', 'the most'], old: ['older', 'the oldest'] };
  const syllables = (w) => (w.toLowerCase().replace(/e$/, '').match(/[aeiouy]+/g) || []).length || 1;
  E.adjSense = function (gloss) {
    if (!gloss) return null;
    const s = gloss.replace(/\(.*?\)/g, '').split(/[;,]/).map((x) => x.trim()).filter(Boolean)[0];
    return s || null;
  };
  E.comparison = function (adj) {
    if (!adj) return null;
    if (ADJ_IRR[adj]) return { comp: ADJ_IRR[adj][0], sup: ADJ_IRR[adj][1] };
    if (/\s/.test(adj)) return { comp: 'more ' + adj, sup: 'the most ' + adj };
    const n = syllables(adj);
    if (n === 1 || (n === 2 && /y$/.test(adj))) {
      let b = adj;
      if (/[^aeiou]y$/.test(b)) b = b.slice(0, -1) + 'i';
      else if (/e$/.test(b)) b = b.slice(0, -1);
      else if (/^[^aeiou]*[aeiou][bdgmnpt]$/.test(b)) b = b + b.slice(-1);
      return { comp: b + 'er', sup: 'the ' + b + 'est' };
    }
    return { comp: 'more ' + adj, sup: 'the most ' + adj };
  };
  E.adverb = function (adj) {
    if (!adj || /\s/.test(adj)) return adj ? 'in a ' + adj + ' way' : '';
    if (adj === 'good') return 'well'; if (adj === 'fast' || adj === 'hard') return adj;
    if (/ly$/.test(adj)) return 'in a ' + adj + ' way';
    if (/[^aeiou]y$/.test(adj)) return adj.slice(0, -1) + 'ily';
    if (/le$/.test(adj)) return adj.slice(0, -1) + 'y';
    if (/ic$/.test(adj)) return adj + 'ally';
    if (/ll$/.test(adj)) return adj + 'y';
    if (/ue$/.test(adj)) return adj.slice(0, -1) + 'ly';
    return adj + 'ly';
  };

  /* online dictionaries (opened by the user in a new tab) */
  E.onlineLinks = (w) => [
    ['WordReference', 'https://www.wordreference.com/es/en/translation.asp?spen=' + encodeURIComponent(w)],
    ['SpanishDict', 'https://www.spanishdict.com/translate/' + encodeURIComponent(w)]
  ];
})();
