---
title: "Ensayos de reconstrucción de accidentes — Diseño, medición e informe"
lang: es
status: 초벌 검수 중
source_file: source/drafts/14_reconstruction_experiments.md
source_commit: fca1c34
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Ensayos de reconstrucción de accidentes — Diseño, medición e informe

Los cálculos en la reconstrucción de accidentes de tránsito comienzan con valores de entrada. ¿Cuál es el factor de arrastre de esa superficie de la vía?, ¿cuántos segundos después de frenar se bloquean las ruedas de ese vehículo? y, a esa hora y en ese lugar, ¿a cuántos metros de distancia podía ver el conductor a un peatón? Los valores de entrada que no pueden completarse con valores de la literatura se obtienen mediante ensayos bajo las mismas condiciones. Este capítulo aborda cómo diseñar, medir, registrar e informar dichos ensayos para que puedan presentarse ante un tribunal.

Corea también cuenta con una base para ensayos con vehículos reales. Investigadores de la Autoridad de Tráfico Vial de Corea (KoROAD) midieron la desaceleración en el intervalo de frenado incompleto y en el intervalo de deslizamiento mediante ensayos de frenado con vehículos reales de varios tipos de vehículos [9], y obtuvieron el tiempo transcurrido de frenado según el pavimento de la superficie de la vía [10] y el coeficiente de fricción entre el cuerpo humano y la superficie de la vía [12] mediante experimento. También existen investigaciones que miden la variabilidad de la propia medición mediante ensayos repetidos [8]. Este capítulo combina los métodos de dichas investigaciones con cursos prácticos en instituciones de capacitación de Estados Unidos y del Reino Unido para ofrecer una base sobre la cual una unidad de investigación policial pueda diseñar y operar directamente ensayos de reconstrucción para sus propios casos.

Consulte el Capítulo 10 para las ecuaciones de cálculo, el Capítulo 2 para la medición en la escena, el Capítulo 5 para EDR y video, el Capítulo 13 para percepción y reacción, el Capítulo 12 para software de simulación y el Capítulo 15 para la presentación judicial. Los laboratorios prácticos «Ensayo de arrastre» y «Simulador de colisión» son los espacios donde se incorporan los resultados de los ensayos de este capítulo.

**No se cubre en este capítulo:** el procedimiento en sí para la verificación y la inspección en el lugar bajo la Ley de Procedimiento Penal. Este capítulo aborda el diseño científico, la medición, el registro y la elaboración de informes de los ensayos.

## Objetivos de aprendizaje

- Redactar en una sola oración medible la pregunta que responderá un ensayo de reconstrucción.
- Seleccionar, entre las condiciones del accidente, aquellas que afectan el resultado y reproducirlas como condiciones del ensayo.
- Determinar variables, número de repeticiones y condiciones de control, y redactar un plan de ensayo.
- Determinar los métodos de calibración y registro de los equipos de medición.
- Calcular la incertidumbre en los resultados del ensayo y trasladarla a un rango de velocidad del accidente.
- Verificar las medidas de seguridad para un ensayo y la base legal para el uso de la vía.
- Redactar los resultados del ensayo de manera adecuada para un informe y para el testimonio ante el tribunal.

## Principios clave

- **Un ensayo responde una sola pregunta.** El objetivo «reconstruir el accidente» no puede medirse. Formule una pregunta por un solo número, como: «¿cuál es el factor de arrastre de frenado con ruedas bloqueadas de este vehículo en esta superficie de la vía?».
- **Haga coincidir con el accidente las condiciones que modifican el resultado y registre las demás condiciones.** La superficie de la vía, los neumáticos, el tipo de vehículo, la pendiente y el clima modifican el resultado. Para las condiciones que no pudieron igualarse, indique qué difirió y de qué manera.
- **Una sola vez no es una medición.** El mismo objeto debe medirse muchas veces para conocer su variabilidad. La investigación coreana sobre mediciones repetidas demostró que la magnitud de la variabilidad difiere considerablemente entre las mediciones de longitud, coeficiente de fricción y deformación [8].
- **Exprese los resultados como rangos.** La Guía internacional para la expresión de la incertidumbre de medida (GUM) combina la evaluación Tipo A («mediante el análisis estadístico de series de observaciones») y la evaluación Tipo B («por medios distintos del análisis estadístico de series de observaciones», tales como certificados de calibración y especificaciones) en la incertidumbre típica combinada [13].
- **Los métodos deben estar validados.** Es expectativa del Regulador de Ciencias Forenses del Reino Unido «que todos los métodos empleados de manera rutinaria dentro del sistema de justicia penal (CJS), ya sea para fines de inteligencia o probatorios, sean validados antes de su uso en material de casos reales» [14], y sus antiguos Códigos de Práctica (FSR-C-100 edición 7, 2021) incluyeron las «investigaciones forenses de colisiones (ISO 17020)» entre las actividades que requieren acreditación [15]. Con el código de práctica estatutario vigente, versión 2 (en vigor desde el 2 oct. 2025), la investigación de colisiones (INC 101) no es actividad sujeta al Código, mientras que la estimación de velocidad a partir de video sí lo es [20] [19].
- **No permita que las personas resulten lesionadas.** Realice los ensayos en un lugar controlado, con un oficial de seguridad y disponibilidad de atención médica de emergencia. Si se utiliza una vía pública, asegure una base legal para prohibir o restringir el tránsito (Paso 5).

## Procedimiento

### Paso 1 — Definir la pregunta

Extraiga del expediente del caso todos los «valores de entrada completados con valores de la literatura o estimaciones», y eleve primero como candidatos de ensayo aquellos que más alteren la conclusión.

| Controversia del caso | Pregunta que responderá el ensayo (ejemplo) | Valor a medir |
|---|---|---|
| ¿Se infringió el límite de velocidad? | ¿Cuál es el factor de arrastre de frenado con ruedas bloqueadas del mismo tipo de vehículo en la superficie de la vía del accidente? | Factor de arrastre f (media y rango) |
| Velocidad antes de las huellas | ¿Cuántos segundos y cuántos metros recorre ese vehículo después de frenar hasta que las ruedas se bloquean? | Tiempo, distancia y desaceleración en el intervalo de frenado incompleto |
| ¿Podría haberse evitado? | A esa hora y en ese lugar, ¿a cuántos metros de distancia podía reconocerse a un peatón? | Distancia a la que era posible la percepción |
| Velocidad de impacto contra peatón | ¿Cuál es el coeficiente de fricción cuando el cuerpo humano se desliza sobre esa superficie de la vía? | Coeficiente de fricción entre el cuerpo humano y la superficie de la vía |
| Velocidad por video | ¿Qué tan precisos son el intervalo de tiempo y la medición de posición en el video de esa cámara? | Diferencia entre la velocidad del vehículo de referencia y el valor calculado por video |
| Valor del EDR | ¿Qué tan diferente es la velocidad del EDR de ese tipo de vehículo respecto de la velocidad real? | Diferencia entre el velocímetro de referencia y el registro del EDR |

- Escriba la pregunta en la primera línea del plan de ensayo como «valor a medir, unidad, precisión requerida». Ejemplo: «Factor de arrastre de frenado con ruedas bloqueadas del tipo de vehículo ○○ sobre asfalto en el carril 1 en el punto del accidente, con dos decimales y un rango dentro de ±0.03».
- No incluya preguntas que un ensayo no pueda responder (la intención del conductor, la reacción real de ese conductor en el momento del accidente). Un ensayo solo muestra «lo que suele ocurrirle a una persona o vehículo bajo esas condiciones» (Capítulo 13).

### Paso 2 — Hacer coincidir las condiciones

| Condición | Qué hacer coincidir | Si no puede hacerse coincidir |
|---|---|---|
| Lugar | Misma superficie de la vía y mismo carril que el punto del accidente. Si no es posible, mismo pavimento y mismo desgaste | Indique el tipo de pavimento, el desgaste y la pendiente, y amplíe el resultado a un rango |
| Estado de la superficie de la vía | Seca o mojada, temperatura | Registre la temperatura de la superficie de la vía y el clima |
| Vehículo | Mismo tipo y año modelo de vehículo, misma especificación y desgaste de neumáticos | Tabule las diferencias (tipo de vehículo y neumáticos) |
| Carga | Ocupantes y carga al momento del accidente | Registre la masa de ensayo incluido el peso del equipo de medición |
| Sistema de frenado | Si el ABS opera o no, igualado al accidente. Para un ensayo con ruedas bloqueadas, registre el método de desactivación del ABS | No utilice un valor de rueda bloqueada para un tipo de vehículo con ABS en huellas de ABS (Capítulo 10) |
| Luz y visibilidad | Misma franja horaria (altura del sol y alumbrado público), mismos faros delanteros | Mida el brillo con un luxómetro y regístrelo |
| Conductor | Persona con experiencia en conducción de ensayos, capacitación en seguridad | Registre el nombre y la experiencia del conductor |

- Los ensayos de frenado de la Autoridad de Tráfico Vial de Corea (KoROAD) se realizaron sobre una carretera de asfalto seca y plana sin pendiente longitudinal; los automóviles de pasajeros fueron conducidos por expertos en investigación de accidentes con experiencia en ensayos de frenado, y los vehículos grandes por conductores con más de 10 años de experiencia [9].
- El Capítulo 10 señala que utilizar un valor máximo de ABS para huellas de frenado con ruedas bloqueadas sobreestima la velocidad. Por esta razón, el método de frenado del ensayo (rueda bloqueada o ABS) se hace coincidir con el accidente.

### Paso 3 — Diseño: variables, repeticiones, controles

- **Cambie una variable a la vez.** Si la velocidad y la superficie de la vía se cambian juntas, se desconoce cuál modificó el resultado. Para examinar un rango amplio de velocidades, fije la superficie de la vía y cambie únicamente la velocidad.
- **Número de repeticiones.** Los ensayos de la Autoridad de Tráfico Vial de Corea (KoROAD) realizaron 10 corridas para automóviles de pasajeros y 5 corridas cada una para furgonetas grandes y camiones [9]. La investigación coreana sobre incertidumbre de medición recomendó repetir al menos 5 veces las mediciones con gran variabilidad, como las huellas de derrape crítico (yaw) [8]. Este capítulo recomienda al menos 5 corridas, y 10 corridas si la variabilidad de los resultados es grande (Cálculo del autor 2).
- **Rango de velocidad.** Céntrelo en la velocidad estimada del accidente y amplíelo por encima y por debajo. En el mismo ensayo, a medida que aumentaba la velocidad inicial de deslizamiento, el coeficiente de fricción disminuía linealmente [9]. Trasladar un valor medido a una sola velocidad hacia otra velocidad puede ser incorrecto.
- **Controles y aleatorización.** El mismo día y sobre la misma superficie de la vía, mezcle el orden de los ensayos para que los cambios con el tiempo (temperatura de la superficie de la vía, temperatura de los neumáticos) no se concentren en un solo lado. Incluya también un vehículo de referencia o una medición de referencia (quinta rueda, velocímetro de referencia).
- **Los ensayos con seres humanos se revisan por separado.** Los ensayos con personas, como los de percepción y reacción, abordan el consentimiento del participante, la seguridad y la información personal. Si existe una revisión institucional de ética de la investigación, sométalos a ella. La mayor parte de la investigación coreana sobre tiempo de reacción se realizó con simuladores de conducción [17].

### Paso 4 — Equipo de medición y calibración

| Equipo | Qué mide | Uso en Corea y en el extranjero | Qué verificar |
|---|---|---|---|
| Desacelerómetro (acelerómetro con registro de datos) | Desaceleración, tiempo de frenado, distancia | VC2000 y VC-4000 utilizados en ensayos de KoROAD. Validaciones de terceros reportaron errores de velocidad, distancia, aceleración y tiempo inferiores al 1% [9] [10] | Certificado de calibración, dirección de instalación, punto cero |
| Quinta rueda y radar de velocidad | Velocidad de referencia | Utilizados junto con un desacelerómetro en el ensayo de 류태선 et al. (2009) [11] | Fecha de calibración |
| Registrador de posición satelital (registrador GNSS) | Series temporales de velocidad y posición | Referencia para validación de video y EDR | Intervalo de registro, número de satélites |
| Cinta métrica, distanciómetro láser, estación total | Longitud de huellas, posición final | Variabilidad medida mediante mediciones repetidas [8] | Valores de medición repetida |
| Trineo de arrastre y balanza de resorte | Factor de arrastre (por arrastre) | Investigaciones coreanas reportaron que un dispositivo basado en gravedad arrojó valores casi iguales al valor real de derrape y un dispositivo de balanza de resorte dio valores bajos [8] | Método del dispositivo, peso |
| Luxómetro | Brillo | Ensayos de visibilidad nocturna | Altura y dirección de medición |
| Equipo de video | Registro de todo el proceso | Todos los ensayos | Sincronización de tiempo (Manual de inspección en la escena del crimen, Capítulo 11, «tabla de comparación horaria») |

- Para cada equipo, anote en la hoja de registro del ensayo el número de certificado de calibración y el período de validez. La incertidumbre indicada en el certificado de calibración se convierte en una entrada de evaluación Tipo B [13].
- No confíe la medición a un solo equipo. Medir el mismo valor una vez más mediante otro método (desacelerómetro y longitud de huella, GNSS y radar de velocidad) permite detectar errores del equipo.

### Paso 5 — Seguridad y base legal

- **Lugar.** Busque primero una pista de pruebas cerrada. Si la superficie de la vía del punto del accidente es esencial, controle temporalmente una vía pública.
- **Base para el control vial.** Un jefe de policía provincial o metropolitano puede, cuando sea necesario para prevenir peligros viales y garantizar la seguridad del tránsito, designar un tramo y prohibir o restringir el paso, y notifica de ello a la autoridad administradora de la vía (Ley de Tráfico Vial (Corea), artículo 6(1)). Un jefe de estación de policía puede prohibir o restringir el paso primero y luego consultar con el administrador de la vía para determinar el objeto, el tramo y el período (mismo artículo, párrafo (2)). La prohibición y la restricción se anuncian públicamente (mismo artículo, párrafo (3)) [16].
- Confirme con el asesor jurídico de la institución correspondiente si el control para un ensayo de reconstrucción encaja en la «prevención de peligros y garantía de la seguridad» de esta disposición y qué unidad (agencia policial provincial o metropolitana, o estación de policía) tomará la decisión. No existe una norma pública que regule esto (a diciembre de 2026).
- **Medidas de seguridad.** Designe a un oficial de seguridad independiente y determine, en una reunión previa al ensayo, el cierre por delante y por detrás del tramo de prueba, la disponibilidad de atención médica de emergencia, las señales por radio (inicio y detención) y los criterios de suspensión (cambio climático, anomalía en el equipo). Para ensayos de peatones, utilice un maniquí en lugar de una persona. La investigación coreana sobre fricción entre el cuerpo humano y la superficie de la vía también experimentó con un maniquí [12].
- **Cuando se utiliza el vehículo del accidente.** Experimentar con un vehículo del accidente incautado altera el vehículo. Verifique si el examen ha finalizado y si la evidencia no sufrirá daños, y deje fotografías del estado previo al ensayo (Capítulo 4).

### Paso 6 — Ejecución y registro

- Numere cada ensayo y anote en el lugar la hora, las condiciones (temperatura de la superficie de la vía, clima, carga), los valores medidos y las anomalías en la «hoja de registro del ensayo» que se muestra más abajo. No borre las corridas fallidas; escriba «inválida» y el motivo.
- Grabe video sin interrupciones desde el inicio hasta el final. Coloque en pantalla un tablero con el número de corrida en cada ocasión.
- Conserve los originales de los datos en bruto (archivos del desacelerómetro, registros GNSS, video) y almacénelos con valores hash. Analice copias (Capítulo 5).

### Paso 7 — Análisis e incertidumbre

- Calcule la media y la desviación estándar de las mediciones repetidas, y obtenga la incertidumbre estándar de la media como desviación estándar ÷ √(número de repeticiones). Esta es la evaluación Tipo A [13].
- Sume la incertidumbre de calibración del equipo, la resolución de la escala, las diferencias de superficie de la vía y similares como evaluación Tipo B [13]. La raíz cuadrada de la suma de sus cuadrados es la incertidumbre típica combinada.
- Traslade este valor al cálculo de velocidad. Si la ecuación es simple, inserte los valores extremos del rango como en el Cálculo del autor 1; si existen varias entradas, utilice el método de Monte Carlo (Suplemento 1 de la GUM) [13]. «Determinación de un rango de velocidad» en el laboratorio de práctica Simulador de colisión utiliza este método.
- Si los resultados de las mediciones repetidas están sesgados hacia un lado (disminuyen con el tiempo) o discrepan de otro método, identifique la causa antes de promediar.

### Paso 8 — Informe y tribunal

- Redacte el informe en el orden: pregunta → condiciones → método y equipo → resultados (todas las corridas) → incertidumbre → conclusión → limitaciones («contenido del informe de ensayo» más abajo).
- Redacte la conclusión únicamente dentro del alcance de la pregunta que respondió el ensayo. «El factor de arrastre de frenado con ruedas bloqueadas de este tipo de vehículo en esta superficie de la vía es 0.73–0.78» es la conclusión del ensayo, pero «el conductor del accidente circulaba a 62 km/h» es la conclusión de un cálculo que inserta ese valor. Escríbalas por separado.
- Incluya todas las condiciones distintas a las del accidente (vehículo, neumáticos, temperatura) en la sección de «limitaciones». En el tribunal, esa diferencia se cuestiona primero (Capítulo 15).

## Tabla de diseño por tipo de ensayo

| Tipo | Pregunta | Método | Repeticiones y condiciones | Precaución | Base |
|---|---|---|---|---|---|
| Factor de arrastre de frenado con ruedas bloqueadas | Desaceleración por deslizamiento según superficie de la vía y tipo de vehículo | Frenado con ruedas bloqueadas de un vehículo de prueba, desacelerómetro y longitud de huella | 5–10 corridas, por encima y por debajo de la velocidad estimada del accidente | El valor disminuye a medida que aumenta la velocidad | [9] [11], Capítulo 10 |
| Intervalo de frenado incompleto | Desde el inicio del frenado hasta el inicio de la huella | Serie temporal del desacelerómetro | Por tipo de vehículo, varias velocidades | Los automóviles de pasajeros y los vehículos grandes difieren | [9] [10] |
| Factor de arrastre por arrastre | Deslizamiento de un objeto caído o persona | Trineo de arrastre, dispositivo basado en gravedad | 10 corridas | El dispositivo de balanza de resorte da valores bajos; en caminos de grava el error es grande | [8] |
| Fricción cuerpo humano–superficie de la vía | Deslizamiento del cuerpo de un peatón | Arrastrar o empujar un maniquí sobre la superficie de la vía | Seco y mojado, asfalto y concreto | Maniquí en lugar de una persona | [12] |
| Huellas curvas (huellas de derrape crítico / yaw) | Variabilidad al medir el radio de una huella curva | Varias personas miden repetidamente la misma huella | Al menos 5 corridas | El radio varía mucho ante pequeños errores | [8], Capítulo 10 |
| Percepción y reacción | Tiempo de reacción en esa situación | Simulador o vehículo real controlado | Varios participantes, condiciones de expectativa y anticipación | El tiempo de reacción en un ensayo no es el valor del conductor del accidente | [17] [18], Capítulo 13 |
| Visibilidad nocturna | Distancia a la que puede reconocerse a un peatón | Colocar una persona (maniquí) a la misma hora y con la misma iluminación y pedir a conductores que observen | Varios observadores, sin informarles previamente | Registrar iluminancia, color de ropa y faros | [7], Capítulo 13 |
| Validación de velocidad por video | Precisión de la velocidad calculada con esa cámara | Filmar un vehículo de velocidad de referencia con la misma cámara y calcular por el mismo método | Varias velocidades | El Reino Unido exige acreditación de laboratorio de ensayo para la estimación de velocidad por video | [19], Capítulo 5 |
| Validación del EDR | Diferencia entre la velocidad del EDR y la velocidad real | Instalar un velocímetro de referencia en el mismo tipo de vehículo y frenar y acelerar | Varias velocidades | Registrar tipo de vehículo y versión de software | Capítulo 5 |
| Colisión con vehículo real | Movimiento posterior a la colisión y daños | Ensayo de colisión controlado | Alto costo y requisitos de seguridad | Conjuntamente con una institución externa de ensayos | [4] [5] |

## Investigación coreana

| Estudio | Qué se hizo | Resultado | Precaución al usarlo |
|---|---|---|---|
| 한인환·박승범 (2010) [8] | Midieron repetidamente radio de curva, distancia en línea recta, huellas de frenado, huellas de derrape crítico (yaw), coeficiente de fricción y deformación | La distancia en línea recta con cinta métrica tuvo poca variabilidad, y el radio de curva tuvo una desviación estándar grande de cerca de 297 cm. El dispositivo de coeficiente de fricción basado en gravedad fue casi igual al valor real de derrape (aprox. 1.0). La deformación medida solo a partir de fotografías tuvo un error relativo de aprox. 21–31%, y usando CAD aprox. 2–6% | La variabilidad difiere según la medición. Se recomienda medición repetida |
| 김길배·정우택·류태선·오영태 (2012) [9] | Frenado con vehículos reales: 10 corridas para automóviles de pasajeros y 5 corridas cada una para furgonetas grandes y camiones (asfalto seco en Pyeongtaek y Seocheon) | Intervalo de frenado incompleto de aprox. 0.4–0.6 segundos. Desaceleración en el intervalo de deslizamiento: aprox. 0.73–0.79 G para automóviles de pasajeros, aprox. 0.67–0.75 G para furgonetas y aprox. 0.54–0.72 G para camiones. A medida que aumentaba la velocidad inicial de deslizamiento, el coeficiente de fricción disminuía linealmente | Una sola superficie de la vía, condiciones secas |
| 임창식·최양원 (2010) [10] | Midieron el tiempo transcurrido de frenado y el coeficiente de fricción según pavimento asfáltico especial y antideslizante con un desacelerómetro | Presentaron valores por tipo de pavimento en una tabla (consulte la tabla original para ver los valores) | Verificar el tipo de pavimento |
| 류태선 et al. (2009) [11] | Ensayos de frenado de dos vehículos con quinta rueda, radar de velocidad y desacelerómetro | El factor de arrastre calculado fue superior al 0.8 usado habitualmente, y la velocidad inmediatamente antes de frenar fue aprox. 5–10 km/h superior a la velocidad inmediatamente antes de deslizarse | Consultar el original para tipos de vehículos y velocidades |
| 김민태 et al. (2010) [12] | Midieron el coeficiente de fricción entre el cuerpo humano y la superficie de la vía con un maniquí | Asfalto seco 0.59–0.62, concreto seco 0.59–0.61 | Diferencia entre maniquí y persona real |

- Los cinco estudios fueron realizados por investigadores de la Autoridad de Tráfico Vial de Corea (KoROAD) o de universidades. Si una unidad de investigación policial utiliza los mismos métodos para su propio caso, estos estudios sirven tanto de base metodológica como de estándar de comparación para los resultados.

## Capacitación práctica en instituciones extranjeras

| Institución | Curso | Ensayos y capacitación práctica | Base |
|---|---|---|---|
| Northwestern University Center for Public Safety (NUCPS), Estados Unidos | Core Sequence: Crash Investigation 1 y 2 → matemáticas y física → dinámica vehicular → Reconstruction 1 y 2 | Reconstruction 1 está acreditado con 80 horas por ACTAR. Dinámica vehicular es prerrequisito para reconstrucción | [1] [2] |
| Institute of Police Technology and Management (IPTM) (University of North Florida), Estados Unidos | Reconstruction Level 2 | Incluye ensayos y determinación de factores de arrastre y aceleración, y análisis de huellas curvas entre sus materias | [3] |
| Pennsylvania Institute for Law Enforcement Education, Estados Unidos | CL-305 (80 horas, último de la Etapa 3 básica) | Capacitación práctica en velocidad de impacto, transferencia de carga en frenado y efectos del ABS mediante situaciones de colisión escenificadas y trabajo con diagramas | [4] |
| Accreditation Commission for Traffic Accident Reconstruction (ACTAR), Estados Unidos | Examen de acreditación | El examen práctico (de caso) se elabora utilizando datos de ensayos de colisión instrumentados realizados por ACTAR | [5] |
| Michigan State Police, Estados Unidos | Personal especialista en reconstrucción | Debe recibir más de 1000 horas de capacitación en investigación y reconstrucción de accidentes de tránsito y, tras 2 años de formación, obtener la acreditación ACTAR | [6] |
| Capacitación de la Policía Estatal de Connecticut, Estados Unidos (curso IPTM de peatones y bicicletas) | Accidentes avanzados de peatones y bicicletas | Realiza un ensayo real de visibilidad de peatones | [7] |
| Forensic Science Regulator, Reino Unido | Investigación de accidentes de tránsito | Exige validación de métodos. Los antiguos Códigos ubicaban la investigación de accidentes de tránsito en la acreditación ISO/IEC 17020, pero la versión 2 vigente excluye la investigación de colisiones de su alcance e incluye solo la estimación de velocidad por video | [14] [15] [20] |

- La capacitación en Estados Unidos enseña «cómo obtener valores mediante experimento antes de aprender el cálculo» a través de práctica real. El examen ACTAR también evalúa la capacidad utilizando datos de ensayos de colisión instrumentados [5]. Los ensayos de reconstrucción ocupan el centro de la capacitación y la acreditación.

## Activación en Corea — propuesta del autor

Lo siguiente es una propuesta del autor. Se requiere consulta con la Agencia Nacional de Policía de Corea (KNPA), la Autoridad de Tráfico Vial de Corea (KoROAD) y las instituciones de ensayo.

| Tarea | Contenido | Partes a consultar |
|---|---|---|
| Procedimientos estándar de ensayo | Procedimientos estándar y hojas de registro para cinco tipos: factor de arrastre, intervalo de frenado incompleto, arrastre, visibilidad nocturna y validación de video | KNPA, KoROAD |
| Kit de ensayo | Desacelerómetro calibrado, registrador GNSS, luxómetro y maniquí por agencia policial provincial o metropolitana | KNPA |
| Acuerdos sobre sitios de ensayo | Acuerdos para utilizar pistas de pruebas cerradas y procedimiento de control de vía pública (artículo 6) | Instituciones operadoras de pistas de pruebas, autoridades administradoras de vías |
| Recopilación de resultados de ensayo | Recopilar valores de ensayo por superficie de la vía, tipo de vehículo y velocidad como datos de comparación para el siguiente caso (incluidos datos en bruto e incertidumbre) | KoROAD |
| Capacitación | Incluir práctica de ensayos en la capacitación de cálculo del Capítulo 10 y practicar previamente con el laboratorio de práctica «Ensayo de arrastre» | Instituciones de capacitación policial |
| Validación | Validar mediante experimento y registrar los métodos de velocidad por video y lectura del EDR (método del Reino Unido) | Instituciones de peritaje |

## Cálculo del autor (valores supuestos)

**(1) De la medición repetida del factor de arrastre al rango de velocidad.** Se realizó frenado con ruedas bloqueadas 5 veces con el mismo tipo de vehículo en la superficie de la vía del accidente, obteniéndose factores de arrastre de 0.74, 0.77, 0.76, 0.73 y 0.78 (hipotéticos).

- Media 0.756, desviación estándar aprox. 0.021, incertidumbre estándar de la media 0.021 ÷ √5 ≈ 0.0093 (Tipo A).
- Como son 5 corridas, multiplicar por el valor t de 2.776 para 4 grados de libertad da un rango del 95% de 0.756 ± 0.026, es decir, 0.730–0.782.
- Si la longitud de la huella es de 20.0 m y el frenado continuó hasta detenerse, v = √(2 g f d) da aprox. 60.9 km/h en 0.730, aprox. 62.0 km/h en 0.756 y aprox. 63.1 km/h en 0.782.
- Tratando la longitud de la huella como ±5 cm (suponiendo distribución rectangular, incertidumbre estándar de aprox. 2.9 cm) y combinándola, la incertidumbre típica combinada de la velocidad es de aprox. 0.4 km/h, y la parte correspondiente al factor de arrastre representa la mayor proporción. En este caso, aumentar los ensayos del factor de arrastre reduce más el rango que medir la longitud con mayor precisión.

**(2) Determinación del número de repeticiones.** Si la desviación estándar es 0.021, la semianchura del rango del 95% de la media es aproximadamente t × 0.021 ÷ √n. En n = 5 es aprox. 0.026, y en n = 10 es aprox. 2.262 × 0.021 ÷ √10 ≈ 0.015. Para reducir la semianchura a un máximo de ±0.02, se necesitan al menos 7–8 corridas. Observe la variabilidad en las primeras corridas y determine el número restante.

**(3) Contribución del intervalo de frenado incompleto a la velocidad.** Utilizando el intervalo de frenado incompleto de aprox. 0.4–0.6 segundos de los ensayos coreanos [9], un vehículo a 62 km/h (aprox. 17.2 m por segundo) recorre aprox. 6.9–10.3 m en ese intervalo. Debido a que la desaceleración ya comenzó en ese intervalo, esta distancia no se suma tal cual, pero explica por qué la velocidad obtenida únicamente a partir de la longitud de la huella resulta inferior a la «velocidad inmediatamente antes de frenar». 류태선 et al. reportaron que la velocidad inmediatamente antes de frenar fue aprox. 5–10 km/h superior a la velocidad inmediatamente antes de deslizarse [11].

## Ejercicio práctico — formulario de plan de ensayo

| Ítem | Registro |
|---|---|
| Número de caso y responsable | |
| Pregunta (valor a medir, unidad, precisión requerida) | |
| Condiciones del accidente | Lugar, superficie de la vía, clima, hora, vehículo, neumáticos, carga |
| Condiciones del ensayo y diferencias | Qué se igualó / qué no pudo igualarse y su efecto |
| Variables y repeticiones | Variable cambiada, rango de velocidad, número de corridas, orden (mezclado) |
| Equipo | Nombre, número de serie, número de certificado de calibración, período de validez |
| Seguridad | Oficial de seguridad, rango de cierre, disponibilidad médica de emergencia, señales por radio, criterios de suspensión |
| Base legal | Permiso de uso del lugar, base de control vial (artículo 6) y anuncio público, confirmación de examen finalizado si se usa el vehículo del accidente |
| Personal | Conductor (experiencia), medidor, registrador, camarógrafo |
| Método de análisis | Cálculo de media, desviación estándar e incertidumbre, ecuaciones de cálculo |

## Ejercicio práctico — hoja de registro de ensayo

| Corrida | Hora | Temperatura de la superficie de la vía | Clima | Velocidad inicial (referencia) | Valor medido | Longitud de huella | Número de video | Válida | Observaciones |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 10:12 | 18 ℃ | Despejado | 61.8 km/h | f 0.74 | 20.4 m | V001 | Válida | — |
| 2 | 10:21 | 19 ℃ | Despejado | 49.6 km/h | — | — | V002 | Inválida | Registro del desacelerómetro interrumpido |

Este ejemplo fue creado para este libro.

## Ejercicio práctico — contenido del informe de ensayo

1. Pregunta y relevancia para el caso
2. Condiciones del ensayo (tabla comparativa con las condiciones del accidente)
3. Método y equipo (incluida información de calibración)
4. Resultados (todas las corridas, incluidas las inválidas)
5. Evaluación de la incertidumbre (Tipo A y Tipo B, combinada)
6. Conclusión (alcance respondido por el ensayo)
7. Limitaciones (condiciones diferentes y sus efectos)
8. Lista de datos en bruto (nombres de archivos y valores hash)

## Uso del laboratorio de práctica

- El laboratorio de práctica «Ensayo de arrastre» ofrece lecturas obtenidas al arrastrar varias veces y pide al usuario encontrar el coeficiente de fricción con la Calculadora de reconstrucción. Calcular directamente la media y la variabilidad de las lecturas permite practicar el flujo del Cálculo del autor 1 de este capítulo.
- El modo práctico en el «Simulador de colisión» inserta valores como el coeficiente de restitución y la razón de impulso como valores de ensayo y muestra, mediante «determinación de un rango de velocidad», cómo se propaga el error de medición hacia el rango de velocidad. Es posible ingresar un rango obtenido mediante experimento.

## Comparación por país

| Ítem | Estados Unidos | Reino Unido | Corea |
|---|---|---|---|
| Ensayos en la capacitación | Ensayos de factor de arrastre y práctica de colisión escenificada en cursos básicos [3] [4] | — | Ensayos de investigación de la Autoridad de Tráfico Vial de Corea (KoROAD) [9] [10] [11] [12] |
| Acreditación | Examen práctico ACTAR con datos de ensayos de colisión instrumentados [5] | El Código vigente, versión 2, excluye la investigación de colisiones de su alcance; la estimación de velocidad por video requiere acreditación ISO/IEC 17025 [20] [19] | Tasador de Accidentes de Tráfico Vial (Capítulo 1) |
| Validación de métodos | Por institución | Se espera validación antes del uso en un caso [14] | Sin norma pública |
| Control vial | Por institución | — | Ley de Tráfico Vial (Corea), artículo 6 [16] |

### Qué criterio seguir

- **Validación del método.** Corea no tiene un criterio público. El Regulador de Ciencias Forenses del Reino Unido espera que todo método usado en la justicia penal se valide antes de aplicarse a casos reales [14]. El error de los resultados de un método de ensayo no validado es desconocido. Siga el criterio del Reino Unido: al planificar un ensayo de reconstrucción, conserve los resultados de repetir el método en las mismas condiciones junto con su incertidumbre.
- **Control de la vía.** En Corea, el control se realiza conforme al artículo 6 de la Ley de Tráfico Vial. La prohibición o restricción del tránsito en un tramo determinado la dispone el comisionado de la agencia de policía metropolitana o provincial (párrafo 1) o el jefe de la comisaría (párrafo 2), y en caso de urgencia un agente puede prohibirlo o restringirlo temporalmente (párrafo 4) [16]. Como evitar lesiones durante el ensayo es lo primero, siga primero el procedimiento de prohibición o restricción del paso del jefe de policía provincial o metropolitano (paso 5).

## Errores frecuentes

- Realizar una «reconstrucción de accidente» sin formular una pregunta.
- Usar un valor medido en una superficie de la vía diferente o con un tipo de vehículo diferente sin indicar la diferencia.
- Medir una sola vez y usar ese valor como resultado.
- Usar un valor de ensayo de un tipo de vehículo con ABS para huellas de ruedas bloqueadas.
- Borrar corridas fallidas.
- No registrar la información de calibración del equipo.
- No distinguir un valor de ensayo de la velocidad del accidente calculada con ese valor.
- Experimentar en una vía pública sin una base legal de control.
- Registrar el tiempo de reacción de los participantes del ensayo como el tiempo de reacción del conductor del accidente.

## Lista de verificación

- [ ] Redactó la pregunta como valor a medir, unidad y precisión requerida
- [ ] Elaboró una tabla de diferencias entre las condiciones del accidente y las del ensayo
- [ ] Cambió una variable a la vez y mezcló el orden de las corridas
- [ ] Repitió al menos 5 veces y aumentó el número si la variabilidad fue grande
- [ ] Registró los números de certificado de calibración y períodos de validez del equipo
- [ ] Determinó oficial de seguridad, cierre, atención médica de emergencia y criterios de suspensión
- [ ] Verificó y anunció públicamente las bases para el uso del lugar y el control vial
- [ ] Registró todas las corridas (incluidas las inválidas) y conservó los datos en bruto con valores hash
- [ ] Combinó la incertidumbre Tipo A y Tipo B y expresó el resultado como un rango
- [ ] Separó la conclusión del ensayo de la conclusión del cálculo en el informe y registró las limitaciones

## Ejercicios

1. En un caso reciente, enumere todos los valores de entrada completados con valores de la literatura y redacte la «pregunta» del Paso 1 para aquel que más modifique la conclusión.
2. Complete el «formulario de plan de ensayo» para el ensayo del Ejercicio 1. Elabore una tabla con los puntos diferentes a las condiciones del accidente.
3. Se realizó un ensayo de factor de arrastre 7 veces y se obtuvo 0.71, 0.75, 0.73, 0.76, 0.72, 0.74 y 0.75. Calcule la media, la desviación estándar y el rango del 95%, y halle el rango de velocidad para una huella de 18.0 m.
4. Mediante el método del Cálculo del autor 2, determine el número de corridas necesarias para reducir la semianchura del rango del 95% a ±0.02 cuando la desviación estándar es 0.03.
5. Diseñe un ensayo nocturno de visibilidad de peatones. Escriba qué no se les dirá a los observadores, qué se medirá y qué condiciones diferirán inevitablemente del accidente.
6. El punto del accidente es una vía urbana de cuatro carriles en ambos sentidos. Si debe realizarse un ensayo en esa superficie de la vía, indique paso a paso quién debe hacer qué conforme al artículo 6 de la Ley de Tráfico Vial (Corea).
7. Discusión: Con base en el Paso 3 de este capítulo y en el Capítulo 13, redacte el problema de la afirmación «como el tiempo de reacción promedio de los participantes en el ensayo fue de 1.2 segundos, el acusado también debió haber reaccionado en 1.2 segundos».

## Lecturas adicionales

- 한인환·박승범 (2010) [8] — Investigación coreana que mide la variabilidad en la medición de accidentes de tránsito mediante ensayos repetidos.
- 김길배 et al. (2012) [9] — Diseño y resultados de ensayos de frenado con vehículos reales en Corea.
- JCGM 100:2008 (GUM) [13] — Guía internacional para la expresión de la incertidumbre de medida.

## Referencias

- [1] Northwestern University Center for Public Safety. [The Core Sequence — Crash Investigation & Reconstruction](https://sps.northwestern.edu/center-for-public-safety/crash/crashsequence.html). NUCPS.
- [2] Northwestern University Center for Public Safety. [NUCPS ACTAR-accredited classes](https://sps.northwestern.edu/center-for-public-safety/crash/nucps-actar-accredited-classes.html). NUCPS.
- [3] Institute of Police Technology and Management. [Traffic Crash Reconstruction — Level 2 (강좌 안내 [course information])](https://form.jotform.com/260235912246150). IPTM 강좌 등록 안내 [course registration information].
- [4] Pennsylvania Department of Education. [Institute for Law Enforcement Education — Collision investigation related courses](https://www.pa.gov/agencies/education/programs-and-services/instruction/institute-for-law-enforcement-education/course-descriptions/collision-investigation-related-courses). — CL-303, CL-305.
- [5] Accreditation Commission for Traffic Accident Reconstruction. [The ACTAR Examination Explained](https://actar.org/accreditation/exam). ACTAR.
- [6] Michigan State Police. [Traffic Crash Reconstruction Training](https://www.michigan.gov/msp/divisions/spec-ops/inside-sod/traffic-crash-reconstruction-unit/traffic-crash-reconstruction-training). MSP.
- [7] Connecticut POST (2022). [Specialized collision reconstruction training — Connecticut State Police](https://portal.ct.gov/-/media/POST/PDF_Documents/In-Service/2022/Specialized-collision-reconstruction-training---Connecticut-State-Police.pdf). — IPTM 보행자·자전거 고급 과정 안내 [pedestrian and bicycle advanced course information].
- [8] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성 [Measurement uncertainty in vehicle crash analysis]](https://koreascience.kr/article/JAKO201019547059776.pdf). 대한교통학회지 28(3), pp. 119–130.
- [9] 김길배, 정우택, 류태선, 오영태 (2012). [불완전 제동구간과 활주구간의 감속도 변화에 관한 연구 [Study on deceleration changes in the incomplete braking interval and sliding interval]](https://koreascience.kr/article/JAKO201233355897782.pdf). 대한교통학회지 30(5), pp. 83–90.
- [10] 임창식, 최양원 (2010). [노면 포장별 차량의 제동경과시간 및 마찰계수에 관한 실험적 연구 [Experimental study on vehicle braking elapsed time and friction coefficient by road surface pavement]](https://koreascience.or.kr/article/JAKO201001660924325.page). 대한토목학회논문집 30(6D), pp. 587–597. doi:10.12652/Ksce.2010.30.6D.587
- [11] 류태선, 전진우, 박홍한, 이수범 (2009). [활주 직전과 제동 직전 속도의 상관관계 규명에 관한 연구 [Study to identify the correlation between speed immediately before sliding and speed immediately before braking]](https://koreascience.kr/article/JAKO200920258463119.page). 대한교통학회지 27(1), pp. 43–51.
- [12] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구 [Study on estimation of the friction coefficient between the human body and the road surface]](https://koreascience.kr/article/JAKO201015537945366.pdf). 한국ITS학회논문지 9(6), pp. 54–62.
- [13] JCGM (2008). [JCGM 100:2008 Evaluation of measurement data — Guide to the expression of uncertainty in measurement](https://www.bipm.org/en/doi/10.59161/jcgm100-2008e). BIPM. doi:10.59161/JCGM100-2008E — Sección 4 (Type A and Type B evaluation). El método de Monte Carlo está en JCGM 101:2008.
- [14] Forensic Science Regulator (2024). [Forensic science providers: validation (FSR-G-201), Issue 2](https://www.gov.uk/government/publications/forensic-science-providers-validation). GOV.UK.
- [15] Forensic Science Regulator (2021). [Codes of Practice and Conduct, FSR-C-100 Issue 7](https://assets.publishing.service.gov.uk/media/651594106a423b0014f4c593/100_Codes_of_Practice_and_Conduct_-_Issue_7_-_Obsolete_version.pdf). — Versión obsoleta: exigía acreditación ISO 17020 para la investigación de accidentes de tránsito. Versión vigente: [20].
- [16] 법제처 (2026). [「도로교통법」(법률 제21728호, 2026. 12. 3. 시행) [Road Traffic Act (Act No. 21728, effective Dec. 3, 2026)]](https://www.law.go.kr/법령/도로교통법). 국가법령정보센터 [Korean Law Information Center] — Article 6.
- [17] 장명순, 이성관, 김진수, 홍성민, 이강진 (2011). [운전자 인지반응시간의 시대적 진화 연구 [Study on the historical evolution of driver perception-reaction time]](https://koreascience.or.kr/article/JAKO201113663900912.pdf). 교통 기술과 정책 8(6).
- [18] Green, M. (2000). [“How Long Does It Take to Stop?” Methodological Analysis of Driver Perception-Brake Times](https://www.informahealthcare.com/doi/abs/10.1207/STHF0203_1). Transportation Human Factors 2(3), pp. 195–216.
- [19] Forensic Science Regulator (2024). Regulator's notification 02/2024: estimating vehicle speed from video footage. GOV.UK — capítulo 1 [15].
- [20] Forensic Science Regulator (2025). [Forensic science activities: statutory code of practice — version 2](https://www.gov.uk/government/publications/forensic-science-activities-statutory-code-of-practice-version-2/forensic-science-activities-statutory-code-of-practice-version-2-accessible). GOV.UK — vigente desde el 2 oct. 2025. La investigación de colisiones (INC 101) no es actividad sujeta al Código; la estimación de velocidad a partir de video sí lo es (capítulo 1).
