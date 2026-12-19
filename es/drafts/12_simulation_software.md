---
title: "Software de simulación de colisiones — principios y límites de PC-Crash y MADYMO"
lang: es
status: 초벌 검수 중
source_file: source/drafts/12_simulation_software.md
source_commit: 2c02c09
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Software de simulación de colisiones — principios y límites de PC-Crash y MADYMO

En la reconstrucción de accidentes de tránsito, las computadoras se utilizan de tres maneras: cálculo (por ejemplo, hallar velocidad a partir de daños), animación (una representación que muestra «¿qué pasaría si…?») y simulación (un modelo en el que vehículos y personas siguen las leyes de la física) [1]. Este capítulo abarca qué calcula el software de simulación, cómo se ajustan los resultados a los indicios del lugar de los hechos y hasta qué punto pueden considerarse confiables. El enfoque no es cómo operar un programa, sino cómo leer y revisar resultados y explicarlos en juicio. Véase el Capítulo 10 para las ecuaciones base, el Capítulo 11 para el movimiento peatonal y el Capítulo 14 para obtener valores de entrada mediante experimentos. Corresponde al nivel Avanzado de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** menús y operación de programas específicos, ni procedimientos de compra y licenciamiento.

## Objetivos de aprendizaje

- Explicar la diferencia entre cálculo, animación y simulación.
- Distinguir usos y límites de modelos de colisión basados en cantidad de movimiento, modelos humanos multicuerpo y modelos de elementos finitos.
- Explicar el proceso de ajuste de resultados de simulación a indicios del lugar de los hechos y su riesgo (ajustar con valores de entrada irreales).
- Indicar rangos de error de estudios de validación publicados.
- Organizar los elementos que deben consignarse en un informe de simulación y realizar análisis de sensibilidad.

## Conceptos clave

- **Animación y simulación.** Las animaciones se utilizan para responder preguntas de «¿qué pasaría si…?»; su creador tiene control total de la velocidad y dirección de todos los objetos, «con el riesgo de plantear escenarios que en realidad violen las leyes de la física». En las simulaciones, vehículos y personas están «restringidos a obedecer las leyes de la física» [1]. Al presentar cualquiera de ellas en juicio, distinga e indique cuál es.
- **Ajuste (*fitting*).** Una simulación resuelve repetidamente «las ecuaciones de movimiento, cantidad de movimiento, etc., en pequeños incrementos de tiempo sucesivos», y el resultado predicho «se compara entonces con los datos conocidos, como las huellas de neumáticos halladas en el lugar»; las condiciones iniciales se ajustan hasta que la coincidencia es satisfactoria [1].
- **Límites de la validación.** «No existe un método universalmente aceptado para probar la exactitud y confiabilidad de una simulación salvo verificar la sensibilidad de sus predicciones frente a los datos de entrada, suponiendo que se base en física correcta». Ninguna prueba de validación abarca todos los escenarios posibles y «no es posible clasificar los distintos programas en orden de mérito» [1].
- **Valores predeterminados.** Todo programa de simulación se basa en «una serie de modelos matemáticos idealizados» y una biblioteca de valores predeterminados. Puede requerirse aclarar «no solo qué valores predeterminados se sobrescribieron, sino también si fue apropiado hacerlo». Alterar parámetros «a valores irreales para lograr una coincidencia» puede degradar la exactitud de un modo difícil de detectar [1].

## 1. Tipos de programas y principios

| Tipo | Qué calcula | Ejemplo | Uso y límites |
|---|---|---|---|
| Modelo de colisión y trayectoria basado en cantidad de movimiento | Intercambio de impulso en la colisión (coeficiente de restitución y fricción), trayectorias antes y después (modelo de neumático) | PC-Crash [2] [3] | Existen varios estudios de validación publicados comparándolo con colisiones controladas [2] [3] [4]. Valores como punto de impacto, centro de impulso y coeficiente de restitución alteran enormemente el resultado [2] |
| Modelo humano multicuerpo | Trata el cuerpo humano como varios cuerpos rígidos unidos por articulaciones y calcula contacto con el vehículo y proyección | MADYMO. Usado en investigaciones coreanas de proyección peatonal [6] | Movimiento de peatones y ocupantes. La complexión y postura del modelo humano modifican el resultado (Capítulo 11) |
| Modelo de elementos finitos | Divide finamente la estructura de la carrocería y calcula deformación | LS-Dyna, Pam-Crash [1] | Para investigación y desarrollo de fabricantes; requiere parámetros exclusivos del fabricante, por lo que casi nunca se usa en investigación de accidentes [1] |
| Cálculo de velocidad basado en daños | Calcula energía absorbida y delta-V a partir de profundidad de deformación y coeficientes de rigidez | Familia CRASH [1] | Las afirmaciones sobre la exactitud de coeficientes de rigidez deben cuestionarse y debe indicarse cómo se obtuvieron [1] (Capítulo 10) |

### Qué realiza un modelo basado en cantidad de movimiento

1. **Antes de la colisión:** avanza la posición, velocidad, dirección, frenado y dirección de cada vehículo en cada intervalo de tiempo.
2. **Colisión:** determina el punto donde se encuentran ambos vehículos y la superficie de contacto, y divide el impulso según coeficiente de restitución y fricción tangencial para hallar velocidades y rotación inmediatamente posteriores. Esto añade rotación (momento angular) y posición del punto de impulso a las ecuaciones de cantidad de movimiento del Capítulo 10.
3. **Después de la colisión:** introduce el estado de fricción y frenado de cada rueda y calcula la trayectoria de deslizamiento y rotación hasta obtener posiciones finales.
4. **Ajuste:** compara las posiciones finales y huellas calculadas con las mediciones del lugar de los hechos y ajusta velocidad previa, punto de impulso y coeficiente de restitución para reducir la diferencia. El optimizador de un programa modifica automáticamente los parámetros seleccionados para hallar la combinación con el menor error ponderado [3].

## 2. Estudios de validación

| Estudio | Prueba | Resultado | Punto a observar |
|---|---|---|---|
| Cliff·Montgomery (1996) [2] | Reconstruyó datos ya publicados de colisiones controladas con PC-Crash y comparó huellas, posiciones finales y velocidades | Resumen verificado (valores del cuerpo: verificación secundaria pendiente) | La validación se realiza comparando con datos de pruebas reales de colisión |
| Bailey et al. (2000) [4] | 5 colisiones controladas en que ambos vehículos se movían (razones de velocidad 1:1 y 2:1, previa al impacto 19–56 km/h) | El error de velocidad previa para 10 vehículos reconstruidos con el optimizador fue de −3.3–+4.1 km/h | Error en colisiones controladas donde posiciones y trayectorias estaban bien medidas. En accidentes reales la medición es más tosca |
| Cliff·Moser (2001) [3] | Reconstruyó 20 colisiones controladas con el optimizador | Resumen verificado (valores del cuerpo: verificación secundaria pendiente) | Cuantas más incógnitas hay, más tarda el ajuste |
| 김종덕·윤준규 (2012) [5] | Comparó distancia de frenado medida según coeficiente de fricción y velocidad con PC-Crash; colisiones en intersección (auto compacto, mediano, autobús) | Error máximo de velocidad de impacto 1.2%, 1.8% y 3.1% (diferencias de peso vehicular). El error aumentó al bajar el coeficiente de fricción | Tener mayor precaución con baja fricción, como calzada mojada |
| Baek et al. (2014) [7] | Reprodujo conducción real en 6 cambios dobles de carril y 1 eslalon en PC-Crash usando datos EDR (entrada aceleración–ángulo de dirección, entrada aceleración–trayectoria) | Derivó el método de entrada con buena reproducibilidad de trayectoria comparando ambos métodos con el vehículo real (resumen) | Los datos del EDR pueden usarse como entrada de simulación (Capítulo 5) |

- La mayoría de los estudios de validación publicados son colisiones controladas con buenas mediciones. Ninguna validación abarca todos los accidentes [1]. En vez de «este programa está validado», escriba «en pruebas bajo estas condiciones, el error fue este».

## 3. Valores de entrada y sensibilidad

| Valor de entrada | Fundamento | Efecto sobre el resultado |
|---|---|---|
| Masa, distancia entre ejes, centro de masa, momento de inercia de guiñada | Tabla de especificaciones, medición real (incluida carga) | Rotación y trayectoria |
| Coeficiente de fricción de la superficie vial | Prueba sobre la misma superficie (Capítulos 10 y 14) | Posición final → velocidad retrocalculada |
| Estado de ruedas (frenado, bloqueo, daño) | Examen vehicular (Capítulo 4) | Trayectoria tras la colisión |
| Punto de impacto, ángulo, punto de impulso | Huellas del lugar (Capítulo 2), emparejamiento de daños (Capítulo 4) | Distribución de velocidad inmediatamente posterior a la colisión |
| Coeficiente de restitución y fricción tangencial | Literatura y pruebas, rango supuesto | Delta-V y rotación |
| Posición final y dirección | Medición del lugar (Capítulo 2) | Objetivo del ajuste |

- **Análisis de sensibilidad.** Modifique los valores de entrada uno a la vez hacia los extremos de sus rangos y observe cuánto varía el resultado. También se usa el método de Monte Carlo, extrayendo valores al azar repetidamente desde una distribución definida y ejecutando el modelo [1]. Presente el resultado como rango, no como valor único.
- **Valores predeterminados modificados.** Si se cambió un valor predeterminado del programa, consigne ese valor y la razón [1].

## 4. Procedimiento e informe

1. **Defina la pregunta.** ¿Qué se desea saber (velocidad previa al impacto, secuencia de colisión, visibilidad, etc.)?
2. **Elabore una tabla de valores de entrada.** Anote valores, rangos y fundamentos (tabla de la Sección 3).
3. **Fije criterios de ajuste.** Defina previamente, por ejemplo, diferencia de posición final dentro de cuántos metros y dirección dentro de cuántos grados.
4. **Ejecute y ajuste.** Registre valores de entrada y resultados de cada intento.
5. **Examine la sensibilidad.** Obtenga el rango de resultado desde ambos extremos de los rangos y repeticiones aleatorias.
6. **Compare con otros métodos.** Verifique concordancia con cálculo manual de cantidad de movimiento (Capítulo 10), delta-V del EDR (Capítulo 5) y video (Capítulo 5).
7. **Informe.** Escriba nombre y versión del programa, valores predeterminados modificados, tabla de valores de entrada y fundamentos, criterios y resultados de ajuste, rango de sensibilidad, comparación con otros métodos y límites. El perito que presenta el indicio debe explicar en juicio si ese software encaja en este caso y el fundamento de los valores usados [1].

## 5. Animación y tribunal

- La animación se usa para responder preguntas de «¿qué pasaría si…?», pero existe el riesgo de mostrar una escena que viole las leyes de la física [1]. Indique si se basa en resultados de simulación o si se creó solo como ilustración.
- Puede utilizarse para mostrar un rango, como el intervalo temporal en que un peatón se vuelve progresivamente visible [1]. No haga que una sola escena parezca un «hecho». Al mostrar una pantalla, indique que la escena es una combinación dentro del rango de resultados y presente junto a ella los rangos de entrada y el rango de resultados.

## Uso del laboratorio de práctica

- El «Simulador de colisiones» del laboratorio de práctica ejecuta una colisión en intersección en ángulo recto con un modelo de cantidad de movimiento y cuerpo rígido. Solo se ejecuta cuando la tabla de condiciones de entrada está completa, y el usuario ajusta posiciones finales variando la velocidad de impacto. El modo práctico también muestra rotación, coeficiente de restitución y razón de impulso, cálculo de rango de velocidad (repeticiones aleatorias), verificación de energía de deformación y comparación con pruebas públicas de colisión (NCAP).
- Resuelva el mismo caso también con el cálculo de cantidad de movimiento de la «Calculadora de reconstrucción» y compare ambos resultados (Paso 6).

## Preguntas y respuestas en juicio

**P.** La simulación reprodujo exactamente el lugar del accidente; entonces, ¿no es correcta esa velocidad?
**R.** Una simulación es un resultado calculado mediante física con los valores ingresados. Que la posición final coincidiera significa que una combinación de valores de entrada no contradice los indicios; no significa que esa combinación sea la única respuesta correcta. Por ello varié el coeficiente de fricción y el punto de impulso dentro de sus rangos para obtener un rango de resultado, que fue ○–○ km/h.

**P.** ¿Cambió los valores predeterminados del programa?
**R.** Para el coeficiente de fricción de la superficie vial ingresé los valores de prueba del lugar 0.○○–0.○○ en lugar del valor predeterminado, y varié el coeficiente de restitución en el rango 0–0.2. Los valores cambiados y sus motivos figuran en la tabla apéndice del informe. Todos los demás valores permanecieron predeterminados sin cambios.

**P.** ¿Está validado este programa?
**R.** Existen estudios publicados que lo comparan con colisiones controladas e informan que en 5 pruebas el error de velocidad previa al impacto fue de unos −3–+4 km/h. Sin embargo, no existe validación que cubra todas las situaciones de accidente. En este caso también lo comparé con cálculo manual y valores del registrador de datos de eventos para verificar si los resultados coincidían.

## Comparación por país

| Elemento | Corea | Reino Unido |
|---|---|---|
| Guía | Sin estándar público. Estudios coreanos de confiabilidad [5] [7] | Guía para tribunales resume límites de simulación, validación y divulgación de valores predeterminados [1] |
| Investigación | Estudios comparando con medición real [5] [7], estudio de modelo humano multicuerpo peatonal [6] | Cita de estudios de validación en colisiones controladas [1] |

### Qué criterio seguir

- **Orientación.** Corea no tiene un criterio público, pero sí estudios de fiabilidad [5] [7]. El manual del Reino Unido para tribunales expone los límites de la simulación, la validación y la divulgación de los valores por defecto [1]. El riesgo que el manual evita es obtener el resultado deseado cambiando valores por defecto o ajustando entradas sin que ese hecho quede a la vista. Siga el criterio del Reino Unido: registre en el informe el nombre y la versión del programa, los valores por defecto cambiados y el motivo, y los resultados de un análisis de sensibilidad en el que se variaron los valores de entrada.

## Errores frecuentes

| Error | Enfoque correcto |
|---|---|
| Mostrar animación como si fuera resultado de reconstrucción | Indicar si es simulación o ilustración [1] |
| Usar un solo valor como conclusión porque coincidió la posición final | Presentar un rango mediante análisis de sensibilidad [1] |
| Cambiar coeficiente de fricción y restitución de forma irreal para obtener ajuste | Cambiarlos solo dentro de un rango fundamentado y registrar los cambios [1] |
| No escribir versión del programa ni valores predeterminados modificados | Escribirlos todos en el informe [1] |
| Escribir solo «programa validado» | Escribir en qué prueba y con qué error [4] |
| No comparar con cálculo manual y EDR | Contrastar con otros métodos (Capítulos 10 y 5) |

## Lista de verificación

- [ ] Se definieron primero la pregunta y los criterios de ajuste
- [ ] Se anotaron valor, rango y fundamento para cada valor de entrada
- [ ] Se consignaron valores predeterminados modificados y motivos
- [ ] Se obtuvo un rango de resultado mediante análisis de sensibilidad
- [ ] Se comparó con cálculo manual, EDR y video
- [ ] Se indicaron nombre del programa, versión y base de validación
- [ ] Si se presenta animación, se especificó su carácter

## Puntos clave

- Una simulación es un resultado calculado con física a partir de valores de entrada, y una coincidencia significa que esa combinación no contradice los indicios.
- No existe método universal de validación ni clasificación de programas. Demuestre confiabilidad mediante análisis de sensibilidad y comparación con otros métodos [1].
- En validaciones con colisiones controladas, el error de velocidad previa fue del orden de unos pocos km/h [4]. En accidentes reales la medición es más tosca, por lo que el error puede aumentar.
- Consigne en el informe todos los valores predeterminados modificados, fundamentos de entrada y el rango de resultado.

## Ejercicios

1. Ajuste un caso práctico en el «Simulador de colisiones» del laboratorio y luego tabule cuánto cambia la velocidad de impacto al variar únicamente el coeficiente de fricción ±0.05.
2. Resuelva el mismo caso con el cálculo de cantidad de movimiento en la «Calculadora de reconstrucción» y explique la diferencia respecto del simulador.
3. Recibió un informe de simulación donde coincide la posición final, pero el coeficiente de restitución se ingresó como 0.6. ¿Qué preguntaría en una opinión de revisión?
4. Redacte un texto explicativo para adjuntar al presentar una animación en juicio (carácter de la imagen, datos base, límites).
5. Elija un estudio de validación publicado y señale al menos tres diferencias entre las condiciones de prueba y las de un accidente real.

## Referencias

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — Sections 5.1–5.4 (pp. 37–41).
- [2] Cliff, W. E., Montgomery, D. T. (1996). [Validation of PC-Crash — A Momentum-Based Accident Reconstruction Program](https://saemobilus.sae.org/content/960885). SAE Technical Paper 960885 — abstract.
- [3] Cliff, W. E., Moser, A. (2001). [Reconstruction of Twenty Staged Collisions with PC-Crash's Optimizer](https://saemobilus.sae.org/content/2001-01-0507). SAE Technical Paper 2001-01-0507 — abstract.
- [4] Bailey, M. N., Lawrence, J. M., Fowler, S. J., Williamson, P. B., Cliff, W. E., Nickel, J. S. (2000). [Data from Five Staged Car to Car Collisions and Comparison with Simulations](https://saemobilus.sae.org/content/2000-01-0849). SAE Technical Paper 2000-01-0849 — abstract.
- [5] 김종덕, 윤준규 (2012). [PC-Crash 프로그램을 이용한 교통사고 충돌해석에 관한 신뢰성 연구 [Reliability study on traffic crash collision analysis using the PC-Crash program]](https://koreascience.kr/article/JAKO201233356079808.page). 한국인터넷방송통신학회논문지 12(5), pp. 115–122. doi:10.7236/JIWIT.2012.12.5.115 — abstract.
- [6] 권선민, 장현봉 (2017). [보행자와 승용차의 충돌 위치에 따른 전도거리 패턴 분석 [Analysis of tumbling distance patterns by collision position between a pedestrian and a passenger car]](https://koreascience.or.kr/article/JAKO201711656578855.pdf). 한국ITS학회논문지 16(1), pp. 90–100.
- [7] Baek, S.-R. et al. (2014). [사고기록장치를 이용한 교통사고재현에 관한 신뢰성 연구 [Reliability study on traffic crash reconstruction using an event data recorder]](https://koreascience.kr/article/JAKO201433150758560.pdf). 한국인터넷방송통신학회논문지 14(5), pp. 179–187. doi:10.7236/JIIBC.2014.14.5.179 — abstract.
