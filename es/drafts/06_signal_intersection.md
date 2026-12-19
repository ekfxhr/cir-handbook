---
title: "Accidentes en intersecciones con semáforos — análisis de fases semafóricas y determinación de violación de semáforo"
lang: es
status: 초벌 검수 중
source_file: source/drafts/06_signal_intersection.md
source_commit: e6fc68d
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Accidentes en intersecciones con semáforos — análisis de fases semafóricas y determinación de violación de semáforo

En un accidente en una intersección semaforizada, las partes casi siempre afirman: «Mi lado estaba en verde». El investigador no juzga a partir de declaraciones, sino contrastando cómo cambió el semáforo, en qué orden y durante cuánto tiempo (las fases semafóricas), frente al momento en que cada vehículo cruzó la línea de detención. Este capítulo abarca el significado jurídico de los semáforos, cómo establecer los tiempos de ingreso a partir de los datos de operación semafórica y video, cómo calcular si el conductor pudo haberse detenido ante la luz amarilla y los hechos necesarios para determinar si la violación de semáforo fue la causa directa del accidente. Para la corrección de tiempo y análisis de velocidad en video, véanse los Capítulos 5 y 9; para cálculos de velocidad y distancia, el Capítulo 10; para el tiempo de percepción-reacción, el Capítulo 13. Corresponde al nivel Intermedio de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** diseño de fases semafóricas y optimización de tiempos de semáforo, ni operación de equipos automatizados de fiscalización de tránsito.

## Objetivos de aprendizaje

- Exponer el significado jurídico de las luces verde, amarilla y roja, las luces intermitentes, los giros a la derecha y los giros a la izquierda no protegidos.
- Establecer el estado del semáforo al momento del accidente y el instante en que cada vehículo cruzó la línea de detención a partir de datos de operación semafórica y video.
- Calcular si el conductor pudo detenerse antes de la línea de detención cuando la señal cambió a amarilla.
- Organizar los hechos necesarios para determinar si una violación de semáforo fue la causa directa del accidente.

## Conceptos clave

- **Violaciones de semáforo y criterios de resolución.** Cuando una persona resulta lesionada por violar un semáforo o la señal de un agente u otra persona que dirige el tránsito, o las indicaciones de una señal de prohibición de paso o de detención obligatoria, puede ejercerse acción penal aunque la víctima no desee sanción o el conductor esté asegurado (Ley de Casos Especiales Relativos a la Resolución de Accidentes de Tránsito, Artículo 3(2), salvedad inciso 1) [1]. Aquí, «conducir violando la señal emitida por un dispositivo semafórico» significa el caso en que dicha violación fue la causa directa del accidente [2].
- **Significado de las señales.** Los tipos de señales mostrados por un dispositivo semafórico y sus significados se prescriben en el Apéndice 2 del Reglamento de Ejecución de la Ley de Tráfico Vial (Corea) [3].
- **Fase y ciclo.** Una fase es la etapa del semáforo que otorga derecho de paso a un grupo de flujos vehiculares, y un ciclo es el tiempo necesario para que todas las fases se completen una vez. En cada fase, el amarillo sigue al verde y, donde opera, le sigue un intervalo de todo rojo.
- **Zona de dilema.** La zona en la que, al momento de cambiar la señal a amarilla, el vehículo no puede detenerse antes de la línea de detención con una desaceleración dada ni despejar la intersección antes de que termine el amarillo [4].

## 1. Significado de las señales y jurisprudencia

| Señal | Significado (resumen del Apéndice 2) [3] | Qué observar en la investigación |
|---|---|---|
| Luz verde | Se permite seguir de frente y girar a la derecha. Se permite girar a la izquierda donde exista señal o demarcación de giro a la izquierda no protegido | Si existe señal o demarcación de giro a la izquierda no protegido (fotografía) |
| Luz amarilla | Deténgase inmediatamente antes de la línea de detención o cruce peatonal si existe; en caso contrario, inmediatamente antes de la intersección. Si el vehículo ya ingresó a la intersección aunque sea en parte, salga rápidamente de ella. Se permite girar a la derecha, pero sin obstruir a un peatón que cruza | Hora de inicio del amarillo y posición del vehículo en ese instante |
| Luz roja | Deténgase inmediatamente antes de la línea de detención, cruce peatonal o intersección. Para girar a la derecha, deténgase inmediatamente antes y luego gire sin obstruir otro tránsito que circule conforme a la señal. Si existe un semáforo de tres colores para giro a la derecha y está en rojo, no se permite girar a la derecha | Si el vehículo se detuvo (video), si existe semáforo de tres colores para giro a la derecha |
| Luz amarilla intermitente | Avance prestando atención al resto del tránsito y a las señales de seguridad | Horarios de operación intermitente |
| Luz roja intermitente | Deténgase temporalmente inmediatamente antes de la línea de detención, cruce peatonal o intersección y luego avance prestando atención al resto del tránsito | Si el vehículo se detuvo temporalmente |
| Señal peatonal verde intermitente | No debe iniciar el cruce; si ya está cruzando, termine rápidamente o regrese a la acera | Hora en que el peatón inició el cruce |

- Notas del Apéndice 2: donde exista semáforo de tres colores para giro a la derecha, los conductores deben seguirlo sin perjuicio de otras señales. Donde no exista semáforo para bicicletas, las bicicletas y similares siguen la señal vehicular; en un cruce de bicicletas sin semáforo específico, siguen la señal peatonal [3].
- **En amarillo no existe opción.** La Corte Suprema sostuvo que si la señal cambió a amarilla antes de que el vehículo ingresara a la intersección, el conductor debe detenerse en la línea de detención o inmediatamente antes de la intersección, y no puede elegir entre detenerse o avanzar. Lo mismo aplica en una intersección sin línea de detención ni cruce peatonal [5].
- **Sin demarcación de giro a la izquierda no protegido, no se permite girar a la izquierda.** En una intersección con solo semáforo de tres colores verde-amarillo-rojo y sin demarcación de giro a la izquierda no protegido ni retorno en U, no se permiten giros a la izquierda ni retornos en U. Se confirmó la sentencia de instancia inferior que sostuvo que un conductor que realizó un retorno en U en luz verde responde por violación de semáforo incluso frente a un vehículo que lo seguía en el mismo sentido [6].

## 2. Datos utilizados para establecer el estado del semáforo

| Dato | Qué aporta | Obtención y precauciones |
|---|---|---|
| Datos de operación semafórica (orden de fases, tiempos verde/amarillo/todo rojo de cada fase, plan de operación por franja horaria) | Base para calcular qué dirección tenía qué señal al momento del accidente | Solicite los datos de operación correspondientes a la fecha y hora del accidente a la entidad operadora del semáforo. El plan puede variar según la hora del día |
| Registros de fallas y operación intermitente del semáforo | Si la operación era normal al momento del accidente | Registros de la entidad operadora. Fotografíe y preserve el estado dañado del dispositivo semafórico (Reglamento de Investigación de Accidentes de Tránsito, Artículo 8(2)5) [7] |
| Video de cámara de tablero del vehículo | Hora en que cambió la señal frente al propio vehículo y hora de cruce de la línea de detención | Obtenga el original; corrija tiempos de fotogramas (Capítulo 5) |
| CCTV cercano | Vehículos en varias direcciones y señales en un solo cuadro | Corrija la diferencia entre hora del video y hora estándar (Capítulo 5) |
| Video que muestra señales peatonales y movimiento peatonal | Estimación indirecta de la señal vehicular (señal peatonal de la misma fase) | Verifique la relación entre la señal peatonal y la vehicular en la tabla de fases |
| Registrador de datos de eventos (EDR) | Velocidad y frenado inmediatamente antes del accidente | Haga coincidir con el tiempo del video para calcular la hora de cruce de la línea de detención (Capítulos 5 y 10) |
| Fotografías de semáforos y señales | Señales de giro a la izquierda no protegido, semáforos de tres colores para giro a la derecha, posiciones de línea de detención y cruce peatonal | Investigación de presencia, posición y tipo de dispositivos semafóricos y señales viales conforme al Artículo 10 del Reglamento de Investigación de Accidentes de Tránsito [7] |

### Procedimiento para establecer los tiempos de ingreso

1. **Use un único tiempo de referencia.** Para cada video, determine la diferencia entre la hora en pantalla y la hora estándar y alinéelos sobre un solo eje temporal (Capítulo 5).
2. **Halle el momento en que cambió la señal.** Identifique en el video el fotograma en que cambia el semáforo y registre esa hora. Si la señal no es visible directamente, estímela a partir de la señal peatonal de la misma fase, el arranque de vehículos del sentido opuesto y similares, anotando que es una estimación.
3. **Contraste con la tabla de fases.** Emparejar la hora hallada con el orden y tiempos de fase en los datos de operación permite calcular también las señales de las otras direcciones en ese instante.
4. **Hora de cruce de la línea de detención.** Halle la hora del fotograma en que cada vehículo cruzó la línea de detención (o, si no la hay, el ingreso a la intersección) y su velocidad en ese momento (Capítulos 5, 9 y 10).
5. **Compare.** Coloque la hora de cruce junto al cronograma de la señal de esa dirección. Escríbalo como, por ejemplo, «cruzó ○.○ segundos después del inicio del amarillo», y anote también la incertidumbre derivada del intervalo entre fotogramas (por ejemplo, ±0.033 segundos a 30 fps).

## 3. ¿Pudo detenerse el conductor ante la luz amarilla?

En la operación semafórica coreana, el tiempo de amarillo se fija a partir del ancho de la intersección y la velocidad de aproximación, manteniéndose en no más de 5 segundos, con un intervalo de todo rojo utilizado conjuntamente cuando es necesario [4]. El deber legal, según la jurisprudencia, es detenerse si el vehículo aún no ha ingresado a la intersección [5], pero si el conductor pudo detenerse antes de la línea de detención constituye un dato fáctico para evaluar las circunstancias del accidente y la negligencia, por lo que debe calcularse e informarse.

Sea x la distancia a la línea de detención al momento de iniciarse el amarillo, v la velocidad (m/s), t el tiempo de percepción-reacción y a la desaceleración. Entonces:

- Distancia necesaria para detenerse: v·t + v² ÷ (2a)
- Distancia que puede recorrerse durante el tiempo de amarillo Y: v·Y

**Ejemplo resuelto.** A 50 km/h (13.9 m/s), con un amarillo de 3 segundos, percepción-reacción de 1.0 segundo y desaceleración de 3.0–4.5 m/s²:

- Distancia necesaria para detenerse: 13.9 + 13.9² ÷ (2 × 4.5) ≈ 35.4 m (desaceleración 4.5) a 13.9 + 13.9² ÷ (2 × 3.0) ≈ 46.1 m (desaceleración 3.0)
- Distancia que puede recorrerse durante el amarillo: 13.9 × 3 ≈ 41.7 m

Si el vehículo estaba a más de 46.1 m de la línea de detención al iniciarse el amarillo, pudo detenerse incluso con una desaceleración cómoda (3.0 m/s²); si estaba a menos de 35.4 m, detenerse antes de la línea de detención habría sido difícil incluso con una desaceleración fuerte (4.5 m/s²). A distancias intermedias, el juicio depende de la desaceleración supuesta.

![Posibilidad de detenerse según la distancia a la línea de detención al iniciarse el amarillo (ejemplo de cálculo)](../../fig47_yellow_zone.svg)

- Entre 41.7 y 46.1 m, el vehículo no puede detenerse con una desaceleración cómoda y tampoco puede rebasar la línea de detención dentro de los 3 segundos de amarillo. Como suele ser el centro de la controversia si el vehículo estaba en este tramo, establezca como rango, a partir del video y de las huellas, la posición del vehículo al iniciarse el amarillo.

- La desaceleración de 3.0–4.5 m/s² es un valor supuesto para el ejemplo resuelto. En un caso real, fije el rango según la fricción de la superficie vial (Capítulo 10), tipo de vehículo y desaceleración real medida en video.
- Para el rango del tiempo de percepción-reacción, véase el Capítulo 13.
- Informe el resultado no con una frase única «pudo/no pudo detenerse antes de la línea de detención», sino como rango de distancia junto con el rango de valores supuestos (Capítulo 15).

## 4. Violaciones de semáforo y causa directa del accidente

La mera existencia de una violación de semáforo no hace aplicable el inciso 1 de la salvedad. La violación debe ser la causa directa del accidente [2]. En un caso en que un taxi, aun en luz roja, no se detuvo inmediatamente antes de la línea de detención sino que la cruzó a velocidad considerable e ingresó al cruce peatonal, y luego, al cambiar a verde, siguió de frente y nada más ingresar a la intersección golpeó al otro vehículo que ya casi la había atravesado, la Corte Suprema reconoció causa directa al considerar evidente que el accidente no habría ocurrido si el taxi se hubiera detenido inmediatamente antes de la línea de detención en luz roja [2].

Registre los hechos utilizados para juzgar la causalidad directa de la siguiente manera.

| Hecho | Indicio |
|---|---|
| Hora y contenido de la violación (señal al cruzar la línea de detención) | El eje temporal obtenido del procedimiento de la Sección 2 |
| Dónde y cuándo habría estado el vehículo si no hubiera violado el semáforo | Posición suponiendo detención en la línea de detención y secuencia semafórica posterior |
| Posición, velocidad y señal del otro vehículo | Video y EDR, fase de la otra dirección |
| Posición y hora de la colisión | Huellas del lugar de los hechos (Capítulo 2), video |

## Jurisprudencia y casos

| Sentencia | Cuestión | Implicación para la investigación |
|---|---|---|
| Sentencia de la Corte Suprema 2011Do17117 (15 mar. 2012) [2] | Significado de «violación de semáforo» en la salvedad inciso 1 | La violación de semáforo debe ser la causa directa del accidente. Se reconoció causalidad directa al cruzar la línea de detención en rojo e ingresar luego tras cambiar a verde (revocada y devuelta) |
| Sentencia de la Corte Suprema 2018Do14262 (27 dic. 2018) [5] | Luz amarilla antes del ingreso | El conductor debe detenerse en la línea de detención o inmediatamente antes de la intersección y no puede elegir entre detenerse o avanzar. Lo mismo aplica sin línea de detención ni cruce peatonal (revocada y devuelta) |
| Sentencia de la Corte Suprema 2004Do5848 (28 jul. 2005) [6] | Giro a la izquierda y retorno en U en intersección con semáforo de tres colores sin demarcación de giro a la izquierda no protegido | No permitido. Responsabilidad por violación de semáforo incluso frente a un vehículo que sigue en el mismo sentido (recurso desestimado) |

- Para otras sentencias sobre intersecciones semaforizadas, giros a la izquierda no protegidos y luces intermitentes, véanse las tarjetas B1–B4 del Apéndice 91.

## Enlaces al laboratorio de práctica

- En el caso de intersección semaforizada del «Generador de casos», siga el procedimiento de tiempo de ingreso de la Sección 2 y anote las horas de cruce de línea de detención de ambos vehículos junto al cronograma semafórico.
- Con la «Calculadora de reconstrucción», modifique el ejemplo resuelto de la Sección 3 a velocidades de 40 y 60 km/h y amarillos de 3 y 4 segundos, y elabore una tabla de la distancia en la que es posible detenerse y la distancia en la que es posible cruzar.

## Errores frecuentes

| Error | Corrección |
|---|---|
| Determinar el estado del semáforo a partir de las declaraciones de las partes | Construir un eje temporal con datos de operación y video |
| Usar la hora en pantalla de cada video tal cual | Corregir la diferencia con la hora estándar y alinearlos en un eje temporal (Capítulo 5) |
| No verificar el plan de operación por franja horaria | Solicitar el plan vigente al momento del accidente |
| Resumir el ingreso en amarillo como «era un dilema, así que no se pudo evitar» | El deber legal es detenerse [5]. Calcular por separado la posibilidad de detención junto con el rango de valores supuestos e informarla |
| No dejar fotografía sobre la existencia de señal de giro a la izquierda no protegido | Fotografiar señales y demarcaciones [6] |
| Confirmar solo la violación de semáforo sin examinar su relación con el accidente | Mostrar en el eje temporal qué habría ocurrido sin la violación [2] |
| No indicar la incertidumbre derivada del intervalo entre fotogramas | Escribirlo como «○.○ segundos ± intervalo entre fotogramas» |

## Preguntas y respuestas en juicio

> **Abogado defensor:** El acusado afirma que al momento en que la señal cambió a amarilla, el vehículo ya estaba demasiado cerca para detenerse.
> **Investigador:** En el video de la cámara de tablero del vehículo del acusado, localicé el fotograma en que la señal delantera cambió a amarilla; en ese instante el vehículo estaba a ○–○ m de la línea de detención y su velocidad era de ○–○ km/h. Suponiendo un tiempo de percepción-reacción de ○–○ segundos y una desaceleración de ○–○ m/s², la distancia necesaria para detenerse es de ○–○ m. Los resultados para cada valor supuesto figuran en la tabla de la página ○ del informe. Cómo valorar jurídicamente estos hechos corresponde al tribunal.

> **Fiscal:** ¿Qué señal tenía el otro vehículo?
> **Investigador:** La señal de la otra dirección no se ve directamente en el video. Emparejé la hora en que cambió la señal del lado del acusado con el orden de fases en los datos de operación semafórica y lo calculé; en consecuencia, al momento en que el otro vehículo cruzó la línea de detención, la otra dirección llevaba ○.○ segundos desde el inicio del verde. La señal peatonal de la misma fase quedó grabada en el CCTV y verifiqué que coincidía con este cálculo.

## Lista de verificación

- [ ] Se obtuvieron los datos de operación semafórica vigentes al momento del accidente (orden de fases, tiempos, modo de operación)
- [ ] Se verificó si el semáforo presentaba fallas u operación intermitente
- [ ] Se fotografiaron señales de giro a la izquierda no protegido, semáforos de tres colores para giro a la derecha y posiciones de línea de detención y cruce peatonal
- [ ] Se alinearon todos los videos en un mismo eje temporal
- [ ] Se registraron, fotograma por fotograma, la hora de cambio de señal y la hora de cruce de línea de detención de cada vehículo
- [ ] Si hubo ingreso en amarillo, se calculó la posibilidad de detención sobre un rango de valores supuestos
- [ ] Se organizó en el eje temporal qué habría ocurrido sin la violación

## Puntos clave

- El significado de las señales está prescrito en el Apéndice 2 del Reglamento de Ejecución. En amarillo antes del ingreso, el conductor debe detenerse y no puede elegir [3] [5].
- Una violación de semáforo bajo el inciso 1 de la salvedad debe ser la causa directa del accidente [2].
- El estado del semáforo se establece ubicando datos de operación y video en un único eje temporal. Las declaraciones se comparan con ese eje temporal.
- La posibilidad de detención se calcula e informa sobre un rango de valores supuestos, a partir de la distancia de detención y la distancia recorrida durante el amarillo [4].

## Ejercicios

1. En un video de cámara de tablero (30 fps), el fotograma en que la señal delantera cambió a amarilla es el 1204 y el fotograma en que el frente del vehículo cruzó la línea de detención es el 1262. Calcule cuántos segundos después del inicio del amarillo cruzó el vehículo la línea de detención, junto con la incertidumbre.
2. Recalcule el ejemplo resuelto de la Sección 3 a 60 km/h con un amarillo de 4 segundos y determine las zonas de distancia en que detenerse es posible, imposible o dependiente de los supuestos.
3. La señal de la otra dirección no es visible en el video. Indique al menos tres tipos de datos desde los cuales puede estimarse la señal de la otra dirección y señale las limitaciones de cada uno.
4. Trace los hechos de la Sentencia 2011Do17117 en un diagrama de eje temporal y señale los fundamentos para concluir que la colisión no habría ocurrido si el acusado se hubiera detenido inmediatamente antes de la línea de detención.
5. Compare el tratamiento de un accidente en que un vehículo que gira a la izquierda en verde colisiona con un vehículo que sigue de frente, en una intersección con señal de giro a la izquierda no protegido y en una intersección con semáforo de tres colores sin dicha señal.

## Referencias

- [1] Ley de Casos Especiales Relativos a la Resolución de Accidentes de Tránsito (Ley n.º 20634, vigente desde el 4 de junio de 2025), artículo 3(2), inciso 1 de la salvedad (traducción no oficial). [Korean Law Information Center](https://www.law.go.kr/법령/교통사고처리특례법).
- [2] 대법원 2012. 3. 15. 선고 2011도17117 판결 [Supreme Court Decision 2011Do17117 (Mar. 15, 2012)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2011도17117)).
- [3] Reglamento de Ejecución de la Ley de Tráfico Vial (Ordenanza del Ministerio del Interior y Seguridad n.º 658, vigente desde el 3 de diciembre de 2026), artículo 6(2), Apéndice 2, «Tipos de señales de los dispositivos de semáforo y su significado» (modificado el 21 de enero de 2022) (traducción no oficial). [Korean Law Information Center](https://www.law.go.kr/법령/도로교통법시행규칙).
- [4] 손현호, 성상훈, 이철기, 이현수 (2023). [접근속도와 상충지점 기반 동적황색신호시간 산정 연구 [A Study on Dynamic Yellow Signal Time Estimation Based on Approach Speed and Conflict Point]](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002989268). 한국ITS학회논문지 [Journal of Korean Society of Intelligent Transport Systems] 22(4), 14–34. doi:10.12815/kits.2023.22.4.14 — pp. 15–16.
- [5] 대법원 2018. 12. 27. 선고 2018도14262 판결 [Supreme Court Decision 2018Do14262 (Dec. 27, 2018)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2018도14262)).
- [6] 대법원 2005. 7. 28. 선고 2004도5848 판결 [Supreme Court Decision 2004Do5848 (July 28, 2005)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2004도5848)).
- [7] Korean National Police Agency (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정) [Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026; unofficial translation)]](https://www.law.go.kr/행정규칙/교통사고조사규칙). Korean Law Information Center — Articles 8 and 10.
