---
title: "Herramientas digitales de análisis en la práctica — topografía, diagramas, video y lectura de EDR"
lang: es
status: 초벌 검수 중
source_file: source/drafts/09_digital_tools_practice.md
source_commit: 0c2d955
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Herramientas digitales de análisis en la práctica — topografía, diagramas, video y lectura de EDR

Las herramientas de investigación de accidentes de tránsito se han ampliado desde cintas métricas y tiza hasta equipos láser de topografía, drones, programas de lectura de video y equipos de lectura de registradores de datos de eventos (EDR). Aunque las herramientas cambien, el principio es el mismo: fije puntos de referencia, mida, registre y verifique la exactitud de ese valor con un valor independiente. Este capítulo organiza la secuencia para practicar, con herramientas digitales, los contenidos tratados en el Capítulo 2 (medición del lugar de los hechos), el Capítulo 5 (EDR y video) y el Capítulo 10 (cálculo de reconstrucción). Los programas del laboratorio de práctica se utilizan como entorno de ejercicio. Para los principios generales de escaneo 3D y fotografía con dron, véase el [Capítulo 15](https://ekfxhr.github.io/csr-handbook/book/15-video-3d-drone.html) del *Crime Scene Examination Handbook*, y para la gestión de originales de video y fotografía, el [Capítulo 14](https://ekfxhr.github.io/csr-handbook/book/14-scene-photography.html) del mismo libro. Corresponde al nivel Profesional de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** métodos de operación y procedimientos de compra de productos específicos, análisis forense de dispositivos digitales como teléfonos móviles y sistemas de navegación vehicular (*Digital Forensic Criminal Investigation Handbook*), y detalles de legislación aeronáutica como autorizaciones de vuelo de drones.

## Objetivos de aprendizaje

- Aplicar, con herramientas digitales, el método para fijar el punto de impacto y los requisitos del diagrama del lugar de los hechos prescritos por el Reglamento de Investigación de Accidentes de Tránsito.
- Comparar usos y límites de cintas métricas, distanciómetros láser, estaciones totales, posicionamiento satelital (GNSS), escáneres láser y fotogrametría con dron.
- Ubicar por separado puntos de referencia y puntos de control, y calcular la raíz del error cuadrático medio (RMSE) a partir de los residuos de los puntos de control.
- Separar el material original del material de trabajo y dejar documentado el proceso de tratamiento para que otra persona pueda obtener el mismo resultado.
- Incorporar resultados de lectura de video y registrador de datos de eventos, junto con mediciones del lugar de los hechos, al cálculo de reconstrucción.

## Conceptos clave

- **Exactitud y precisión.** La exactitud es el grado de cercanía al valor verdadero y la precisión es el grado de dispersión cuando se repite la misma medición. La precisión se mide mediante mediciones repetidas y la exactitud mediante comparación con una referencia más exacta (estación total, posicionamiento RTK) [3] [6].
- **Puntos de referencia y puntos de control.** Los puntos de referencia (puntos de control en tierra, GCP) se usan para ajustar las coordenadas del resultado, y los puntos de control (de verificación) se usan únicamente para comprobar el resultado. Si se usa el mismo punto para ambas tareas, el error aparenta ser menor [2].
- **Original y copia de trabajo.** El original se conserva sin alteración y el procesamiento se realiza sobre una copia. Cada vez que se copia, se registra un valor hash [8].
- **Registro de procesamiento.** Deje constancia de qué programa (número de versión), qué configuración y en qué orden se realizó el procesamiento. Con un registro, un revisor puede reproducir el mismo resultado [5].
- **Validación.** Confirme de antemano si el método funciona adecuadamente para el caso y consigne ese estado en el informe [5] [4].

## 1. Qué exigen las normas coreanas

| Norma | Contenido | Punto a observar con herramientas digitales |
|---|---|---|
| Equipo de investigación (Artículo 3) | Preparar equipos de medición como cintas métricas, ruedas de medición y alcoholímetros, cámara apta para fotografía nocturna, lámparas de señalización de escena y similares [1] | Equipos de topografía, drones y escáneres no figuran por separado en la lista del Reglamento. Al usarlos, anote nombre del equipo, versión y estado de calibración en el expediente |
| Fijación del punto de impacto (Artículo 11(1)) | Método de dos puntos, midiendo la distancia desde dos puntos de origen al punto requerido, y método de tres puntos, midiendo desde tres puntos de origen [1] | Una estación total y el GNSS responden al mismo principio de medir distancia y dirección desde puntos de referencia. Conserve posiciones y nombres de los puntos de origen (referencia) |
| Puntos a confirmar (Artículo 11(2)) | Trayectoria, punto de posible descubrimiento, punto de reconocimiento del peligro y medidas de emergencia, punto de colisión, punto de caída, posición de testigos, huellas de neumáticos, etc. [1] | Asigne un nombre a cada punto y use el mismo nombre en la bitácora de medición y en el diagrama |
| Diagrama del lugar de los hechos (Artículo 14) | Vista en planta a escala 1:400 por principio, vista tridimensional si es necesario, indicación de dirección, puntos de trayectoria del infractor 1, 2 y 3, puntos de trayectoria de la víctima Ga, Na y Da, puntos en movimiento con línea punteada y puntos detenidos con línea continua, rango y nombre de quien elabora [1] | Un diagrama digital también utiliza escala, dirección y símbolos bajo las mismas reglas. Un modelo 3D corresponde a una vista tridimensional |
| Sistema de investigación en el lugar de los hechos (Artículo 4-2) | El agente de policía despachado al lugar ingresa, mediante teléfono móvil de servicio, los datos de preparación del diagrama y fotografías, vinculado al Sistema de Gestión de Trabajo de Policía de Tránsito (TCS) [1] | Conserve también como originales las fotografías y diagramas tomados con teléfono móvil y registre la hora de ingreso |

- El Ministerio de Ciencia y TIC y la Agencia Nacional de Policía de Corea iniciaron, en 2025, investigaciones sobre un sistema de análisis de accidentes de tránsito basado en inteligencia artificial como tarea de primer año de «Investigación y Desarrollo Adaptado a Escenas Policiales (Police Lab 3.0)». El objetivo es sintetizar información fragmentaria como videos de cámara de tablero y fotografías del lugar para reproducir la situación del accidente en tres dimensiones. El período del proyecto es 2025–2030 y el monto previsto ronda los 36 000 millones de wones [7]. Incluso si se introducen tales herramientas, el principio de que deben consignarse los fundamentos del resultado (material de entrada, procesamiento, validación) sigue siendo el mismo.

## 2. Comparación de herramientas

| Herramienta | Qué mide | Base de exactitud | Ventajas | Límites |
|---|---|---|---|---|
| Cinta métrica y rueda de medición | Distancia entre dos puntos | En mediciones repetidas, la distancia en línea recta con cinta métrica mostró poca dispersión [3] | Económicas y utilizables en cualquier lugar | Un escenario amplio consume mucho tiempo y el investigador permanece largo tiempo en la calzada |
| Distanciómetro láser | Distancia de un punto a otro | Especificaciones del equipo y certificado de calibración | Rápido | El punto de mira debe ser exacto |
| Estación total | Ángulo y distancia de cada punto desde un punto de referencia → coordenadas | Recomendada para medir el radio de una huella curva [9] | Conserva coordenadas de cada punto | Un punto sin línea de vista obliga a reubicar y reinstalar el equipo |
| Posicionamiento satelital (RTK GNSS) | Coordenadas de cada punto | Especificaciones de equipo en un estudio: 1–2 cm en planta, 2–3 cm en altura [2] | Adecuado para levantamiento de puntos de referencia | Se debilita entre edificios y árboles |
| Escáner láser terrestre | Nube de puntos de todo el lugar de los hechos | En una prueba extranjera en un lugar de accidente simulado, las distancias difirieron de las mediciones policiales con cinta hasta 6 cm en promedio (hasta 17 cm en la nube de puntos más gruesa) [2] | Registra huellas, vehículos y vía de una sola vez | Equipo costoso y puntos dispersos a distancia |
| Fotogrametría con dron | Ortoimagen y nube de puntos creadas desde fotografías | Según ubicación de puntos de referencia, 3–8 cm en planta, 4–40 cm en altura (estudio inferior) [2] | Registra un escenario amplio rápidamente; reduce tiempo en calzada | Con pocos puntos de referencia, el error de altura es grande. Restricciones de vuelo |

- Un valor obtenido por cálculo, como el radio de una curva, amplifica enormemente un pequeño error de medición. En un estudio coreano de mediciones repetidas, la desviación estándar del radio de curva fue grande, de unos 297 cm [3]. Mida varias veces el radio de una huella de derrape y, de ser posible, hágalo con estación total o escaneo láser [3] [9].

### Tabla de investigación — exactitud de la fotogrametría con dron

| Elemento | Contenido [2] |
|---|---|
| Prueba | Cuatro escenarios simulados de accidentes en España (longitud aprox. 220–660 m), dron pequeño clase 249 g (12 megapíxeles), vuelo a 40 m de altura |
| Referencia | Posicionamiento satelital RTK (1–2 cm en planta, 2–3 cm en altura), 12 configuraciones de puntos de referencia (espaciamiento 200, 150, 100 y 50 m) |
| Resultados | Con cuatro puntos de referencia, 6.5–8.0 cm en planta y 33.9–40.4 cm en altura. En la configuración más densa, 3.0–4.0 cm en planta y 3.6–5.0 cm en altura |
| Conclusión | El mejor resultado se obtuvo ubicando puntos de referencia alternados a ambos lados y en ambos extremos del escenario a intervalos de 50–100 m y volando en dos franjas superpuestas. Los autores concluyeron que puede obtenerse una RMSE inferior a 5 cm |
| Límites | Escenarios simulados, no accidentes reales; un solo modelo |

- Si hay pocos puntos de referencia, el error en altura se vuelve mucho mayor que el error en planta [2]. Al usar material de dron para pendiente (Capítulo 10) o diferencia de altura (cálculo de caída), ubique puntos de control de altura por separado.

## 3. Práctica 1 — diseño y levantamiento de puntos de referencia y puntos de control

1. **Fije puntos de referencia.** Elija dos o más objetos fijos que permanezcan tras el accidente (centro de tapa de alcantarilla, esquina de acera, base de poste) y asígneles nombres (métodos de dos y tres puntos del Artículo 11) [1].
2. **Abra una bitácora de medición.** Anote nombre del punto, método de medición, valor, responsable y hora. «Medición del lugar de los hechos» del laboratorio de práctica exporta la bitácora en CSV.
3. **Mida huellas y vehículos.** Mida primero lo propenso a desaparecer (Capítulo 2). Para huellas, mida inicio, fin y puntos de inflexión; para una curva, cuerda y flecha; y para un vehículo, los cuatro puntos de contacto de neumáticos.
4. **Cuando use dron o escáner.** Ubique puntos de control por separado de los puntos de referencia. No introduzca los puntos de control en el procesamiento; mídalos aparte con cinta métrica o estación total [2].
5. **Mida la misma distancia por dos métodos.** Para un valor que altere la conclusión, como la longitud de una huella, mídalo con cinta métrica y con topografía por coordenadas y compare.

![Disposición de puntos de referencia y puntos de control en fotogrametría con dron (diagrama conceptual)](../../fig51_gcp_checkpoints.svg)

### Cálculo del autor (valores supuestos) — obtención de RMSE a partir de residuos de puntos de control

- En un levantamiento con dron, los residuos en planta de cinco puntos de control fueron 2.1, 3.4, 1.8, 4.6 y 2.9 cm.
- RMSE = √(Σd² ÷ n) = √((2.1² + 3.4² + 1.8² + 4.6² + 2.9²) ÷ 5) ≈ 3.1 cm. Es un poco mayor que la media (3.0 cm), porque un residuo grande pesa más.
- Si los residuos en altura son 3.0, 6.5, 4.2, 9.8 y 5.1 cm, la RMSE de altura ≈ 6.2 cm. Si un bordillo de 20 cm de desnivel se mide con este material, el error puede alcanzar el 30% del resultado. Mida la altura del bordillo por separado con cinta métrica.
- En el informe, escriba: «cinco puntos de control, RMSE en planta 3.1 cm, RMSE en altura 6.2 cm (programa de procesamiento y versión, número de puntos de referencia)».

## 4. Práctica 2 — elaboración de un diagrama

- **Escala y precisión.** En un diagrama 1:400, 1 mm equivale a 0.4 m en la realidad [1]. Como solo el grosor de la línea cambia el valor decenas de centímetros, una distancia usada en cálculos no se mide sobre el diagrama; se utiliza el valor de la bitácora de medición.
- **Símbolos y líneas.** Puntos de trayectoria del infractor 1, 2 y 3; puntos de trayectoria de la víctima Ga, Na y Da; movimiento con línea punteada; detención con línea continua; indicación de dirección [1]. En un diagrama digital, separe capas para distinguir puntos medidos, huellas, vehículos y trayectorias estimadas.
- **Distinción entre valores medidos y estimados.** Distinga los puntos medidos de los trazados por cálculo o estimación (punto estimado de colisión, trayectoria estimada) con distintos símbolos o líneas e indíquelos en la leyenda.
- **Modelo 3D.** Una nube de puntos o modelo 3D puede utilizarse como vista tridimensional (Artículo 14(3)) [1]. Para un valor medido sobre un modelo, consigne de qué material (nombre de la nube de puntos, versión de procesamiento) se obtuvo.

## 5. Práctica 3 — lectura de video

1. Asegure el archivo original, deje un valor hash y luego trabaje sobre una copia [8] (Capítulo 5).
2. Verifique el intervalo real entre fotogramas. Los grabadores suelen almacenar solo algunos fotogramas a intervalos irregulares [4].
3. Fije dos puntos fijos visibles en el video y mida la distancia entre ambos en el lugar de los hechos (Práctica 1).
4. Con «Análisis de velocidad en video» del laboratorio de práctica, encuentre los fotogramas de paso por ambos puntos fijos y obtenga la velocidad en un rango de un fotograma antes y después.
5. Anote en el informe el estado de validación del método, la incertidumbre y la revisión por un segundo profesional [4].

## 6. Práctica 4 — lectura de un informe de registrador de datos de eventos (EDR)

1. Indique si el modelo de vehículo admite lectura, así como el equipo de lectura y las versiones de software (Capítulo 5).
2. Lea los datos previos al choque (velocidad, acelerador, frenado, dirección) en orden cronológico y aclare que el tiempo 0 es el punto de inicio de registro (Capítulo 5).
3. Lea el delta-V máximo y su dirección y compárelos con los cálculos de cantidad de movimiento y delta-V del Capítulo 10.
4. Con un informe de práctica de «Lectura de EDR» del laboratorio de práctica, ejercite expresar la velocidad inmediatamente previa a la colisión, el inicio del frenado y el delta-V máximo como rangos.

## 7. Práctica 5 — conexión con cálculo y simulación

- Ingrese los valores de las Prácticas 1–4 en la Calculadora de reconstrucción del laboratorio de práctica. Para un valor con rango, ingrese tanto el mínimo como el máximo (Capítulo 10).
- Los valores ingresados en el Simulador de colisiones (masa, punto de colisión, posición final) se toman de la bitácora de medición, y se registra la diferencia entre el resultado de simulación y los valores medidos (Capítulo 12).
- Al finalizar, verifique que el mismo valor sea idéntico en la bitácora de medición, diagrama, tabla de cálculo e informe.

## Uso del laboratorio de práctica

- Reciba un número de caso del Generador de casos y realice las Prácticas 1–5 en secuencia como un único caso. Un mismo número de caso corresponde al mismo caso para todos, por lo que pueden compararse resultados por grupo.
- Practique adjuntar el CSV y el PNG en planta de «Medición del lugar de los hechos» como apéndice de un informe.

## Preguntas y respuestas en juicio

**P.** El diagrama del testigo se elaboró a partir de fotografías con dron; ¿cómo conoce su exactitud?
**R.** Medí por separado con cinta métrica y estación total cinco puntos de control no utilizados en el procesamiento y los comparé. La raíz del error cuadrático medio en planta fue de unos 3 cm y en altura de unos 6 cm. Una distancia usada para la conclusión, como la longitud de una huella, la volví a medir con cinta métrica y confirmé que coincidía.

**P.** ¿El punto de colisión del diagrama es medido o estimado?
**R.** Es estimado. En el diagrama, los puntos medidos se trazaron con símbolos de línea continua y los estimados con símbolos distintos, y los fundamentos de estimación (inicio de escombros, posición del surco) figuran en la leyenda y en la tabla de cálculo del apéndice.

**P.** Si otra persona procesa el mismo material, ¿saldrá el mismo resultado?
**R.** Presenté las fotografías originales y los valores hash, el programa de procesamiento y versión, las coordenadas de los puntos de referencia y la configuración completa en el apéndice. Si se procesa con el mismo material y configuración, puede confirmarse el mismo resultado.

## Comparación por país

| Elemento | Corea | Reino Unido | Estados Unidos |
|---|---|---|---|
| Equipo según normas | Cintas métricas, ruedas de medición, etc. (Reglamento de Investigación de Accidentes de Tránsito, Artículo 3) [1] | Según el organismo | Según el organismo |
| Método de medición | Métodos de dos y tres puntos, diagrama 1:400 por principio [1] | Estación total y escaneo láser recomendados para huellas curvas [9] | Estaciones totales, escáneres y drones según el organismo |
| Validación de métodos | Sin criterio público | Se exige validación del método y consignación de su estado; notificación sobre estimación de velocidad en video [4] [5] | Según organismo y criterio de certificación |
| Investigación y desarrollo | Iniciada investigación de sistema de análisis de accidentes de tránsito con IA (2025, Police Lab 3.0) [7] | — | — |

### Qué criterio seguir

- **Método de medición.** Las normas coreanas fijan los métodos de dos y tres puntos y el principio de croquis a 1/400 [1], y el material de Estados Unidos recomienda la estación total o el escaneo láser para medir huellas curvas [9]. Las normas coreanas evitan no poder encontrar de nuevo el mismo punto; la recomendación estadounidense evita el error de medir una curva con cinta. Donde el error de la cinta es grande, como en las huellas curvas, es mejor medir con equipo. Extraiga y registre, a partir de las coordenadas tomadas con el equipo, las distancias de dos puntos de los puntos clave e imprima el croquis a 1/400, y se cumplen ambos criterios.
- **Validación del método.** Corea no tiene un criterio público. El Reino Unido exige validar los métodos e indicar su estado de validación [4] [5]. El error del resultado de una herramienta no validada es desconocido. Siga el criterio del Reino Unido: antes de usar un equipo o programa nuevo, pruébelo con un objeto de distancia conocida y registre en el informe el resultado y el nombre y la versión de la herramienta.

## Errores frecuentes

| Error | Práctica correcta |
|---|---|
| Usar los mismos puntos como referencia y control | No introducir los puntos de control en el procesamiento [2] |
| Usar altura y pendiente de un diagrama de dron tal cual | Ubicar puntos de control de altura y medir la pendiente por separado [2] |
| Medir un diagrama con regla y usar ese dato en cálculos | Usar los valores de la bitácora de medición |
| Trazar puntos medidos y estimados con el mismo símbolo | Separarlos mediante símbolo y leyenda |
| No dejar versión ni configuración del programa de procesamiento | Presentar el registro de procesamiento como apéndice [5] |
| Trabajar sobre el archivo original | Conservar el original y trabajar sobre copia dejando valor hash [8] |

## Lista de verificación

- [ ] Se fijaron dos o más puntos de referencia como objetos fijos y se les asignaron nombres
- [ ] Se registraron método, valor, responsable y hora en la bitácora de medición
- [ ] Se ubicaron puntos de control por separado y se calculó la RMSE
- [ ] Se midió por dos métodos una distancia empleada para la conclusión
- [ ] Se incluyeron escala, dirección, símbolos y leyenda en el diagrama distinguiendo puntos medidos y estimados
- [ ] Se dejaron valores hash de originales de video, EDR y fotografías
- [ ] Se consignaron nombres y versiones de equipos y programas y estado de calibración
- [ ] Se verificó que los valores coincidan en bitácora, diagrama, tabla de cálculo e informe

## Puntos clave

- Las herramientas digitales también siguen el principio de los métodos de dos y tres puntos: «mida desde puntos de referencia, registre y verifique con un valor independiente» [1].
- En fotogrametría con dron, según la ubicación de los puntos de referencia, el error varía desde varios centímetros en planta hasta decenas de centímetros en altura [2]. Consigne juntos puntos de control y RMSE.
- Un diagrama es una representación gráfica del resultado; la base del cálculo es la bitácora de medición.
- Deben conservarse el original, el registro de procesamiento y el estado de validación para que otra persona pueda confirmar el mismo resultado [4] [5] [8].

## Ejercicios

1. Al fijar un mismo punto mediante los métodos de dos y tres puntos del Artículo 11 del Reglamento de Investigación de Accidentes de Tránsito, explique la ventaja del método de tres puntos desde la perspectiva del error.
2. Si los residuos en planta de seis puntos de control son 1.5, 2.8, 3.9, 2.2, 6.1 y 2.4 cm, obtenga la RMSE y calcule cómo varía si se elimina el punto de 6.1 cm. Analice si puede eliminarse ese punto.
3. Obtenga a qué distancia real equivale un grosor de línea de 0.5 mm en un diagrama 1:400 y explique por qué la longitud de una huella no debe medirse sobre el diagrama.
4. Con un caso del Generador de casos del laboratorio de práctica, realice las Prácticas 1–5 y elabore una bitácora de medición, diagrama, tabla de cálculo y un párrafo de conclusión.
5. Pretende obtener el desnivel de un accidente por caída a partir de un diagrama con dron. Redacte, como plan, la ubicación necesaria de puntos de control y los valores a medir por separado.

## Referencias

- [1] 경찰청 (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정)](https://www.law.go.kr/행정규칙/교통사고조사규칙) [Korean National Police Agency (2026). Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026)]. National Law Information Center — Articles 3, 4-2, 11, and 14.
- [2] Pérez, J. A., Gonçalves, G. R., Morillo Barragan, J. R., Fuentes Ortega, P., Caracol Palomo, A. A. M. (2024). [Low-cost tools for virtual reconstruction of traffic accident scenarios](https://pmc.ncbi.nlm.nih.gov/articles/PMC11064080). Heliyon 10(9), e29709. doi:10.1016/j.heliyon.2024.e29709 — diseño del ensayo, tablas 3 y 5–7. Los valores del escáner láser provienen del resumen del estudio previo citado por este artículo, Kamnik, Nekrep Perc y Topolšek (2020, Accident Analysis & Prevention 135, 105391, doi:10.1016/j.aap.2019.105391). Pérez et al. citan este estudio como «4–6 mm», pero el resumen original informa una diferencia absoluta media de hasta 6 cm respecto de las mediciones policiales, y de hasta 17 cm en la nube de puntos más gruesa.
- [3] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성](https://koreascience.kr/article/JAKO201019547059776.pdf) [Measurement uncertainty in vehicle crash analysis]. 대한교통학회지 28(3), 119–130쪽.
- [4] Forensic Science Regulator (2024). [Regulator's notification 02/2024: estimating vehicle speed from video footage](https://www.gov.uk/government/publications/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage-accessible). GOV.UK.
- [5] Forensic Science Regulator (2024). [Forensic science providers: validation (FSR-G-201), Issue 2](https://www.gov.uk/government/publications/forensic-science-providers-validation). GOV.UK.
- [6] JCGM (2008). [JCGM 100:2008 Evaluation of measurement data — Guide to the expression of uncertainty in measurement](https://www.bipm.org/en/doi/10.59161/jcgm100-2008e). BIPM.
- [7] 과학기술정보통신부, 경찰청 (2025. 7. 21.). [치안현장 맞춤형 연구개발(폴리스랩3.0) 신규과제 착수보고회 개최](https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3186021) [Ministry of Science and ICT, Korean National Police Agency (July 21, 2025). Holding of a kickoff meeting for new tasks in Research and Development Tailored to Policing Scenes (Police Lab 3.0)]. 보도자료(2025. 7. 22. 조간) [press release (for morning papers of July 22, 2025)].
- [8] SWGDE (2025). [Best Practices for Maintaining the Integrity of Imagery, 17-I-001-1.1](https://www.swgde.org/wp-content/uploads/2025/03/2025-03-03-Best-Practices-for-Maintaining-the-Integrity-of-Imagery-17-I-001-1.1.pdf). SWGDE.
- [9] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — medición del radio de las huellas curvas.
