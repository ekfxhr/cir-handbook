---
title: "Pedestrian Collision Reconstruction"
lang: en
status: 검토 중
source_file: source/drafts/11_pedestrian_reconstruction.md
source_commit: 2c02c09
draft: 외부 초안 1차(2026-12-19)
---

# Pedestrian Collision Reconstruction

The impact speed in a pedestrian crash is harder to determine than in a vehicle-to-vehicle crash. The human body is carried on the vehicle, thrown off, lands, tumbles, and slides. That process varies greatly with the shape of the vehicle front, the lateral position of impact, and the pedestrian's height and posture. This chapter covers methods for estimating impact speed from throw distance, sliding distance, and vehicle damage, and how much each method varies. See Chapter 3 for what to measure at the scene, Chapter 10 for the underlying equations, and Chapter 13 for avoidability. This is the Advanced level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** medical interpretation of injuries (the domain of forensic medical examination), how to operate simulation software (Chapter 12).

## Learning objectives

- Explain the phases of a pedestrian collision (contact, carry, throw, landing, sliding) and the marks each phase leaves.
- Derive the throw-and-slide model and find the minimum speed when the throw angle is unknown.
- Account for mass ratio and efficiency when converting pedestrian speed to vehicle speed.
- Explain Korean research findings that lateral impact position, vehicle front shape, and bumper height change throw distance.
- Combine results from several models into a range and check each model's range of application.

## Key concepts

- **Throw distance.** "[T]he distance along the roadway from the point of impact to the final resting position of their centre of gravity" [1]. It is measured to the position of the body, not to shoes or personal belongings.
- **Minimum speed and range.** Because throw angle, friction coefficient, and impact efficiency are unknown, the result is written as a lower bound or a range. The United Kingdom primer for courts also writes a range (for example, ±5 mph) and states that a 'probable' speed does not mean the most likely value in that case [1].
- **Range of application of a model.** A regression equation can be trusted only within the data used to create it (vehicle type, speed range, collision configuration). In a study comparing four existing models using 49 Korean crashes, the mean error across models was similar, at 28.1–30.2% [3]. That means every model carries an error of about 30%.

## 1. Phases of the collision and marks

| Phase | What happens | Marks and evidence left | Scene record (Chapter 3) |
|---|---|---|---|
| Contact | The bumper strikes the legs | Bumper deformation and paint transfer, height of leg injury | Lateral position of the center of bumper deformation (cm from the vehicle centerline), height |
| Carry | The body is carried on the hood and windshield | Hood denting, spiderweb cracking of the windshield, fibers and hair | Windshield damage location (distance from the front end of the bumper) |
| Throw | The body moves with the vehicle, then separates and is thrown | — | Determination of the point of impact (start of shoe scuffs and debris) |
| Landing | The body first contacts the road surface | First ground-contact marks (start of blood, fibers, and abrasion) | First ground-contact position |
| Sliding and tumbling | The body slides or tumbles on the road surface and stops | Continuous abrasion and blood marks | Final position (center of mass), road surface type and wetness |

- The head can contact the vehicle even at low speed. The United Kingdom primer states that head contact can occur at about 15 mph (about 24 km/h) [1].
- A table for guessing speed from vehicle damage alone is only an approximate relationship based on older body shapes [1]. Damage is used as data to check against results from other methods.

![Phases of a pedestrian collision and the throw distance](../../fig48_ped_phases.svg)

## 2. Derivation of the throw-and-slide model

Suppose the pedestrian is launched at speed v and angle θ, lands at the same height, and then slides to a stop with friction coefficient μ.

1. **Distance flown.** From projectile motion, x₁ = 2v² sinθ cosθ ÷ g.
2. **Speed remaining at landing.** The horizontal speed is v cosθ. If the vertical speed v sinθ at landing strikes the road surface and the friction impulse μ·v sinθ further reduces the horizontal speed, the speed at the start of sliding is v(cosθ − μ sinθ).
3. **Distance slid.** x₂ = v²(cosθ − μ sinθ)² ÷ (2μg).
4. **Combining.** Simplifying the total distance s = x₁ + x₂ gives s = v²(cosθ + μ sinθ)² ÷ (2μg). Therefore,

  v = √(2μgs) ÷ (cosθ + μ sinθ)

5. **When the angle is unknown.** The maximum value of the denominator cosθ + μ sinθ is √(1 + μ²). The speed is smallest then, so the minimum speed is v_min = √(2μgs ÷ (1 + μ²)).

- If the angle is 0 (the pedestrian falls horizontally and slides immediately), v = √(2μgs), the same as the sliding equation in Chapter 10.
- This derivation ignores air resistance, landing height, tumbling, and multiple bounces. The result is used as a lower bound: "at least this much was needed to travel this distance."
- Use the human body–road surface value for the friction coefficient. In dummy experiments, it was 0.59–0.62 on dry asphalt and 0.59–0.61 on dry concrete [5]. Do not use a vehicle tire value.

### Author's calculation (assumed values) — throw distance 20.0 m

| μ (dry asphalt) | Minimum speed v_min | θ = 0° | θ = 10° | θ = 20° |
|---|---|---|---|---|
| 0.59 | 47.2 km/h | 54.8 km/h | 50.4 km/h | 48.0 km/h |
| 0.62 | 47.7 km/h | 56.2 km/h | 51.4 km/h | 48.8 km/h |

- These values are the pedestrian's speed at the moment of launch. The vehicle's impact speed is obtained after the correction in Section 3.
- Even for the same distance, the result differs by about 8 km/h depending on the assumed angle. In the conclusion, write the minimum speed together with the range of assumed angles.

## 3. From pedestrian speed to vehicle speed

- **Mass ratio.** A vehicle that strikes a stationary pedestrian slows slightly in the collision. If the two move together, the common speed = vehicle mass ÷ (vehicle mass + pedestrian mass) × vehicle speed. The United Kingdom primer gives the example that when a 1,000 kg vehicle strikes at 40 mph, the common speed is 36 mph, and for a 2,000 kg vehicle it is 38 mph, and states that this slowing is greater for a light vehicle such as a motorcycle [1]. For a 1,500 kg passenger car and a 70 kg pedestrian, the reduction is about 4%; for a motorcycle and rider totaling 270 kg, it is about 21% (author's calculation in Chapter 3).
- **Efficiency.** Depending on the shape of the vehicle front, the speed imparted to the pedestrian can be less than the vehicle speed. The example in the United Kingdom primer is a pedestrian speed of 36 mph for a vehicle speed of 40 mph (90% efficiency) [1].
- **Corner and side impacts.** The primer cites research that in tests striking with a corner, throw distance was about 10% shorter, and that in a side impact the throw-distance formula calculates speed about 3 times too low, and in an impact with only slight corner overlap about 1.5 times too low [1]. Look first at the lateral position of vehicle damage.

### Author's calculation (assumed values) — converting the Section 2 result to vehicle speed

- In Section 2, the pedestrian minimum speed was 47.2–47.7 km/h, and the upper bound at an angle of 0° was 54.8–56.2 km/h. Putting in an efficiency of 0.8–1.0 widens the vehicle speed to about 47–70 km/h (for example, 54.8 ÷ 0.8 ≈ 68.5).
- A wide range is the honest result. To narrow the range, check it against independent data such as video, EDR, and vehicle marks (Chapters 5 and 10).

## 4. Impact position and vehicle shape — Korean research

### Research table

| Study | Method | Result | Meaning for investigation |
|---|---|---|---|
| 권선민·장현봉 (2017) [2] | MADYMO simulation, 3 passenger car types, adult male dummy, 40–70 km/h, impact position varied in 2.5 cm steps from the vehicle center | There are critical points for tumbling distance at about 60 cm and 82 cm from the vehicle center, and between those points tumbling distance drops sharply. Scatter increases at higher speed | The lateral position of the center of bumper deformation must be measured in cm to select a model |
| 조정일·오철·김남일·장명순 (2007) [3] | 49 Korean pedestrian crashes, comparison of 4 existing models | Mean percentage error 28.1–30.2%. Throw distance about 1.4–37.2 m, estimated speed 10–82 km/h. Bumper height was a significant variable for throw distance | Measure bumper height (mm from the ground). Read the result of one model as a range of about 30% |
| 조용직·이상수 (2010) [4] | Regression on 23 Korean vehicle-to-bicycle crashes | With bicycle tumbling distance X (m), impact speed Y (km/h) = 1.2642X + 23.919, X 5–47 m, R² 0.92 | Equation for cases where half the bicycle body struck the vehicle front. No large-vehicle data |
| 김민태·이상수·이철기 (2010) [5] | Dummy dragging experiment | Human body–road surface friction coefficient: dry asphalt 0.59–0.62, dry concrete 0.59–0.61 | μ in the Section 2 equation |

### Author's calculation (assumed values) — tumbling distance by lateral impact position (60 km/h regression equations in Table 4 of 권선민·장현봉)

- In the 0–60 cm range from the vehicle center (Equation A: y = −0.1096x + 24.745), tumbling distance decreases from about 24.7 m (0 cm) to 18.2 m (60 cm) [2].
- In the 60–82 cm range (Equation B: y = −0.6554x + 55.773), it drops sharply, to about 14.8 m at 62.5 cm and about 3.3 m at 80 cm [2].
- Even at the same 60 km/h, if the lateral impact position differs by 20 cm, tumbling distance can differ severalfold. Using a throw-distance model that assumes a frontal central impact for a corner impact greatly underestimates speed (Section 3).
- These equations are simulation results for 3 specific vehicle types and one adult male dummy [2]. When using them in a real case, note that the vehicle type and pedestrian height differ.

## 5. Motorcycles, bicycles, and personal mobility devices

- **Bicycles.** Use the bicycle tumbling-distance regression equation (Section 4) after checking its range of application (5–47 m, passenger cars, RVs, and small vans) [4]. Applying a Japanese experimental equation to the same case can produce a result beyond that equation's range of application (40 km/h or less) (author's calculation in Chapter 3).
- **Motorcycle riders.** If the motorcycle and rider slide separately, their distances and friction coefficients differ. The sliding friction coefficient of a motorcycle body varies with road surface and body part, so conduct a dragging test on the same road surface (Chapters 3 and 14). Foreign test values were checked in abstract only (secondary check pending) [6].
- **Personal mobility devices.** In an analysis of 1,603 Korean crashes in 2017–2019, 10 of 20 deaths were single-vehicle crashes, and all 3 cases with a clear cause were falls due to road surface defects [7]. In a crash with no collision counterpart, check road surface defects and travel speed (device records) first.

## 6. Procedure

1. **Determine the point of impact.** Determine it by considering shoe scuffs, the start of debris, and the vehicle rest position together (Chapter 3).
2. **Measure distances.** Measure point of impact–first ground-contact mark–final position (center of mass) separately. If paramedics moved the pedestrian, treat the stated position as a range.
3. **Measure the vehicle.** Lateral position of the center of bumper deformation (cm from the vehicle centerline), bumper and hood-edge heights, and windshield damage location (Chapter 4).
4. **Select a model.** Check whether the collision configuration (frontal central, corner, side), vehicle type, and speed range are within the model's range of application.
5. **Calculate by at least two methods.** The throw-and-slide derived equation (Section 2), a sliding-distance lower bound, Korean regression equations, and so on. Insert ranges for friction coefficient, angle, and efficiency.
6. **Check against independent data.** Check whether the result agrees with video frames (Chapter 5), EDR, and vehicle braking marks (Chapter 10).
7. **Write as a range.** Tabulate each method's result and assumptions and the overlapping range.

## Using the practice lab

- With the drop (throw) calculation in the "Reconstruction calculator," recreate the Section 2 table while varying angle and height difference.
- The pedestrian crossing case (PED) in the "Case generator" gives the point of impact and final position, so measure throw distance and calculate following the Section 6 procedure, then compare with the explanation.

## Courtroom Q&A

**Q.** Did the witness say that because the pedestrian was thrown 20 m, the car was traveling at 70 km/h?
**A.** I did not say that. The 20 m is the distance from the point of impact to the final position of the pedestrian's center of mass, and the vehicle speed calculated from that distance was a range of about 47–70 km/h depending on assumptions for angle, friction coefficient, and impact efficiency. When that range was checked against the video frame calculation, they overlapped at ○–○ km/h. The conclusion is the overlapping range.

**Q.** Korean research reportedly found a 30% error in throw-distance models. Does that not mean the witness's calculation cannot be trusted either?
**A.** It is correct that in the study comparing models using 49 Korean crashes, the models' mean error was 28–30%. That is why I did not use one model's value as the conclusion, but looked at two calculations and video analysis together and wrote a range. Having error and being unable to use the result are different things. Disclosing the error and taking a wide range is the accurate expression.

**Q.** The pedestrian struck the corner of the car. Did you consider that point?
**A.** The center of bumper deformation was ○○ cm to the right of the vehicle centerline. In Korean simulation research, tumbling distance drops sharply beyond about 60 cm from the vehicle center. So I treated the result of the frontal central impact model only as a lower bound and wrote that limitation in the report.

## Comparison by country

| Item | Korea | United Kingdom |
|---|---|---|
| Definition of throw distance | Varies by study (tumbling distance, etc.) [2] [3] | From the point of impact to the final position of the center of mass [1] |
| Expression of results | No public standard | Expressed as a range (for example, ±5 mph) [1] |
| Korean and local data | Korean crash regression equations (pedestrian and bicycle) [3] [4], human body–road surface friction experiment [5] | Citation of tests and research [1] |

### Which standard to follow

- **Definition of throw distance.** Korean studies differ in their definitions [2] [3], and the U.K. primer defines it as the distance from the point of impact to the final rest position of the centre of gravity [1]. Putting a value measured under one definition into a formula built on another makes the speed wrong. Measure according to the U.K. standard, whose definition is explicit, and when using a Korean regression, select the value again to match the definition on which that formula was built.
- **Statement of results.** Korea has no public standard. The U.K. primer writes results as a range [1]. Follow range statement.
- **Korean and local data.** Korean crash regressions [3] [4] and human body–road friction experiments [5] reflect Korean vehicle types and road surfaces. The foreign tests cited by the U.K. primer [1] may involve different vehicle types and surfaces. If the crash falls within the definition and data range of the Korean data, use the Korean formula first; if it falls outside, use a foreign formula and state the reason. Calculating with both formulas and showing the overlapping range makes the result more robust.

## Common mistakes

| Mistake | Correct approach |
|---|---|
| Measuring throw distance to the position of shoes or personal belongings | Measure to the final position of the body's center of mass [1] |
| Calculating sliding of the human body with a tire friction coefficient | Use the human body–road surface value [5] |
| Writing pedestrian speed directly as vehicle speed | Correct for mass ratio and efficiency [1] |
| Using a frontal central model for a corner impact | Measure lateral position and read the result as a lower bound [1] [2] |
| Using a regression equation outside its range of application | Check vehicle type, speed range, and distance range [4] |
| Concluding with a single value from one model | Narrow the range with several methods and independent data [3] |

## Checklist

- [ ] Measured point of impact, first ground contact, and final position separately
- [ ] Measured lateral position and height of the center of bumper deformation
- [ ] Wrote the basis for the human body–road surface friction coefficient
- [ ] Wrote assumptions for throw angle, efficiency, and mass ratio
- [ ] Calculated by at least two methods and checked against video and EDR
- [ ] Checked the model's range of application
- [ ] Wrote the result as a range

## Key points

- Throw-and-slide model v = √(2μgs) ÷ (cosθ + μ sinθ); if the angle is unknown, v_min = √(2μgs ÷ (1 + μ²)). The result is a lower bound for pedestrian speed.
- Correcting for mass ratio and efficiency when converting to vehicle speed widens the range. A wide range is the honest result.
- Korean research found that tumbling distance drops sharply when lateral impact position exceeds about 60 cm from the vehicle center [2]. Measure lateral position in cm.
- The mean percentage error of four models compared using 49 Korean pedestrian crashes was about 28–30% [3]. Narrow the range with several methods and independent data.

## Exercises

1. For a throw distance of 15.0 m on dry concrete (μ 0.59–0.61), find the minimum speed and the speeds at angles of 0° and 15°.
2. Convert the result of Exercise 1 to a vehicle speed range using efficiency 0.85–1.0, a 1,200 kg vehicle, and a 60 kg pedestrian.
3. Using the 60 km/h regression equations in Table 4 of 권선민·장현봉, find tumbling distance at lateral impact positions of 50 cm and 75 cm, and explain how speed would be misread if a frontal central impact were assumed for the same tumbling distance.
4. A bicycle stopped 50 m from the point of impact. Decide whether the 조용직·이상수 regression equation can be used and give the reason.
5. Paramedics moved the pedestrian, so the final position is known only from statements. Write how to set the throw-distance range and how to write it in the report.

## References

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — Sections 4.2–4.4.
- [2] 권선민, 장현봉 (2017). [보행자와 승용차의 충돌 위치에 따른 전도거리 패턴 분석 [Analysis of tumbling distance patterns by collision position between a pedestrian and a passenger car]](https://koreascience.or.kr/article/JAKO201711656578855.pdf). 한국ITS학회논문지 16(1), pp. 90–100 — Table 4.
- [3] 조정일, 오철, 김남일, 장명순 (2007). [보행자-차량 충돌사고 재현모형 비교분석 및 개선 연구 [A study on Pedestrian Accident Reconstruction Models: Comparison and Improvement]](https://www.koreascience.or.kr/article/JAKO200707341558317.pdf). 대한교통학회지 25(4), pp. 69–77.
- [4] 조용직, 이상수 (2010). [자전거 전도거리를 이용한 충돌속도 예측 모형 개발에 관한 연구 [Study on development of a collision speed prediction model using bicycle tumbling distance]](https://koreascience.kr/article/JAKO201019547059578.pdf). 대한교통학회지 28(1), pp. 87–96.
- [5] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구 [Study on estimation of the friction coefficient between the human body and the road surface]](https://koreascience.kr/article/JAKO201015537945366.pdf). 한국ITS학회논문지 9(6), pp. 54–62.
- [6] Carter, T., Enderle, B., Gambardella, C., Trester, R. (1996). [Measurement of Motorcycle Slide Coefficients](https://doi.org/10.4271/961017). SAE Technical Paper 961017 — abstract checked, body values: secondary check pending.
- [7] 한상연, 이철기, 윤일수, 윤여일, 나재필 (2021). [PM(Personal Mobility) 교통사고 특성 및 사망사고 발생 요인 분석 [Analysis of PM (Personal Mobility) traffic crash characteristics and fatal crash factors]](https://koreascience.kr/article/JAKO202111037332951.pdf). 한국ITS학회논문지 20(1), pp. 100–118. doi:10.12815/kits.2021.20.1.100
