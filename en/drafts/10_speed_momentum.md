---
title: "Crash Reconstruction — Speed, Time, and Distance Calculations"
lang: en
status: 검토 중
source_file: source/drafts/10_speed_momentum.md
source_commit: a796c1d
draft: 외부 초안 1차(2026-12-19)
---

# Crash Reconstruction — Speed, Time, and Distance Calculations

Crash reconstruction connects the marks, vehicles, and records collected in Chapters 2, 4, and 5 by physical laws and explains what happened immediately before the crash and at the moment of collision. This chapter covers the basic calculations of reconstruction (speed from tire marks, limiting speed from a curved mark, momentum, projection, and time–distance) and the limits of each calculation. More important than calculation is writing the grounds for input values and the range of the result. For event reconstruction in general at a crime scene, see [Chapter 34](https://ekfxhr.github.io/csr-handbook/book/34-reconstruction.html) of the Crime Scene Examination Handbook. This is the Advanced level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** interrogation techniques for examining the credibility of statements, and legal judgment determining Party 1, Party 2, and disposition from calculation results (Chapter 1, disposition criteria).

## Learning objectives

- Explain the difference between "minimum speed" and "best estimate speed."
- Calculate speed from braking-mark length and friction coefficient, and combine it correctly when there is an end speed.
- Derive the braking-distance equation from conservation of energy, and reflect gradient, change of road surface, and the incomplete braking interval.
- State the friction-coefficient ranges and test conditions of Korean full-vehicle braking experiments.
- Obtain the radius of a curved mark from the chord and mid-ordinate and calculate the limiting speed.
- Obtain collision speed by conservation of momentum, and state the conditions under which this method is weak.
- Obtain change in velocity (delta-V) in a one-dimensional collision and compare it with the event data recorder value.
- Explain the effect of perception-reaction time on the result in time–distance analysis.
- Write every result as a grounded range.

## Key principles

- **Write as a range.** Police reports have traditionally written the minimum speed supported by the calculation, and this works in favor of the side bearing responsibility. In the United Kingdom, under FSR requirements, there is a move to "best estimate" speed [1]. An expert must state a range [1].
- **The grounds for input values determine the conclusion.** Friction coefficient, measured length, mass, and angle are all written together with their grounds (test, measurement, literature). A representative value without grounds is not used.
- **Check by several methods.** Confirm whether results from marks, damage, video, and EDR fit each other (Chapter 5). Do not draw a conclusion from the result of one method alone.
- **Physics cannot explain people.** Perception and reaction are in the domain of psychology, not physics, so there are only general principles, not laws [1].

## 1. Symbols and units

| Symbol | Meaning | Unit |
|---|---|---|
| u | Speed at the start of braking | m/s |
| v | Speed at the end of braking | m/s |
| s | Braking distance (mark length) | m |
| μ | Friction coefficient (actual or effective) | — |
| g | Gravitational acceleration 9.81 | m/s² |
| a | Deceleration = μg | m/s² |

- km/h = m/s × 3.6. Calculate in m/s and convert only the result to km/h.

## 2. Obtaining the friction coefficient

- Sliding friction is usually obtained by test braking with locked wheels on the same road surface. If an ABS maximum value is used, speed is overestimated [1].
- For deceleration of an object that fell or slid, it is good to do a drag test at the scene. A published test value can be used only if the road surface is the same, and gradient changes deceleration [1].
- In tire slip ratio (0% free rolling – 100% locked), braking force is at a maximum at about 15–20%, and ABS controls slip near this in small vehicles [1]. Deceleration from an ABS mark therefore differs by device, so it is used with care [1].
- In Korea there is no public criterion for friction-coefficient tests by road surface. Record the test method, number of tests, vehicle, and road-surface condition, and write the result as a range.

### Values from Korean full-vehicle braking experiments

| Study | Test conditions | Results | Cautions in use |
|---|---|---|---|
| Ryu Tae-seon et al. (2009) [2] | Two passenger cars (gross weight 1,750 kg), emergency runway at Naju, Jeollanam-do, clear, much-worn dry asphalt, longitudinal gradient +0.4%. Emergency braking from 30–120 km/h, 18 successes of 26 tests. Fifth-wheel measuring device, decelerometer, speed-measuring camera | Mean deceleration during sliding 0.67–1.07 g, mean 0.865 g (higher than the commonly used 0.8 g). Lower as speed immediately before sliding is higher: μ = −0.0048 V + 1.1647 (V in km/h, R² = 0.48) | One vehicle model, one road surface. Scatter is large because of differences in driver pedal force |
| Kim Gil-bae et al. (2012) [3] | Passenger car 10 tests, large van and truck 5 tests each, dry asphalt (Pyeongtaek and Seocheon) | Sliding deceleration: passenger car about 0.73–0.79 g, van about 0.67–0.75 g, truck about 0.54–0.72 g. Incomplete braking interval about 0.4–0.6 seconds. As sliding-start speed is higher, the friction coefficient falls linearly | For a large vehicle, using a passenger-car value overestimates |
| Kim Min-tae et al. (2010) [4] | Measured by dragging a human dummy on the road surface | Human body–road surface: dry asphalt 0.59–0.62, dry concrete 0.59–0.61 | Sliding of a pedestrian or motorcycle occupant (Sections 6 and 7, Chapter 3) |

- Even on the same dry asphalt, values from the 0.6 range to over 1.0 came out [2]. Do not use one value as a "textbook value"; use a test value on the same road surface or a range from research under similar conditions.
- Because the friction coefficient falls as speed is higher [2] [3], if a test value obtained at a low speed is used as it is for a crash at a high speed, speed may be overestimated. Match the test speed close to the estimated crash speed (Chapter 14).
- Measurement itself also scatters. A Korean repeated-measurement study recommended measuring several times a measurement with large scatter, such as curve radius [5].

### Wet road surface and hydroplaning

- The friction coefficient of a wet road surface varies greatly with water depth, pavement texture, tire tread depth, and speed. A publicly available Korean full-vehicle test value for a wet road surface was not found. Create the same wetness state as at the time of the crash and test at the scene (Chapter 14); if testing is not possible, write that fact and the grounds for the value used.
- For hydroplaning, in which water completely separates the tire and the road surface, a report of the National Aeronautics and Space Administration (NASA) of the United States stated that the onset speed can be written simply, with tire inflation pressure p (psi), as V = 9√p knots, or V = 10.35√p miles per hour [6]. Converted to km/h and kPa, V ≈ 6.34√p (kPa).
- Assumptions of this equation: contact pressure is equal to inflation pressure, the density of standing water is equal to that of water, and the lift coefficient is about 0.7. It is an equation suited to a smooth tire or a pattern with blocked tread, or when water depth is deeper than tread depth [6].
- The same report considered the minimum water depth needed for hydroplaning to be about 0.1–0.4 inches (about 2.5–10 mm) depending on the tire and road surface [6], and stated that a passenger car with an inflation pressure of 16–30 psi can hydroplane even at a speed lower than the speed limit at the time (60–70 miles per hour) [6].
- Example: a passenger car at an inflation pressure of 207 kPa (30 psi) has V ≈ 6.34 × √207 ≈ 91 km/h, and at 165 kPa (24 psi) about 82 km/h. This value is only a reference point assuming a tire with worn tread and deep water. It has meaning only if the tread depth and inflation pressure of the crash vehicle's tires (Chapter 4) and the water depth and drainage state at the crash point (Chapter 2) are recorded together.
- When hydroplaning occurs, braking force and directional stability fall together [6]. A dry-road equation must not be used for marks left in this state.

## 3. Speed from braking marks

- Case of braking until stopping: u = √(2μgs) [1].
- Case of still moving at the end of braking (collision, etc.): u = √(v² + 2μgs) [1].
- If the end speed is simply added to the speed obtained from the mark, it is wrong. Square them, add, and then take the square root [1].
- This equation assumes that deceleration is constant on a dry road surface [1].

### Derivation of the equation

- The work done over distance s by friction force F = μmg during braking is equal to the decrease in kinetic energy: ½mu² − ½mv² = μmg·s.
- Mass m cancels, giving u² = v² + 2μgs, that is, u = √(v² + 2μgs). When stopping (v = 0), u = √(2μgs).
- The same equation also comes out by putting a = μg into the uniformly accelerated motion equation v² = u² − 2as. This equation therefore carries the assumption that deceleration is constant.
- That speed is independent of mass, and that speed is proportional to the square root of distance (mark length must become four times for speed to become twice), are often asked in court.

### When there is a gradient

- On a downgrade of gradient angle θ, the gradient-direction component of gravity, mg sinθ, acts in the direction of travel, and the force pressing on the road surface falls to mg cosθ. Deceleration is a = g(μ cosθ − sinθ); on an upgrade, a = g(μ cosθ + sinθ).
- If the gradient is small (about 10%), cosθ ≈ 1 and sinθ ≈ gradient rate G (decimal) are taken, and a ≈ g(μ ± G) is written (upgrade +, downgrade −).
- Measure the gradient rate at the scene (Chapter 2). If the gradient in a diagram or design drawing is used, write the grounds.

### When the road surface changes

- If a mark begins on asphalt and continues to a shoulder or gravel, add the work for each segment: u = √(v² + 2g(μ₁s₁ + μ₂s₂ + …)).
- If speed is obtained separately for each segment and added, it is wrong (for the same reason that adding the end speed is wrong).

### When only some wheels locked

- If only the front wheels left marks, or braking of one wheel failed, deceleration is smaller than μg. Deceleration must be lowered by the share of load borne by the locked wheels. First check the mark length of each wheel and the state of the braking device (Chapter 4), and measure actual deceleration by test braking.

### Example 1 — braking until stopping

- Mark length 25.0 m, μ = 0.65–0.75 obtained by test braking on the same road surface.
- u = √(2 × 0.70 × 9.81 × 25.0) = 18.5 m/s ≈ 66.7 km/h.
- Putting in the μ range gives 17.9–19.2 m/s ≈ 64.3–69.0 km/h. Conclusion: "The speed at the start of braking is about 64–69 km/h (based on friction-coefficient test values of 0.65–0.75 and a mark length of 25.0 m)."

### Example 2 — when there is a braking end speed

- A collision occurred at the end of the mark in Example 1, and the collision speed was obtained by another method as v = 10.0 m/s.
- u = √(10.0² + 2 × 0.70 × 9.81 × 25.0) = √(100 + 343.4) = 21.1 m/s ≈ 75.8 km/h.
- Wrong method: 18.5 + 10.0 = 28.5 m/s ≈ 102.7 km/h. Simply adding overestimates by about 27 km/h.

### Example 2-1 — downgrade and change of road surface

- If the same mark as in Example 1 (25.0 m, μ = 0.70) was on a 5% downgrade (G = 0.05), a ≈ 9.81 × (0.70 − 0.05) = 6.38 m/s² and u = √(2 × 6.38 × 25.0) = 17.9 m/s ≈ 64.3 km/h. It is about 2.4 km/h lower than on flat ground (66.7 km/h). On a 5% upgrade, about 69.0 km/h.
- Even if calculated by the exact equation (μ cosθ − sinθ), deceleration is 0.649 g, almost the same as the approximate equation (0.650 g).
- If the mark continued from 15.0 m of asphalt (μ = 0.70) to an 8.0 m gravel shoulder (μ = 0.55, assumed to be a test value), u = √(2 × 9.81 × (0.70 × 15.0 + 0.55 × 8.0)) = √(19.62 × 14.9) = 17.1 m/s ≈ 61.6 km/h.

### Incomplete braking interval — speed before the mark begins

- After the driver presses the brake pedal and before the wheels lock and a mark is created, deceleration has already begun. The mean deceleration of this interval is known to be about 0.5 g [2], and in a Korean experiment this interval was about 0.4–0.6 seconds [3].
- The speed obtained from the mark is therefore the "speed immediately before sliding," and the "speed immediately before braking," when the driver begins braking, is higher than that. A Korean experiment (passenger car, dry asphalt) reported the relationship between the two as V_immediately-before-braking = 0.9815 × V_immediately-before-sliding + 7.2155 (km/h, R² = 0.98), and the difference was 5–10 km/h [2].
- The same study gave an example in which, if 78 km/h comes out from a mark at a place with a speed limit of 60 km/h, the speed immediately before braking is calculated as about 83.8 km/h and can be considered to exceed the speed limit by more than 20 km/h [2]. Whether proviso subparagraph 3 of Article 3(2) of the Act on Special Cases Concerning the Settlement of Traffic Accidents (exceeding the speed limit by more than 20 km/h) applies can turn on this correction.
- This regression equation came from 18 experiments with two passenger cars on one road surface [2]. When using it for another vehicle model or road surface, state that it is "the relationship under these experimental conditions" and write it as a range together with the physical equation (below).

### Example 2-2 — speed immediately before braking

- Putting the speed immediately before sliding in Example 1, 64.3–69.0 km/h, into the Korean regression equation [2] gives a speed immediately before braking of 70.3–74.9 km/h.
- By the physical equation: if deceleration was at a mean of 0.5 g [2] during an incomplete braking interval of 0.4–0.6 seconds [3], the speed decrease is 0.5 × 9.81 × (0.4–0.6) = 2.0–2.9 m/s (7.1–10.6 km/h). Adding it to 18.5 m/s immediately before sliding gives 20.5–21.4 m/s ≈ 73.7–77.2 km/h.
- Write together the part where the results of the two methods overlap and the difference. Example conclusion: "The speed immediately before sliding obtained from the mark is about 64–69 km/h, and the speed immediately before braking, taking the incomplete braking interval into account, is estimated at about 70–77 km/h (methods and assumptions in an appendix)."

## 4. Speed from a curved mark (limiting-speed mark)

- A striated curved mark shows that the vehicle was near the maximum speed it could maintain on that curve [1].
- Measure the radius of the mark at the scene and obtain speed with an estimated sliding friction value. If possible, measure with a total station or laser scan [1].
- This method can be used when, in the measurement segment, the mark does not spread more than half the track width (about 1.5 m), regardless of the presence or absence of ABS [1].
- Uncertainty when the driving manner is not known is about -13.5% to +10% (citing SAE 2017) [1].
- A curved mark made while braking hard and turning has a similar shape, but if the limiting-speed method is used for it, speed is overestimated. An electronic stability control device (ESC) reduces distinct limiting-speed marks [1].

Calculation (basic equations of geometry and mechanics):

- Radius R = C² ÷ (8M) + M ÷ 2 (C: length of the chord joining two points on the mark, M: mid-ordinate from the middle of the chord to the mark)
- Limiting speed v = √(μgR)

![Method of obtaining the radius from chord C and mid-ordinate M of a curved mark](../../fig44_chord_ordinate.svg)


### Example 3 — curved mark

- Chord C = 30.0 m, mid-ordinate M = 1.50 m → R = 900 ÷ 12 + 0.75 = 75.75 m.
- μ = 0.70 → v = √(0.70 × 9.81 × 75.75) = 22.8 m/s ≈ 82.1 km/h.
- Applying uncertainty of -13.5%–+10% gives about 71–90 km/h [1]. Write the conclusion as this range.

### Curve with superelevation

- On a road inclined with the outside of the curve higher (superelevation e, decimal), the horizontal component of the road-surface normal force also pulls the vehicle inward. Solving the force balance, the limiting speed is v = √(gR(μ + e) ÷ (1 − μe)).
- If e = 0, it returns to the earlier v = √(μgR). If superelevation is omitted in calculation, speed is obtained low.
- Example: in Example 3 (R = 75.75 m, μ = 0.70), with superelevation of 5%, v = √(9.81 × 75.75 × 0.75 ÷ 0.965) = 24.0 m/s ≈ 86.5 km/h. It is about 4 km/h higher than the flat-ground calculation (82.1 km/h). Measure superelevation directly in the mark segment.

## 5. Momentum

- Linear momentum and angular momentum are conserved before and after a collision. If the speeds after collision, masses, and entry directions are known, collision speed can usually be calculated [1].
- If two vehicles collide on one straight line, as in a head-on or rear-end collision, an estimate of energy loss or the pre-collision speed of one vehicle is additionally needed. If the entry angle is within about 10 degrees, it is treated as a collision on one straight line [1].
- The larger the mass ratio, the more sensitive the result becomes, and the result for the lighter side becomes inaccurate [1].

### Example 4 — right-angle crossing collision

![Momentum vector diagram of a right-angle crossing collision (Example 4)](../../fig44_momentum.svg)


- Vehicle A, 1,500 kg, was traveling north, and vehicle B, 1,200 kg, east, and they collided at an intersection. The two vehicles, stuck together, moved northeast (40 degrees east of north) at 8.0 m/s (obtained from scene marks).
- North component: 1,500 × vA = 2,700 × 8.0 × cos 40° → vA = 11.0 m/s ≈ 39.7 km/h.
- East component: 1,200 × vB = 2,700 × 8.0 × sin 40° → vB = 11.6 m/s ≈ 41.7 km/h.
- If the angle is changed to 35–45 degrees, vA becomes about 37–43 km/h and vB about 37–46 km/h. Measurement error in the direction after collision greatly changes the result.

### Equations for a general angle

- If the entry direction angles θ₁ and θ₂ of the two vehicles and the exit direction angles φ₁ and φ₂ and exit speeds v₁ and v₂ are known, two component equations, x and y, arise.
  - x: m₁u₁ cosθ₁ + m₂u₂ cosθ₂ = m₁v₁ cosφ₁ + m₂v₂ cosφ₂
  - y: m₁u₁ sinθ₁ + m₂u₂ sinθ₂ = m₁v₁ sinφ₁ + m₂v₂ sinφ₂
- Because there are two unknowns, u₁ and u₂, they are solved by the two equations. If the two entry directions are almost parallel (angle difference within about 10 degrees), the two equations become in effect one and cannot be solved [1]. In that case, energy (damage) or the speed of one vehicle (video, EDR) is used additionally.
- Exit speed is obtained from the distance slid after collision and the friction coefficient (equation in Section 3). If it slid while rotating, deceleration differs, so write the grounds.

### Change in velocity (delta-V)

- In a collision on one straight line, the change in velocity of each vehicle is Δv₁ = m₂ ÷ (m₁ + m₂) × (1 + e) × (u₁ − u₂), Δv₂ = m₁ ÷ (m₁ + m₂) × (1 + e) × (u₁ − u₂). e is the coefficient of restitution (0 if they stick together).
- The lighter vehicle receives a larger delta-V. It is a value compared with the delta-V record of the event data recorder (EDR) (Chapter 5) and the extent of occupant injury (Chapter 8).
- Example: a 1,500 kg vehicle rear-ends a 1,200 kg vehicle at 20 km/h at 60 km/h, e = 0.1 (assumed): closing speed 40 km/h (11.1 m/s) → Δv₁ = 1,200 ÷ 2,700 × 1.1 × 11.1 = 5.4 m/s (19.6 km/h), Δv₂ = 1,500 ÷ 2,700 × 1.1 × 11.1 = 6.8 m/s (24.4 km/h). e varies with collision conditions and is set on test or literature grounds.

## 6. Projection and sliding

- If an object flew between two known points, its initial speed can be obtained from the distance and launch angle. Air resistance is negligible for a small, heavy object [1].
- If the launch angle is not known, calculate at 45 degrees, which gives the maximum distance on a horizontal plane, and obtain the minimum speed. Even if 30–60 degrees is used, error does not exceed 8% [1].
- The projection distance of a whole vehicle is measured not to the landing point but as the distance the center of mass moved horizontally [1].
- There is an empirical value that deceleration of a vehicle that tumbled and rolled is roughly 0.4–0.65 g, but the lower side is more common and there are also tests near 0.3 g [1].

### Example 5 — a part that fell and flew away

- On a horizontal plane, a part flew 20.0 m. Because the angle is not known, 45 degrees: v = √(gR) = √(9.81 × 20.0) = 14.0 m/s ≈ 50.4 km/h. This value is the minimum speed.

### Fall with a height difference

- If a vehicle left the end of a road at angle θ, traveled a horizontal distance d, and fell downward by h, then from the equations of motion x = v cosθ·t and y = v sinθ·t − ½gt², v² = g d² ÷ (2cos²θ (d tanθ + h)).
- If it left horizontally (θ = 0), v = d √(g ÷ 2h).
- Example: horizontal 15.0 m, height difference 3.0 m, θ = 0 → v = 15.0 × √(9.81 ÷ 6.0) = 19.2 m/s ≈ 69.1 km/h. Even at the same distance, if θ = +5° (leaving while rising), it changes greatly to about 57.8 km/h. Measure the departure angle (gradient at the end of the road, curb) at the scene.
- Measure d and h on the basis of the center of mass [1].

## 7. Pedestrian crashes

- Pedestrian projection distance is measured from the point of collision to the final stopped position of the pedestrian's center of mass [1].
- The speed received by a pedestrian can be smaller than the vehicle speed depending on the shape of the vehicle front. An example in the primer is a pedestrian at 36 miles per hour with a vehicle at 40 miles per hour (efficiency 90%) [1].
- In tests in which the vehicle struck with a corner, projection distance was about 10% shorter. There is research that in a side collision or a corner collision with small overlap, a projection-distance formula can greatly underestimate speed [1].
- Write the result as a range (for example, ±5 mph). A "probable" speed does not mean that it is the most plausible value in that case. A wet road surface and gradient widen uncertainty [1].

### Walking speed — an input value for time–distance analysis

Walking speeds organized in the primer for courts in the United Kingdom (m/s, 15th, 50th, and 85th percentiles) [1]

| Subject | Walking | Jogging | Running |
|---|---|---|---|
| Age 3 | 0.4–1.0 (range) | 1.4–1.9 (range) | 1.6–3.1 (range) |
| Age 6 | 1.3 / 1.5 / 2.3 | 2 / 2.8 / 3.3 | — |
| Teens and adults | 1.2 / 1.6 / 2.0 | 3 / 3.8 / 4.5 | 4.5 / 6.0 / 7.0 |
| Age 70 or older | 0.7 / 1.0 / 1.3 | — | — |
| Age 80 or older, difficulty moving | 0.5 / 0.8 / 1.0 | — | — |

## 8. Perception-reaction time and time–distance analysis

- Reaction time is the sum of four stages: detection, perception, recognition, and physical response [1].
- For an alert driver who encounters a danger in good daytime conditions, 0.5–3.5 seconds or more is cited. The shortest laboratory reaction to an expected single visual stimulus is 180 ms, and an unexpected danger can take up to ten times as long [1].
- There is no reliable table of representative values. Where, between when the danger became detectable and when the driver is first expected to see it, to begin measuring time is also an open problem [1].

### Example 6 — pedestrian crossing

![Stopping distance of a vehicle at 50 km/h according to reaction-time assumptions (0.5, 1.5, and 3.5 seconds)](../../fig44_time_distance.svg)


- An adult walked across a roadway width of 6.0 m. Walking speed 1.2–2.0 m/s (15th–85th percentiles) [1] → crossing time 3.0–5.0 seconds.
- During that time, a vehicle at 50 km/h (13.9 m/s) travels 41.7–69.4 m.
- Stopping distance of the same vehicle: reaction distance (0.5–3.5 seconds) 6.9–48.6 m + braking distance (μ = 0.70) 14.0 m = 21.0–62.7 m.
- The result depends greatly on the reaction-time assumption. In the conclusion, write the assumed reaction time and its grounds together, and do not assert "could have avoided it / could not have avoided it" from one value alone.

## 9. Estimating speed from damage (crush)

- A crush model uses crush measurement points for each vehicle (Chapter 4), mass, and the principal direction of impact. A repeatable measurement procedure is needed, and a speed range according to measurement variation must be stated [1].
- The stiffness coefficients used are general values by size class and are based on United States vehicles of the early 1990s. There are no widely accepted recent values [1].
- In a collision with a narrow object, an underride collision, and at a speed different from the test speed, the coefficients may not fit [1]. Do not conclude speed by this method alone; check it against other methods.

## 10. How to write the result

| Field | Content to write |
|---|---|
| Question | What is being obtained (speed at the start of braking, collision speed, etc.) |
| Method | Equation used and its source |
| Input values | Values, ranges, grounds (measurement, test, literature) |
| Result | Range, and if needed a best-estimate value |
| Cross-check | Whether it agrees with another method (video, EDR, damage) |
| Limits | Assumptions (constant deceleration, angle, etc.) and their effect |

## Using the practice lab

- Put the example values in this chapter into the practice lab Reconstruction calculator and check the results. If input values are put in as ranges, a result range comes out.
- "Drag test" is a place to obtain a friction-coefficient range from drag-sled test values (Chapter 14). Use that value as an input to the calculator.
- With the Collision simulator, change the angle and mass in Example 4 and check the sensitivity of the momentum result.

## Courtroom Q&A

**Q.** The witness used a friction coefficient of 0.70, but is there not also 0.865 in a paper?
**A.** It is correct that in a Korean experiment, mean deceleration on dry asphalt was reported as 0.865 g [2]. In the same study, however, values scattered from 0.67 to 1.07, and fell as speed was higher [2]. I did test braking with the same vehicle model on the road surface at the crash scene, obtained 0.65–0.75, and calculated over that range. If 0.865 is put in, speed comes out higher. The grounds are not which value is correct, but what the test value on this road surface is.

**Q.** Is the speed calculated from the mark the speed when the driver pressed the brake?
**A.** No. Because a mark is created after the wheels lock, the value obtained from the mark is the speed immediately before sliding. From when the pedal was pressed until the mark was created, there was already deceleration, and in a Korean experiment that difference was 5–10 km/h [2]. In the report, I wrote the two values separately.

**Q.** Where did the coefficient of restitution of 0.1 come from?
**A.** It is an assumed value set as an example. The delta-V in the report was used only to compare with the value recorded in the event data recorder, and the conclusion was based on the recorded value and the mark calculation. Even if the coefficient of restitution is changed from 0 to 0.2, the conclusion (which vehicle received the greater impact) does not change.

**Q.** Why did you write the result as a range, not as one value?
**A.** Because input values such as friction coefficient, mark length, and gradient all have measurement scatter [1] [5]. From which input values the two ends of the range came is written in the calculation table.

## Case law and cases

| Decision | Issue | Relationship to speed and distance calculation |
|---|---|---|
| Supreme Court Decision 2025Do1049 (June 12, 2025) [7] | Speeding in a 30 km/h speed-limit section and causal relationship with the crash (proviso subparagraph 3 of the Act on Special Cases Concerning the Settlement of Traffic Accidents) | An analysis by the Korea Road Traffic Authority (KoROAD) (perception-point distance about 12–13 m, braking distance at 30 km/h 10.2–14.1 m) and an examination by the National Forensic Service (NFS) (about 9.3 m, 11.1 m) appear together in the reasons for the decision. The court held that without circumstances showing that the collision could have been avoided if the speed limit had been observed, a substantial causal relationship between speeding and the crash cannot be recognized, and dismissed the indictment |
| Suwon District Court Decision 2018No7638 (Oct. 10, 2019) [8] | Pedestrian jaywalking at night; avoidability for a motorcycle driver | Citing about 16.93 m from the start of the straight section to collision, general perception-reaction time, and braking distance, the court considered it difficult to assert avoidance even if the speed limit had been observed, reversed the lower-court judgment, and pronounced acquittal |

> Unless there are circumstances such as that, if the driver had proceeded observing the speed limit, the driver could have avoided the collision after discovering the victim … a substantial causal relationship cannot be considered to exist.
> — Part of the summary of Supreme Court Decision 2025Do1049 (unofficial translation) [7]

- Both decisions asked not "did the driver speed?" but "if it had been the speed limit, would the result have differed?" This is the reason the stopping-distance calculation in this chapter (Sections 3 and 8) must be done at both the actual speed and the speed limit and submitted together. For the grounds for reaction-time assumptions and the point at which perception was possible, follow Chapter 13.


## In property-damage crashes

- In a property-damage crash, speed calculation is rarely needed, but time–distance analysis (Section 8) explaining course and order is often used. Use video frame times (Chapter 5) and scene distances (Chapter 2) together.

## Comparison by country

| Item | Korea | United Kingdom | United States |
|---|---|---|---|
| Speed notation | No public Korean criterion | Move from minimum speed to best estimate; notation as a range [1] | By agency |
| Reconstruction education and certification | Traffic crash reconstruction and vehicle kinematics in the subjects of the Road Traffic Accident Appraiser (KoROAD-administered national certificate) examination (Chapter 1) | Police investigator qualifications (UCPD, etc.) [1] | Reconstruction 80-hour course, ACTAR examination (Chapter 1) |

### Which standard to follow

- **Speed statement.** Korea has no public standard. The United Kingdom is moving from the minimum speed traditionally reported by police to the best estimate, with results written as a range [1]. Writing only the minimum speed does not disadvantage the defendant in criminal proceedings, but when avoidability or fault ratio is assessed it risks being read as a value lower than the actual one. Writing a range is better. State the best estimate together with the range, and where a minimum speed is needed, state the lower end of the range explicitly, meeting both standards.

## Common mistakes

| Mistake | Correct practice |
|---|---|
| Simply adding collision speed to mark speed | Square them, add, and then take the square root [1] |
| Using one textbook friction-coefficient value | Use a test value on the same road surface as a range [1] |
| Calculating curved-mark speed with an ABS maximum friction value | Use a locked-wheel test value. An ABS maximum value overestimates [1] |
| Using the limiting-speed equation for a hard-braking curved mark | First distinguish by the striations and shape of the mark [1] |
| Asserting avoidability from one value such as a reaction time of 1.0 second | Calculate over a grounded range and write the assumptions [1] |
| Writing the result as one value | Write the result range that came from the input-value range [1] |

## Checklist

- [ ] Set the value to obtain and the method to use
- [ ] Tested the friction coefficient on the same road surface or set it as a grounded range
- [ ] If there is an end speed, calculated by the sum of squares
- [ ] Confirmed whether the curved mark is a limiting-speed mark
- [ ] Calculated the effect of errors in angle, mass, and distance measurement on the result
- [ ] Used sourced ranges for reaction time and walking speed
- [ ] Wrote the result as a range and checked it against another method

## Key points

- The braking-distance equation u = √(v² + 2μgs) comes from conservation of energy and assumes constant deceleration.
- Use a test value on the same road surface as a range for the friction coefficient. Even in Korean dry-asphalt experiments, values scattered from the 0.6 range to over 1.0 and fell as speed was higher [2] [3].
- If gradient, change of road surface, superelevation, and locking of only some wheels are not reflected, speed is wrong. For a wet road surface, scene testing is the principle, and the hydroplaning equation is only a reference point [6].
- Mark speed is the speed immediately before sliding. The speed immediately before braking can be 5–10 km/h higher [2], and this difference can divide the judgment under proviso subparagraph 3.
- Momentum is strong when entry directions differ, and cannot be solved when they are close to parallel. Delta-V is a value compared with EDR and injury.
- Write every result as a range together with the grounds for input values.

## Exercises

1. When mark length is 18.0 m and the test friction coefficient is 0.60–0.70, obtain the range of speed at the start of braking. If a collision occurred at the end of the mark at 5.0 m/s, how does the range change?
2. Obtain the radius of a curved mark with a chord of 24.0 m and a mid-ordinate of 1.20 m, and the limiting-speed range (-13.5%–+10%) when μ = 0.70.
3. A pedestrian aged 70 or older walked across 6.0 m. Obtain the crossing time from the 15th–85th percentiles in the walking-speed table, and the range of distance a vehicle at 40 km/h travels during that time.
4. In Example 4, if the mass of vehicle B is changed to 900 kg, calculate how the collision speeds of the two vehicles change, and explain the effect of the mass ratio on the result.
5. When a 30.0 m mark is on a 4% upgrade and the test friction coefficient is 0.68–0.76, obtain the range of speed immediately before sliding. If the road has a speed limit of 60 km/h, judge whether the speed immediately before braking obtained by the Korean regression equation [2] amounts to exceeding it by more than 20 km/h, and write the limits of that judgment.
6. From a mark continuing from 12.0 m of asphalt (μ 0.70) to 10.0 m of grass (μ 0.45, assumed), obtain the initial speed and compare it with the wrong calculation adding segment speeds.
7. On a curve with superelevation of 6% and a radius of 60 m, when μ = 0.70, obtain the limiting speed and explain the difference from a value calculated omitting superelevation.
8. The center of mass of a vehicle that left horizontally from a 2.0 m high embankment flew a horizontal 12.0 m. Obtain the departure speed, and the result range when the departure angle is ±3°.
9. A 1,800 kg van rear-ended a stopped 1,000 kg passenger car at 50 km/h (e = 0–0.2). Obtain the delta-V ranges of the two vehicles, and if the delta-V recorded in the passenger car's EDR was 25 km/h, write what must be checked.

## References

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society. Section 3 (pp. 15–25), Section 4 (pp. 26–36, Table 1), Section 5.2 (pp. 37–40), Section 6 (pp. 42–46), Appendix B.4.
- [2] 류태선, 전진우, 박홍한, 이수범 (2009). [활주 직전과 제동 직전 속도의 상관관계 규명에 관한 연구](https://koreascience.kr/article/JAKO200920258463119.page) [A study to identify the correlation between speed immediately before sliding and speed immediately before braking]. 대한교통학회지 27(1), 43–51쪽. — p. 47 experimental conditions, p. 48 deceleration and equation (9), p. 49 equations (10) and (12).
- [3] 김길배, 정우택, 류태선, 오영태 (2012). [불완전 제동구간과 활주구간의 감속도 변화에 관한 연구](https://koreascience.kr/article/JAKO201233355897782.pdf) [A study of deceleration change in the incomplete braking interval and the sliding interval]. 대한교통학회지 30(5), 83–90쪽.
- [4] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구](https://koreascience.kr/article/JAKO201015537945366.pdf) [A study of estimating the friction coefficient between the human body and the road surface]. 한국ITS학회논문지 9(6), 54–62쪽.
- [5] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성](https://koreascience.kr/article/JAKO201019547059776.pdf) [Measurement uncertainty in vehicle crash analysis]. 대한교통학회지 28(3), 119–130쪽.
- [6] Horne, W. B., Dreher, R. C. (1963). [Phenomena of Pneumatic Tire Hydroplaning (NASA TN D-2056)](https://ntrs.nasa.gov/citations/19640000612). NASA Langley Research Center. — p. 5 equations (4) and (5) and assumptions, p. 13 passenger-car and bus inflation pressures, p. 16 minimum water depth.
- [7] 대법원 2025. 6. 12. 선고 2025도1049 판결 [Supreme Court Decision 2025Do1049 (June 12, 2025)]. [National Law Information Center](https://www.law.go.kr/판례/(2025도1049)).
- [8] 수원지방법원 2019. 10. 10. 선고 2018노7638 판결 [Suwon District Court Decision 2018No7638 (Oct. 10, 2019)]. [CaseNote judgment text](https://casenote.kr/수원지방법원/2018노7638).
