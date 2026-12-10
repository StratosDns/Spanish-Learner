const fs=require('fs'),vm=require('vm'),path=require('path');const root=path.join(__dirname,"..");
const ctx={console,document:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},setInterval(){},addEventListener(){}};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['js/core.js','js/morph.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const SP=ctx.SP;let pass=0,fail=0;
const T=(given,acc,want,loose=true)=>{const r=SP.compare(given,acc,loose);if(r===want)pass++;else{fail++;console.log('FAIL',JSON.stringify(given),'vs',JSON.stringify(acc),'got',r,'want',want);}};
const NAME=['¿Cómo te llamas?','¿Cómo te llamas tú?'];
T('¿Cuál es tu nombre?',NAME,'ok'); T('Cuàl es tu nombre',NAME,'accent'); T('cual es tu nombre',NAME,'accent'); T('¿Cómo es tu nombre?',NAME,'ok'); T('Como te llamas',NAME,'accent'); T('¿Tú cómo te llamas?',NAME,'ok');
T('¿Cuál es su nombre?',['¿Cómo se llama usted?'],'ok'); T('¿Cómo se llama?',['¿Cómo se llama usted?'],'ok');
T('Mi nombre es Carlos',['Me llamo Carlos.'],'ok'); T('Yo me llamo Carlos',['Me llamo Carlos.'],'ok');
T('¿Cómo estás?',['¿Qué tal?'],'ok'); T('Tengo 20 años',['Tengo veinte años.'],'ok'); T('Tengo 32 años',['Tengo treinta y dos años.'],'ok');
T('¿Me puedes ayudar?',['¿Puedes ayudarme?'],'ok'); T('Te lo voy a dar',['Voy a dártelo.'],'ok'); T('Lo estoy haciendo',['Estoy haciéndolo.'],'ok');
T('Tengo un celular nuevo',['Tengo un móvil nuevo.'],'ok'); T('Por favor, la cuenta',['La cuenta, por favor.'],'ok'); T('¿Cuánto es?',['¿Cuánto cuesta?'],'ok');
T('Ella es estudiante',['Es estudiante.'],'ok'); T('Vivimos en Madrid',['Nosotros vivimos en Madrid.'],'ok'); T('¿Eres Ana?',['¿Tú eres Ana?'],'ok');
T('Encantado de conocerte',['encantado/a','encantado','encantada'],'ok'); T('encantada de conocerte',['encantado','encantada'],'ok'); T('Mucho gusto',['encantado','encantada'],'ok');
// must stay wrong
T('Tengo 21 años',['Tengo veinte años.'],'no'); T('¿Dónde vives?',NAME,'no'); T('Voy con',['Voy con ella.'],'no'); T('Me llamo Ana',['Me llamo Carlos.'],'no'); T('La cuenta',['La cuenta, por favor.'],'no');
// fill/dictation stay exact (loose=false)
T('¿Cuál es tu nombre?',NAME,'no',false);
// order tokens
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)?pass++:(fail++,console.log('FAIL tokens',JSON.stringify(a)));
eq(SP.orderTokens('¿Cómo se llama tu amigo?'),['¿','Cómo','se','llama','tu','amigo','?']);
eq(SP.orderTokens('Hola, buenas tardes, ¿qué tal?'),['Hola','buenas','tardes','¿','qué','tal','?']);
eq(SP.orderTokens('¡Qué buena idea!'),['¡','Qué','buena','idea','!']);
eq(SP.orderTokens('Me llamo Laura y soy estudiante.'),['Me','llamo','Laura','y','soy','estudiante']);
console.log(pass+" passed, "+fail+" failed"); process.exit(fail?1:0);
