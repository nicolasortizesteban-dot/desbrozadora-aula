document.addEventListener('DOMContentLoaded', () => {
  // --- DATABASE: STUDENTS & INDIVIDUAL QUESTIONS ---
  const studentsList = [
    "Angel", "Paco", "Toni", "Pepe", "Constantine", 
    "Gladys", "Margarita", "Maria Elena", "Stephanie", "Encarna"
  ];

  const quizDatabase = {
    "Angel": [
      {
        type: "choice",
        text: "Tu desbrozadora tiene un motor de 2 tiempos. ¿Qué mezcla de gasolina y aceite debes preparar habitualmente?",
        instruction: "Selecciona la proporción correcta:",
        options: [
          "A) Gasolina pura sin aditivos (el aceite va aparte en el cárter).",
          "B) Gasolina con un 2% a 2.5% de aceite especial para motores de 2 tiempos (proporción 50:1).",
          "C) Mezcla al 10% con aceite común de motor de automóvil (4 tiempos).",
          "D) Combustible diésel con aditivo limpiador."
        ],
        answer: 1,
        hint: "Los motores de 2 tiempos no tienen cárter de aceite independiente; el aceite lubricante debe ir premezclado con la gasolina en una proporción del 2% al 2.5%."
      },
      {
        type: "click",
        text: "¿Dónde se almacena la mezcla de combustible lista para alimentar el carburador de la desbrozadora?",
        instruction: "Haz clic sobre el depósito correspondiente en el plano interactivo:",
        answer: "part-deposito",
        hint: "¡Correcto! Es el Depósito de Combustible, situado en la base del motor para facilitar la alimentación y mantener el centro de gravedad bajo."
      },
      {
        type: "choice",
        text: "¿Qué problema mecánico grave se puede producir si usas una gasolina de mezcla que lleva almacenada más de 3 meses?",
        instruction: "Selecciona el efecto de la gasolina caducada:",
        options: [
          "A) La gasolina gana octanaje y puede perforar el pistón.",
          "B) El aceite se separa de la gasolina, perdiendo lubricidad, lo que puede obstruir los chiclés del carburador o provocar el gripado del cilindro.",
          "C) No pasa nada, los combustibles agrícolas no tienen caducidad.",
          "D) El motor expulsa menos humo, mejorando la ecología."
        ],
        answer: 1,
        hint: "La gasolina con aceite se degrada rápidamente. Tras unos meses, el combustible pierde sus propiedades y el aceite se precipita, impidiendo una correcta lubricación e iniciando barnices obstructores."
      }
    ],
    "Paco": [
      {
        type: "choice",
        text: "El motor de la desbrozadora arranca y acelera perfectamente al pulsar el gatillo, pero el cabezal de hilo no se mueve en absoluto. ¿Dónde está probablemente la avería?",
        instruction: "Selecciona el diagnóstico correcto:",
        options: [
          "A) La bujía tiene los electrodos demasiado juntos.",
          "B) El eje de transmisión o el embrague centrífugo están dañados, desgastados o rotos.",
          "C) El filtro del combustible está obstruido.",
          "D) El motor ha perdido compresión."
        ],
        answer: 1,
        hint: "Si el motor acelera pero no transmite el giro al cabezal, significa que la conexión mecánica (transmisión) o el acoplamiento (embrague) se han roto o están desgastados."
      },
      {
        type: "click",
        text: "Identifica la pieza cilíndrica de metal que aloja el eje interno que lleva el giro del motor hacia las cuchillas de corte.",
        instruction: "Haz clic sobre el tubo de transmisión en la ilustración:",
        answer: "part-transmision",
        hint: "¡Perfecto! Es el Tubo de Transmisión (Cardan). En su interior corre una varilla estriada de acero que acopla el motor con el engranaje del cabezal."
      },
      {
        type: "choice",
        text: "¿Con qué frecuencia y de qué manera se debe realizar el mantenimiento del engranaje cónico (el codo final de la transmisión)?",
        instruction: "Selecciona la pauta de mantenimiento correcta:",
        options: [
          "A) Nunca se engrasa; viene sellado herméticamente de fábrica.",
          "B) Cada 10-20 horas de trabajo, quitando el tornillo lateral y aplicando grasa especial de litio para engranajes.",
          "C) Después de cada arranque, echando unas gotas de aceite de oliva.",
          "D) Solamente cuando el cabezal empiece a calentarse y a soltar chispas."
        ],
        answer: 1,
        hint: "El engranaje cónico sufre mucha fricción. Es fundamental reponer su grasa de litio cada 10 o 20 horas de uso para evitar el desgaste y gripado de los dientes del piñón."
      }
    ],
    "Toni": [
      {
        type: "choice",
        text: "El motor de la desbrozadora arranca bien al ralentí, pero cuando aceleras a fondo para cortar hierba alta, el motor hace un ahogo ('boooo') y se apaga. ¿Cuál es el primer paso de mantenimiento?",
        instruction: "Selecciona la acción inicial recomendada:",
        options: [
          "A) Cambiar el protector de plástico exterior.",
          "B) Comprobar y limpiar o sustituir el filtro de aire que puede estar taponado por polvo y restos de hierba.",
          "C) Desmontar la transmisión por completo.",
          "D) Echar gasolina de 98 octanos pura."
        ],
        answer: 1,
        hint: "Un filtro de aire obstruido impide el paso de aire al carburador. Al acelerar entra más gasolina pero no hay suficiente oxígeno, provocando que el motor se ahogue."
      },
      {
        type: "click",
        text: "¿Dónde se encuentra la caja o compartimento que contiene el filtro de aire del motor?",
        instruction: "Haz clic sobre la caja del filtro de aire en el dibujo:",
        answer: "part-filtro",
        hint: "¡Exacto! Esa es la caja del Filtro de Aire. Protege la admisión del carburador evitando que entre el polvo en suspensión generado al cortar."
      },
      {
        type: "choice",
        text: "Para limpiar correctamente un filtro de aire fabricado en espuma (esponja) en un motor de 2 tiempos, ¿qué procedimiento debes seguir?",
        instruction: "Selecciona el método correcto de limpieza:",
        options: [
          "A) Cepillarlo fuertemente con un cepillo de alambre metálico.",
          "B) Lavarlo con agua templada y jabón, dejarlo secar por completo y humedecerlo ligeramente con unas gotas de aceite de motor (escurriendo el exceso).",
          "C) Sumergirlo en gasolina pura y montarlo mojado inmediatamente.",
          "D) Quemar las impurezas superficiales con un mechero."
        ],
        answer: 1,
        hint: "El filtro de espuma se lava con agua y jabón neutro. El aceite ligero que se le añade actúa como imán atrapando las partículas más finas de polvo."
      }
    ],
    "Pepe": [
      {
        type: "choice",
        text: "Estás intentando arrancar la desbrozadora. Tiras de la cuerda varias veces pero el motor no da señales de encendido. Sospechas que la bujía no genera corriente. ¿Qué debes revisar en ella?",
        instruction: "Selecciona los controles clave de la bujía:",
        options: [
          "A) Que la bujía sea de color rojo para que de más energía.",
          "B) Que no tenga carbonilla incrustada, que el electrodo no esté mojado en gasolina y que la distancia entre electrodos sea la adecuada.",
          "C) Que la rosca esté desgastada para que rosque más suave.",
          "D) Solo comprobar que esté bien apretada con la mano."
        ],
        answer: 1,
        hint: "Una bujía defectuosa o engrasada (común en motores de 2 tiempos si hay exceso de aceite en la mezcla) impedirá la chispa necesaria para encender el motor."
      },
      {
        type: "click",
        text: "Localiza la pieza de encendido que va roscada en la culata del cilindro y que recibe el cable de alta tensión.",
        instruction: "Haz clic en la bujía en el gráfico interactivo:",
        answer: "part-bujia",
        hint: "¡Correcto! Es la Bujía de Encendido. Genera la chispa eléctrica de varios miles de voltios que inicia la deflagración de la mezcla dentro del cilindro."
      },
      {
        type: "choice",
        text: "¿Cuál es la distancia de separación recomendada habitualmente entre el electrodo central y la patilla de masa en la bujía de una desbrozadora?",
        instruction: "Selecciona el valor métrico óptimo:",
        options: [
          "A) Entre 1.5 y 2.0 milímetros (grosor de una moneda de dos euros).",
          "B) Entre 0.6 y 0.7 milímetros (aproximadamente el grosor de una tarjeta de crédito).",
          "C) Cero milímetros (los electrodos deben tocarse firmemente).",
          "D) Alrededor de 5 milímetros."
        ],
        answer: 1,
        hint: "Una distancia de entre 0.6 mm y 0.7 mm es el estándar. Si es menor, la chispa será muy débil; si es mayor, la bobina no tendrá suficiente fuerza para saltar el espacio de aire."
      }
    ],
    "Constantine": [
      {
        type: "choice",
        text: "Durante el trabajo, notas que la desbrozadora vibra de manera excesiva y violenta, provocando un hormigueo muy incómodo en las manos. ¿A qué se debe esto habitualmente?",
        instruction: "Selecciona la causa del desequilibrio mecánico:",
        options: [
          "A) El motor está a punto de quedarse sin combustible.",
          "B) El cabezal de corte está desequilibrado debido a hilos de diferente longitud, un disco roto, agrietado o desgastado de forma asimétrica.",
          "C) La bujía tiene demasiada potencia eléctrica.",
          "D) Has puesto la palanca del estárter en posición intermedia."
        ],
        answer: 1,
        hint: "La rotación del cabezal supera las 8.000 RPM. Cualquier pequeña diferencia de peso (hilo desparejo o disco mellado) crea fuerzas centrífugas asimétricas que provocan fuertes vibraciones."
      },
      {
        type: "click",
        text: "Identifica el extremo de la desbrozadora donde se montan los elementos de corte rotatorios.",
        instruction: "Haz clic sobre el cabezal de corte en el gráfico:",
        answer: "part-cabezal",
        hint: "¡Muy bien! Ese es el Cabezal de Corte. Alberga la bobina del hilo de nailon o los discos metálicos de desbroce."
      },
      {
        type: "choice",
        text: "Cuando decides cambiar el cabezal de hilo por un disco metálico de 3 puntas para cortar maleza leñosa y arbustos, ¿cuál es la precaución de uso más importante?",
        instruction: "Selecciona la norma de seguridad al usar discos metálicos:",
        options: [
          "A) Utilizar la máquina sin el protector de plástico para ver mejor el suelo.",
          "B) Evitar golpear piedras, vallas metálicas o raíces gruesas para evitar el efecto de rebote violento (kickback) o roturas peligrosas del disco.",
          "C) Mantener el motor a bajas revoluciones en todo momento.",
          "D) Afilar los filos del disco con una radial hasta que queden como cuchillas de afeitar."
        ],
        answer: 1,
        hint: "El impacto de un disco metálico girando a alta velocidad contra un objeto sólido genera un violento rebote incontrolable (kickback) que puede golpear al operador o dañar la transmisión."
      }
    ],
    "Gladys": [
      {
        type: "choice",
        text: "Los motores de dos tiempos pequeños están refrigerados por aire. ¿Qué elemento estético e industrial del motor debemos mantener siempre limpio de polvo y restos para evitar el sobrecalentamiento?",
        instruction: "Selecciona el componente de disipación térmica:",
        options: [
          "A) Las aletas metálicas de refrigeración del cilindro y las rejillas de la carcasa del arrancador.",
          "B) El tubo de escape y silenciador (deben estar pulidos).",
          "C) El depósito de gasolina para que no se caliente la mezcla.",
          "D) Las pegatinas con la marca del fabricante."
        ],
        answer: 0,
        hint: "Las aletas metálicas del bloque de cilindros aumentan la superficie de contacto con el aire. Si están cubiertas de serrín, barro o grasa, el calor no se disipará y el motor se recalentará rápido."
      },
      {
        type: "click",
        text: "¿Dónde se sitúa el motor de dos tiempos (bloque del motor y cilindro) en nuestra desbrozadora?",
        instruction: "Haz clic sobre el motor en la ilustración:",
        answer: "part-motor",
        hint: "¡Correcto! Es el Motor de 2 Tiempos. Es un motor monocilíndrico ligero capaz de girar a altas revoluciones en cualquier ángulo sin problemas de lubricación."
      },
      {
        type: "choice",
        text: "Dentro del depósito de combustible hay un pequeño filtro al final del tubo flexible de aspiración de combustible. ¿Cuál es su función y mantenimiento?",
        instruction: "Selecciona la respuesta correcta:",
        options: [
          "A) Enfriar la mezcla antes de entrar al motor.",
          "B) Retener impurezas del combustible antes de que entren al carburador. Se debe sustituir anualmente o cuando esté obstruido.",
          "C) Mezclar químicamente el aceite con la gasolina.",
          "D) Regular el ralentí del motor directamente."
        ],
        answer: 1,
        hint: "El filtro de combustible (o cazoleta de aspiración) evita que partículas de suciedad pasen al carburador y taponen los diminutos conductos internos (chiclés), impidiendo el paso del combustible."
      }
    ],
    "Margarita": [
      {
        type: "choice",
        text: "Al trabajar con la desbrozadora, el cabezal gira a gran velocidad y despide con fuerza piedras, tierra, espinas y restos de madera. ¿Qué pieza de la máquina desvía estos proyectiles lejos del operador?",
        instruction: "Selecciona el dispositivo protector obligatorio:",
        options: [
          "A) El manillar central.",
          "B) El protector de seguridad (deflector plástico o metálico).",
          "C) El arnés de sujeción.",
          "D) La bujía protectora."
        ],
        answer: 1,
        hint: "El deflector o protector es una pieza de seguridad fundamental. Trabajar sin él expone las piernas y cara a impactos severos de objetos proyectados por el giro."
      },
      {
        type: "click",
        text: "Identifica el deflector arqueado que cubre parcialmente la parte trasera del cabezal de corte.",
        instruction: "Haz clic sobre el protector de seguridad:",
        answer: "part-protector",
        hint: "¡Exacto! Ese es el Protector de Seguridad. Debe estar colocado firmemente y no estar agrietado ni roto."
      },
      {
        type: "choice",
        text: "Tu desbrozadora tiene un cabezal de hilo semiautomático (de golpe / Tap&Go). ¿Cuál es la forma correcta de extraer más hilo mientras trabajas?",
        instruction: "Selecciona el método correcto de alimentación de hilo:",
        options: [
          "A) Apagar el motor, coger unos alicates y tirar con fuerza de las puntas.",
          "B) Con el motor acelerado a velocidad media-alta, golpear suavemente el botón inferior del cabezal contra el suelo para liberar hilo automáticamente.",
          "C) Echar agua fría al cabezal para que el nailon se estire por temperatura.",
          "D) Desmontar la tapa del cabezal y volver a enrollar el hilo más largo."
        ],
        answer: 1,
        hint: "El cabezal Tap&Go posee un embrague interno con muelle. Al golpear la base contra el suelo girando a gran velocidad, se libera el pestillo del carrete dejando salir unos centímetros de hilo."
      }
    ],
    "Maria Elena": [
      {
        type: "choice",
        text: "Para trabajar con la desbrozadora durante horas de forma ergonómica y segura, evitando lesiones en los brazos, hombros y lumbares, ¿qué accesorio debemos regular correctamente a nuestro cuerpo?",
        instruction: "Selecciona el elemento de soporte:",
        options: [
          "A) El tirador de arranque.",
          "B) El arnés de sujeción (bandolera o de doble apoyo).",
          "C) La palanca del estrangulador del carburador.",
          "D) La bujía del cilindro."
        ],
        answer: 1,
        hint: "El arnés distribuye el peso de la desbrozadora entre los hombros, la espalda y la cadera, permitiendo balancear la máquina de manera cómoda sin realizar esfuerzos perjudiciales con la columna."
      },
      {
        type: "click",
        text: "Localiza la pieza donde el operador sujeta las manos para guiar el movimiento de vaivén del corte.",
        instruction: "Haz clic sobre el manillar en el dibujo:",
        answer: "part-manillar",
        hint: "¡Muy bien! Es el Manillar de Control. Alberga la empuñadura izquierda y la empuñadura derecha con los mandos de aceleración y parada."
      },
      {
        type: "choice",
        text: "Quieres arrancar la desbrozadora en frío por la mañana. ¿En qué posición debe colocarse la palanca del estrangulador (estárter o Choke) del carburador?",
        instruction: "Selecciona la posición de arranque en frío:",
        options: [
          "A) Totalmente abierta (posición RUN / marcha normal).",
          "B) Totalmente cerrada (posición START / estrangulador activo) para enriquecer la mezcla de aire y gasolina.",
          "C) Sin importar la posición, arrancará igual.",
          "D) Desconectada y quitada del carburador."
        ],
        answer: 1,
        hint: "En frío, la gasolina tiende a condensarse en las paredes del cilindro frío. Al cerrar el estrangulador (estárter), limitamos el aire facilitando que entre más gasolina para lograr el primer encendido."
      }
    ],
    "Stephanie": [
      {
        type: "choice",
        text: "Arrancas la desbrozadora y el motor se queda encendido al ralentí (sin pulsar el acelerador). Sin embargo, notas que el cabezal de hilo gira constantemente. ¿Qué peligro representa y qué pieza está fallando?",
        instruction: "Selecciona la causa mecánica del giro en ralentí:",
        options: [
          "A) No hay peligro. Falla la bujía que genera demasiada chispa eléctrica.",
          "B) Es sumamente peligroso porque el cabezal puede causar cortes involuntarios. El ralentí está demasiado alto o los muelles del embrague centrífugo están estirados o rotos.",
          "C) El depósito de mezcla tiene demasiada presión de aire.",
          "D) La transmisión se ha soltado del codo cónico."
        ],
        answer: 1,
        hint: "El embrague centrífugo acopla la transmisión por encima de ciertas RPM. Si al ralentí el cabezal gira, o bien el motor está muy acelerado o los muelles del embrague están rotos, dejando las zapatas expandidas."
      },
      {
        type: "click",
        text: "Señala la zona del motor de 2 tiempos donde se aloja el embrague centrífugo que conecta la transmisión.",
        instruction: "Haz clic sobre el motor de 2 tiempos:",
        answer: "part-motor",
        hint: "¡Correcto! El embrague centrífugo va acoplado en el eje de salida del motor (dentro de la carcasa de conexión con la transmisión)."
      },
      {
        type: "choice",
        text: "¿Qué tornillo del carburador se debe ajustar para regular las revoluciones del motor al ralentí, evitando que el motor se apague pero sin que llegue a girar el cabezal de corte?",
        instruction: "Selecciona el tornillo de regulación correcto:",
        options: [
          "A) El tornillo H (High / alta velocidad).",
          "B) El tornillo L (Low / baja velocidad).",
          "C) El tornillo T (o LA en algunas marcas) que regula el tope del acelerador en reposo.",
          "D) El tornillo del paso de aire de la mezcla de aceite."
        ],
        answer: 2,
        hint: "El tornillo T (ralentí) abre o cierra físicamente la mariposa del acelerador en reposo. Se debe girar hasta que el motor suene estable sin llegar a activar el giro del embrague."
      }
    ],
    "Encarna": [
      {
        type: "choice",
        text: "El motor funciona y acelera, pero el cabezal de corte emite un crujido metálico muy fuerte y las cuchillas no giran al acelerar. Sospechas del codo metálico final (engranaje cónico). ¿Qué ha fallado?",
        instruction: "Selecciona el fallo del cabezal de engranaje:",
        options: [
          "A) La bujía de encendido se ha soltado.",
          "B) El engranaje cónico se ha gripado y roto debido a la falta total de grasa de litio para engranajes.",
          "C) El depósito de gasolina tiene una fisura.",
          "D) El filtro de aire está demasiado húmedo."
        ],
        answer: 1,
        hint: "El engranaje cónico final realiza la transmisión de fuerza a 90 grados y sufre altas temperaturas. Sin lubricación con grasa adecuada, los piñones se desgastan y terminan soldándose o destruyéndose."
      },
      {
        type: "click",
        text: "Identifica la zona donde se ubica el engranaje cónico de reenvío que requiere engrase periódico.",
        instruction: "Haz clic sobre el cabezal de corte/engranaje:",
        answer: "part-cabezal",
        hint: "¡Perfecto! Justo encima del cabezal de corte se encuentra el engranaje cónico. Posee un tornillo hexagonal en el lateral para inyectarle la grasa."
      },
      {
        type: "choice",
        text: "Vas a guardar la desbrozadora durante todo el invierno (almacenamiento prolongado de más de un mes). ¿Cuál es la mejor práctica para conservar el sistema de combustible?",
        instruction: "Selecciona el método de almacenamiento correcto:",
        options: [
          "A) Dejar el depósito de combustible lleno a rebosar para que no entre humedad.",
          "B) Vaciar el depósito de combustible por completo y arrancar la máquina hasta que el carburador se apague por falta de gasolina (consumiendo el resto de las membranas).",
          "C) Quitar la bujía y llenar el cilindro de agua limpia.",
          "D) Desmontar la manguera del combustible y dejarla colgando."
        ],
        answer: 1,
        hint: "La gasolina de 2 tiempos con aceite se degrada en 30 días, obstruyendo las membranas y chiclés del carburador. Vaciar el depósito y secar el carburador evita averías costosas al volver a usarla en primavera."
      }
    ]
  };

  // --- STATE SYSTEM ---
  let activeStudent = null;
  let currentQuestionIdx = 0;
  let selectedOptionIdx = null;
  let selectedPartId = null;
  let scoreHistory = []; // stores whether each question was correct (true/false)

  // Load database of student grades from localStorage or initialize empty
  let studentGrades = JSON.parse(localStorage.getItem('desbrozadoraGrades')) || {};

  // --- ELEMENTS ---
  const profileScreen = document.getElementById('profileScreen');
  const quizScreen = document.getElementById('quizScreen');
  const resultsScreen = document.getElementById('resultsScreen');
  const dashboardScreen = document.getElementById('dashboardScreen');

  const profilesGrid = document.getElementById('profilesGrid');
  const teacherDashboardBtn = document.getElementById('teacherDashboardBtn');
  const backToProfilesBtn = document.getElementById('backToProfilesBtn');
  const backFromDashboardBtn = document.getElementById('backFromDashboardBtn');

  // Quiz portal components
  const activeStudentName = document.getElementById('activeStudentName');
  const currentQuestionNum = document.getElementById('currentQuestionNum');
  const questionText = document.getElementById('questionText');
  const questionInstruction = document.getElementById('questionInstruction');
  const optionsContainer = document.getElementById('optionsContainer');
  const progressBarFill = document.getElementById('progressBarFill');

  const feedbackAlert = document.getElementById('feedbackAlert');
  const feedbackIcon = document.getElementById('feedbackIcon');
  const feedbackText = document.getElementById('feedbackText');

  const submitBtn = document.getElementById('submitBtn');
  const nextBtn = document.getElementById('nextBtn');

  // SVG interactives
  const desbrozadoraSvg = document.getElementById('desbrozadoraSvg');
  const partBadge = document.getElementById('partBadge');
  const interactiveParts = document.querySelectorAll('.interactive-part');

  // Results screen components
  const gradeBadge = document.getElementById('gradeBadge');
  const studentEndTitle = document.getElementById('studentEndTitle');
  const finalScoreVal = document.getElementById('finalScoreVal');
  const summaryList = document.getElementById('summaryList');
  const endPortalBtn = document.getElementById('endPortalBtn');

  // Dashboard components
  const totalEvaluated = document.getElementById('totalEvaluated');
  const classAverage = document.getElementById('classAverage');
  const highestScore = document.getElementById('highestScore');
  const gradesTableBody = document.getElementById('gradesTableBody');
  const resetAllBtn = document.getElementById('resetAllBtn');

  // --- INITIALIZATION ---
  renderProfiles();

  // --- EVENTS ---
  teacherDashboardBtn.addEventListener('click', () => {
    showScreen('dashboardScreen');
    renderDashboard();
  });

  backToProfilesBtn.addEventListener('click', () => {
    showScreen('profileScreen');
    renderProfiles();
  });

  backFromDashboardBtn.addEventListener('click', () => {
    showScreen('profileScreen');
    renderProfiles();
  });

  endPortalBtn.addEventListener('click', () => {
    showScreen('profileScreen');
    renderProfiles();
  });

  resetAllBtn.addEventListener('click', () => {
    if (confirm("¿Estás seguro de que quieres borrar el progreso e historial de notas de todos los alumnos?")) {
      studentGrades = {};
      localStorage.removeItem('desbrozadoraGrades');
      renderDashboard();
      renderProfiles();
    }
  });

  submitBtn.addEventListener('click', submitAnswer);
  nextBtn.addEventListener('click', nextQuestion);

  // Set up SVG hover listeners
  interactiveParts.forEach(part => {
    part.addEventListener('mouseenter', () => {
      const partName = part.getAttribute('data-name');
      partBadge.textContent = partName;
    });

    part.addEventListener('mouseleave', () => {
      partBadge.textContent = "Pasa el ratón sobre las piezas";
    });

    part.addEventListener('click', () => {
      const currentQuestion = getActiveQuestion();
      if (!currentQuestion || currentQuestion.type !== 'click') return;
      if (submitBtn.disabled && nextBtn.style.display !== 'none') return; // quiz locked

      // Remove selected class from all parts
      interactiveParts.forEach(p => p.classList.remove('selected'));
      
      // Select current part
      part.classList.add('selected');
      selectedPartId = part.getAttribute('id');
      
      submitBtn.disabled = false;
    });
  });

  // --- VIEW TRANSITION ---
  function showScreen(screenId) {
    [profileScreen, quizScreen, resultsScreen, dashboardScreen].forEach(screen => {
      screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
  }

  // --- RENDER SCREEN 1: PROFILES ---
  function renderProfiles() {
    profilesGrid.innerHTML = '';
    
    studentsList.forEach(name => {
      const card = document.createElement('div');
      const hasCompleted = studentGrades[name] && studentGrades[name].status === 'completed';
      
      card.className = `profile-card ${hasCompleted ? 'completed' : 'pending'}`;
      
      // Extract initial letter
      const initial = name.charAt(0);
      
      card.innerHTML = `
        <div class="avatar-badge">${initial}</div>
        <h3>${name}</h3>
        <div class="status-label">${hasCompleted ? `Nota: ${studentGrades[name].grade}/10` : 'Pendiente'}</div>
      `;

      card.addEventListener('click', () => {
        startQuiz(name);
      });

      profilesGrid.appendChild(card);
    });
  }

  // --- QUIZ CYCLE LOGIC ---
  function startQuiz(studentName) {
    activeStudent = studentName;
    currentQuestionIdx = 0;
    scoreHistory = [];
    
    activeStudentName.textContent = activeStudent;
    showScreen('quizScreen');
    loadQuestion();
  }

  function getActiveQuestion() {
    const questions = quizDatabase[activeStudent];
    return questions ? questions[currentQuestionIdx] : null;
  }

  function loadQuestion() {
    const question = getActiveQuestion();
    if (!question) return;

    // Reset interaction state
    selectedOptionIdx = null;
    selectedPartId = null;
    submitBtn.disabled = true;
    submitBtn.style.display = 'block';
    nextBtn.style.display = 'none';
    
    feedbackAlert.className = 'feedback-alert';
    feedbackAlert.style.display = 'none';

    // Clear SVG styles
    interactiveParts.forEach(p => {
      p.classList.remove('selected', 'correct', 'incorrect');
    });

    // Update headers and progress
    const totalQuestions = quizDatabase[activeStudent].length;
    currentQuestionNum.textContent = currentQuestionIdx + 1;
    progressBarFill.style.width = `${((currentQuestionIdx) / totalQuestions) * 100}%`;

    questionText.textContent = question.text;
    questionInstruction.textContent = question.instruction;

    // Setup options container
    optionsContainer.innerHTML = '';

    if (question.type === 'choice') {
      // Choice layout
      optionsContainer.style.display = 'flex';
      
      question.options.forEach((optText, index) => {
        const optionTile = document.createElement('div');
        optionTile.className = 'option-tile';
        optionTile.textContent = optText;
        
        optionTile.addEventListener('click', () => {
          if (nextBtn.style.display !== 'none') return; // locked
          
          document.querySelectorAll('.option-tile').forEach(tile => {
            tile.classList.remove('selected');
          });
          optionTile.classList.add('selected');
          selectedOptionIdx = index;
          submitBtn.disabled = false;
        });

        optionsContainer.appendChild(optionTile);
      });
      partBadge.style.opacity = '0.5';
      desbrozadoraSvg.style.opacity = '0.4';
      desbrozadoraSvg.style.pointerEvents = 'none';
    } else if (question.type === 'click') {
      // SVG picking layout
      optionsContainer.style.display = 'none';
      partBadge.style.opacity = '1';
      desbrozadoraSvg.style.opacity = '1';
      desbrozadoraSvg.style.pointerEvents = 'auto';

      // Visual pulse indicator on the visualizer card to focus on SVG
      const placeholder = document.createElement('div');
      placeholder.className = 'option-tile';
      placeholder.style.borderStyle = 'dashed';
      placeholder.style.textAlign = 'center';
      placeholder.style.cursor = 'default';
      placeholder.innerHTML = '👈 <strong>Utiliza el plano mecánico interactivo de la derecha para responder.</strong> Pasa el cursor y pulsa sobre la pieza que se te indica.';
      optionsContainer.appendChild(placeholder);
      optionsContainer.style.display = 'block';
    }
  }

  function submitAnswer() {
    const question = getActiveQuestion();
    if (!question) return;

    let isCorrect = false;

    // Lock interactions
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'block';

    if (question.type === 'choice') {
      const tiles = document.querySelectorAll('.option-tile');
      tiles.forEach((tile, index) => {
        tile.style.pointerEvents = 'none'; // Lock click
        if (index === question.answer) {
          tile.classList.add('correct');
        } else if (index === selectedOptionIdx) {
          tile.classList.add('incorrect');
        }
      });
      isCorrect = (selectedOptionIdx === question.answer);
    } else if (question.type === 'click') {
      desbrozadoraSvg.style.pointerEvents = 'none';
      const correctPart = document.getElementById(question.answer);
      const selectedPart = document.getElementById(selectedPartId);
      
      if (selectedPartId === question.answer) {
        isCorrect = true;
        if (selectedPart) selectedPart.classList.add('correct');
      } else {
        isCorrect = false;
        if (selectedPart) selectedPart.classList.add('incorrect');
        if (correctPart) correctPart.classList.add('correct'); // Highlight the correct one
      }
    }

    // Save evaluation answer state
    scoreHistory.push(isCorrect);

    // Render alert feedback box
    feedbackAlert.style.display = 'flex';
    if (isCorrect) {
      feedbackAlert.className = 'feedback-alert correct';
      feedbackIcon.textContent = '✓';
      feedbackText.innerHTML = `<strong>¡Correcto!</strong> ${question.hint}`;
    } else {
      feedbackAlert.className = 'feedback-alert incorrect';
      feedbackIcon.textContent = '✗';
      feedbackText.innerHTML = `<strong>Incorrecto.</strong> ${question.hint}`;
    }
  }

  function nextQuestion() {
    currentQuestionIdx++;
    const totalQuestions = quizDatabase[activeStudent].length;

    if (currentQuestionIdx < totalQuestions) {
      loadQuestion();
    } else {
      finishQuiz();
    }
  }

  // --- FINISH QUIZ AND PORTAL UPDATE ---
  function finishQuiz() {
    const totalQuestions = quizDatabase[activeStudent].length;
    const correctCount = scoreHistory.filter(x => x).length;
    
    // Scale score to a grade out of 10
    const grade = parseFloat(((correctCount / totalQuestions) * 10).toFixed(1));

    // Save in storage
    const today = new Date();
    const formattedDate = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()} ${today.getHours()}:${today.getMinutes().toString().padStart(2, '0')}`;

    studentGrades[activeStudent] = {
      status: 'completed',
      correctAnswers: correctCount,
      totalQuestions: totalQuestions,
      grade: grade,
      date: formattedDate,
      history: scoreHistory
    };

    localStorage.setItem('desbrozadoraGrades', JSON.stringify(studentGrades));

    // Render results screen
    studentEndTitle.textContent = `¡Buen trabajo, ${activeStudent}!`;
    finalScoreVal.textContent = `${grade}/10`;
    
    // Grade badges
    if (grade >= 7) {
      gradeBadge.textContent = 'Sobresaliente';
      gradeBadge.style.backgroundColor = '#2ECC71';
    } else if (grade >= 5) {
      gradeBadge.textContent = 'Aprobado';
      gradeBadge.style.backgroundColor = '#E67E22';
    } else {
      gradeBadge.textContent = 'No Aprobado';
      gradeBadge.style.backgroundColor = '#E74C3C';
    }

    // Draw summary list
    summaryList.innerHTML = '';
    const questions = quizDatabase[activeStudent];
    
    questions.forEach((q, idx) => {
      const correct = scoreHistory[idx];
      const li = document.createElement('li');
      li.className = correct ? 'correct' : 'incorrect';
      
      li.innerHTML = `
        <span>Pregunta ${idx + 1}: ${q.text.substring(0, 50)}...</span>
        <span class="summary-status ${correct ? 'correct' : 'incorrect'}">${correct ? 'Correcta ✓' : 'Incorrecta ✗'}</span>
      `;
      summaryList.appendChild(li);
    });

    showScreen('resultsScreen');
  }

  // --- SCREEN 4: TEACHER DASHBOARD ---
  function renderDashboard() {
    // Populate Stats
    let completedCount = 0;
    let sumGrades = 0;
    let maxGrade = -1;
    let bestStudent = '--';

    studentsList.forEach(name => {
      const data = studentGrades[name];
      if (data && data.status === 'completed') {
        completedCount++;
        sumGrades += data.grade;
        if (data.grade > maxGrade) {
          maxGrade = data.grade;
          bestStudent = `${name} (${data.grade})`;
        }
      }
    });

    totalEvaluated.textContent = `${completedCount} / 10`;
    classAverage.textContent = completedCount > 0 ? `${(sumGrades / completedCount).toFixed(1)} / 10` : '-- / 10';
    highestScore.textContent = maxGrade >= 0 ? bestStudent : '--';

    // Populate Table
    gradesTableBody.innerHTML = '';
    
    studentsList.forEach(name => {
      const data = studentGrades[name];
      const tr = document.createElement('tr');

      if (data && data.status === 'completed') {
        // Highlighting styles depending on grade
        let gradeStyle = '';
        if (data.grade >= 7) gradeStyle = 'color: #2ECC71; font-weight: 700;';
        else if (data.grade >= 5) gradeStyle = 'color: #E67E22; font-weight: 700;';
        else gradeStyle = 'color: #E74C3C; font-weight: 700;';

        tr.innerHTML = `
          <td><strong>${name}</strong></td>
          <td><span class="badge done">Completada</span></td>
          <td>${data.correctAnswers} de ${data.totalQuestions}</td>
          <td><span style="${gradeStyle}">${data.grade} / 10</span></td>
          <td>${data.date}</td>
        `;
      } else {
        tr.innerHTML = `
          <td><strong>${name}</strong></td>
          <td><span class="badge pending">Pendiente</span></td>
          <td>--</td>
          <td>--</td>
          <td>--</td>
        `;
      }
      
      gradesTableBody.appendChild(tr);
    });
  }

});
