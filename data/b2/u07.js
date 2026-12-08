SP.unit({
  id: 'b2u07',
  title: 'Siempre que…: Conditions',
  time: '14 hours over one week',
  goals: [
    'Express conditions with connectors other than *si*: *siempre que, con tal de que, a condición de que, a no ser que, salvo que, en caso de que*',
    'Know that these connectors take the **subjunctive**',
    'Distinguish **siempre que** (whenever / provided that) and other double-meaning connectors',
    'Use *como* + subjunctive for warnings and threats (*Como no vengas…*)',
    'Negotiate: set conditions, make offers and reach agreements'
  ],
  culture: {
    title: 'Negotiating Spanish style',
    text: `Business negotiations in Spain and Latin America tend to be **relationship-based**: people want to know who they are dealing with before talking numbers. Expect long lunches, personal questions and a slower start than in northern Europe or the US.

- **Trust first**: a deal is often closed *de palabra* (by word of mouth) and then formalised.
- **Flexibility**: deadlines and conditions are often renegotiated; *Ya veremos* ("we'll see") is a common answer.
- **Haggling** (*regatear*) is normal in markets in Latin America and in Spain's *rastros* (flea markets), but not in shops with fixed prices.

Typical conditional phrases you'll hear: *Te lo dejo en cincuenta **siempre que** pagues en efectivo* · *Vale, **con tal de que** me lo entregues el lunes*.`
  },
  vocab: `
# Conditional connectors
siempre que = provided that; whenever
siempre y cuando = provided that, as long as
con tal de que = as long as, provided that
con tal de + inf. = as long as …ing
a condición de que = on condition that
a no ser que = unless
salvo que = unless, except if
excepto que = except if, unless
en caso de que = in case, if
en el caso de que = in the event that
solo si = only if
como + subj. = if (threat or warning)
mientras + subj. = as long as
de lo contrario = otherwise
si no = otherwise, if not
# Negotiation & business
negociar = to negotiate
la negociación = negotiation
el acuerdo = agreement
llegar a un acuerdo = to reach an agreement
la condición = condition
poner condiciones = to set conditions
la oferta = offer
la contraoferta = counteroffer
el presupuesto = budget; quote
el plazo = deadline, period
el plazo de entrega = delivery time
el descuento = discount
rebajar = to reduce (a price)
regatear = to haggle
el precio = price
pagar a plazos = to pay in instalments
pagar al contado = to pay cash, in full
la garantía = guarantee, warranty
el contrato = contract
firmar = to sign
la cláusula = clause
cumplir = to fulfil, to keep (a promise)
incumplir = to break (an agreement)
ceder = to give in, to yield
insistir = to insist
la propuesta = proposal
el proveedor / la proveedora = supplier
el cliente / la clienta = client
# Rental & agreements
el inquilino / la inquilina = tenant
el propietario / la propietaria = owner, landlord
la fianza = deposit
el aval = guarantee (financial)
las mascotas = pets
subarrendar = to sublet
`,
  grammar: [
    {
      title: 'Conditional connectors + subjunctive',
      explain: `
All these connectors introduce a condition and take the **subjunctive** (present, imperfect or pluperfect depending on time).

| Connector | Meaning | Example |
|---|---|---|
| **siempre que / siempre y cuando** | provided that, as long as | *Te presto el coche **siempre que** lo **cuides**.* |
| **con tal de que** | as long as, provided that | *Haré lo que sea **con tal de que** **seas** feliz.* |
| **a condición de que** | on condition that | *Te contrato **a condición de que** **hables** inglés.* |
| **a no ser que / salvo que / excepto que** | unless | *Iremos a la playa, **a no ser que** **llueva**.* |
| **en caso de que** | in case, if | ***En caso de que** **haya** un problema, llámame.* |
| **mientras** | as long as | ***Mientras** **tengas** fiebre, no salgas.* |
| **solo si** + indicative | only if | *Lo haré **solo si** me **pagan** bien.* |

>> Puedes salir siempre que vuelvas antes de las doce. | You can go out provided you're back before twelve.
>> No te llamaré, a no ser que sea urgente. | I won't call you unless it's urgent.
>> Acepté el trabajo a condición de que me dejaran teletrabajar. | I accepted the job on condition that they let me work remotely. (past → imperfect subj.)

## Same subject: con tal de + infinitive
>> Haría cualquier cosa con tal de no ir a esa reunión. | I'd do anything not to go to that meeting.

!> *A no ser que* = *si no*: *Iré, **a no ser que** llueva* = *Iré **si no** llueve*. Don't add another *no*!`,
      ex: [
        'f|Te presto el coche siempre que lo {cuides}. (cuidar, tú)|',
        'f|Haré lo que sea con tal de que {seas} feliz. (ser, tú)|',
        'f|Te contrataremos a condición de que {hables} inglés. (hablar, tú)|',
        'f|Iremos a la playa, a no ser que {llueva}. (llover)|',
        'f|En caso de que {haya} un incendio, use la escalera. (haber)|',
        'f|Mientras {tengas} fiebre, no vayas al colegio. (tener)|',
        'f|Lo haré solo si me {pagan} bien. (pagar: indicative!)|',
        'f|Acepté a condición de que me {dejaran/dejasen} teletrabajar. (dejar: past)|',
        'f|Haría cualquier cosa con tal de no {trabajar} el domingo. (same subject)|',
        'f|No te molestaré, salvo que {sea} urgente. (ser)|',
        'm|"Unless it rains, we\'ll go."|*A no ser que llueva, iremos.|A no ser que no llueva, iremos.|A no ser que llueve, iremos.',
        'm|"You can borrow it as long as you return it tomorrow."|*Puedes cogerlo siempre que lo devuelvas mañana.|Puedes cogerlo siempre que lo devuelves mañana.|Puedes cogerlo siempre lo devuelvas mañana.',
        'm|"In case you need anything, call me."|*En caso de que necesites algo, llámame.|En caso de que necesitas algo, llámame.|En caso necesitas algo, llámame.',
        'm|"I\'d do anything to avoid that meeting." (same subject)|*Haría cualquier cosa con tal de no ir a esa reunión.|Haría cualquier cosa con tal de que no voy.|Haría cualquier cosa con tal no ir.',
        't|I\'ll go unless I\'m ill.|Iré a no ser que esté enfermo.|Iré a no ser que esté enferma.|Iré salvo que esté enfermo.|Iré salvo que esté enferma.',
        't|You can come provided you are quiet. (tú)|Puedes venir siempre que estés callado.|Puedes venir siempre que estés callada.|Puedes venir con tal de que estés callado.|Puedes venir siempre que no hagas ruido.',
        't|In case of doubt, ask me. (tú)|En caso de duda, pregúntame.|En caso de que tengas dudas, pregúntame.',
        'c|Te llamo a no ser que no tenga tiempo.|Te llamo a no ser que tenga tiempo.|Te llamo si tengo tiempo.',
        'c|Puedes usar mi ordenador siempre que lo apagas después.|Puedes usar mi ordenador siempre que lo apagues después.'
      ]
    },
    {
      title: 'Double-meaning connectors: siempre que, mientras, como',
      explain: `
Some connectors change meaning depending on the mood:

## Siempre que
| + **indicative** = whenever (time, habit) | + **subjunctive** = provided that (condition) |
|---|---|
| *Siempre que **voy** a Sevilla, como en ese bar.* (every time) | *Te acompaño **siempre que** me **invites** a cenar.* (condition) |

## Mientras
| + **indicative** = while (simultaneous) | + **subjunctive** = as long as (condition) / while (future) |
|---|---|
| *Mientras **cocinaba**, escuchaba la radio.* | ***Mientras** **vivas** en esta casa, seguirás mis normas.* |

## Como
| + **indicative** = since, as (cause, at the start) | + **subjunctive** = if (threat, warning) |
|---|---|
| ***Como** no **tenía** dinero, no fui.* | ***Como** no **vengas**, me enfado.* (If you don't come, I'll get angry!) |
>> Como llegues tarde otra vez, te quedas sin postre. | If you're late again, you'll get no dessert.
>> Como no me lo devuelvas mañana, se lo digo a tu madre. | If you don't give it back to me tomorrow, I'll tell your mother.
> *Como* + subjunctive is very colloquial and usually expresses a **threat or warning**.

## De + infinitive (conditional)
>> De haberlo sabido, no habría venido. | Had I known, I wouldn't have come.
>> De seguir así, perderemos el cliente. | If we carry on like this, we'll lose the client.`,
      ex: [
        'f|Siempre que {voy} a Madrid, visito el Prado. (ir, yo: habit)|',
        'f|Puedes venir siempre que {traigas} algo de comer. (traer, tú: condition)|',
        'f|Mientras yo {cocinaba}, ella ponía la mesa. (cocinar: simultaneous)|',
        'f|Mientras {vivas} aquí, ayudarás en casa. (vivir, tú: condition)|',
        'f|Como no {tenía} dinero, no fui al concierto. (tener: cause)|',
        'f|¡Como no {vengas}, me enfado! (venir, tú: threat)|',
        'f|Como {llegues} tarde otra vez, no te espero. (llegar, tú: threat)|',
        'f|De {seguir} así, perderemos el contrato.|(If we carry on like this)',
        'm|"Whenever I see her, she smiles."|*Siempre que la veo, sonríe.|Siempre que la vea, sonríe.',
        'm|"Provided you pay, you can stay."|*Siempre que pagues, puedes quedarte.|Siempre que pagas, puedes quedarte.',
        'm|"If you touch that, you\'ll be sorry!" (threat)|*¡Como toques eso, te vas a arrepentir!|¡Como tocas eso, te vas a arrepentir!|¡Como tocarás eso, te vas a arrepentir!',
        'm|"Since it was raining, we stayed in."|*Como llovía, nos quedamos en casa.|Como lloviera, nos quedamos en casa.|Como llueva, nos quedamos en casa.',
        'm|"As long as I live, I won\'t forget it."|*Mientras viva, no lo olvidaré.|Mientras vivo, no lo olvidaré.|Mientras viviré, no lo olvidaré.',
        't|Whenever I can, I walk to work.|Siempre que puedo, voy andando al trabajo.|Siempre que puedo, voy al trabajo a pie.',
        't|If you lie to me again, I\'ll leave! (threat, tú, como)|¡Como me vuelvas a mentir, me voy!|¡Como me mientas otra vez, me voy!',
        't|If we carry on like this, we\'ll fail. (de + inf.)|De seguir así, fracasaremos.|De seguir así, vamos a fracasar.',
        'c|Siempre que vaya a Lima, como ceviche. (habit)|Siempre que voy a Lima, como ceviche.'
      ]
    },
    {
      title: 'Negotiating: offers, conditions and agreements',
      explain: `
## Making an offer or proposal
>> Le propongo que… + subjunctive | I propose that…
>> ¿Qué le parece si…? + indicative | What do you think if…?
>> Estaríamos dispuestos a… + inf. | We would be willing to…
>> Le podemos ofrecer… | We can offer you…

## Setting conditions
>> Aceptamos, siempre y cuando el pago se haga en treinta días. | We accept, provided payment is made within thirty days.
>> Lo haremos con la condición de que nos garanticen la entrega. | We'll do it on condition that you guarantee delivery.
>> Solo firmaremos si incluyen una cláusula de cancelación. | We'll only sign if you include a cancellation clause.

## Rejecting or counter-offering
>> Me temo que eso no va a ser posible. | I'm afraid that won't be possible.
>> Lo siento, pero no podemos bajar más el precio. | Sorry, but we can't lower the price any further.
>> ¿Y si lo dejamos en…? | What if we settle at…?
>> Podríamos aceptar, a no ser que… | We could accept, unless…

## Reaching an agreement
>> Trato hecho. | Deal.
>> De acuerdo, aceptamos su propuesta. | Agreed, we accept your proposal.
>> Entonces quedamos así. | So that's settled, then.
>> Lo dejamos por escrito. | Let's put it in writing.`,
      ex: [
        'f|Le propongo que {firmemos} el contrato mañana. (firmar, nosotros)|',
        'f|Estaríamos {dispuestos} a bajar el precio un diez por ciento.|(willing)',
        'f|Aceptamos, siempre y cuando el pago se {haga} en treinta días. (hacer)|',
        'f|Me {temo} que eso no va a ser posible.|(I\'m afraid)',
        'f|¿Y si lo {dejamos} en quinientos euros? (dejar, nosotros)|',
        'f|Trato {hecho}.|(Deal!)',
        'f|Firmaremos con la condición de que nos {garanticen} la entrega. (garantizar, ustedes)|',
        'm|To accept a deal:|*Trato hecho.|Me temo que no.|Ya veremos nunca.',
        'm|To politely reject:|*Me temo que eso no va a ser posible.|¡Ni hablar, tío!|¿Y qué?',
        'm|To make a counteroffer:|*¿Y si lo dejamos en ochocientos?|Ochocientos o nada.|Trato hecho en ochocientos.',
        'm|"We would be willing to wait."|*Estaríamos dispuestos a esperar.|Estaríamos dispuestos esperar.|Seríamos dispuestos a esperar.',
        't|Deal!|¡Trato hecho!|Trato hecho',
        't|We accept, provided you pay in cash. (ustedes)|Aceptamos, siempre que paguen en efectivo.|Aceptamos, siempre y cuando paguen en efectivo.|Aceptamos con tal de que paguen en efectivo.',
        't|I\'m afraid that won\'t be possible.|Me temo que eso no va a ser posible.|Me temo que no va a ser posible.|Me temo que eso no será posible.',
        'o|Le propongo que lo pensemos hasta el lunes.|I propose that we think about it until Monday.'
      ]
    }
  ],
  reading: {
    title: 'El contrato de alquiler',
    intro: 'An article from a consumer magazine giving advice to tenants, followed by extracts from a real rental contract.',
    text: `Firmar un contrato de alquiler es una decisión importante. Antes de hacerlo, lea con atención todas las cláusulas, a no ser que quiera llevarse sorpresas desagradables. Estos son algunos de los puntos más habituales.

LA FIANZA. La ley obliga a pagar una fianza de un mes. El propietario debe devolverla al final del contrato, siempre que el piso esté en buen estado. En caso de que haya desperfectos, puede quedarse con una parte para pagar las reparaciones. Le recomendamos que haga fotos del piso el primer día: de lo contrario, será difícil demostrar que los daños ya existían.

LAS MASCOTAS. Muchos contratos las prohíben. Sin embargo, es posible negociar: algunos propietarios las aceptan con tal de que el inquilino pague una fianza adicional o se comprometa a pintar el piso al marcharse.

LA DURACIÓN. Si el propietario es una persona física, el contrato dura como mínimo cinco años, salvo que el propietario necesite la vivienda para él o para un familiar directo. El inquilino puede irse antes, a condición de que avise con treinta días de antelación y de que hayan pasado al menos seis meses.

EXTRACTO DEL CONTRATO. "Cláusula 7: El arrendatario podrá tener un animal de compañía siempre y cuando no cause molestias a los vecinos. Cláusula 9: Queda prohibido subarrendar la vivienda, excepto que el arrendador lo autorice por escrito. Cláusula 12: En caso de que el arrendatario no pague dos mensualidades seguidas, el contrato quedará resuelto."

Y un último consejo: como no lea la letra pequeña, puede arrepentirse durante años.`,
    gloss: `
llevarse una sorpresa = to get a surprise
habitual = common, usual
la fianza = deposit
el desperfecto = damage, defect
la reparación = repair
de lo contrario = otherwise
comprometerse a = to commit to
la persona física = private individual
con antelación = in advance
el arrendatario = tenant (legal)
el arrendador = landlord (legal)
el animal de compañía = pet
causar molestias = to cause disturbance
la mensualidad = monthly payment
quedar resuelto = to be terminated
la letra pequeña = small print`,
    q: [
      'm|How much is the legal deposit?|*one month\'s rent|two months\' rent|nothing',
      'm|When must the landlord return the deposit?|*at the end of the contract, provided the flat is in good condition|after six months|never',
      'm|Why does the magazine recommend taking photos on the first day?|*to prove that damage already existed|for social media|for the insurance',
      'm|Under what conditions do some landlords accept pets?|*an extra deposit or a commitment to repaint|never|only cats',
      'm|What is the minimum duration if the landlord is a private individual?|*five years|one year|six months',
      'm|When can the landlord end it earlier?|*if he needs the home for himself or a close relative|whenever he wants|never',
      'm|What notice must the tenant give to leave early?|*thirty days, after at least six months|a week|three months',
      'm|According to clause 7, when can the tenant have a pet?|*as long as it doesn\'t disturb the neighbours|never|only with permission',
      'm|What happens if the tenant doesn\'t pay two months in a row?|*the contract is terminated|he pays a fine|nothing',
      'tf|Se puede subarrendar la vivienda sin ningún permiso.|F'
    ]
  },
  listening: {
    title: 'Regateando en el rastro',
    intro: 'Claudia tries to buy an old lamp at a flea market (*el rastro*) in Madrid.',
    script: `Claudia: Buenos días. ¿Cuánto cuesta esa lámpara de ahí? | Good morning. How much is that lamp over there?
Vendedor: ¿Esta? Es una joya, de los años cincuenta. Ciento veinte euros. | This one? It's a gem, from the fifties. A hundred and twenty euros.
Claudia: ¿Ciento veinte? Uf, es un poco cara. Además, le falta una pieza aquí, ¿ve? | A hundred and twenty? Phew, it's a bit expensive. Besides, it's missing a piece here, see?
Vendedor: Bueno, eso se arregla fácil. Le hago un precio especial: cien euros. | Well, that's easy to fix. I'll give you a special price: a hundred euros.
Claudia: ¿Y si lo dejamos en sesenta? | What if we settle at sixty?
Vendedor: ¿Sesenta? ¡Ni hablar! Me temo que eso no va a ser posible. Ochenta, y es mi última oferta. | Sixty? No way! I'm afraid that won't be possible. Eighty, and that's my final offer.
Claudia: Mmm... Le doy setenta, siempre que me la envuelva bien. La llevo en el metro. | Hmm... I'll give you seventy, provided you wrap it well for me. I'm taking it on the metro.
Vendedor: Setenta y cinco, y se la envuelvo con mucho cuidado. Y si no funciona, me la devuelve el domingo que viene. | Seventy-five, and I'll wrap it very carefully. And if it doesn't work, you bring it back next Sunday.
Claudia: ¿Me lo promete? | Do you promise?
Vendedor: Palabra. Estoy aquí todos los domingos, llueva o haga sol. | My word. I'm here every Sunday, rain or shine.
Claudia: Vale, setenta y cinco. Pero solo si me regala también esa postal antigua. | OK, seventy-five. But only if you also throw in that old postcard.
Vendedor: ¡Usted es dura negociando! Venga, trato hecho. Con tal de que vuelva a comprarme algo, la postal es suya. | You're a tough negotiator! Go on, deal. As long as you come back and buy something else from me, the postcard is yours.
Claudia: ¡Trato hecho! | Deal!`,
    q: [
      'm|What does Claudia want to buy?|*an old lamp|a postcard|a mirror',
      'm|What decade is it from, according to the seller?|*the fifties|the seventies|the thirties',
      'm|What is the first price?|*€120|€100|€75',
      'm|What defect does Claudia point out?|*it\'s missing a piece|it\'s broken|it\'s dirty',
      'm|What is Claudia\'s first offer?|*€60|€70|€80',
      'm|What is her condition for paying €70?|*that he wraps it well|that he delivers it|that it works',
      'm|What happens if the lamp doesn\'t work?|*she can return it next Sunday|nothing|he\'ll repair it',
      'm|What is the final price?|*€75|€70|€80',
      'm|What does Claudia get for free?|*an old postcard|a bulb|a bag',
      'tf|El vendedor solo está en el rastro algunos domingos.|F'
    ]
  },
  production: {
    writing: `Choose **one** (**220–250 words**):
- **A.** You are going to rent your flat to a student. Write the "house rules" and conditions in a friendly email, using at least eight conditional connectors (*siempre que, a no ser que, con tal de que, en caso de que, a condición de que…*).
- **B.** Write a formal email to a supplier negotiating a contract: make a counteroffer, set conditions and propose an agreement.
Include *como* + subjunctive (warning) or *siempre que* + indicative (habit) to show the double meaning.`,
    words: '220–250',
    model: `Hola, Daniel:

Me alegro mucho de que te quedes con la habitación a partir de septiembre. Como te dije, soy bastante flexible, pero hay algunas cosas que me gustaría dejar claras desde el principio.

Puedes invitar a amigos siempre que me avises antes y que no hagáis ruido después de las once, porque los vecinos son mayores. Puedes usar la cocina y el salón con total libertad, con tal de que lo dejes todo limpio. En caso de que rompas algo, no pasa nada: simplemente dímelo y lo arreglamos.

En cuanto al alquiler, la fianza es de un mes y te la devolveré al final, a no ser que haya algún desperfecto importante. Me tienes que pagar antes del día cinco de cada mes. Acepto que me pagues por transferencia, a condición de que pongas tu nombre en el concepto, porque si no, me lío.

Sobre las mascotas: entiendo que tienes un gato. Me parece bien, siempre y cuando no salga a la terraza, porque está la planta de mi abuela y la última vez un gato se la comió. Y una advertencia en broma: ¡como te comas mis yogures, te cobro el doble!

Por último, puedes irte cuando quieras, salvo que sea en pleno curso; en ese caso, te pediría que me avisaras con un mes de antelación.

Siempre que tengo un compañero nuevo, organizo una cena de bienvenida. ¿Te viene bien el primer viernes?

Un abrazo,
Sara`,
    checklist: ['Conditional connectors + subjunctive', '*a no ser que* without an extra *no*', '*siempre que* / *mientras* / *como*: mood changes the meaning', 'Polite but clear tone'],
    speaking: `Role-play two negotiations aloud (both roles): **1)** buying a second-hand car from a private seller, **2)** a teenager negotiating the rules for a party with their parents. Use at least five different conditional connectors and reach an agreement (*Trato hecho*).`
  }
});
