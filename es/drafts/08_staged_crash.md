---
title: "Investigación de accidentes deliberados y simulados"
lang: es
status: 초벌 검수 중
source_file: source/drafts/08_staged_crash.md
source_commit: 0c2d955
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Investigación de accidentes deliberados y simulados

Los accidentes de tránsito se tramitan bajo la premisa de que ocurrieron por negligencia. Sin embargo, algunos accidentes son colisiones deliberadas, accidentes fabricados que no ocurrieron o reportes inflados más allá de la lesión o daño real. La labor del investigador de accidentes de tránsito (KNPA) no consiste en realizar una investigación penal a nivel de organización criminal, sino en confirmar con indicios si el accidente reportado ocurrió físicamente de esa manera. Este capítulo abarca los indicadores físicos que generan sospecha de intencionalidad o simulación, las mediciones y cálculos para confirmarlos y el manejo cuando se confirman. Para video y EDR véase el Capítulo 5, cálculo de velocidad y distancia el Capítulo 10, factores humanos el Capítulo 13 y comparación de daños vehiculares el Capítulo 4. Corresponde al nivel Profesional de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** investigación penal de organizaciones de fraude de seguros y cómplices, rastreo de cuentas de pago de seguros y comunicaciones, consultas a datos de aseguradoras y del Servicio de Supervisión Financiera, interrogatorio de sospechosos y revisión de la pertinencia de hospitalizaciones en instituciones médicas.

## Objetivos de aprendizaje

- Exponer las diferencias entre accidentes deliberados, accidentes simulados y exageración de lesiones o daños, y los criterios de resolución de cada uno.
- Medir, en video de cámara de tablero, conducta evasiva, aceleración y tiempo hasta la colisión, y usarlos como fundamento para juzgar la intencionalidad.
- Comparar distancia de cambio de carril y distancia de detención y calcular si la colisión pudo evitarse.
- Revisar, a partir del daño y el cambio de velocidad (delta-V), si el accidente y la lesión reclamados encajan físicamente.
- Registrar el resultado de la determinación y, si se confirma dolo definido, transferir el caso a la unidad competente.

## Conceptos clave

- **Criterios de resolución (Corea).** Un caso en que se lesiona o mata a otra persona o se daña un objeto con dolo definido no se tramita como accidente de tránsito, sino que se transfiere a la unidad funcional competente. Sin embargo, si el conductor pudo haberlo evitado, se tramita como accidente de tránsito (Reglamento de Investigación de Accidentes de Tránsito, Artículo 21(1) y (2)) [1].
- **Fraude de seguros.** Acto de engañar a una aseguradora sobre la ocurrencia, causa o contenido de un evento asegurado y reclamar el dinero del seguro (Ley Especial para la Prevención del Fraude de Seguros [Special Act on Prevention of Insurance Fraud], Artículo 2(1)) [2].
- **Tres tipos.** El fraude de seguros se divide, según exista o no planificación previa, en fraude de seguros duro (*hard insurance fraud*), en el que se presenta un reporte falso o un reclamo excesivo conforme a un plan previo, y fraude de seguros blando (*soft insurance fraud*), en el que se incumple el deber de declaración al contratar o se infla la lesión o el daño al momento del reclamo [9]. Los materiales de práctica de investigación penal coreanos también lo dividen en las mismas dos ramas [3]. Formulados como preguntas del investigador, son: ① ¿colisionó el conductor deliberadamente? (inducción deliberada), ② ¿ocurrió realmente ese accidente de esa manera? (simulación y manipulación), y ③ ¿pudo originarse tal lesión o daño a partir de ese accidente? (exageración).
- **Rol del investigador.** El investigador responde las tres preguntas con indicios físicos y registra los fundamentos. Determinar si se configura el delito de fraude e investigar penalmente a los cómplices corresponden a la etapa posterior a la transferencia.

## 1. Preguntas e indicios por tipo

| Tipo | Pregunta del investigador | Indicios principales | Capítulo relacionado |
|---|---|---|---|
| Inducción deliberada | Tras surgir el peligro, ¿intentó el conductor evitarlo o más bien avanzó hacia él? | Posición y velocidad en cada instante en ambas cámaras de tablero y CCTV, luces de freno y dirección, registros EDR de aceleración y frenado | Sección 2, Capítulos 5 y 10 |
| Simulación y manipulación | ¿Ocurre ese daño en el lugar, momento y forma reportados? | Presencia o ausencia de rastros en el lugar, emparejamiento de daños (altura, forma, intercambio de pintura), horas del video | Sección 3, Capítulos 2 y 4 |
| Exageración de lesiones o daños | ¿Podía producirse esa lesión con una colisión de esa magnitud? | Medición de daños de ambos vehículos, cálculo de velocidad de colisión y delta-V, posición de ocupante y cinturón de seguridad | Sección 4, Capítulos 4 y 10 |
| Sustitución de conductor u ocupante | ¿Quién viajaba en cada plaza? | Lesión del ocupante, rastros de bolsa de aire y cinturón de seguridad, posición del asiento, video (Apéndice 91, D3 y E10) | Capítulo 4 |

## 2. Inducción deliberada — conducta evasiva y aceleración

En una colisión deliberada, queda en video un movimiento en el que el conductor no evita el peligro después de surgir o más bien acelera. Un estudio que analizó videos de cámara de tablero de casos de fraude de seguros informó que un vehículo que colisionó deliberadamente no evitó el peligro durante 2.692 segundos después de surgir el riesgo de colisión y aceleró a 0.105 g, colisionando a una velocidad 14.163 km/h superior a la de un vehículo que cambia ordinariamente de carril [4]. Ese estudio consideró que analizar el tiempo de aceleración, el tiempo desde la formación del peligro hasta la colisión y el estado de operación del volante puede utilizarse para juzgar la intencionalidad [4].

### Procedimiento de análisis de video

1. **Asegure los originales.** El investigador asegura los originales de video de ambos vehículos y alrededores y deja valores hash (Capítulos 5 y 15).
2. **Referencia temporal.** El investigador corrige los tiempos de fotograma y define y registra el punto en que surgió el peligro (encendido de la direccional del otro vehículo, ingreso cruzando la línea divisoria de carril, etc.).
3. **Posición y velocidad.** Usando carriles y demarcaciones viales como referencia, el investigador mide la posición en cada fotograma y obtiene velocidad y aceleración (Capítulos 5, 9 y 10).
4. **Conducta evasiva.** El investigador registra si hubo encendido de luces de freno, desaceleración o giro de dirección tras la formación del peligro, y los tiempos.
5. **Evitabilidad.** A partir de la velocidad y distancia en el punto de formación del peligro, el investigador calcula si el conductor pudo haberse detenido o haberlo evitado (más abajo).
6. **Comparación.** Si en el video aparece el movimiento de otros vehículos en el mismo lugar y situación, el investigador lo compara.

![Cambio de velocidad tras surgir el peligro: maniobra de evitación frente a ausencia de frenado y aceleración (diagrama conceptual)](../../fig50_staged_speed.svg)

### Cálculo de evitabilidad

Cuando, al momento en que el otro vehículo cambió de trayectoria, la distancia entre ambos vehículos es d, la velocidad del vehículo que sigue es v (m/s), el tiempo de percepción-reacción es t y la desaceleración es a, la distancia necesaria para detenerse es s = v·t + v² ÷ (2a) (Capítulos 10 y 13). Como el otro vehículo continúa moviéndose, en la práctica se calcula el movimiento relativo de ambos en cada instante, pero el primer juicio se realiza con esta ecuación.

**Ejemplo resuelto.** Vehículo que sigue a 60 km/h (16.7 m/s), distancia al momento del cambio de carril 30 m. Si la percepción-reacción es de 1.0–1.5 segundos y la desaceleración es de 6.9 m/s² (coeficiente de fricción 0.7):

- distancia de reacción: 16.7–25.0 m
- distancia de frenado: 16.7² ÷ (2 × 6.9) ≈ 20.2 m
- distancia de detención: unos 36.9–45.3 m

La distancia de detención es mayor que la distancia de 30 m, por lo que es una condición en que resulta difícil para el vehículo que sigue evitar la colisión únicamente deteniéndose. Si, bajo las mismas condiciones, no aparece frenado alguno en el video y sí aparece aceleración, registrar ese hecho se convierte en fundamento de juicio. Por el contrario, si la distancia hubiera sido de 50 m, debe explicarse por separado la razón de colisionar pese a poder detenerse.

- Este cálculo se presenta como un rango para cada condición. Para el rango del tiempo de percepción-reacción véase el Capítulo 13, y para el coeficiente de fricción el Capítulo 10.

## 3. Simulación y manipulación — ¿ocurrió ese accidente de esa manera?

El lugar de los hechos y los vehículos indican si el accidente reportado ocurrió realmente de la forma declarada.

| Verificación | Si coincide | Si no coincide |
|---|---|---|
| Rastros en el lugar reportado | Escombros, pintura, huellas de neumáticos y líquido se encuentran en la posición reportada | No hay rastro alguno en el lugar reportado |
| Emparejamiento de daños (coincidencia de daño por contacto) | Altura, forma y dirección del daño en ambos vehículos encajan y existe transferencia mutua de pintura | Las alturas no coinciden o la dirección del daño difiere de la dirección de colisión reportada |
| Si el daño es reciente | No hay óxido ni polvo en la superficie dañada y quedan fragmentos | La superficie dañada es antigua u otro daño se superpone |
| Tiempos | Horas de video, reporte y despacho coinciden | La hora del video no coincide con el contenido del reporte |
| Ocupantes | Lesiones del ocupante y marcas de cinturón coinciden con las plazas | Los asientos declarados y los rastros interiores difieren |

- Para emparejamiento de daños y recolección de pintura véase el Capítulo 4, y para registro de rastros del lugar de los hechos el Capítulo 2.

## 4. Exageración de lesiones o daños — magnitud de colisión y lesión

Si una persona resulta lesionada en una misma colisión depende, más que de la velocidad de colisión, del cambio de velocidad (delta-V) y la aceleración experimentados por el vehículo ocupado (Capítulo 10). Un estudio coreano que simuló 100 situaciones de colisión por alcance a baja velocidad con un modelo humano multicuerpo (MADYMO) informó que entre vehículos de igual peso pueden surgir lesiones a una velocidad de alcance de 15 km/h o más y, sin distinguir diferencia de peso, la probabilidad de lesión se estima en cerca de 36% a 15 km/h y cerca de 84% a 20 km/h [5].

| Etapa | Labor a realizar |
|---|---|
| Medición de daños | Medir posición, profundidad y extensión del daño de ambos vehículos y dejar fotografías (Capítulo 4) |
| Velocidad de colisión | Obtener rango de velocidad de colisión a partir de video, EDR y daños (Capítulos 5 y 10) |
| Delta-V | Calcular rango de delta-V del vehículo golpeado a partir de las masas de ambos vehículos (incluidos ocupantes y carga) (Capítulo 10) |
| Estado del ocupante | Posición del ocupante, posición del reposacabezas, cinturón de seguridad, postura (declaraciones y video) |
| Comparación | Comparar el rango calculado con resultados de investigación y expresar el resultado como rango y limitaciones |

- Determinar si existe lesión es un juicio médico. El investigador informa la magnitud de la colisión como rango de magnitudes físicas y lo aporta como insumo para el juicio médico. Dado que los resultados de investigación son simulaciones bajo condiciones específicas, no se utilizan como criterio para afirmar una lesión en un caso particular.
- La Corte Suprema sostuvo que incluso si se sufrió una lesión leve en un evento asegurado, si se exagera la lesión, la persona es hospitalizada durante un período prolongado y se cobra un dinero de seguro excesivo, se configura el delito de fraude respecto de la totalidad del monto del seguro. En ese caso, sin embargo, el tribunal consideró que no se había examinado suficientemente la relación causal entre que la causa de la lesión no fuera un accidente de tránsito y el error de la aseguradora, y revocó la sentencia de instancia inferior [6]. La relación entre lesión y accidente debe mostrarse con indicios físicos.

## 5. Juicio y manejo

| Resultado de la determinación | Manejo |
|---|---|
| Se confirma dolo definido mediante indicios físicos | No tramitarlo como accidente de tránsito; transferirlo a la unidad competente (Reglamento de Investigación de Accidentes de Tránsito, Artículo 21(1)2) [1]. Entregar junto con el material que fundamenta la determinación |
| Se sospecha dolo pero no puede establecerse | Investigarlo como accidente de tránsito, pero dejar los fundamentos de sospecha (análisis de video, cálculos, comparación de daños) en el expediente |
| Aun habiendo inducción deliberada, el otro conductor pudo haberlo evitado | Tramitar el accidente del otro conductor como accidente de tránsito (mismo Artículo, párrafo (2)) [1] |
| Se confirma simulación o exageración | Transferirlo a la unidad competente junto con el material que fundamenta la determinación |

- Incluso en un caso que recibió sentencia firme como accidente de tránsito culposo, dado que los hechos básicos no son los mismos que el delito de fraude consistente en causar deliberadamente ese mismo accidente y reclamar dinero del seguro, el efecto de la cosa juzgada no se extiende a este último [7]. Aunque inicialmente se tramite como accidente culposo, los videos y registros de cálculo conservados pueden convertirse más adelante en indicios que revelen el dolo.

## Jurisprudencia y casos

| Sentencia | Cuestión | Implicación para la investigación |
|---|---|---|
| Sentencia de la Corte Suprema 2010Do17512 (24 feb. 2011) [6] | Reclamo exagerado y fraude por la totalidad del seguro; relación causal entre accidente y lesión | Si se exagera una lesión leve y se cobra dinero excesivo, hay fraude por el total. Sin embargo, el examen sobre si la lesión derivó del accidente fue insuficiente y se revocó la sentencia inferior (revocada y devuelta) |
| Sentencia de la Corte Suprema 2009Do14263 (25 feb. 2010) [7] | Sentencia firme por negligencia bajo la Ley de Casos Especiales Relativos a la Resolución de Accidentes de Tránsito y fraude por accidente deliberado | Como los hechos básicos difieren, la cosa juzgada no se extiende (recurso desestimado). Conservar registros incluso de casos tramitados como negligencia |
| Sentencia del Tribunal de Distrito de Suwon, Sede Pyeongtaek 2022Godan874 (24 ago. 2022) [8] | Colisión deliberada contra vehículo que cambia de carril | Prisión de 6 meses. Modalidad de colisión deliberada contra vehículo en cambio de carril |

- Para jurisprudencia por tipo de accidente, véanse las tarjetas E9 y E10 del Apéndice 91.

## Enlaces al laboratorio de práctica

- Con la Calculadora de reconstrucción, recalcule la distancia de detención del ejemplo resuelto de la Sección 2 sobre rangos de tiempo de percepción-reacción y coeficiente de fricción, y elabore una tabla de evitabilidad a distancias de 20, 30, 40 y 50 m.
- En un caso de colisión por alcance en cambio de carril del Generador de casos, defina el punto de formación del peligro y organice las seis etapas del procedimiento de análisis de video en un formulario de registro.

## Errores frecuentes

| Error | Corrección |
|---|---|
| Revisar únicamente la cámara de tablero de un lado | Asegurar videos de ambos lados y alrededores, todos en original |
| Medir tiempos sin definir el punto de formación del peligro | Fijar primero el evento de referencia (direccional, ingreso cruzando línea de carril) |
| Afirmar la posibilidad de lesión solo a partir de la velocidad de colisión | Calcular delta-V a partir de las masas de ambos vehículos y expresarlo como rango [5] |
| Usar un valor numérico de investigación como criterio de lesión para un caso particular | Consignar la diferencia entre condiciones de investigación y condiciones del caso y dejarlo al juicio médico |
| Retrasar el trámite de accidente de tránsito solo por sospecha | Si no se establece, investigar como accidente de tránsito y dejar los fundamentos de sospecha [1] |
| No conservar el video tras tramitarlo como accidente culposo | Conservar los registros, pues el dolo puede revelarse posteriormente [7] |
| Rastrear directamente el historial de seguros y vínculos entre cómplices | Transferir a la unidad competente junto con los fundamentos de determinación |

## Preguntas y respuestas en juicio

> **Abogado defensor:** El acusado dice que el otro vehículo se interpuso repentinamente y no pudo evitarlo.
> **Investigador:** Tomé el momento en que se encendió la direccional del otro vehículo como punto de formación del peligro. En ese instante, la distancia entre ambos vehículos era de ○–○ m según análisis de video, y la velocidad del vehículo del acusado era de ○–○ km/h. Bajo estas condiciones, la distancia necesaria para detenerse se calcula en ○–○ m, menor que dicha distancia. En el video, las luces de freno del vehículo del acusado no se encendieron durante ○ segundos después de eso, y su velocidad aumentó ○ km/h. El proceso de medición y cálculo figura en la página ○ del informe.

> **Abogado defensor:** ¿Qué fundamento existe de que una persona no pudo lesionarse en una colisión de este grado?
> **Investigador:** Juzgar si la persona resultó lesionada es un juicio médico, por lo que no lo afirmé. Lo que informé es que el cambio de velocidad del vehículo golpeado, calculado a partir de los daños y masas de ambos vehículos, es de ○–○ km/h, y cómo difieren las condiciones de los estudios de alcance a baja velocidad de las de este caso.

## Lista de verificación

- [ ] Se aseguraron originales y valores hash de videos de ambos vehículos y alrededores
- [ ] Se definió el punto de formación del peligro y se midieron posición y velocidad en cada instante
- [ ] Se registraron presencia o ausencia y tiempos de conducta evasiva (frenado, dirección)
- [ ] Se calculó la evitabilidad como rango
- [ ] Se registraron rastros en el lugar reportado y emparejamiento de daños
- [ ] Se calculó un rango de delta-V a partir de mediciones de daño y masas
- [ ] Se decidió, según el resultado de determinación, el trámite como accidente de tránsito o la transferencia y se dejaron fundamentos

## Puntos clave

- Un accidente con dolo definido no es accidente de tránsito y se transfiere a la unidad competente. Aun habiendo inducción deliberada, si la otra parte pudo evitarlo, ese accidente es accidente de tránsito [1].
- Las preguntas del investigador son tres: ¿colisionó deliberadamente?, ¿ocurrió de esa manera? y ¿podía surgir tanta lesión o daño?
- Una colisión deliberada queda registrada en video como aceleración sin evasión tras la formación del peligro [4]. La evitabilidad se demuestra calculando la distancia de detención.
- La posibilidad de lesión se considera a partir de delta-V y aceleración, no de velocidad de colisión; el resultado se expresa como rango y se utiliza como insumo para juicio médico [5].
- Incluso si se tramita inicialmente como negligencia, los registros sirven como indicio para un posterior juicio sobre dolo [7].

## Ejercicios

1. Recalcule el ejemplo resuelto de la Sección 2 con velocidades del vehículo que sigue de 40 km/h y 80 km/h, y organice en una tabla a partir de qué distancia en metros al momento del cambio de carril es posible detenerse.
2. En video de cámara de tablero, desde que se encendió la direccional del otro vehículo hasta la colisión transcurrieron 2.5 segundos, y durante ese lapso la velocidad del propio vehículo subió de 50 km/h a 58 km/h. Halle la aceleración media en unidades de g y señale los límites de usar este valor como fundamento de juicio.
3. En un estacionamiento, un vehículo en reversa golpeó «levemente» a uno detenido y tres ocupantes de este último fueron hospitalizados. Según la tabla de la Sección 4, indique los elementos a investigar y el material necesario.
4. No había escombro alguno en el lugar reportado y las alturas de daño de ambos vehículos diferían en 15 cm. Explique qué podrían significar cada uno de estos dos hechos y si existen otras explicaciones.
5. Distinga y redacte qué consignar respectivamente en el informe de inspección en el lugar de los hechos (*silhwang josaseo*) y en el informe de análisis para un caso en que se sospecha dolo pero no puede establecerse (véase el Capítulo 15).

## Referencias

- [1] 경찰청 (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정)](https://www.law.go.kr/행정규칙/교통사고조사규칙) [Korean National Police Agency (2026). Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026)]. Korean Law Information Center — Article 21.
- [2] 보험사기방지 특별법(법률 제21066호, 2025. 10. 1. 시행) 제2조 제1호 [Special Act on Prevention of Insurance Fraud (Act No. 21066, in force Oct. 1, 2025), Article 2(1)]. [Korean Law Information Center](https://www.law.go.kr/법령/보험사기방지특별법).
- [3] 서울지방경찰청 (2015). 교통범죄수사매뉴얼(내부 자료) [Seoul Metropolitan Police Agency (2015). Traffic Crime Criminal Investigation Manual (internal material)]. 서울지방경찰청 [Seoul Metropolitan Police Agency] — 「보험사기 여부의 판단」(127쪽 이하) ["Judging whether insurance fraud occurred" (p. 127 et seq.)].
- [4] 류종익 (2021). [블랙박스 영상에서 고의충돌 차량 운전자의 차량 제어 특성 고찰](https://scholar.kyobobook.co.kr/article/detail/4010028381447) [A study of vehicle-control characteristics of drivers of deliberately colliding vehicles in dashcam video]. 안전문화연구 11, 65–74쪽. doi:10.52902/kjsc.2021.11.65 — abstract.
- [5] 김명주, 윤일수 (2019). [저속 추돌사고에서 목 상해 조건에 대한 연구](https://koreascience.kr/article/JAKO201914456457859.page) [A study of neck-injury conditions in low-speed rear-end crashes]. 한국ITS학회논문지 18(2), 58–76쪽. doi:10.12815/kits.2019.18.2.58 — abstract.
- [6] 대법원 2011. 2. 24. 선고 2010도17512 판결 [Supreme Court Decision 2010Do17512 (Feb. 24, 2011)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2010도17512)).
- [7] 대법원 2010. 2. 25. 선고 2009도14263 판결 [Supreme Court Decision 2009Do14263 (Feb. 25, 2010)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2009도14263)).
- [8] 수원지방법원 평택지원 2022. 8. 24. 선고 2022고단874 판결 [Suwon District Court, Pyeongtaek Branch Decision 2022Godan874 (Aug. 24, 2022)]. [CaseNote judgment text](https://casenote.kr/수원지방법원평택지원/2022고단874).
- [9] 이규성 (2019). [보험사기 유형에 따른 방지 대책](https://www.kiri.or.kr/report/downloadFile.do?docId=285) [Prevention measures by type of insurance fraud]. 보험연구원 글로벌 이슈(2019. 11. 11.), 12쪽 [Korea Insurance Research Institute, Global Issue (Nov. 11, 2019), p. 12].
