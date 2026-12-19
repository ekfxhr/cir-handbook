---
title: "Registros electrónicos y video — EDR y análisis de velocidad en video"
lang: es
status: 초벌 검수 중
source_file: source/drafts/05_edr_video.md
source_commit: e6fc68d
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Registros electrónicos y video — EDR y análisis de velocidad en video

En un accidente de tránsito actual quedan más circunstancias en los dispositivos de grabación que sobre la superficie vial. El registrador de datos de eventos (EDR) de un vehículo almacena la velocidad, el pedal del acelerador y el frenado durante los pocos segundos inmediatamente anteriores a la colisión, y las cámaras de tablero y de CCTV graban el lugar del accidente. Sin embargo, los dispositivos de grabación registran únicamente elementos predefinidos bajo condiciones establecidas, y la hora y las imágenes de video no pueden darse por confiables tal cual. Este capítulo explica cómo obtener registros electrónicos y videos, leer sus valores y señalar sus limitaciones. Para procedimientos de incautación e imagen forense de indicios digitales, véase el Capítulo 20 del *Crime Scene Examination Handbook* (https://ekfxhr.github.io/csr-handbook/book/20-packaging-custody.html) y el volumen complementario, el *Digital Forensic Investigation Handbook* (https://ekfxhr.github.io/dfi-handbook/). Corresponde al nivel Intermedio de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** técnicas de investigación penal como consultas de registros de comunicaciones y ubicación, ni procedimientos penales para rastrear y arrestar un vehículo grabado en video. Este capítulo llega hasta obtener y leer registros y videos y señalar sus limitaciones.

## Objetivos de aprendizaje

- Explicar las disposiciones legales coreanas y la norma estadounidense relativas a los registradores de datos de eventos.
- Enumerar los elementos registrados por un registrador de datos de eventos y sus limitaciones.
- Indicar qué debe verificarse al obtener la velocidad a partir de videos de cámara de tablero y CCTV.
- Explicar los requisitos de calidad (validación, incertidumbre y revisión) exigidos para la estimación de velocidad en video.

## Conceptos clave

- **Obtenga los dispositivos de grabación antes de que se pierda el registro.** Las normas policiales exigen que el investigador verifique si el vehículo infractor cuenta con un dispositivo de grabación de video que almacene registros de conducción y su contenido (Reglamento de Investigación de Accidentes de Tránsito [Traffic Accident Investigation Rules], Artículo 12, inciso 7) [1]. Este dispositivo de grabación de video es un dispositivo como la cámara de tablero; es distinto del registrador de datos de eventos (EDR; Ley de Gestión de Vehículos Motorizados, artículo 29-3) y del tacógrafo digital (DTG; Ley de Seguridad del Transporte, artículo 55). Los registros se sobrescriben o eliminan, por lo que debe decidirse primero en el lugar de los hechos si se obtendrán.
- **Los valores registrados son valores sujetos a condiciones.** Si las ruedas motrices están en el aire, el vehículo comienza a deslizarse lateralmente o las ruedas se bloquean por frenado brusco, «la velocidad de rotación de las ruedas no guardará relación con la velocidad del vehículo sobre la vía» [4]. La velocidad mostrada en el rótulo de una cámara de tablero suele provenir de GPS y «tendrá un retraso de un segundo o más respecto de los eventos grabados, según el dispositivo» [4].
- **La velocidad por video es una medición.** El Forensic Science Regulator (FSR) del Reino Unido trata la estimación de velocidad vehicular a partir de video como una actividad de ciencia forense y exige validación del método, evaluación de la incertidumbre y revisión por un segundo profesional [5].

## 1. Registrador de datos de eventos (EDR)

### Normas coreanas (Corea)

- El fabricante o vendedor de vehículos motorizados debe instalar un registrador de datos de eventos en los vehículos prescritos por Ordenanza del Ministerio de Tierra, Infraestructura y Transporte, y debe informar al comprador sobre dicha instalación (Ley de Gestión de Vehículos Motorizados [Motor Vehicle Management Act], Artículo 29-3(1) y (2)) [2].
- Si una persona prescrita por Ordenanza del Ministerio de Tierra, Infraestructura y Transporte, como el propietario del vehículo, lo solicita, el fabricante o vendedor debe proporcionar el contenido registrado y un informe de análisis (párrafo (3) del mismo Artículo) [2].
- El fabricante o vendedor debe poner a disposición en el mercado equipos para extraer los registros (equipos de extracción de datos de eventos), y ninguna persona puede proporcionar falsamente registros o resultados de análisis (párrafos (4) y (6) del mismo Artículo, incorporados en 2024) [2].

### Norma estadounidense

- La Administración Nacional de Seguridad del Tráfico en las Carreteras de EE. UU. (NHTSA) prescribe, en 49 CFR Part 563, los elementos, formato y condiciones de extracción que debe registrar un vehículo equipado con un registrador de datos de eventos [3].
- Entre los elementos registrados comunes se incluyen la velocidad indicada del vehículo, la posición del pedal del acelerador (o mariposa), si se aplicó el pedal de freno, el estado del cinturón de seguridad del conductor y el cambio de velocidad en la colisión (delta-V) (563.7) [3].
- El registro previo al choque fue durante mucho tiempo de 5 segundos a 2 veces por segundo (2 Hz). La norma modificada de 2024 amplió esto a 20 segundos a 10 veces por segundo (10 Hz) [6].
- La norma modificada de 2026 retrasa su aplicación, implementándola en etapas al 25% de los vehículos producidos desde el 1 de septiembre de 2028, 50% en 2029, 75% en 2030 y 100% desde el 1 de septiembre de 2031 [7]. Por ello, la mayoría de los vehículos que se encuentran actualmente en los lugares de los hechos siguen teniendo registro de 5 segundos.

### Limitaciones del registro

| Limitación | Contenido | Fuente |
|---|---|---|
| Intervalo de registro | El registro suele ser de unas centésimas de segundo a pocos segundos | [4] |
| Momento de registro | El evento que activó el registro puede diferir de la colisión investigada (colisiones múltiples) | [4] |
| Cifrado | El registro puede estar cifrado | [4] |
| Velocidad de rueda | Si las ruedas estaban en el aire, deslizando o bloqueadas, no es velocidad sobre la vía | [4] |
| Precisión temporal | Los datos previos al choque y los del choque son asíncronos en el tiempo. El tiempo previo admite un error de -0.1–1.0 segundos (nota a 563.7) | [3] |

### Procedimiento de extracción

1. Confirme el fundamento para obtener el vehículo (incautación o entrega voluntaria) y el alcance de la extracción (Capítulo 20 del *Crime Scene Examination Handbook*, https://ekfxhr.github.io/csr-handbook/book/20-packaging-custody.html).
2. Antes de la extracción, fotografíe el estado del vehículo, estado de encendido, tablero de instrumentos y conexión de la batería.
3. Defina con el especialista en extracción cómo el corte de energía y la desconexión de la batería afectan el registro. Registre el vehículo antes de manipularlo.
4. Anote la herramienta de extracción, versión, número de identificación vehicular, hora de extracción y responsable, y conserve el archivo de extracción original y el informe. Deje un valor hash (Capítulo 16 del *Digital Forensic Investigation Handbook*, https://ekfxhr.github.io/dfi-handbook/book/16-hash.html).
5. Contraste la interpretación con los daños del vehículo, huellas de neumáticos y marcas en la superficie vial, y video. No extraiga una conclusión de un único registro.


**Registro de extracción del EDR (modelo)**

| Elemento | Qué registrar |
|---|---|
| Vehículo | Modelo, número de identificación vehicular, fundamento de su aseguramiento (incautación o entrega voluntaria) |
| Extracción | Herramienta de extracción y versión, hora de extracción, responsable |
| Estado del vehículo | Estado del encendido, conexión de la batería, números de fotografía del tablero |
| Productos | Nombres de archivo de la extracción original y del informe, valor hash de cada archivo |
| Copias | Para cada copia: quién la hizo, cuándo y su valor hash |

> **Límite.** Los detalles de la incautación, la generación de imágenes y los procedimientos de hash se tratan en los [capítulos 15](https://ekfxhr.github.io/dfi-handbook/book/15-scene-record.html) y [16](https://ekfxhr.github.io/dfi-handbook/book/16-hash.html) del *Digital Forensic Investigation Handbook*; este libro trata la interpretación de los valores registrados y su contraste con otras pruebas.

- Las instituciones de capacitación en el extranjero ofrecen el uso de EDR como cursos separados. IPTM en Estados Unidos imparte *Event Data Recorder Use in Traffic Crash Reconstruction - Level I y Level II* (40 horas cada uno) y un curso de técnico de herramienta CDR (16 horas; 8 horas para algunos modelos) [8].

## 2. Otros registros vehiculares y de conducción

| Registro | Características | Limitaciones | Fuente |
|---|---|---|---|
| Tacógrafo (registrador de conducción) | Registra la velocidad cada 1 segundo (algunos cada 0.25 segundos en un choque) | El error de calibración aparece como porcentaje y suele poder corregirse. El archivo de velocidad suele sobrescribirse en 14 días | [4] |
| Dispositivos de gestión de flota y seguros | Calculan la velocidad cada segundo | A menudo muestran solo promedios por minuto y la precisión del acelerómetro puede ser insuficiente en maniobras bruscas | [4] |
| Navegación (GPS) | Posición y hora | La precisión suele ser de unos pocos metros | [4] |
| Teléfono móvil | Posición y velocidad | El suavizado y filtrado pueden ocultar cambios bruscos de velocidad (incluida una colisión), y el algoritmo suele no revelarse | [4] |

- En Corea, recopilar indicios como los registros de un tacógrafo digital (DTG) instalado conforme al Artículo 55 de la Ley de Seguridad Vial se incluye entre los asuntos de investigación de accidentes de tránsito (Decreto de Ejecución de la Ley de Tráfico Vial, Artículo 32, inciso 7) [9].

## 3. Video de cámara de tablero y CCTV

### Obtención

- Verifique de inmediato en el lugar de los hechos las ubicaciones y períodos de retención de las cámaras del vehículo accidentado, vehículos cercanos y CCTV de edificios y vías. Muchos dispositivos tienen períodos de retención breves.
- Obtenga el archivo original. Regrabar la pantalla de un monitor con un teléfono móvil reduce drásticamente la resolución, pierde metadatos y puede alterar la tasa de fotogramas [4].
- Conserve el original sin cambios y revise y procese una copia. Deje un valor hash cada vez que se copie (Capítulo 16 del *Digital Forensic Investigation Handbook*, https://ekfxhr.github.io/dfi-handbook/book/16-hash.html) [10].

### Tiempo y fotogramas

- La mayoría de las cámaras de CCTV graban a 25 o 30 fotogramas por segundo, pero los grabadores suelen almacenar solo algunos fotogramas y a intervalos irregulares. Por lo tanto, el intervalo real entre fotogramas debe verificarse y explicarse [4].
- Algunos videos no muestran la hora o solo la muestran hasta el segundo, y los archivos exportados pierden metadatos con facilidad [4].
- La indicación de velocidad en una imagen de cámara de tablero proviene de GPS y puede tener un retraso superior a 1 segundo. Es preferible obtener la velocidad midiendo el tiempo en que el vehículo pasa por puntos fijos como marcas viales o estructuras [4].

### Estimación de velocidad — requisitos de calidad

La notificación del FSR del Reino Unido (2024) exige lo siguiente para la estimación de velocidad por video [5].

| Requisito | Contenido |
|---|---|
| Competencia | Un marco de competencias que establezca las habilidades y conocimientos específicos necesarios y cómo se mantiene la competencia |
| Validación | Validar todos los métodos e indicar en la declaración el estado de validación y por qué el método es confiable |
| Selección del método | Elegir un método adecuado para el caso considerando iluminación, número de fotogramas, densidad de píxeles y posición de la cámara |
| Incertidumbre | Evaluar la incertidumbre derivada de mediciones en el lugar, posicionamiento, calidad del video y problemas de cámara. Un rango demasiado estrecho o genérico puede distorsionar la realidad |
| Revisión | Verificar los hallazgos críticos y someter el informe a revisión por un segundo profesional |

- Esta notificación fue motivada por resultados insatisfactorios de algunas organizaciones en una prueba de aptitud. Al momento de la notificación, ninguna organización cumplía los requisitos del Código de Prácticas (incluida la acreditación ISO/IEC 17025) [5].

### Práctica — obtención de la velocidad media a partir de tiempos de paso por puntos fijos

![Method of obtaining average speed from the number of frames taken to pass two fixed points in video](../../fig43_video_points.svg)


1. En el video, seleccione dos puntos fijos (como una línea de detención y el extremo de un cruce peatonal) por los que pase la misma parte del vehículo (como el centro de la rueda delantera).
2. Mida la distancia d entre ambos puntos fijos en el lugar de los hechos (Capítulo 2).
3. Halle los números de fotograma al pasar por cada punto fijo y obtenga el tiempo t usando el intervalo real verificado entre fotogramas.
4. Velocidad media v = d ÷ t. Calcule también el efecto del error de medición de distancia y de una diferencia de un fotograma (1 fotograma en cada sentido), y exprese el resultado como rango.

- Ejemplo: 12.0 m entre puntos fijos, 27 fotogramas a un intervalo real de 1/30 segundo → t = 0.90 segundos, v = 13.3 m/s (unos 48 km/h). Si la lectura de fotograma varía en 1 fotograma en cada sentido, 26–28 fotogramas → 12.9–13.8 m/s (unos 46–50 km/h). Redacte la conclusión como rango.

- Ejemplo de sensibilidad (cálculo del autor, valores supuestos): al cambiar uno por uno los datos de entrada del ejemplo anterior se ve a cuál es más sensible la conclusión.

| Dato cambiado | Distancia d | Fotogramas | Intervalo entre fotogramas | t | Velocidad |
|---|---|---|---|---|---|
| Base | 12.0 m | 27 | 1/30 s | 0.90 s | 13.3 m/s (unos 48 km/h) |
| Lectura de fotograma ±1 | 12.0 m | 26–28 | 1/30 s | 0.87–0.93 s | 12.9–13.8 m/s (unos 46–50 km/h) |
| Distancia ±0.3 m y fotogramas ±1 a la vez | 11.7–12.3 m | 28–26 | 1/30 s | 0.93–0.87 s | 12.5–14.2 m/s (unos 45–51 km/h) |
| Intervalo real de 1/25 s, calculado como 1/30 s | 12.0 m | 27 | 1/25 s | 1.08 s | 11.1 m/s (unos 40 km/h) |

- En este ejemplo, un intervalo entre fotogramas mal conocido produce un error mayor que los errores de distancia o de lectura de fotograma. Por eso no se usa tal cual la frecuencia de fotogramas de la información del archivo y primero se verifica el intervalo real de grabación [4].

## En accidentes con solo daños materiales

- Las controversias en accidentes con solo daños materiales se resuelven mayoritariamente con video de cámara de tablero. Reciba los archivos originales de las partes y vehículos testigos, y verifique y anote la diferencia entre la hora grabada y la hora real.
- Cuando se indique velocidad únicamente a partir de video, escríbala como rango como en la práctica anterior y utilice la velocidad en pantalla solo como referencia [4].

## Comparación por país

| Elemento | Corea | Estados Unidos | Reino Unido |
|---|---|---|---|
| Base legal del EDR | Ley de Gestión de Vehículos Motorizados, Artículo 29-3 (instalación, aviso, provisión de información, distribución de equipos de extracción, prohibición de provisión falsa) [2] | 49 CFR Part 563 (elementos registrados y formato) [3], aplicación gradual de 20 segundos a 10 Hz (2028–2031) [6] [7] | — |
| Estimación de velocidad por video | No existe estándar coreano publicado | — | Actividad sujeta al Código de Prácticas; acreditación ISO/IEC 17025, validación, incertidumbre y revisión [5] |
| Capacitación | No existe estándar coreano publicado | Cursos EDR Nivel I y II, técnico de herramienta y análisis de movimiento en video [8] | — |

### Qué criterio seguir

- **EDR.** La Ley de Gestión de Vehículos de Motor de Corea regula la instalación, el aviso, la entrega de información y las herramientas de extracción [2], y el 49 CFR Part 563 de Estados Unidos fija los elementos de datos registrados y su formato [3]. Los dos criterios tratan etapas distintas y no se contradicen. Siga el procedimiento legal coreano para obtener y entregar los datos y, al leer los valores registrados, compruebe las definiciones de los elementos de la Part 563 (intervalo y rango de registro) e interprete los valores según ellas.
- **Estimación de velocidad a partir de video.** Corea no tiene un criterio público. El Reino Unido somete esta actividad a su Código de Práctica y exige acreditación 17025, validación del método, incertidumbre y revisión [5]. El riesgo que estos requisitos evitan es dar un único valor de velocidad ocultando los errores que provienen del intervalo entre cuadros y de la distorsión de la lente. Siga el criterio del Reino Unido: valide el método de antemano, exprese el resultado como rango y haga que otra persona recalcule con el mismo material.

## Errores frecuentes

| Error | Corrección |
|---|---|
| Usar el número de velocidad en la imagen de la cámara de tablero como velocidad de colisión | Existe retraso de GPS. Obténgala a partir de tiempos de paso por puntos fijos [4] |
| Confiar en la tasa de fotogramas indicada en la información del archivo | Verifique el intervalo real de almacenamiento [4] |
| Obtener video grabando un monitor con un teléfono móvil | Reciba el archivo original [4] |
| Usar la velocidad de rueda del EDR incluso en un tramo de deslizamiento | En tramos de deslizamiento, bloqueo o en el aire no representa velocidad sobre la vía [4] |
| Extraer una conclusión de un único registro | Contraste con daños, huellas y video |
| Expresar la velocidad por video como un único valor | Exprese la incertidumbre como rango [5] |

## Lista de verificación

- [ ] Se verificaron en el lugar los dispositivos de grabación y períodos de retención del vehículo accidentado, vehículos cercanos y CCTV
- [ ] Se registró el fundamento de obtención (incautación o entrega voluntaria) y el alcance
- [ ] Se fotografió el estado del vehículo antes de extraer el EDR y se anotaron herramienta, versión, hora y responsable
- [ ] Se conservaron los archivos originales y los valores hash
- [ ] Se verificaron el intervalo real entre fotogramas del video y la diferencia horaria
- [ ] Se expresó la velocidad como rango y se dejó el fundamento del método y la incertidumbre
- [ ] Se contrastó la conclusión con daños vehiculares y huellas de neumáticos y marcas en la superficie vial

## Ejercicios

1. El CCTV de una intersección muestra un vehículo pasando la línea de detención y cruzando el cruce peatonal. Redacte, en orden, qué debe medirse en el lugar de los hechos y qué verificarse en el video para obtener su velocidad.
2. En el ejemplo de este capítulo, si la distancia entre los puntos fijos pudiera variar ±0.1 m, calcule cómo cambia el rango de velocidad.
3. El registro EDR muestra una velocidad de 0 km/h 1 segundo antes de la colisión. Redacte tres posibles explicaciones (pista: bloqueo de ruedas, tiempo de registro).

## Referencias

- [1] Korean National Police Agency (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정) [Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026; unofficial translation)]](https://www.law.go.kr/행정규칙/교통사고조사규칙). Korean Law Information Center.
- [2] 「자동차관리법」(법률 제21817호, 2026. 12. 17. 시행) [Motor Vehicle Management Act (Act No. 21817, effective Dec. 17, 2026)]. [Korean Law Information Center](https://www.law.go.kr/법령/자동차관리법). Article 29-3.
- [3] NHTSA. [49 CFR Part 563 — Event Data Recorders](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-563). eCFR.
- [4] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society. Apéndice A (pp. 49–57).
- [5] Forensic Science Regulator (2024). [Regulator's notification 02/2024: estimating vehicle speed from video footage](https://www.gov.uk/government/publications/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage-accessible). GOV.UK.
- [6] NHTSA (2024). [Event Data Recorders, Final Rule, 89 FR 102810](https://www.govinfo.gov/content/pkg/FR-2024-12-18/html/2024-29862.htm). Federal Register.
- [7] NHTSA (2026). [Event Data Recorders, Final Rule (phase-in), Docket NHTSA-2025-0050](https://www.govinfo.gov/content/pkg/FR-2026-05-18/html/2026-09849.htm). Federal Register 91(95).
- [8] Institute of Police Technology and Management. [ACTAR Approved Training at IPTM](https://iptm.unf.edu/ACTAR.html). University of North Florida.
- [9] 「도로교통법 시행령」(대통령령 제36881호, 2026. 12. 3. 시행) [Enforcement Decree of the Road Traffic Act (Presidential Decree No. 36881, effective Dec. 3, 2026)]. [Korean Law Information Center](https://www.law.go.kr/법령/도로교통법시행령). Article 32.
- [10] SWGDE (2025). [Best Practices for Maintaining the Integrity of Imagery, 17-I-001-1.1](https://www.swgde.org/wp-content/uploads/2025/03/2025-03-03-Best-Practices-for-Maintaining-the-Integrity-of-Imagery-17-I-001-1.1.pdf). SWGDE.
