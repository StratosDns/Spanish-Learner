SP.unit({
  id: 'a2u11',
  title: 'El trabajo: Work and studies',
  time: '10–11 hours over one week',
  goals: [
    'Talk about jobs, workplaces, working conditions and studies',
    'Use **verbal periphrases**: *empezar a, acabar de, volver a, dejar de, seguir* + gerund, *llevar* + time + gerund',
    'Say how long you have been doing something (*desde hace, llevo… -ando*)',
    'Write a short CV entry and a cover email; handle a simple job interview'
  ],
  culture: {
    title: 'Working life in Spain',
    text: `- The standard working week in Spain is **40 hours**, and there is a political debate about reducing it to 37.5.
- Many employees receive **14 payments a year** (*14 pagas*): 12 monthly salaries plus two extra ones, in summer and at Christmas.
- Employees have at least **30 calendar days** of paid holiday (*vacaciones*), often taken in August, when many offices slow down.
- Youth unemployment (*el paro juvenil*) has historically been high, so many young Spaniards have emigrated or work in temporary jobs (*trabajos temporales*).
- *Funcionarios* (civil servants) have very stable jobs, and many people prepare for years for the public exams (*oposiciones*).`
  },
  vocab: `
# Jobs
el abogado / la abogada = lawyer
el arquitecto / la arquitecta = architect
el/la periodista = journalist
el ingeniero / la ingeniera = engineer
el informático / la informática = IT specialist
el/la contable = accountant
el profesor / la profesora = teacher
el cocinero / la cocinera = cook, chef
el camarero / la camarera = waiter / waitress
el dependiente / la dependienta = shop assistant
el peluquero / la peluquera = hairdresser
el fontanero / la fontanera = plumber
el electricista = electrician
el/la policía = police officer
el bombero / la bombera = firefighter
el funcionario / la funcionaria = civil servant
el/la recepcionista = receptionist
el empresario / la empresaria = businessman / businesswoman
el autónomo / la autónoma = self-employed person
el/la jefe/a = boss
el compañero de trabajo = colleague
el/la cliente = client, customer
# Work
el trabajo = job, work
el empleo = employment, job
el puesto de trabajo = position, post
la empresa = company
la oficina = office
la fábrica = factory
el sueldo / el salario = salary
el contrato = contract
el horario = timetable, working hours
la jornada completa = full-time
la media jornada = part-time
las horas extra = overtime
el paro = unemployment
estar en paro = to be unemployed
buscar trabajo = to look for a job
la oferta de trabajo = job offer, vacancy
el currículum = CV
la carta de presentación = cover letter
la entrevista = interview
la experiencia = experience
contratar = to hire
despedir (e>i) = to fire, to dismiss
dimitir = to resign
ganar dinero = to earn money
cobrar = to get paid; to charge
el ascenso = promotion
la reunión = meeting
estresante = stressful
creativo/a = creative
bien / mal pagado = well / badly paid
# Studies
la carrera = degree course
la licenciatura / el grado = degree
el máster = master's degree
la formación profesional = vocational training
las prácticas = internship, work placement
la beca = scholarship, grant
aprobar (o>ue) = to pass
suspender = to fail
licenciarse / graduarse = to graduate
`,
  grammar: [
    {
      title: 'Verbal periphrases (1): empezar a, acabar de, volver a, dejar de',
      explain: `
A **periphrasis** is a verb + (preposition) + infinitive/gerund that adds a nuance about **when** or **how** an action happens.

| Periphrasis | Meaning | Example |
|---|---|---|
| **empezar a** + inf. | to start …ing | *Empecé a trabajar a los 18.* |
| **ponerse a** + inf. | to start (suddenly) | *Se puso a llorar.* |
| **acabar de** + inf. | to have **just** done | *Acabo de terminar el informe.* |
| **volver a** + inf. | to do **again** | *Volví a suspender el examen.* |
| **dejar de** + inf. | to **stop** doing | *Dejé de fumar hace un año.* |
| **tener que** + inf. | to have to | *Tengo que trabajar el sábado.* |
| **ir a** + inf. | to be going to | *Voy a pedir un aumento.* |
| **estar a punto de** + inf. | to be **about** to | *Estoy a punto de salir.* |

>> Acabo de recibir una oferta de trabajo. | I've just received a job offer.
>> Mi jefe acaba de dimitir. | My boss has just resigned.
>> ¿Has vuelto a hablar con ellos? | Have you talked to them again?
>> No dejes de llamarme. (B1) / No dejo de pensar en ello. | I can't stop thinking about it.
!> *Acabar de* in the present = "have just": **Acabo de llegar** = I have just arrived (not ~~I finish arriving~~).
> Pronouns: before the conjugated verb or attached to the infinitive: *Lo acabo de ver = Acabo de verlo.*`,
      ex: [
        'f|Acabo {de} terminar la reunión.|',
        'f|Empecé {a} estudiar inglés en el colegio.|',
        'f|Mi padre dejó {de} fumar en 2015.|',
        'f|¡Has vuelto {a} llegar tarde!|',
        'f|El tren está a punto {de} salir.|',
        'f|Cuando vio la noticia, se puso {a} llorar.|',
        'f|Yo {acabo} de llegar a la oficina.|(acabar, present)',
        'f|Nosotros {empezamos} a trabajar aquí en marzo.|(empezar, past)',
        'm|"I have just eaten."|*Acabo de comer.|Termino de comer ya.|He acabado comer.',
        'm|"She stopped working."|*Dejó de trabajar.|Paró trabajar.|Dejó a trabajar.',
        'm|"I failed again."|*Volví a suspender.|Suspendí otra vez de nuevo volver.|Volví de suspender.',
        'm|"We are about to leave."|*Estamos a punto de salir.|Estamos a punto a salir.|Vamos a punto de salir.',
        't|I have just finished.|Acabo de terminar.',
        't|He started to work at sixteen.|Empezó a trabajar a los dieciséis años.|Empezó a trabajar a los 16 años.',
        't|I want to stop smoking.|Quiero dejar de fumar.',
        't|Read it again. (tú, the email)|Vuelve a leerlo.|Léelo otra vez.',
        'c|Acabo terminar el informe.|Acabo de terminar el informe.',
        'c|Dejé fumar el año pasado.|Dejé de fumar el año pasado.'
      ]
    },
    {
      title: 'Periphrases (2): seguir + gerund, llevar + time + gerund, desde hace',
      explain: `
## Seguir + gerund: to still be doing / to keep doing
>> Sigo trabajando en la misma empresa. | I'm still working at the same company.
>> ¿Sigues viviendo en Bilbao? | Are you still living in Bilbao?
>> Siguió hablando durante una hora. | He kept talking for an hour.
> Negative: **seguir sin** + infinitive: *Sigo sin encontrar trabajo.* = I still haven't found a job.

## Llevar + time + gerund: to have been doing … for (time)
>> Llevo tres años trabajando aquí. | I've been working here for three years.
>> ¿Cuánto tiempo llevas estudiando español? | How long have you been studying Spanish?
>> Llevamos media hora esperando. | We've been waiting for half an hour.
> Negative: **llevar** + time + **sin** + infinitive: *Llevo dos días sin dormir.* = I haven't slept for two days.

## Three ways to say the same thing
| | |
|---|---|
| **Llevo** dos años **viviendo** en Lima. | I've been living in Lima for two years. |
| **Vivo** en Lima **desde hace** dos años. | (present + desde hace) |
| **Hace** dos años **que vivo** en Lima. | (hace + time + que + present) |
!> Spanish uses the **present** here, not the perfect: *Vivo aquí desde hace dos años* (not ~~He vivido aquí desde hace…~~ for an ongoing situation).

## Desde vs desde hace
- **desde** + point in time: *Trabajo aquí **desde** 2020 / **desde** marzo.*
- **desde hace** + period: *Trabajo aquí **desde hace** cuatro años.*`,
      ex: [
        'f|{Llevo} cinco años trabajando de enfermera.|(llevar, yo)',
        'f|¿Cuánto tiempo {llevas} estudiando español?|(llevar, tú)',
        'f|Mi hermana {sigue} viviendo con mis padres.|(seguir)',
        'f|Llevamos una hora {esperando}.|(esperar)',
        'f|Sigo {sin} encontrar piso.|',
        'f|Trabajo aquí {desde} 2019.|',
        'f|Trabajo aquí desde {hace} tres años.|',
        'f|{Hace} dos meses que estudio alemán.|',
        'f|Llevo dos noches sin {dormir}.|(dormir)',
        'm|"I\'ve been living here for a year."|*Llevo un año viviendo aquí.|He vivido aquí desde un año.|Vivo aquí por un año desde.',
        'm|"Are you still working at the bank?"|*¿Sigues trabajando en el banco?|¿Todavía trabajas el banco seguir?|¿Sigues a trabajar en el banco?',
        'm|"since Monday"|*desde el lunes|desde hace el lunes|hace el lunes',
        'm|"for two weeks" (ongoing)|*desde hace dos semanas|desde dos semanas|hace dos semanas desde',
        't|I have been studying Spanish for six months.|Llevo seis meses estudiando español.|Estudio español desde hace seis meses.|Hace seis meses que estudio español.',
        't|She is still looking for work.|Sigue buscando trabajo.|Ella sigue buscando trabajo.',
        't|I haven\'t eaten for ten hours.|Llevo diez horas sin comer.',
        'c|Trabajo aquí desde hace 2018.|Trabajo aquí desde 2018.',
        'c|Llevo tres años trabajar aquí.|Llevo tres años trabajando aquí.'
      ]
    },
    {
      title: 'Job interviews and formal emails',
      explain: `
## Typical interview questions (usted)
>> Hábleme un poco de usted. | Tell me a little about yourself.
>> ¿Qué experiencia tiene en este sector? | What experience do you have in this sector?
>> ¿Por qué quiere trabajar con nosotros? | Why do you want to work with us?
>> ¿Cuáles son sus puntos fuertes y débiles? | What are your strengths and weaknesses?
>> ¿Cuándo podría empezar? | When could you start?

## Answering
>> Llevo cuatro años trabajando como diseñadora gráfica. | I've been working as a graphic designer for four years.
>> Acabo de terminar un máster en marketing. | I've just finished a master's in marketing.
>> Soy una persona organizada, responsable y me gusta trabajar en equipo. | I'm an organised, responsible person and I like teamwork.
>> Hablo inglés con fluidez y tengo un nivel intermedio de español. | I speak English fluently and have an intermediate level of Spanish.
>> Podría empezar el mes que viene. | I could start next month.

## A formal email
| Part | Spanish |
|---|---|
| Greeting | *Estimado/a señor/a:* / *Estimada Sra. Gómez:* (colon!) |
| Purpose | *Me pongo en contacto con ustedes para…* / *Le escribo en relación con la oferta de…* |
| Body | *Me interesa mucho este puesto porque… / Adjunto mi currículum.* |
| Closing | *Quedo a su disposición para… / Un cordial saludo / Atentamente,* |
> Spanish formal letters use a **colon** after the greeting, not a comma: *Estimada Sra. Ruiz:*`,
      ex: [
        'm|Formal email greeting:|*Estimada Sra. López:|Hola Sra. López,|Querida López,',
        'm|Formal email closing:|*Un cordial saludo.|¡Besos!|Hasta luego, guapa.',
        'm|"I am attaching my CV."|*Adjunto mi currículum.|Pego mi currículum.|Te mando mi CV, tío.',
        'm|Interviewer (usted): "Tell me about yourself."|*Hábleme un poco de usted.|Háblame de ti, tío.|Habla de usted me.',
        'm|"I like working in a team."|*Me gusta trabajar en equipo.|Me gusto trabajar en equipo.|Me gusta trabajo de equipo.',
        'f|Le {escribo} en relación con la oferta de trabajo.|(escribir, yo)',
        'f|Me pongo en {contacto} con ustedes para solicitar el puesto.|(I am contacting you)',
        'f|Quedo a su {disposición} para una entrevista.|(I\'m available)',
        'f|Llevo tres años {trabajando} en marketing.|(working)',
        'f|Podría {empezar} en septiembre.|(start)',
        't|I speak English fluently.|Hablo inglés con fluidez.|Hablo inglés con soltura.',
        't|I have just finished my degree.|Acabo de terminar la carrera.|Acabo de terminar mi carrera.|Acabo de terminar mis estudios.',
        't|When could you start? (usted)|¿Cuándo podría empezar?',
        'o|Me interesa mucho este puesto porque me encanta el diseño.|I am very interested in this position because I love design.'
      ]
    }
  ],
  reading: {
    title: 'Nuevas formas de trabajar',
    intro: 'A magazine presents three people who changed their working lives.',
    text: `JULIA, 38 años, ex abogada, ahora panadera: "Trabajé doce años en un despacho de abogados en Madrid. Ganaba mucho dinero, pero llevaba años sin ver a mis amigos y siempre estaba estresada. Un día, en una reunión, me puse a llorar sin motivo. Esa noche decidí dejar de trabajar como abogada. Hice un curso de panadería y hace dos años abrí mi propia panadería en un pueblo de Segovia. Gano la mitad que antes, pero vuelvo a disfrutar de la vida."

DAVID, 29 años, programador nómada digital: "Llevo tres años trabajando en remoto para una empresa de Berlín. Cada pocos meses cambio de país: he vivido en México, en Colombia y ahora estoy en Lisboa. Solo necesito mi portátil y una buena conexión a internet. Lo malo es que a veces me siento solo y es difícil separar la vida y el trabajo. Sigo pensando que es la mejor opción para mí, pero quizás algún día volveré a vivir en un solo lugar."

CARMEN, 61 años, jubilada y estudiante: "Me jubilé el año pasado después de cuarenta años como funcionaria. Todo el mundo me preguntaba: '¿Y ahora qué vas a hacer?'. Pues acabo de empezar la carrera de Historia del Arte en la universidad. Mis compañeros tienen veinte años y al principio me miraban con sorpresa, pero ahora estudiamos juntos. Nunca es tarde para aprender."`,
    gloss: `
ex = former
el despacho de abogados = law firm
sin motivo = for no reason
la panadería = bakery
propio/a = own
la mitad = half
disfrutar de = to enjoy
el nómada digital = digital nomad
en remoto = remotely
cada pocos meses = every few months
la conexión = connection
sentirse solo = to feel lonely
jubilado/a = retired
la sorpresa = surprise`,
    q: [
      'm|What was Julia\'s previous job?|*lawyer|baker|civil servant',
      'm|Why did she change jobs?|*she was always stressed and never saw her friends|she was fired|she earned too little',
      'm|What happened in a meeting?|*she started crying for no reason|she resigned|she fell asleep',
      'm|How does her salary compare now?|*she earns half as much|she earns more|the same',
      'm|How long has David been working remotely?|*three years|two years|one year',
      'm|Where does David\'s company have its office?|*Berlin|Lisbon|Mexico',
      'm|What is the downside for David?|*he sometimes feels lonely and it\'s hard to separate work and life|bad internet|low salary',
      'm|What did Carmen do for forty years?|*she was a civil servant|she was a teacher|she was an art historian',
      'm|What has Carmen just started?|*a degree in Art History|a business|a cooking course',
      'tf|Los compañeros de Carmen todavía la miran con sorpresa.|F'
    ]
  },
  listening: {
    title: 'La entrevista de trabajo',
    intro: 'Sofía has a job interview for a position as a receptionist in a hotel in Málaga.',
    script: `Entrevistador: Buenos días, Sofía. Siéntese, por favor. Hábleme un poco de usted. | Good morning, Sofía. Sit down, please. Tell me a little about yourself.
Sofía: Buenos días. Tengo veintiséis años y soy de Granada. Estudié Turismo en la Universidad de Granada y acabo de terminar un máster en gestión hotelera. | Good morning. I'm twenty-six and I'm from Granada. I studied Tourism at the University of Granada and I've just finished a master's in hotel management.
Entrevistador: ¿Tiene experiencia en hoteles? | Do you have experience in hotels?
Sofía: Sí. Hice las prácticas en un hotel de Sevilla y después trabajé dos veranos como recepcionista en Marbella. | Yes. I did my internship in a hotel in Seville and then I worked two summers as a receptionist in Marbella.
Entrevistador: ¿Y ahora? ¿Está trabajando? | And now? Are you working?
Sofía: Ahora llevo seis meses trabajando a media jornada en una agencia de viajes, pero busco un trabajo a jornada completa en un hotel. | Now I've been working part-time in a travel agency for six months, but I'm looking for a full-time job in a hotel.
Entrevistador: ¿Qué idiomas habla? | What languages do you speak?
Sofía: Hablo inglés con fluidez, francés bastante bien y estoy estudiando alemán desde hace un año. | I speak English fluently, French quite well and I've been studying German for a year.
Entrevistador: Muy bien, tenemos muchos clientes alemanes. ¿Cuáles son sus puntos fuertes? | Very good, we have many German clients. What are your strengths?
Sofía: Soy muy organizada, tengo paciencia y me encanta trabajar con gente. | I'm very organised, I'm patient and I love working with people.
Entrevistador: ¿Y un punto débil? | And a weakness?
Sofía: A veces soy demasiado perfeccionista. Pero estoy aprendiendo a delegar. | Sometimes I'm too much of a perfectionist. But I'm learning to delegate.
Entrevistador: El horario es por turnos, también de noche y los fines de semana. ¿Le parece bien? | The schedule is in shifts, including nights and weekends. Is that all right with you?
Sofía: Sí, no hay problema. | Yes, no problem.
Entrevistador: Perfecto. ¿Cuándo podría empezar? | Perfect. When could you start?
Sofía: Tendría que avisar a la agencia con quince días, así que podría empezar el uno de junio. | I'd have to give the agency fifteen days' notice, so I could start on the first of June.`,
    q: [
      'm|What did Sofía study?|*Tourism|Languages|Business',
      'm|What has she just finished?|*a master\'s in hotel management|her degree|an internship',
      'm|Where did she do her internship?|*in a hotel in Seville|in Marbella|in Málaga',
      'm|What is her current job?|*part-time at a travel agency|full-time receptionist|nothing',
      'm|How long has she been studying German?|*a year|six months|two years',
      'm|Why is German useful for this job?|*the hotel has many German clients|the owner is German|it\'s compulsory',
      'm|What weakness does she mention?|*she is too much of a perfectionist|she is impatient|she is disorganised',
      'm|What is the schedule like?|*shifts, including nights and weekends|mornings only|Monday to Friday',
      'm|When could she start?|*1 June|immediately|in a month and a half',
      'tf|Sofía tiene que avisar a la agencia con quince días.|T'
    ]
  },
  production: {
    writing: `Write a formal email applying for a job you would like (**110–130 words**). Include:
- correct formal greeting and closing
- the position and where you saw it
- your studies and experience, using at least **four periphrases** (*llevo… -ando, acabo de, empecé a, sigo…, desde hace*)
- your qualities and languages, why you want the job, and when you could start`,
    words: '110–130',
    model: `Estimada Sra. Torres:

Le escribo en relación con la oferta de profesor de inglés publicada en su página web. Soy británico, tengo treinta y dos años y acabo de mudarme a Valencia. Empecé a dar clases en 2016 y llevo ocho años enseñando inglés a niños y adultos, primero en Londres y después en Bogotá. Desde hace dos años preparo también a estudiantes para exámenes oficiales. Hablo español con bastante fluidez y sigo estudiándolo en una academia. Soy una persona paciente, creativa y muy organizada. Me interesa mucho su escuela por sus métodos modernos. Podría empezar en septiembre. Adjunto mi currículum y quedo a su disposición para una entrevista.

Un cordial saludo,
James Taylor`,
    checklist: ['Colon after *Estimado/a…:*', 'Periphrases: *acabo de, llevo… -ando, empecé a, sigo* + gerund', '*desde* + date vs *desde hace* + period', '*usted* forms throughout'],
    speaking: `Answer the five classic interview questions aloud, as if you were in a real interview (1 minute each). Then describe your current or ideal job: what you do, how long you have been doing it, what you like and don't like, and what you would change.`
  }
});
