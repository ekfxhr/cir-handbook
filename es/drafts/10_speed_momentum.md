---
title: "Reconstrucción de accidentes — cálculos de velocidad, tiempo y distancia"
lang: es
status: 초벌 검수 중
source_file: source/drafts/10_speed_momentum.md
source_commit: 2c02c09
draft: 외부 초안 1차(2026-12-19), 두 벌 비교 후 G안 채택·용어 통일
---

# Reconstrucción de accidentes — cálculos de velocidad, tiempo y distancia

La reconstrucción de accidentes conecta mediante leyes físicas las huellas, vehículos y registros recopilados en los Capítulos 2, 4 y 5, y explica qué ocurrió inmediatamente antes del accidente y en el momento de la colisión. Este capítulo abarca los cálculos básicos de reconstrucción (velocidad a partir de huellas de neumáticos, velocidad límite a partir de una huella curva, cantidad de movimiento, proyección y tiempo–distancia) y los límites de cada cálculo. Más importante que calcular es consignar los fundamentos de los valores de entrada y el rango del resultado. Para la reconstrucción de eventos en general en un lugar de los hechos delictivo, véase el [Capítulo 34](https://ekfxhr.github.io/csr-handbook/book/34-reconstruction.html) del *Crime Scene Examination Handbook*. Corresponde al nivel Avanzado de este libro (Capítulo 1, Sección 4).

**No se cubre en este capítulo:** técnicas de interrogatorio para examinar la credibilidad de declaraciones, ni la valoración jurídica que determina Parte 1, Parte 2 y la resolución a partir de los resultados de cálculo (Capítulo 1, criterios de resolución).

## Objetivos de aprendizaje

- Explicar la diferencia entre «velocidad mínima» y «velocidad mejor estimada».
- Calcular la velocidad a partir de la longitud de la huella de frenado y el coeficiente de fricción, y combinarla correctamente cuando existe velocidad final.
- Derivar la ecuación de distancia de frenado a partir de la conservación de la energía y reflejar la pendiente, el cambio de superficie vial y el intervalo de frenado incompleto.
- Exponer los rangos de coeficiente de fricción y condiciones de prueba de experimentos coreanos de frenado con vehículo completo.
- Obtener el radio de una huella curva a partir de la cuerda y la flecha (ordenada media) y calcular la velocidad límite.
- Obtener la velocidad de colisión mediante conservación de la cantidad de movimiento y señalar las condiciones en que este método es débil.
- Obtener el cambio de velocidad (delta-V) en una colisión unidimensional y compararlo con el valor del registrador de datos de eventos.
- Explicar el efecto del tiempo de percepción-reacción sobre el resultado en el análisis tiempo–distancia.
- Expresar cada resultado como un rango fundamentado.

## Principios clave

- **Exprese el resultado como rango.** Los informes policiales tradicionalmente han indicado la velocidad mínima respaldada por el cálculo, lo cual favorece a la parte responsable. En el Reino Unido, bajo los requisitos del FSR, existe un giro hacia la velocidad «mejor estimada» [1]. Un perito debe expresar un rango [1].
- **Los fundamentos de los valores de entrada determinan la conclusión.** Coeficiente de fricción, longitud medida, masa y ángulo se consignan siempre junto con sus fundamentos (prueba, medición, literatura). No se utiliza un valor representativo sin fundamento.
- **Verifique mediante varios métodos.** Confirme si los resultados de huellas, daños, video y EDR concuerdan entre sí (Capítulo 5). No extraiga una conclusión a partir de un solo método.
- **La física no puede explicar a las personas.** La percepción y la reacción pertenecen al ámbito de la psicología, no de la física, por lo que solo existen principios generales, no leyes [1].

## 1. Símbolos y unidades

| Símbolo | Significado | Unidad |
|---|---|---|
| u | Velocidad al inicio del frenado | m/s |
| v | Velocidad al final del frenado | m/s |
| s | Distancia de frenado (longitud de la huella) | m |
| μ | Coeficiente de fricción (real o efectivo) | — |
| g | Aceleración gravitacional 9.81 | m/s² |
| a | Desaceleración = μg | m/s² |

- v (km/h) = 3.6 × v (m/s). Calcule en m/s y convierta solo el resultado a km/h. Las desaceleraciones expresadas como múltiplos de g (como 0.865 g) equivalen al factor de arrastre en una vía horizontal.

## 2. Obtención del coeficiente de fricción

- La fricción por deslizamiento suele obtenerse mediante frenado de prueba con ruedas bloqueadas sobre la misma superficie vial. Si se usa un valor máximo de ABS, la velocidad se sobreestima [1].
- Para la desaceleración de un objeto que cayó o deslizó, conviene realizar una prueba de arrastre (ensayo para determinar el coeficiente de fricción o factor de arrastre) en el lugar de los hechos. Un valor de prueba publicado solo puede usarse si la superficie vial es la misma, y la pendiente altera la desaceleración [1].
- En la relación de deslizamiento del neumático (0% rodamiento libre – 100% bloqueado), la fuerza de frenado alcanza su máximo cerca del 15–20%, y el ABS controla el deslizamiento cerca de ese valor en vehículos pequeños [1]. Por ello la desaceleración de una huella de ABS difiere según el dispositivo y debe usarse con cautela [1].
- En Corea no existe un criterio público para pruebas de coeficiente de fricción por tipo de superficie vial. Registre el método de prueba, número de pruebas, vehículo y estado de la superficie vial, y exprese el resultado como rango.

### Valores de experimentos coreanos de frenado con vehículo completo

| Estudio | Condiciones de prueba | Resultados | Precauciones de uso |
|---|---|---|---|
| Ryu Tae-seon et al. (2009) [2] | Dos automóviles de pasajeros (peso bruto 1750 kg), pista de emergencia en Naju, Jeollanam-do, despejado, asfalto seco muy desgastado, pendiente longitudinal +0.4%. Frenado de emergencia desde 30–120 km/h, 18 éxitos de 26 pruebas. Dispositivo de quinta rueda, desacelerómetro, cámara de velocidad | Desaceleración media durante el deslizamiento 0.67–1.07 g, media 0.865 g (superior al 0.8 g comúnmente usado). Menor cuanto mayor es la velocidad inmediatamente previa al deslizamiento: μ = −0.0048 V + 1.1647 (V en km/h, R² = 0.48) | Un solo modelo de vehículo, una sola superficie vial. Gran dispersión debido a diferencias en la fuerza de pedal del conductor |
| Kim Gil-bae et al. (2012) [3] | Automóvil de pasajeros 10 pruebas, furgoneta grande y camión 5 pruebas cada uno, asfalto seco (Pyeongtaek y Seocheon) | Desaceleración por deslizamiento: automóvil de pasajeros aprox. 0.73–0.79 g, furgoneta aprox. 0.67–0.75 g, camión aprox. 0.54–0.72 g. Intervalo de frenado incompleto aprox. 0.4–0.6 segundos. Cuanto mayor es la velocidad inicial de deslizamiento, el coeficiente de fricción cae linealmente | Para un vehículo pesado, usar un valor de automóvil de pasajeros sobreestima |
| Kim Min-tae et al. (2010) [4] | Medido arrastrando un maniquí humano sobre la superficie vial | Cuerpo humano–superficie vial: asfalto seco 0.59–0.62, concreto seco 0.59–0.61 | Deslizamiento de un peatón u ocupante de motocicleta (Secciones 6 y 7, Capítulo 3) |

- Incluso en el mismo asfalto seco surgieron valores desde el rango de 0.6 hasta más de 1.0 [2]. No use un solo valor como «valor de libro de texto»; use un valor de prueba sobre la misma superficie vial o un rango de investigaciones bajo condiciones similares.
- Dado que el coeficiente de fricción disminuye al aumentar la velocidad [2] [3], si un valor obtenido a baja velocidad se aplica tal cual a un accidente de alta velocidad, la velocidad puede sobreestimarse. Ajuste la velocidad de prueba cerca de la velocidad estimada del accidente (Capítulo 14).
- La propia medición también presenta dispersión. Un estudio coreano de mediciones repetidas recomendó medir varias veces toda magnitud con gran dispersión, como el radio de curva [5].

### Superficie vial mojada e hidroplaneo

- El coeficiente de fricción de una superficie vial mojada varía enormemente según profundidad de agua, textura del pavimento, profundidad de banda del neumático y velocidad. No se encontró un valor coreano publicado de prueba con vehículo completo en calzada mojada. Genere el mismo estado de humedad del momento del accidente y pruebe en el lugar (Capítulo 14); si no es posible probar, consigne ese hecho y los fundamentos del valor empleado.
- Para el hidroplaneo, en el que el agua separa por completo el neumático de la superficie vial, un informe de la Administración Nacional de Aeronáutica y del Espacio (NASA) de Estados Unidos indicó que la velocidad de inicio puede expresarse de forma simple, con presión de inflado p (psi), como V = 9√p nudos, o V = 10.35√p millas por hora [6]. Convertida a km/h y kPa, V ≈ 6.34√p (kPa).
- Supuestos de esta ecuación: la presión de contacto es igual a la presión de inflado, la densidad del agua estancada es igual a la del agua y el coeficiente de sustentación es cerca de 0.7. Es adecuada para un neumático liso o con surcos obstruidos, o cuando la profundidad del agua supera la profundidad de banda [6].
- El mismo informe consideró que la profundidad mínima de agua necesaria para el hidroplaneo es de unas 0.1–0.4 pulgadas (unos 2.5–10 mm) según neumático y superficie vial [6], e indicó que un automóvil de pasajeros con presión de 16–30 psi puede sufrir hidroplaneo incluso por debajo del límite de velocidad de la época (60–70 millas por hora) [6].
- Ejemplo: un automóvil de pasajeros con presión de 207 kPa (30 psi) tiene V ≈ 6.34 × √207 ≈ 91 km/h, y con 165 kPa (24 psi) unos 82 km/h. Este valor es solo un punto de referencia suponiendo neumático desgastado y agua profunda. Solo tiene sentido si se registran conjuntamente la profundidad de banda y presión de inflado de los neumáticos del vehículo accidentado (Capítulo 4) y la profundidad de agua y drenaje en el punto de impacto (Capítulo 2).
- Cuando ocurre hidroplaneo, caen simultáneamente la fuerza de frenado y la estabilidad direccional [6]. No debe aplicarse una ecuación de calzada seca a las huellas dejadas en este estado.

## 3. Velocidad a partir de huellas de frenado

- Caso de frenado hasta detenerse: u = √(2μgs) [1].
- Caso de seguir en movimiento al final del frenado (colisión, etc.): u = √(v² + 2μgs) [1].
- Si la velocidad final se suma simplemente a la velocidad obtenida de la huella, es incorrecto. Eleve al cuadrado, sume y luego obtenga la raíz cuadrada [1].
- Esta ecuación supone desaceleración constante sobre una superficie vial seca [1].

### Derivación de la ecuación

- El trabajo realizado a lo largo de la distancia s por la fuerza de fricción F = μmg durante el frenado equivale a la disminución de energía cinética: ½mu² − ½mv² = μmg·s.
- La masa m se cancela, resultando u² = v² + 2μgs, es decir, u = √(v² + 2μgs). Al detenerse (v = 0), u = √(2μgs).
- La misma ecuación se obtiene sustituyendo a = μg en la ecuación del movimiento uniformemente acelerado v² = u² − 2as. Por ello conlleva el supuesto de desaceleración constante.
- Que la velocidad sea independiente de la masa y proporcional a la raíz cuadrada de la distancia (la longitud de huella debe cuadruplicarse para que la velocidad se duplique) se pregunta con frecuencia en juicio.

### Cuando existe pendiente

- En una bajada con ángulo de pendiente θ, la componente de la gravedad en dirección de la pendiente, mg sinθ, actúa en dirección de marcha y la fuerza que presiona la calzada cae a mg cosθ. La desaceleración es a = g(μ cosθ − sinθ); en una subida, a = g(μ cosθ + sinθ).
- Si la pendiente es pequeña (alrededor del 10%), se toman cosθ ≈ 1 y sinθ ≈ tasa de pendiente G (decimal), escribiéndose a ≈ g(μ ± G) (subida +, bajada −).
- Mida la tasa de pendiente en el lugar de los hechos (Capítulo 2). Si se usa la pendiente de un diagrama o plano de diseño, consigne los fundamentos.

### Cuando cambia la superficie vial

- Si una huella comienza en asfalto y continúa hacia una berma o grava, sume el trabajo de cada tramo: u = √(v² + 2g(μ₁s₁ + μ₂s₂ + …)).
- Si se obtiene la velocidad por separado para cada tramo y se suman, es incorrecto (por la misma razón por la que sumar la velocidad final es incorrecto).

### Cuando solo bloquearon algunas ruedas

- Si solo las ruedas delanteras dejaron huellas o falló el frenado de una rueda, la desaceleración es menor que μg. Debe reducirse la desaceleración según la proporción de carga soportada por las ruedas bloqueadas. Verifique primero la longitud de huella de cada rueda y el estado del sistema de frenos (Capítulo 4), y mida la desaceleración real mediante frenado de prueba.

### Ejemplo 1 — frenado hasta detenerse

- Longitud de huella 25.0 m, μ = 0.65–0.75 obtenido por frenado de prueba en la misma superficie vial.
- u = √(2 × 0.70 × 9.81 × 25.0) = 18.5 m/s ≈ 66.7 km/h.
- Ingresando el rango de μ resulta 17.9–19.2 m/s ≈ 64.3–69.0 km/h. Conclusión: «La velocidad al inicio del frenado es de unos 64–69 km/h (según valores de prueba de coeficiente de fricción de 0.65–0.75 y longitud de huella de 25.0 m)».

### Ejemplo 2 — cuando existe velocidad final de frenado

- Ocurrió una colisión al final de la huella del Ejemplo 1 y la velocidad de colisión se obtuvo por otro método como v = 10.0 m/s.
- u = √(10.0² + 2 × 0.70 × 9.81 × 25.0) = √(100 + 343.4) = 21.1 m/s ≈ 75.8 km/h.
- Método incorrecto: 18.5 + 10.0 = 28.5 m/s ≈ 102.7 km/h. Sumar simplemente sobreestima unos 27 km/h.

### Ejemplo 2-1 — bajada y cambio de superficie vial

- Si la misma huella del Ejemplo 1 (25.0 m, μ = 0.70) estaba en una bajada del 5% (G = 0.05), a ≈ 9.81 × (0.70 − 0.05) = 6.38 m/s² y u = √(2 × 6.38 × 25.0) = 17.9 m/s ≈ 64.3 km/h. Es unos 2.4 km/h inferior al terreno plano (66.7 km/h). En una subida del 5%, unos 69.0 km/h.
- Incluso calculado con la ecuación exacta (μ cosθ − sinθ), la desaceleración es 0.649 g, casi igual a la ecuación aproximada (0.650 g).
- Si la huella continuó desde 15.0 m de asfalto (μ = 0.70) hacia 8.0 m de berma de grava (μ = 0.55, supuesto valor de prueba), u = √(2 × 9.81 × (0.70 × 15.0 + 0.55 × 8.0)) = √(19.62 × 14.9) = 17.1 m/s ≈ 61.6 km/h.

### Intervalo de frenado incompleto — velocidad antes del inicio de la huella

- Después de que el conductor pisa el pedal de freno y antes de que las ruedas bloqueen y se cree una huella, ya ha comenzado la desaceleración. La desaceleración media de este intervalo es de aproximadamente 0.5 g [2], y en un experimento coreano este intervalo duró unos 0.4–0.6 segundos [3].
- La velocidad obtenida de la huella es por tanto la «velocidad inmediatamente previa al deslizamiento», y la «velocidad inmediatamente previa al frenado», cuando el conductor empieza a frenar, es superior. Un experimento coreano (automóvil de pasajeros, asfalto seco) informó la relación entre ambas como V_inmediatamente-antes-del-frenado = 0.9815 × V_inmediatamente-antes-del-deslizamiento + 7.2155 (km/h, R² = 0.98), con una diferencia de 5–10 km/h [2].
- El mismo estudio dio un ejemplo en que, si resultan 78 km/h de una huella en un lugar con límite de 60 km/h, la velocidad inmediatamente previa al frenado se calcula en unos 83.8 km/h y puede considerarse que excede el límite en más de 20 km/h [2]. La aplicación del inciso 3 de la salvedad del Artículo 3(2) de la Ley de Casos Especiales Relativos a la Resolución de Accidentes de Tránsito (exceder el límite en más de 20 km/h) puede depender de esta corrección.
- Esta ecuación de regresión provino de 18 experimentos con dos automóviles de pasajeros en una superficie vial [2]. Al usarla en otro modelo o superficie, indique que es «la relación bajo esas condiciones experimentales» y exprésela como rango junto con la ecuación física (siguiente).

### Ejemplo 2-2 — velocidad inmediatamente previa al frenado

- Ingresando la velocidad inmediatamente previa al deslizamiento del Ejemplo 1, 64.3–69.0 km/h, en la ecuación de regresión coreana [2], resulta una velocidad inmediatamente previa al frenado de 70.3–74.9 km/h.
- Por la ecuación física: si la desaceleración media fue de 0.5 g [2] durante un intervalo de frenado incompleto de 0.4–0.6 segundos [3], la disminución de velocidad es 0.5 × 9.81 × (0.4–0.6) = 2.0–2.9 m/s (7.1–10.6 km/h). Sumándola al rango de velocidad inmediatamente anterior al deslizamiento, 17.9–19.2 m/s (ejemplo 1), da 19.9–22.1 m/s ≈ 71.6–79.6 km/h.
- Anote juntas la parte donde ambos métodos se superponen y la diferencia. Ejemplo de conclusión: «La velocidad inmediatamente previa al deslizamiento obtenida de la huella es de unos 64–69 km/h, y la velocidad inmediatamente previa al frenado, considerando el intervalo de frenado incompleto, se estima en unos 70–80 km/h (métodos y supuestos en apéndice)».

## 4. Velocidad a partir de una huella curva (huella de velocidad límite)

- Una huella curva estriada indica que el vehículo estaba cerca de la velocidad máxima que podía mantener en esa curva [1].
- Mida el radio de la huella en el lugar de los hechos y obtenga la velocidad con un valor estimado de fricción por deslizamiento. De ser posible, mida con estación total o escaneo láser [1].
- Este método puede utilizarse cuando, en el tramo medido, la huella no se ensancha más de la mitad del ancho de vía o trocha (el ancho de vía suele ser de unos 1.5 m, es decir, unos 0.75 m), con independencia de la presencia o ausencia de ABS [1].
- La incertidumbre cuando se desconoce la forma de conducción es de aproximadamente -13.5% a +10% (citando SAE 2017) [1].
- Una huella curva generada al frenar bruscamente y girar tiene una forma similar, pero si se le aplica el método de velocidad límite se sobreestima la velocidad. Un control electrónico de estabilidad (ESC) reduce las huellas nítidas de velocidad límite [1].

Cálculo (ecuaciones básicas de geometría y mecánica):

- Radio R = C² ÷ (8M) + M ÷ 2 (C: longitud de la cuerda que une dos puntos de la huella, M: flecha u ordenada media desde el centro de la cuerda hasta la huella)
- Velocidad límite v = √(μgR)

![Method of obtaining the radius from chord C and mid-ordinate M of a curved mark](../../fig44_chord_ordinate.svg)


### Ejemplo 3 — huella curva

- Cuerda C = 30.0 m, flecha M = 1.50 m → R = 900 ÷ 12 + 0.75 = 75.75 m.
- μ = 0.70 → v = √(0.70 × 9.81 × 75.75) = 22.8 m/s ≈ 82.1 km/h.
- Aplicando la incertidumbre de -13.5%–+10% resultan unos 71–90 km/h [1]. Redacte la conclusión como este rango.
- Si el rango abarca un umbral de decisión (por ejemplo, más de 20 km/h sobre el límite de velocidad), no afirme que se superó ni que no se superó; informe juntos el rango y el umbral. Afirme que se superó solo cuando todo el rango quede por encima.

### Curva con peralte

- En una vía inclinada con el exterior de la curva más alto (peralte e, decimal), la componente horizontal de la fuerza normal también empuja al vehículo hacia adentro. Resolviendo el equilibrio de fuerzas, la velocidad límite es v = √(gR(μ + e) ÷ (1 − μe)).
- Si e = 0, vuelve a v = √(μgR). Si se omite el peralte en el cálculo, la velocidad obtenida resulta baja.
- Ejemplo: en el Ejemplo 3 (R = 75.75 m, μ = 0.70), con peralte del 5%, v = √(9.81 × 75.75 × 0.75 ÷ 0.965) = 24.0 m/s ≈ 86.5 km/h. Es unos 4 km/h superior al cálculo en terreno plano (82.1 km/h). Mida el peralte directamente en el tramo de la huella.

## 5. Cantidad de movimiento

- La cantidad de movimiento lineal y el momento angular se conservan antes y después de una colisión. Si se conocen las velocidades posteriores a la colisión, las masas y las direcciones de ingreso, suele poder calcularse la velocidad de colisión [1].
- Si dos vehículos colisionan sobre una misma recta, como en un choque frontal o por alcance, se requiere además una estimación de la energía perdida o la velocidad previa de uno de los vehículos. Si el ángulo de entrada está dentro de unos 10 grados, se trata como colisión en línea recta [1].
- Cuanto mayor es la relación de masas, más sensible resulta el cálculo y menos preciso el resultado para el lado más liviano [1].

### Ejemplo 4 — colisión en ángulo recto

![Momentum vector diagram of a right-angle crossing collision (Example 4)](../../fig44_momentum.svg)


- El vehículo A, 1500 kg, viajaba hacia el norte, y el vehículo B, 1200 kg, hacia el este, colisionando en una intersección. Ambos vehículos, enganchados, se desplazaron al noreste (40 grados al este del norte) a 8.0 m/s (obtenido de huellas del lugar).
- Componente norte: 1500 × vA = 2700 × 8.0 × cos 40° → vA = 11.0 m/s ≈ 39.7 km/h.
- Componente este: 1200 × vB = 2700 × 8.0 × sin 40° → vB = 11.6 m/s ≈ 41.7 km/h.
- Si el ángulo se cambia a 35–45 grados, vA pasa a unos 37–43 km/h y vB a unos 37–46 km/h. El error de medición de la dirección posterior a la colisión altera grandemente el resultado.

### Ecuaciones para un ángulo general

- Si se conocen los ángulos de dirección de entrada θ₁ y θ₂ de ambos vehículos y los ángulos de salida φ₁ y φ₂ y velocidades de salida v₁ y v₂, surgen dos ecuaciones de componentes, x e y:
  - x: m₁u₁ cosθ₁ + m₂u₂ cosθ₂ = m₁v₁ cosφ₁ + m₂v₂ cosφ₂
  - y: m₁u₁ sinθ₁ + m₂u₂ sinθ₂ = m₁v₁ sinφ₁ + m₂v₂ sinφ₂
- Al haber dos incógnitas, u₁ y u₂, se resuelven con ambas ecuaciones. Si las dos direcciones de entrada son casi paralelas (diferencia angular dentro de unos 10 grados), ambas ecuaciones se vuelven en la práctica una sola y no pueden resolverse [1]. En ese caso se emplea adicionalmente energía (daños) o la velocidad de un vehículo (video, EDR).
- La velocidad de salida se obtiene de la distancia deslizada tras la colisión y el coeficiente de fricción (ecuación de la Sección 3). Si deslizó rotando, la desaceleración varía, por lo que debe consignar los fundamentos.

### Cambio de velocidad (delta-V)

- En una colisión en línea recta, el cambio de velocidad de cada vehículo es Δv₁ = m₂ ÷ (m₁ + m₂) × (1 + e) × (u₁ − u₂), Δv₂ = m₁ ÷ (m₁ + m₂) × (1 + e) × (u₁ − u₂). e es el coeficiente de restitución (0 si quedan unidos).
- El vehículo más liviano recibe un delta-V mayor. Es el valor que se compara con el registro delta-V del registrador de datos de eventos (EDR) (Capítulo 5) y la gravedad de lesiones de los ocupantes (Capítulo 8).
- Ejemplo: un vehículo de 1500 kg a 60 km/h alcanza por detrás a uno de 1200 kg a 20 km/h, e = 0.1 (supuesto): velocidad de cierre 40 km/h (11.1 m/s) → Δv₁ = 1200 ÷ 2700 × 1.1 × 11.1 = 5.4 m/s (19.6 km/h), Δv₂ = 1500 ÷ 2700 × 1.1 × 11.1 = 6.8 m/s (24.4 km/h). e varía según las condiciones de colisión y se fija con base en pruebas o literatura.

## 6. Proyección y deslizamiento

- Si un objeto voló entre dos puntos conocidos, su velocidad inicial puede obtenerse de la distancia y ángulo de lanzamiento. La resistencia del aire es despreciable para un objeto pequeño y pesado [1].
- Si se desconoce el ángulo de lanzamiento, calcule a 45 grados, que da la máxima distancia en un plano horizontal, y obtenga la velocidad mínima. En un plano horizontal donde la resistencia del aire es despreciable, aunque se use 30–60 grados el error no supera el 8% [1]. Si las alturas de lanzamiento y de caída difieren, use la ecuación de «Caída con diferencia de altura» más abajo.
- La distancia de proyección de un vehículo completo no se mide hasta el punto de aterrizaje, sino como la distancia horizontal recorrida por el centro de masa [1].
- Existe un valor empírico según el cual la desaceleración de un vehículo que dio vueltas y rodó es de aproximadamente 0.4–0.65 g, aunque la parte baja es más común y hay pruebas cercanas a 0.3 g [1].

### Ejemplo 5 — una pieza que se desprendió y salió despedida

- En un plano horizontal, una pieza voló 20.0 m. Al desconocerse el ángulo, 45 grados: v = √(gR) = √(9.81 × 20.0) = 14.0 m/s ≈ 50.4 km/h. Este valor es la velocidad mínima.

### Caída con diferencia de altura

- Si un vehículo salió del extremo de una vía con ángulo θ, recorrió distancia horizontal d y cayó verticalmente h, a partir de las ecuaciones de movimiento x = v cosθ·t e y = v sinθ·t − ½gt², resulta v² = g d² ÷ (2cos²θ (d tanθ + h)).
- Si salió horizontalmente (θ = 0), v = d √(g ÷ 2h).
- Ejemplo: horizontal 15.0 m, diferencia de altura 3.0 m, θ = 0 → v = 15.0 × √(9.81 ÷ 6.0) = 19.2 m/s ≈ 69.1 km/h. Incluso con la misma distancia, si θ = +5° (saliendo en ascenso), cambia considerablemente a unos 57.8 km/h. Mida el ángulo de salida (pendiente al final de la vía, bordillo) en el lugar de los hechos.
- Mida d y h tomando como base el centro de masa [1].

## 7. Accidentes con peatones

- La distancia de proyección peatonal se mide desde el punto de impacto hasta la posición final de detención del centro de masa del peatón [1].
- La velocidad recibida por un peatón puede ser menor que la velocidad vehicular según la forma del frente del vehículo. Un ejemplo de la guía es un peatón a 36 millas por hora con un vehículo a 40 millas por hora (eficiencia 90%) [1]. Esta eficiencia es un valor de ejemplo; no la traslade a un caso con un frente vehicular de forma distinta.
- En pruebas donde el vehículo golpeó con una esquina, la distancia de proyección fue un 10% menor. Existen estudios según los cuales, en una colisión lateral o de esquina con pequeño traslape, una fórmula de distancia de proyección puede subestimar mucho la velocidad [1].
- Escriba el resultado como rango (por ejemplo, ±5 mph). Una velocidad «probable» no significa que sea el valor más plausible en ese caso. Una calzada mojada y la pendiente amplían la incertidumbre [1].

### Velocidad de marcha — valor de entrada para el análisis tiempo–distancia

Velocidades de marcha organizadas en la guía británica para tribunales (m/s; percentiles 15, 50 y 85; para los 3 años la guía solo da un intervalo) [1]

| Sujeto | Caminando | Trotando | Corriendo |
|---|---|---|---|
| 3 años | 0.4–1.0 (rango) | 1.4–1.9 (rango) | 1.6–3.1 (rango) |
| 6 años | 1.3 / 1.5 / 2.3 | 2 / 2.8 / 3.3 | — |
| Adolescentes y adultos | 1.2 / 1.6 / 2.0 | 3 / 3.8 / 4.5 | 4.5 / 6.0 / 7.0 |
| 70 años o más | 0.7 / 1.0 / 1.3 | — | — |
| 80 años o más, dificultad para moverse | 0.5 / 0.8 / 1.0 | — | — |

## 8. Tiempo de percepción-reacción y análisis tiempo–distancia

- El tiempo de reacción es la suma de cuatro etapas: detección, percepción, reconocimiento y respuesta física [1].
- Para un conductor alerta que encuentra un peligro en buenas condiciones diurnas, se cita 0.5–3.5 segundos o más. La reacción de laboratorio más corta ante un único estímulo visual esperado es 180 ms, y un peligro inesperado puede tardar hasta diez veces más [1].
- No existe una tabla confiable de valores representativos. Dónde empezar a medir el tiempo, entre el momento en que el peligro se volvió detectable y cuando se espera primero que el conductor lo vea, también es una cuestión abierta [1].

### Ejemplo 6 — cruce peatonal

![Stopping distance of a vehicle at 50 km/h according to reaction-time assumptions (0.5, 1.5, and 3.5 seconds)](../../fig44_time_distance.svg)


- Un adulto cruzó caminando un ancho de calzada de 6.0 m. Velocidad de marcha 1.2–2.0 m/s (percentiles 15–85) [1] → tiempo de cruce 3.0–5.0 segundos.
- Durante ese lapso, un vehículo a 50 km/h (13.9 m/s) recorre 41.7–69.4 m.
- Distancia de detención del mismo vehículo: distancia de reacción (0.5–3.5 segundos) 6.9–48.6 m + distancia de frenado (μ = 0.70) 14.0 m = 21.0–62.7 m.
- El resultado depende mucho del supuesto de tiempo de reacción. En la conclusión, anote juntos el tiempo de reacción supuesto y su fundamento, y no afirme «pudo evitarlo / no pudo evitarlo» a partir de un solo valor.

## 9. Estimación de velocidad a partir de daños (deformación)

- Un modelo de deformación utiliza puntos de medición de aplastamiento de cada vehículo (Capítulo 4), masa y dirección principal del impacto. Se requiere un procedimiento de medición repetible y debe indicarse un rango de velocidad acorde con la variación de medición [1].
- Los coeficientes de rigidez utilizados son valores generales por clase de tamaño basados en vehículos estadounidenses de principios de la década de 1990. No existen valores recientes ampliamente aceptados [1].
- En una colisión contra un objeto estrecho, una colisión por empotramiento (*underride*) y a una velocidad distinta de la de prueba, los coeficientes pueden no ajustarse [1]. No concluya la velocidad solo con este método; contrástelo con otros métodos.

## 10. Cómo redactar el resultado

| Campo | Contenido a redactar |
|---|---|
| Pregunta | Qué se busca obtener (velocidad al inicio del frenado, velocidad de colisión, etc.) |
| Método | Ecuación empleada y su fuente |
| Valores de entrada | Valores, rangos, fundamentos (medición, prueba, literatura) |
| Resultado | Rango y, de ser necesario, un valor mejor estimado |
| Verificación cruzada | Si concuerda con otro método (video, EDR, daños) |
| Límites | Supuestos (desaceleración constante, ángulo, etc.) y su efecto |

## Uso del laboratorio de práctica

- Ingrese los valores de ejemplo de este capítulo en la Calculadora de reconstrucción del laboratorio de práctica y verifique los resultados. Si se ingresan valores como rangos, surge un rango de resultado.
- «Prueba de arrastre» es un espacio para obtener un rango de coeficiente de fricción a partir de valores de prueba con trineo de arrastre (Capítulo 14). Use ese valor como entrada en la calculadora.
- Con el Simulador de colisiones, modifique el ángulo y la masa en el Ejemplo 4 y verifique la sensibilidad del resultado de cantidad de movimiento.

## Preguntas y respuestas en juicio

**P.** El testigo usó un coeficiente de fricción de 0.70, pero ¿no figura también 0.865 en un artículo?
**R.** Es correcto que en un experimento coreano se informó una desaceleración media en asfalto seco de 0.865 g [2]. Sin embargo, en el mismo estudio los valores se dispersaron desde 0.67 hasta 1.07 y bajaron al aumentar la velocidad [2]. Realicé un frenado de prueba con el mismo modelo de vehículo sobre la calzada del lugar del accidente, obtuve 0.65–0.75 y calculé sobre ese rango. Si se ingresa 0.865, la velocidad resulta mayor. El fundamento no es qué valor es correcto, sino cuál es el valor de prueba en esta superficie vial.

**P.** ¿La velocidad calculada de la huella es la velocidad cuando el conductor pisó el freno?
**R.** No. Como la huella se genera tras bloquearse las ruedas, el valor obtenido de la huella es la velocidad inmediatamente previa al deslizamiento. Desde que se pisó el pedal hasta generarse la huella ya hubo desaceleración, y en un experimento coreano esa diferencia fue de 5–10 km/h [2]. En el informe consigné ambos valores por separado.

**P.** ¿De dónde surgió el coeficiente de restitución de 0.1?
**R.** Es un valor supuesto fijado como ejemplo. El delta-V del informe se usó únicamente para comparar con el valor registrado en el registrador de datos de eventos, y la conclusión se basó en el valor registrado y el cálculo de la huella. Incluso cambiando el coeficiente de restitución de 0 a 0.2, la conclusión (qué vehículo recibió el mayor impacto) no varía.

**P.** ¿Por qué expresó el resultado como rango y no como un único valor?
**R.** Porque los valores de entrada como coeficiente de fricción, longitud de huella y pendiente presentan dispersión de medición [1] [5]. De qué valores de entrada provienen ambos extremos del rango figura en la tabla de cálculo.

## Jurisprudencia y casos

| Sentencia | Cuestión | Relación con el cálculo de velocidad y distancia |
|---|---|---|
| Sentencia de la Corte Suprema 2025Do1049 (12 jun. 2025) [7] | Exceso de velocidad en tramo con límite de 30 km/h y relación causal con el accidente (salvedad inciso 3 de la Ley de Casos Especiales Relativos a la Resolución de Accidentes de Tránsito) | En los fundamentos aparecen juntos un análisis de KoROAD (distancia al punto de percepción aprox. 12–13 m, distancia de frenado a 30 km/h 10.2–14.1 m) y un peritaje del NFS (aprox. 9.3 m, 11.1 m). El tribunal sostuvo que sin circunstancias que muestren que la colisión habría podido evitarse respetando el límite, no puede reconocerse relación causal sustancial entre el exceso de velocidad y el accidente, y desestimó la acusación |
| Sentencia del Tribunal de Distrito de Suwon 2018No7638 (10 oct. 2019) [8] | Cruce peatonal indebido nocturno; evitabilidad para conductor de motocicleta | Citando unos 16.93 m desde el inicio del tramo recto hasta la colisión, tiempo general de percepción-reacción y distancia de frenado, el tribunal consideró difícil afirmar evitabilidad incluso respetando el límite, revocó la sentencia inferior y absolvió |

> Salvo que existan circunstancias tales como que, si el conductor hubiera circulado respetando el límite de velocidad, habría podido evitar la colisión tras descubrir a la víctima … no puede considerarse que exista una relación causal sustancial.
> — Parte del resumen de la Sentencia de la Corte Suprema 2025Do1049 (traducción no oficial) [7]

- Ambas sentencias preguntaron no «¿excedió el conductor la velocidad?», sino «¿habría variado el resultado si hubiera circulado al límite?». Por esta razón el cálculo de distancia de detención de este capítulo (Secciones 3 y 8) debe hacerse tanto a la velocidad real como al límite y presentarse juntos. Para los fundamentos de los supuestos de tiempo de reacción y del punto de posible percepción, siga el Capítulo 13.

## En accidentes con solo daños materiales

- En un accidente con solo daños materiales rara vez se necesita cálculo de velocidad, pero suele usarse el análisis tiempo–distancia (Sección 8) que explica trayectoria y orden. Combine tiempos de fotogramas de video (Capítulo 5) y distancias del lugar (Capítulo 2).

## Comparación por país

| Elemento | Corea | Reino Unido | Estados Unidos |
|---|---|---|---|
| Notación de velocidad | Sin criterio coreano público | Paso de velocidad mínima a mejor estimada; notación como rango [1] | Según el organismo |
| Educación y certificación en reconstrucción | Reconstrucción de accidentes y cinemática vehicular en el examen de Tasador de Accidentes de Tráfico Vial (KoROAD) (Capítulo 1) | Calificaciones de investigadores policiales (UCPD, etc.) [1] | Curso de reconstrucción de 80 horas, examen ACTAR (Capítulo 1) |

### Qué criterio seguir

- **Expresión de la velocidad.** Corea no tiene un criterio público. El Reino Unido está pasando de la velocidad mínima que tradicionalmente informaba la policía a la mejor estimación, con los resultados expresados como rango [1]. Escribir solo la velocidad mínima no perjudica al acusado en el proceso penal, pero al valorar la evitabilidad o el porcentaje de culpa corre el riesgo de leerse como un valor más bajo que el real. Es mejor expresar un rango. Indique la mejor estimación junto con el rango y, donde se necesite una velocidad mínima, indique de forma explícita el extremo inferior del rango, cumpliendo ambos criterios.

## Errores frecuentes

| Error | Práctica correcta |
|---|---|
| Sumar simplemente la velocidad de colisión a la velocidad de la huella | Elevar al cuadrado, sumar y extraer la raíz cuadrada [1] |
| Usar un solo valor de coeficiente de fricción de libro de texto | Usar un valor de prueba de la misma superficie vial como rango [1] |
| Calcular velocidad de huella curva con valor máximo de fricción de ABS | Usar valor de prueba con rueda bloqueada. El máximo ABS sobreestima [1] |
| Usar ecuación de velocidad límite para huella curva con frenado brusco | Distinguir primero por estrías y forma de la huella [1] |
| Afirmar evitabilidad a partir de un solo valor como tiempo de reacción de 1.0 segundo | Calcular sobre un rango fundamentado y consignar supuestos [1] |
| Escribir el resultado como un solo valor | Escribir el rango resultante del rango de valores de entrada [1] |

## Lista de verificación

- [ ] Se fijaron el valor a obtener y el método a emplear
- [ ] Se probó el coeficiente de fricción en la misma superficie vial o se fijó como rango fundamentado
- [ ] Si existe velocidad final, se calculó mediante suma de cuadrados
- [ ] Se confirmó si la huella curva es una huella de velocidad límite
- [ ] Se calculó el efecto de errores de ángulo, masa y distancia sobre el resultado
- [ ] Se usaron rangos con fuente para tiempo de reacción y velocidad de marcha
- [ ] Se redactó el resultado como rango y se contrastó con otro método

## Puntos clave

- La ecuación de distancia de frenado u = √(v² + 2μgs) proviene de la conservación de energía y supone desaceleración constante.
- Use un valor de prueba en la misma superficie vial como rango para el coeficiente de fricción. Incluso en experimentos coreanos en asfalto seco, los valores se dispersaron desde 0.6 hasta más de 1.0 y cayeron al aumentar la velocidad [2] [3].
- Si no se reflejan pendiente, cambio de superficie, peralte y bloqueo parcial de ruedas, la velocidad es incorrecta. Para calzada mojada, la prueba en el sitio es el principio y la ecuación de hidroplaneo es solo referencia [6].
- La velocidad de huella es la velocidad inmediatamente previa al deslizamiento. La velocidad inmediatamente previa al frenado puede ser 5–10 km/h mayor [2], y esa diferencia puede cambiar el juicio del inciso 3 de la salvedad.
- La cantidad de movimiento es sólida cuando las direcciones de entrada difieren y no puede resolverse cuando son casi paralelas. Delta-V es el valor que se compara con EDR y lesiones.
- Exprese todo resultado como rango junto con los fundamentos de los valores de entrada.

## Ejercicios

1. Cuando la longitud de huella es 18.0 m y el coeficiente de fricción de prueba es 0.60–0.70, obtenga el rango de velocidad al inicio del frenado. Si ocurrió colisión al final de la huella a 5.0 m/s, ¿cómo cambia el rango?
2. Obtenga el radio de una huella curva con cuerda de 24.0 m y flecha de 1.20 m, y el rango de velocidad límite (-13.5%–+10%) cuando μ = 0.70.
3. Un peatón de 70 años o más cruzó caminando 6.0 m. Obtenga el tiempo de cruce a partir de los percentiles 15–85 de la tabla de velocidad de marcha y el rango de distancia que recorre un vehículo a 40 km/h durante ese tiempo.
4. En el Ejemplo 4, si la masa del vehículo B cambia a 900 kg, calcule cómo varían las velocidades de colisión de ambos vehículos y explique el efecto de la relación de masas en el resultado.
5. Cuando una huella de 30.0 m está en una subida del 4% y el coeficiente de fricción de prueba es 0.68–0.76, obtenga el rango de velocidad inmediatamente previa al deslizamiento. Si la vía tiene límite de 60 km/h, juzgue si la velocidad inmediatamente previa al frenado obtenida con la ecuación de regresión coreana [2] excede el límite en más de 20 km/h e indique los límites de ese juicio.
6. De una huella que continúa desde 12.0 m de asfalto (μ 0.70) hasta 10.0 m de césped (μ 0.45, supuesto), obtenga la velocidad inicial y compárela con el cálculo erróneo que suma velocidades por tramo.
7. En una curva con peralte de 6% y radio de 60 m, cuando μ = 0.70, obtenga la velocidad límite y explique la diferencia respecto de un valor calculado omitiendo el peralte.
8. El centro de masa de un vehículo que salió horizontalmente de un terraplén de 2.0 m de altura voló 12.0 m en horizontal. Obtenga la velocidad de salida y el rango de resultado cuando el ángulo de salida es ±3°.
9. Una furgoneta de 1800 kg alcanzó por detrás a un automóvil de pasajeros detenido de 1000 kg a 50 km/h (e = 0–0.2). Obtenga los rangos de delta-V de ambos vehículos y, si el delta-V registrado en el EDR del automóvil fue 25 km/h, indique qué debe verificarse.

## Referencias

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society. Sección 3 (pp. 15–25), Sección 4 (pp. 26–36, Tabla 1), Sección 5.2 (pp. 37–40), Sección 6 (pp. 42–46), Apéndice B.4.
- [2] 류태선, 전진우, 박홍한, 이수범 (2009). [활주 직전과 제동 직전 속도의 상관관계 규명에 관한 연구](https://koreascience.kr/article/JAKO200920258463119.page) [A study to identify the correlation between speed immediately before sliding and speed immediately before braking]. 대한교통학회지 27(1), 43–51쪽. — p. 47, condiciones experimentales; p. 48, desaceleración y ecuación (9); p. 49, ecuaciones (10) y (12).
- [3] 김길배, 정우택, 류태선, 오영태 (2012). [불완전 제동구간과 활주구간의 감속도 변화에 관한 연구](https://koreascience.kr/article/JAKO201233355897782.pdf) [A study of deceleration change in the incomplete braking interval and the sliding interval]. 대한교통학회지 30(5), 83–90쪽.
- [4] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구](https://koreascience.kr/article/JAKO201015537945366.pdf) [A study of estimating the friction coefficient between the human body and the road surface]. 한국ITS학회논문지 9(6), 54–62쪽.
- [5] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성](https://koreascience.kr/article/JAKO201019547059776.pdf) [Measurement uncertainty in vehicle crash analysis]. 대한교통학회지 28(3), 119–130쪽.
- [6] Horne, W. B., Dreher, R. C. (1963). [Phenomena of Pneumatic Tire Hydroplaning (NASA TN D-2056)](https://ntrs.nasa.gov/citations/19640000612). NASA Langley Research Center. — p. 5, ecuaciones (4) y (5) y supuestos; p. 13, presiones de inflado de automóviles y autobuses; p. 16, profundidad mínima de agua.
- [7] 대법원 2025. 6. 12. 선고 2025도1049 판결 [Supreme Court Decision 2025Do1049 (June 12, 2025)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2025도1049)).
- [8] 수원지방법원 2019. 10. 10. 선고 2018노7638 판결 [Suwon District Court Decision 2018No7638 (Oct. 10, 2019)]. [CaseNote judgment text](https://casenote.kr/수원지방법원/2018노7638).
