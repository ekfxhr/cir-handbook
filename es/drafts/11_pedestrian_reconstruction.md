---
title: "Reconstrucción de atropellos a peatones"
lang: es
status: 초벌 검수 중
source_file: source/drafts/11_pedestrian_reconstruction.md
source_commit: 2c02c09
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Reconstrucción de atropellos a peatones

La velocidad de impacto en un accidente con peatón es más difícil de determinar que en una colisión entre vehículos. El cuerpo humano es transportado sobre el vehículo, sale despedido, cae al suelo, da volteretas y se desliza. Ese proceso varía considerablemente según la forma del frente del vehículo, la posición lateral del impacto y la estatura y postura del peatón. Este capítulo abarca métodos para estimar la velocidad de impacto a partir de la distancia de proyección, distancia de deslizamiento y daños del vehículo, y cuánto varía cada método. Véase el Capítulo 3 para qué medir en el lugar de los hechos, el Capítulo 10 para las ecuaciones base y el Capítulo 13 para evitabilidad. Corresponde al nivel Avanzado de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** interpretación médica de las lesiones (ámbito de la medicina legal) y operación de software de simulación (Capítulo 12).

## Objetivos de aprendizaje

- Explicar las fases de un atropello a peatón (contacto, arrastre/transporte, proyección, aterrizaje y deslizamiento) y las huellas que deja cada fase.
- Derivar el modelo de proyección y deslizamiento y hallar la velocidad mínima cuando se desconoce el ángulo de lanzamiento.
- Considerar la relación de masas y la eficiencia al convertir la velocidad del peatón a velocidad del vehículo.
- Explicar hallazgos de investigación coreanos según los cuales la posición lateral de impacto, la forma frontal del vehículo y la altura del parachoques modifican la distancia de proyección.
- Combinar resultados de varios modelos en un rango y verificar el rango de aplicación de cada modelo.

## Conceptos clave

- **Distancia de proyección.** «La distancia a lo largo de la calzada desde el punto de impacto hasta la posición final de descanso de su centro de gravedad» [1]. Se mide hasta la posición del cuerpo, no hasta zapatos ni pertenencias personales.
- **Velocidad mínima y rango.** Como se desconocen el ángulo de lanzamiento, el coeficiente de fricción y la eficiencia del impacto, el resultado se expresa como cota inferior o como rango. La guía británica para tribunales también indica un rango (por ejemplo, ±5 mph) y aclara que una velocidad «probable» no significa el valor más verosímil en ese caso [1].
- **Rango de aplicación de un modelo.** Una ecuación de regresión solo es confiable dentro de los datos usados para crearla (tipo de vehículo, rango de velocidad, configuración de colisión). En un estudio que comparó cuatro modelos existentes usando 49 accidentes coreanos, el error medio entre modelos fue similar, de 28.1–30.2% [3]. Ello significa que cada modelo conlleva un error de alrededor del 30%.

## 1. Fases de la colisión y huellas

| Fase | Qué ocurre | Huellas e indicios dejados | Registro del lugar (Capítulo 3) |
|---|---|---|---|
| Contacto | El parachoques golpea las piernas | Deformación del parachoques y transferencia de pintura, altura de lesión en piernas | Posición lateral del centro de deformación del parachoques (cm desde la línea central), altura |
| Transporte (*carry*) | El cuerpo sube sobre el capó y parabrisas | Abolladura en el capó, fractura en telaraña del parabrisas, fibras y cabellos | Ubicación del daño en parabrisas (distancia desde el extremo frontal del parachoques) |
| Proyección (*throw*) | El cuerpo se mueve con el vehículo y luego se separa y sale despedido | — | Determinación del punto de impacto (inicio de raspaduras de calzado y escombros) |
| Aterrizaje | El cuerpo hace primer contacto con la superficie vial | Primeras marcas de contacto con el suelo (inicio de sangre, fibras y abrasión) | Posición de primer contacto con el suelo |
| Deslizamiento y volteretas | El cuerpo se desliza o rueda sobre la superficie vial y se detiene | Marcas continuas de abrasión y sangre | Posición final (centro de masa), tipo y humedad de superficie vial |

- La cabeza puede contactar el vehículo incluso a baja velocidad. La guía británica indica que el contacto craneal puede producirse cerca de 15 mph (unos 24 km/h) [1].
- Una tabla para estimar la velocidad solo a partir de daños del vehículo es únicamente una relación aproximada basada en formas de carrocería antiguas [1]. Los daños se utilizan como dato de contraste frente a otros métodos.

![Fases del atropello y distancia de proyección](../../fig48_ped_phases.svg)

## 2. Derivación del modelo de proyección y deslizamiento

Supóngase que el peatón es lanzado a velocidad v y ángulo θ, aterriza a la misma altura y luego se desliza hasta detenerse con coeficiente de fricción μ.

1. **Distancia volada.** Por movimiento de proyectiles, x₁ = 2v² sinθ cosθ ÷ g.
2. **Velocidad restante al aterrizar.** La velocidad horizontal es v cosθ. Si la velocidad vertical v sinθ al aterrizar golpea la superficie vial y el impulso de fricción μ·v sinθ reduce aún más la velocidad horizontal, la velocidad al inicio del deslizamiento es v(cosθ − μ sinθ).
3. **Distancia deslizada.** x₂ = v²(cosθ − μ sinθ)² ÷ (2μg).
4. **Combinación.** Simplificando la distancia total s = x₁ + x₂ se obtiene s = v²(cosθ + μ sinθ)² ÷ (2μg). Por lo tanto,

  v = √(2μgs) ÷ (cosθ + μ sinθ)

5. **Cuando se desconoce el ángulo.** El valor máximo del denominador cosθ + μ sinθ es √(1 + μ²). La velocidad es entonces mínima, por lo que v_min = √(2μgs ÷ (1 + μ²)).

- Si el ángulo es 0 (el peatón cae horizontalmente y se desliza de inmediato), v = √(2μgs), igual que la ecuación de deslizamiento del Capítulo 10.
- Esta derivación ignora resistencia del aire, altura de aterrizaje, volteretas y rebotes múltiples. El resultado se utiliza como cota inferior: «se necesitó al menos esto para recorrer esta distancia».
- Use el valor cuerpo humano–superficie vial para el coeficiente de fricción. En experimentos con maniquí fue 0.59–0.62 en asfalto seco y 0.59–0.61 en concreto seco [5]. No utilice un valor de neumático vehicular.

### Cálculo del autor (valores supuestos) — distancia de proyección 20.0 m

| μ (asfalto seco) | Velocidad mínima v_min | θ = 0° | θ = 10° | θ = 20° |
|---|---|---|---|---|
| 0.59 | 47.2 km/h | 54.8 km/h | 50.4 km/h | 48.0 km/h |
| 0.62 | 47.7 km/h | 56.2 km/h | 51.4 km/h | 48.8 km/h |

- Estos valores corresponden a la velocidad del peatón al momento de ser lanzado. La velocidad de impacto del vehículo se obtiene tras la corrección de la Sección 3.
- Incluso para la misma distancia, el resultado difiere unos 8 km/h según el ángulo supuesto. En la conclusión, indique la velocidad mínima junto con el rango de ángulos supuestos.

## 3. De la velocidad del peatón a la velocidad del vehículo

- **Relación de masas.** Un vehículo que golpea a un peatón inmóvil se desacelera ligeramente en la colisión. Si ambos se mueven juntos, velocidad común = masa del vehículo ÷ (masa del vehículo + masa del peatón) × velocidad del vehículo. La guía británica da el ejemplo de que cuando un vehículo de 1000 kg golpea a 40 mph, la velocidad común es 36 mph, y para uno de 2000 kg es 38 mph, señalando que esta reducción es mayor en un vehículo liviano como una motocicleta [1]. Para un automóvil de 1500 kg y un peatón de 70 kg, la reducción es de cerca del 4%; para una motocicleta y conductor de 270 kg, de cerca del 21% (cálculo del autor en el Capítulo 3).
- **Eficiencia.** Según la forma del frente del vehículo, la velocidad transmitida al peatón puede ser menor que la del vehículo. El ejemplo de la guía británica es una velocidad peatonal de 36 mph para una velocidad vehicular de 40 mph (eficiencia 90%) [1].
- **Impactos de esquina y laterales.** La guía cita estudios según los cuales en pruebas de golpe con esquina la distancia de proyección fue unos 10% menor, y en impacto lateral la fórmula de distancia de proyección calcula una velocidad unas 3 veces demasiado baja, y con pequeño traslape de esquina unas 1.5 veces demasiado baja [1]. Observe primero la posición lateral del daño vehicular.

### Cálculo del autor (valores supuestos) — conversión del resultado de la Sección 2 a velocidad vehicular

- En la Sección 2, la velocidad mínima del peatón fue 47.2–47.7 km/h y la cota superior a ángulo 0° fue 54.8–56.2 km/h. Aplicando una eficiencia de 0.8–1.0 se amplía la velocidad del vehículo a unos 47–70 km/h (por ejemplo, 54.8 ÷ 0.8 ≈ 68.5).
- Un rango amplio es el resultado honesto. Para estrecharlo, contrástelo con datos independientes como video, EDR y huellas vehiculares (Capítulos 5 y 10).

## 4. Posición de impacto y forma del vehículo — investigación coreana

### Tabla de investigación

| Estudio | Método | Resultado | Significado para la investigación |
|---|---|---|---|
| 권선민·장현봉 (2017) [2] | Simulación MADYMO, 3 tipos de automóvil, maniquí masculino adulto, 40–70 km/h, posición de impacto variada en pasos de 2.5 cm desde el centro del vehículo | Existen puntos críticos para la distancia de proyección cerca de 60 cm y 82 cm desde el centro, y entre ellos cae bruscamente. La dispersión aumenta a mayor velocidad | Debe medirse en cm la posición lateral del centro de deformación del parachoques para seleccionar un modelo |
| 조정일·오철·김남일·장명순 (2007) [3] | 49 accidentes coreanos con peatones, comparación de 4 modelos existentes | Error porcentual medio 28.1–30.2%. Distancia de proyección aprox. 1.4–37.2 m, velocidad estimada 10–82 km/h. Altura del parachoques como variable significativa | Medir altura del parachoques (mm sobre el suelo). Leer el resultado de un solo modelo como rango de aprox. 30% |
| 조용직·이상수 (2010) [4] | Regresión sobre 23 accidentes coreanos vehículo–bicicleta | Con distancia de proyección de bicicleta X (m), velocidad de impacto Y (km/h) = 1.2642X + 23.919, X 5–47 m, R² 0.92 | Ecuación para casos en que la mitad de la bicicleta golpeó el frente del vehículo. Sin datos de vehículos pesados |
| 김민태·이상수·이철기 (2010) [5] | Experimento de arrastre de maniquí | Coeficiente de fricción cuerpo humano–superficie vial: asfalto seco 0.59–0.62, concreto seco 0.59–0.61 | μ en la ecuación de la Sección 2 |

### Cálculo del autor (valores supuestos) — distancia de proyección según posición lateral de impacto (ecuaciones de regresión de 60 km/h en Tabla 4 de 권선민·장현봉)

- En el rango de 0–60 cm desde el centro del vehículo (Ecuación A: y = −0.1096x + 24.745), la distancia de proyección disminuye de unos 24.7 m (0 cm) a 18.2 m (60 cm) [2].
- En el rango de 60–82 cm (Ecuación B: y = −0.6554x + 55.773), cae bruscamente, a unos 14.8 m en 62.5 cm y unos 3.3 m en 80 cm [2].
- Incluso a los mismos 60 km/h, si la posición lateral difiere 20 cm, la distancia de proyección puede variar varias veces. Usar un modelo frontal central para un impacto de esquina subestima enormemente la velocidad (Sección 3).
- Estas ecuaciones son resultados de simulación para 3 tipos de vehículo específicos y un maniquí masculino adulto [2]. Al aplicarlas en un caso real, indique que el tipo de vehículo y la estatura del peatón difieren.

## 5. Motocicletas, bicicletas y dispositivos de movilidad personal

- **Bicicletas.** Utilice la ecuación de regresión de distancia de proyección de bicicleta (Sección 4) tras comprobar su rango de aplicación (5–47 m, automóviles de pasajeros, RV y furgonetas pequeñas) [4]. Aplicar una ecuación experimental japonesa al mismo caso puede arrojar un resultado fuera de su rango de aplicación (40 km/h o menos) (cálculo del autor en el Capítulo 3).
- **Motociclistas.** Si la motocicleta y el conductor deslizan por separado, sus distancias y coeficientes de fricción difieren. El coeficiente de fricción por deslizamiento de una carrocería de motocicleta varía según pavimento y pieza, por lo que realice una prueba de arrastre (ensayo para determinar el coeficiente de fricción o factor de arrastre) sobre la misma superficie vial (Capítulos 3 y 14). Valores de pruebas extranjeras verificados solo en resumen (verificación secundaria pendiente) [6].
- **Dispositivos de movilidad personal.** En un análisis de 1603 accidentes coreanos entre 2017–2019, 10 de 20 muertes fueron accidentes de un solo vehículo, y los 3 casos con causa clara fueron caídas por defectos en la superficie vial [7]. En un accidente sin contraparte, verifique primero defectos viales y velocidad de circulación (registros del dispositivo).

## 6. Procedimiento

1. **Determine el punto de impacto.** Determínelo considerando conjuntamente raspaduras de calzado, inicio de escombros y posición final del vehículo (Capítulo 3).
2. **Mida las distancias.** Mida por separado punto de impacto–primer contacto con el suelo–posición final (centro de masa). Si paramédicos movieron al peatón, trate la posición declarada como un rango.
3. **Mida el vehículo.** Posición lateral del centro de deformación del parachoques (cm desde la línea central), alturas de parachoques y borde del capó, y ubicación de daño en parabrisas (Capítulo 4).
4. **Seleccione un modelo.** Verifique si la configuración de colisión (frontal central, esquina, lateral), tipo de vehículo y rango de velocidad están dentro del rango de aplicación del modelo.
5. **Calcule por al menos dos métodos.** Ecuación derivada de proyección y deslizamiento (Sección 2), cota inferior de distancia de deslizamiento, ecuaciones de regresión coreanas, etc. Ingrese rangos para coeficiente de fricción, ángulo y eficiencia.
6. **Contraste con datos independientes.** Verifique si concuerda con fotogramas de video (Capítulo 5), EDR y huellas de frenado del vehículo (Capítulo 10).
7. **Redacte como rango.** Tabule el resultado y supuestos de cada método y el rango superpuesto.

## Uso del laboratorio de práctica

- Con el cálculo de caída (proyección) de la «Calculadora de reconstrucción», recree la tabla de la Sección 2 variando ángulo y desnivel.
- El caso de cruce peatonal (PED) del «Generador de casos» entrega punto de impacto y posición final; mida la distancia de proyección y calcule siguiendo el procedimiento de la Sección 6, y luego compare con la explicación.

## Preguntas y respuestas en juicio

**P.** ¿Dijo el testigo que porque el peatón salió despedido 20 m el automóvil circulaba a 70 km/h?
**R.** No dije eso. Los 20 m corresponden a la distancia desde el punto de impacto hasta la posición final del centro de masa del peatón, y la velocidad vehicular calculada de esa distancia dio un rango de unos 47–70 km/h según supuestos de ángulo, coeficiente de fricción y eficiencia de impacto. Al contrastar ese rango con el cálculo por fotogramas de video, ambos coincidieron en ○–○ km/h. La conclusión es el rango superpuesto.

**P.** Según investigaciones coreanas, los modelos de distancia de proyección tienen un error del 30%. ¿No significa eso que el cálculo del testigo tampoco es confiable?
**R.** Es correcto que en el estudio que comparó modelos usando 49 accidentes coreanos el error medio fue de 28–30%. Por ello no usé el valor de un solo modelo como conclusión, sino que analicé dos cálculos y video conjuntamente y expresé un rango. Tener error y no poder utilizar el resultado son cosas distintas. Declarar el error y tomar un rango amplio es la expresión precisa.

**P.** El peatón golpeó la esquina del vehículo. ¿Consideró ese punto?
**R.** El centro de deformación del parachoques quedó a ○○ cm a la derecha de la línea central del vehículo. En investigaciones coreanas de simulación, la distancia de proyección cae bruscamente más allá de unos 60 cm desde el centro. Por ello traté el resultado del modelo frontal central únicamente como cota inferior y consigné esa limitación en el informe.

## Comparación por país

| Elemento | Corea | Reino Unido |
|---|---|---|
| Definición de distancia de proyección | Varía según el estudio (distancia de proyección/voltereta, etc.) [2] [3] | Desde el punto de impacto hasta la posición final del centro de masa [1] |
| Expresión de resultados | Sin estándar público | Expresado como rango (por ejemplo, ±5 mph) [1] |
| Datos coreanos y locales | Ecuaciones coreanas de regresión (peatones y bicicletas) [3] [4], experimento de fricción cuerpo humano–superficie vial [5] | Cita de pruebas e investigaciones [1] |

### Qué criterio seguir

- **Definición de la distancia de proyección.** Los estudios coreanos difieren en sus definiciones [2] [3], y el manual del Reino Unido la define como la distancia desde el punto de impacto hasta la posición final del centro de gravedad [1]. Usar un valor medido con una definición en una fórmula construida con otra da una velocidad errónea. Mida según el criterio del Reino Unido, cuya definición es explícita, y al usar una regresión coreana elija de nuevo el valor conforme a la definición con que se construyó esa fórmula.
- **Expresión de los resultados.** Corea no tiene un criterio público. El manual del Reino Unido expresa los resultados como rango [1]. Siga la expresión como rango.
- **Datos coreanos y locales.** Las regresiones de accidentes coreanos [3] [4] y los experimentos de fricción cuerpo–calzada [5] reflejan los tipos de vehículo y las superficies de Corea. Los ensayos extranjeros citados por el manual del Reino Unido [1] pueden referirse a otros vehículos y superficies. Si el accidente entra en la definición y el rango de datos de los estudios coreanos, use primero la fórmula coreana; si queda fuera, use una fórmula extranjera e indique el motivo. Calcular con ambas fórmulas y mostrar el rango en que se solapan hace el resultado más sólido.

## Errores frecuentes

| Error | Enfoque correcto |
|---|---|
| Medir la distancia de proyección hasta la posición de calzado o pertenencias | Medir hasta la posición final del centro de masa del cuerpo [1] |
| Calcular deslizamiento del cuerpo humano con coeficiente de fricción de neumático | Usar el valor cuerpo humano–superficie vial [5] |
| Escribir la velocidad del peatón directamente como velocidad del vehículo | Corregir por relación de masas y eficiencia [1] |
| Usar un modelo frontal central para un impacto de esquina | Medir posición lateral y leer el resultado como cota inferior [1] [2] |
| Usar una ecuación de regresión fuera de su rango de aplicación | Verificar tipo de vehículo, rango de velocidad y rango de distancia [4] |
| Concluir con un valor único de un solo modelo | Estrechar el rango con varios métodos y datos independientes [3] |

## Lista de verificación

- [ ] Se midieron por separado punto de impacto, primer contacto con el suelo y posición final
- [ ] Se midieron posición lateral y altura del centro de deformación del parachoques
- [ ] Se consignó la base del coeficiente de fricción cuerpo humano–superficie vial
- [ ] Se anotaron supuestos de ángulo de lanzamiento, eficiencia y relación de masas
- [ ] Se calculó por al menos dos métodos y se contrastó con video y EDR
- [ ] Se verificó el rango de aplicación del modelo
- [ ] Se expresó el resultado como rango

## Puntos clave

- Modelo de proyección y deslizamiento: v = √(2μgs) ÷ (cosθ + μ sinθ); si se desconoce el ángulo, v_min = √(2μgs ÷ (1 + μ²)). El resultado es una cota inferior de la velocidad peatonal.
- Corregir por relación de masas y eficiencia al convertir a velocidad vehicular amplía el rango. Un rango amplio es el resultado honesto.
- Investigaciones coreanas hallaron que la distancia de proyección cae bruscamente cuando la posición lateral supera unos 60 cm desde el centro del vehículo [2]. Mida la posición lateral en cm.
- El error porcentual medio de cuatro modelos comparados con 49 atropellos coreanos fue de alrededor del 28–30% [3]. Estreche el rango con varios métodos y datos independientes.

## Ejercicios

1. Para una distancia de proyección de 15.0 m en concreto seco (μ 0.59–0.61), halle la velocidad mínima y las velocidades a ángulos de 0° y 15°.
2. Convierta el resultado del Ejercicio 1 a un rango de velocidad vehicular usando eficiencia 0.85–1.0, un vehículo de 1200 kg y un peatón de 60 kg.
3. Usando las ecuaciones de regresión de 60 km/h de la Tabla 4 de 권선민·장현봉, halle la distancia de proyección en posiciones laterales de 50 cm y 75 cm, y explique cómo se interpretaría erróneamente la velocidad si se asumiera impacto frontal central para la misma distancia.
4. Una bicicleta se detuvo a 50 m del punto de impacto. Decida si puede utilizarse la ecuación de regresión de 조용직·이상수 y explique la razón.
5. Los paramédicos movieron al peatón, por lo que la posición final solo se conoce por declaraciones. Redacte cómo fijar el rango de distancia de proyección y cómo consignarlo en el informe.

## Referencias

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — Sections 4.2–4.4.
- [2] 권선민, 장현봉 (2017). [보행자와 승용차의 충돌 위치에 따른 전도거리 패턴 분석 [Analysis of tumbling distance patterns by collision position between a pedestrian and a passenger car]](https://koreascience.or.kr/article/JAKO201711656578855.pdf). 한국ITS학회논문지 16(1), pp. 90–100 — Tabla 4.
- [3] 조정일, 오철, 김남일, 장명순 (2007). [보행자-차량 충돌사고 재현모형 비교분석 및 개선 연구 [A study on Pedestrian Accident Reconstruction Models: Comparison and Improvement]](https://www.koreascience.or.kr/article/JAKO200707341558317.pdf). 대한교통학회지 25(4), pp. 69–77.
- [4] 조용직, 이상수 (2010). [자전거 전도거리를 이용한 충돌속도 예측 모형 개발에 관한 연구 [Study on development of a collision speed prediction model using bicycle tumbling distance]](https://koreascience.kr/article/JAKO201019547059578.pdf). 대한교통학회지 28(1), pp. 87–96.
- [5] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구 [Study on estimation of the friction coefficient between the human body and the road surface]](https://koreascience.kr/article/JAKO201015537945366.pdf). 한국ITS학회논문지 9(6), pp. 54–62.
- [6] Carter, T., Enderle, B., Gambardella, C., Trester, R. (1996). [Measurement of Motorcycle Slide Coefficients](https://doi.org/10.4271/961017). SAE Technical Paper 961017 — abstract checked, body values: secondary check pending.
- [7] 한상연, 이철기, 윤일수, 윤여일, 나재필 (2021). [PM(Personal Mobility) 교통사고 특성 및 사망사고 발생 요인 분석 [Analysis of PM (Personal Mobility) traffic crash characteristics and fatal crash factors]](https://koreascience.kr/article/JAKO202111037332951.pdf). 한국ITS학회논문지 20(1), pp. 100–118. doi:10.12815/kits.2021.20.1.100
