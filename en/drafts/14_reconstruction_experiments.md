---
title: "Crash Reconstruction Tests — Design, Measurement, and Reporting"
lang: en
status: 검토 중
source_file: source/drafts/14_reconstruction_experiments.md
source_commit: e6fc68d
draft: 외부 초안 1차(2026-12-19)
---

# Crash Reconstruction Tests — Design, Measurement, and Reporting

Calculations in traffic crash reconstruction begin with input values. What is the drag factor of that road surface, how many seconds after braking do that vehicle's wheels lock, and at that time and place how many meters ahead could the driver see a pedestrian? Input values that cannot be filled with literature values are obtained by experimenting under the same conditions. This chapter covers how to design, measure, record, and report such tests so they can be presented in court.

Korea also has a foundation for real-vehicle tests. Korea Road Traffic Authority (KoROAD) researchers measured deceleration in the pre-skid braking phase and sliding phase through real-vehicle braking tests of several vehicle types [9], and obtained braking elapsed time by road surface pavement [10] and the friction coefficient between the human body and road surface [12] by experiment. There is also research measuring the variability of measurement itself through repeated tests [8]. This chapter combines the methods of such research with practical courses at United States and United Kingdom training institutions to provide a basis on which a police investigation unit can directly design and operate reconstruction tests for its own cases.

See Chapter 10 for calculation equations, Chapter 2 for scene measurement, Chapter 5 for EDR and video, Chapter 13 for perception and reaction, Chapter 12 for simulation software, and Chapter 15 for court submission. The practice lab "Drag test" and "Collision simulator" are places to insert this chapter's test results.

**Not covered in this chapter:** the procedure itself for verification and on-site verification under the Criminal Procedure Act. This chapter covers scientific design, measurement, recording, and reporting of tests.

## Learning objectives

- Write the question a reconstruction test will answer as one measurable sentence.
- Select, among crash conditions, those that affect the result and match them as test conditions.
- Determine variables, number of repetitions, and control conditions and write a test plan.
- Determine calibration and recording methods for measurement equipment.
- Calculate uncertainty in test results and transfer it to a range of crash speed.
- Check safety measures for a test and the legal basis for road use.
- Write test results appropriately for a report and court testimony.

## Key principles

- **One test answers one question.** The goal "reconstruct the crash" cannot be measured. Ask for one number, such as "what is the locked-wheel braking drag factor of this vehicle on this road surface?"
- **Match conditions that change the result to the crash, and record other conditions.** Road surface, tires, vehicle type, slope, and weather change the result. For conditions that could not be matched, write what differed and how.
- **Once is not measurement.** The same object must be measured many times to know variability. Korean repeated measurement research showed that the magnitude of variability differs greatly among length, friction coefficient, and deformation measurements [8].
- **State results as ranges.** The international Guide to the expression of uncertainty in measurement (GUM) combines Type A evaluation ("by the statistical analysis of series of observations") and Type B evaluation ("by means other than the statistical analysis of series of observations," such as calibration certificates and specifications) into the combined standard uncertainty [13].
- **Methods must be validated.** It is the expectation of the United Kingdom Forensic Science Regulator "that all methods routinely employed within the Criminal Justice System (CJS), whether for intelligence or evidential use, will be validated prior to their use on live casework material" [14], and its former Codes of Practice (FSR-C-100 Issue 7, 2021) listed "Forensic collision investigations (ISO 17020)" among the activities requiring accreditation [15]. Under the current statutory Code of Practice, version 2 (in force Oct. 2, 2025), collision investigation (INC 101) is not an activity to which the Code applies, while estimating vehicle speed from video is [20] [19].
- **Do not let people get hurt.** Conduct tests in a controlled place, with a safety officer and emergency medical readiness. If a public road is used, secure a legal basis for prohibiting or restricting passage (Step 5).

## Procedure

### Step 1 — Define the question

Extract from the case record all "input values filled by literature values or estimates," and raise as test candidates those that change the conclusion most first.

| Case dispute | Question the test will answer (example) | Value to measure |
|---|---|---|
| Was the speed limit violated? | What is the locked-wheel braking drag factor of the same vehicle type on the crash road surface? | Drag factor f (mean and range) |
| Speed before the marks | How many seconds and how many meters does that vehicle travel after braking until the wheels lock? | Time, distance, and deceleration in the pre-skid braking phase |
| Could it have been avoided? | At that time and place, how many meters ahead could a pedestrian be recognized? | Distance at which perception was possible |
| Pedestrian impact speed | What is the friction coefficient when the human body slides on that road surface? | Human body–road surface friction coefficient |
| Video speed | How accurate are the time interval and position measurement in that camera video? | Difference between reference vehicle speed and video-calculated value |
| EDR value | How different is the EDR speed of that vehicle type from actual speed? | Difference between reference speedometer and EDR record |

- Write the question in the first line of the test plan as "value to measure, unit, required accuracy." Example: "Locked-wheel braking drag factor of ○○ vehicle type on asphalt in lane 1 at the point of impact, to two decimal places, range within ±0.03."
- Do not put questions a test cannot answer (the driver's intent, that driver's actual reaction at the time of the crash) into a test. A test only shows "what usually happens to a person or vehicle under those conditions" (Chapter 13).

### Step 2 — Match conditions

| Condition | What to match | If it cannot be matched |
|---|---|---|
| Place | Same road surface and same lane as the point of impact. If not possible, same pavement and same wear | Write pavement type, wear, and slope and widen the result into a range |
| Road surface state | Dry or wet, temperature | Write road surface temperature and weather |
| Vehicle | Same vehicle type and model year, same tire specification and wear | Tabulate differences (vehicle type and tires) |
| Load | Occupants and cargo at the time of the crash | Record test mass including measurement equipment weight |
| Braking system | Whether ABS operates, matched to the crash. For a locked-wheel test, record the ABS disabling method | Do not use a locked-wheel value for an ABS vehicle type for ABS marks (Chapter 10) |
| Light and visibility | Same time period (sun height and streetlights), same headlamps | Measure brightness with an illuminance meter and write it |
| Driver | Person experienced in test driving, safety training | Record driver name and experience |

- Korea Road Traffic Authority (KoROAD) braking tests were conducted on a dry, flat asphalt road with no longitudinal slope; passenger cars were driven by crash investigation experts experienced in braking tests, and large vehicles by drivers with more than 10 years of experience [9].
- Chapter 10 states that using an ABS maximum value for locked-wheel braking marks overestimates speed. This is why the test braking method (locked wheel or ABS) is matched to the crash.

### Step 3 — Design: variables, repetitions, controls

- **Change one variable at a time.** If speed and road surface are changed together, it is unknown which changed the result. To examine a wide speed range, fix the road surface and change only speed.
- **Number of repetitions.** Korea Road Traffic Authority (KoROAD) tests conducted 10 runs for passenger cars and 5 runs each for large vans and trucks [9]. Korean measurement uncertainty research recommended repeating measurements with large variability, such as yaw marks, at least 5 times [8]. This chapter recommends at least 5 runs, and 10 runs if result variability is large (Author's calculation 2).
- **Speed range.** Center it on the estimated crash speed and widen it above and below. In the same test, as sliding start speed increased, friction coefficient decreased linearly [9]. Transferring a value measured at only one speed to another speed can be wrong.
- **Controls and randomization.** On the same day and same road surface, shuffle the order of tests so changes over time (road surface temperature, tire temperature) do not concentrate on one side. Include a reference vehicle or reference measurement (fifth wheel, reference speedometer) as well.
- **Human tests are reviewed separately.** Tests on people, such as perception and reaction, address participant consent, safety, and personal information. If there is institutional research ethics review, go through it. Most Korean reaction time research was conducted with driving simulators [17].

### Step 4 — Measurement equipment and calibration

| Equipment | What it measures | Use in Korea and abroad | What to check |
|---|---|---|---|
| Decelerometer (data-recording accelerometer) | Deceleration, braking time, distance | VC2000 and VC-4000 used in Korea Road Traffic Authority (KoROAD) tests. Third-party validation reported speed, distance, acceleration, and time errors of less than 1% [9] [10] | Calibration certificate, installation direction, zero point |
| Fifth wheel and speed gun | Reference speed | Used with a decelerometer in the 류태선 et al. (2009) test [11] | Calibration date |
| Satellite position recorder (GNSS data logger) | Speed and position time series | Reference for video and EDR validation | Recording interval, number of satellites |
| Tape measure, laser distance meter, total station | Mark length, rest position | Variability measured by repeated measurement [8] | Repeated measurement values |
| Drag sled and spring scale | Drag factor (dragging) | Korean research reported that a gravity-based device was almost the same as the actual skid value and a spring-scale device came out low [8] | Device method, weight |
| Illuminance meter | Brightness | Nighttime visibility tests | Measurement height and direction |
| Video equipment | Record of the whole process | All tests | Time synchronization (Crime Scene Examination Handbook, Chapter 11, "time comparison table") |

- For each item of equipment, write the calibration certificate number and validity period on the test record sheet. Uncertainty in the calibration certificate becomes a Type B evaluation input [13].
- Do not leave measurement to only one item of equipment. Measuring the same value once more by another method (decelerometer and mark length, GNSS and speed gun) can find equipment error.

### Step 5 — Safety and legal basis

- **Place.** First look for a closed test track. If the crash-point road surface is essential, temporarily control a public road.
- **Basis for road control.** A provincial or metropolitan police chief may, when necessary to prevent road hazards and secure traffic safety, designate a section and prohibit or restrict passage, and notifies the road management authority of that fact (Road Traffic Act, Article 6(1)). A police station chief may first prohibit or restrict passage and then consult with the road manager to determine the subject, section, and period (same Article, paragraph (2)). Prohibition and restriction are publicly announced (same Article, paragraph (3)) [16].
- Confirm with the legal officer of the affiliated institution whether control for a reconstruction test fits "hazard prevention and securing safety" in this provision and which unit (provincial or metropolitan police agency or police station) will decide. There is no public standard prescribing this (as of December 2026).
- **Safety measures.** Assign a separate safety officer and determine at a pre-test meeting blocking in front of and behind the test section, emergency medical standby, radio signals (start and stop), and stop criteria (weather change, equipment abnormality). For pedestrian tests, use a dummy instead of a person. Korean human body–road surface friction research also experimented with a dummy [12].
- **When using the crash vehicle.** Experimenting with a seized crash vehicle changes the vehicle. Check whether examination has ended and evidence will not be damaged, and leave photographs of the pre-test state (Chapter 4).

### Step 6 — Execution and recording

- Number each test and write time, conditions (road surface temperature, weather, load), measured values, and abnormalities on the "test record sheet" below on the spot. Do not erase failed runs; write "invalid" and the reason.
- Record video without interruption from start to finish. Put a board with the run number on screen each time.
- Preserve originals of raw data (decelerometer files, GNSS records, video) and store them with hash values. Analyze copies (Chapter 5).

### Step 7 — Analysis and uncertainty

- Find the mean and standard deviation of repeated measurements, and produce the standard uncertainty of the mean as standard deviation ÷ √(number of repetitions). This is Type A evaluation [13].
- Add equipment calibration uncertainty, scale interval, road surface differences, and the like as Type B evaluation [13]. The square root of the sum of their squares is combined standard uncertainty.
- Transfer this value to the speed calculation. If the equation is simple, insert range end values as in Author's calculation 1; if there are several inputs, use the Monte Carlo method (GUM Supplement 1) [13]. "Finding a speed range" in the practice lab Collision simulator uses this method.
- If repeated measurement results are skewed to one side (decreasing over time) or disagree with another method, find the cause before averaging.

### Step 8 — Reporting and court

- Write the report in the order question → conditions → method and equipment → results (all runs) → uncertainty → conclusion → limits ("test report contents" below).
- Write the conclusion only within the scope of the question the test answered. "The locked-wheel braking drag factor of this vehicle type on this road surface is 0.73–0.78" is the test conclusion, but "the crash driver was traveling at 62 km/h" is the conclusion of a calculation inserting that value. Write the two separately.
- Write all conditions different from the crash (vehicle, tires, temperature) in the "limits" section. In court, this difference is questioned first (Chapter 15).

## Design table by test type

| Type | Question | Method | Repetitions and conditions | Caution | Basis |
|---|---|---|---|---|---|
| Locked-wheel braking drag factor | Sliding deceleration by road surface and vehicle type | Locked-wheel braking of a test vehicle, decelerometer and mark length | 5–10 runs, above and below estimated crash speed | Value decreases as speed increases | [9] [11], Chapter 10 |
| Incomplete braking interval | From braking start to mark start | Decelerometer time series | By vehicle type, several speeds | Passenger cars and large vehicles differ | [9] [10] |
| Dragging drag factor | Sliding of a fallen object or person | Drag sled, gravity-based device | 10 runs | Spring-scale device comes out low; gravel road error is large | [8] |
| Human body–road surface friction | Sliding of a pedestrian body | Drag or push a dummy on the road surface | Dry and wet, asphalt and concrete | Dummy instead of a person | [12] |
| Curved marks (yaw marks) | Variability in measuring curved mark radius | Several people repeatedly measure the same mark | At least 5 runs | Radius varies greatly with small error | [8], Chapter 10 |
| Perception and reaction | Reaction time in that situation | Simulator or controlled real vehicle | Several participants, expectation and anticipation conditions | Reaction time in a test is not the crash driver's value | [17] [18], Chapter 13 |
| Nighttime visibility | Distance at which a pedestrian can be recognized | Place a person (dummy) at the same time and in the same lighting and have drivers observe | Several observers, do not inform them in advance | Record illuminance, clothing color, and headlamps | [7], Chapter 13 |
| Video speed validation | Accuracy of speed calculated with that camera | Film a reference-speed vehicle with the same camera and calculate by the same method | Several speeds | The United Kingdom requires testing laboratory accreditation for video speed estimation | [19], Chapter 5 |
| EDR validation | Difference between EDR speed and actual speed | Attach a reference speedometer to the same vehicle type and brake and accelerate | Several speeds | Record vehicle type and software version | Chapter 5 |
| Real-vehicle collision | Post-collision movement and damage | Controlled collision test | Large cost and safety requirements | Jointly with an external test institution | [4] [5] |

## Korean research

| Study | What was done | Result | Caution when using |
|---|---|---|---|
| 한인환·박승범 (2010) [8] | Repeatedly measured curve radius, straight-line distance, skid marks, yaw marks, friction coefficient, and deformation | Tape-measure straight-line distance had small variability, and curve radius had a large standard deviation of about 297 cm. The gravity-based friction coefficient device was almost the same as the actual skid value (about 1.0). Deformation measured from photographs alone had relative error of about 21–31%, and using CAD about 2–6% | Variability differs by measurement. Repeated measurement recommended |
| 김길배·정우택·류태선·오영태 (2012) [9] | Real-vehicle braking 10 runs for passenger cars and 5 runs each for large vans and trucks (dry asphalt in Pyeongtaek and Seocheon) | Incomplete braking interval about 0.4–0.6 seconds. Sliding-interval deceleration about 0.73–0.79 G for passenger cars, about 0.67–0.75 G for vans, and about 0.54–0.72 G for trucks. As sliding start speed increased, friction coefficient decreased linearly | One road surface, dry conditions |
| 임창식·최양원 (2010) [10] | Measured braking elapsed time and friction coefficient by special asphalt and anti-skid pavement with a decelerometer | Presented values by pavement type in a table (see original table for values) | Check pavement type |
| 류태선 et al. (2009) [11] | Braking tests of two vehicles with fifth wheel, speed gun, and decelerometer | Calculated drag factor was higher than the commonly used 0.8, and speed when braking began was about 5–10 km/h higher than speed at the start of sliding | See original for vehicle types and speeds |
| 김민태 et al. (2010) [12] | Measured human body–road surface friction coefficient with a dummy | Dry asphalt 0.59–0.62, dry concrete 0.59–0.61 | Difference between dummy and real person |

- All five studies were conducted by Korea Road Traffic Authority (KoROAD) or university researchers. If a police investigation unit uses the same methods for its own case, these studies become both the basis for the method and a standard against which to compare results.

## Practical training at foreign training institutions

| Institution | Course | Tests and practical training | Basis |
|---|---|---|---|
| Northwestern University Center for Public Safety (NUCPS), United States | Core Sequence: Crash Investigation 1 and 2 → mathematics and physics → vehicle dynamics → Reconstruction 1 and 2 | Reconstruction 1 is ACTAR 80-hour accredited. Vehicle dynamics is a prerequisite for reconstruction | [1] [2] |
| Institute of Police Technology and Management (IPTM) (University of North Florida), United States | Reconstruction Level 2 | Places drag and acceleration factor testing and determination and curved mark analysis in the subjects | [3] |
| Pennsylvania Institute for Law Enforcement Education, United States | CL-305 (80 hours, last of core Stage 3) | Practical training in impact speed, braking load transfer, and ABS effects through staged collision situations and diagram work | [4] |
| Accreditation Commission for Traffic Accident Reconstruction (ACTAR), United States | Accreditation examination | Practical (case) examination is set using instrumented collision test data conducted by ACTAR | [5] |
| Michigan State Police, United States | Reconstruction specialist personnel | Must receive more than 1,000 hours of traffic crash investigation and reconstruction training and, after 2 years of training, obtain ACTAR accreditation | [6] |
| Connecticut State Police training, United States (IPTM pedestrian and bicycle course) | Advanced pedestrian and bicycle crashes | Conducts an actual pedestrian visibility test | [7] |
| Forensic Science Regulator, United Kingdom | Traffic crash investigation | Requires method validation. The former Codes placed traffic crash investigation under ISO/IEC 17020 accreditation, but the current version 2 removes collision investigation from the Code's scope and includes only video speed estimation | [14] [15] [20] |

- United States training teaches "how to obtain values by experiment before learning calculation" through practical training. The ACTAR examination also assesses ability using instrumented collision test data [5]. Reconstruction tests are at the center of training and accreditation.

## Activating this in Korea — author's proposal

The following is the author's proposal. Consultation with the Korean National Police Agency (KNPA), Korea Road Traffic Authority (KoROAD), and test institutions is needed.

| Task | Content | Parties to consult |
|---|---|---|
| Standard test procedures | Standard procedures and record sheets for five types: drag factor, pre-skid braking phase, dragging, nighttime visibility, and video validation | KNPA, KoROAD |
| Test kit | Calibrated decelerometer, GNSS logger, illuminance meter, and dummy by provincial or metropolitan police agency | KNPA |
| Test site agreements | Agreements to use closed test tracks, public road control procedure (Article 6) | Test track operating institutions, road management authorities |
| Collection of test results | Collect test values by road surface, vehicle type, and speed as comparison data for the next case (including raw data and uncertainty) | KoROAD |
| Training | Include test practical training in Chapter 10 calculation training, practice in advance with the practice lab "Drag test" | Police training institutions |
| Validation | Validate video speed and EDR reading methods by experiment and record them (United Kingdom method) | Examination institutions |

## Author's calculation (assumed values)

**(1) From repeated drag factor measurement to speed range.** Locked-wheel braking was performed 5 times with the same vehicle type on the crash road surface, obtaining drag factors 0.74, 0.77, 0.76, 0.73, and 0.78 (hypothetical).

- Mean 0.756, standard deviation about 0.021, standard uncertainty of the mean 0.021 ÷ √5 ≈ 0.0093 (Type A).
- Because there are 5 runs, multiplying by the t value of 2.776 for 4 degrees of freedom gives a 95% range of 0.756 ± 0.026, that is, 0.730–0.782.
- If mark length is 20.0 m and braking continued until stopping, v = √(2 g f d) gives about 60.9 km/h at 0.730, about 62.0 km/h at 0.756, and about 63.1 km/h at 0.782.
- Treating mark length as ±5 cm (rectangular distribution assumed, standard uncertainty about 2.9 cm) and combining it, combined standard uncertainty of speed is about 0.4 km/h, with the drag factor side accounting for most of it. In this case, increasing drag factor tests narrows the range more than measuring length more precisely.

**(2) Determining number of repetitions.** If standard deviation is 0.021, the half-width of the 95% range of the mean is approximately t × 0.021 ÷ √n. At n = 5 it is about 0.026, and at n = 10 it is about 2.262 × 0.021 ÷ √10 ≈ 0.015. To reduce the half-width to within ±0.02, at least 7–8 runs are needed. Look at variability in the first few runs and determine the remaining number.

**(3) Contribution of the pre-skid braking phase to speed.** Using the pre-skid braking phase of about 0.4–0.6 seconds from Korean tests [9], a vehicle at 62 km/h (about 17.2 m per second) travels about 6.9–10.3 m in that interval. Because deceleration has already begun in that interval, this distance is not added as is, but it shows why speed found from mark length alone comes out lower than "speed when braking began." 류태선 et al. reported that speed when braking began was about 5–10 km/h higher than speed at the start of sliding [11].

## Practical exercise — test plan form

| Item | Entry |
|---|---|
| Case number and person in charge | |
| Question (value to measure, unit, required accuracy) | |
| Crash conditions | Place, road surface, weather, time, vehicle, tires, load |
| Test conditions and differences | What was matched / what could not be matched and its effect |
| Variables and repetitions | Variable changed, speed range, number of runs, order (shuffled) |
| Equipment | Name, serial number, calibration certificate number, validity period |
| Safety | Safety officer, blocking range, emergency medical standby, radio signals, stop criteria |
| Legal basis | Place use permission, road control basis (Article 6) and public announcement, confirmation of completed examination when using crash vehicle |
| Personnel | Driver (experience), measurer, recorder, videographer |
| Analysis method | Mean, standard deviation, and uncertainty calculation, calculation equations |

## Practical exercise — test record sheet

| Run | Time | Road surface temperature | Weather | Start speed (reference) | Measured value | Mark length | Video number | Valid | Remarks |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 10:12 | 18 ℃ | Clear | 61.8 km/h | f 0.74 | 20.4 m | V001 | Valid | — |
| 2 | 10:21 | 19 ℃ | Clear | 49.6 km/h | — | — | V002 | Invalid | Decelerometer recording interrupted |

This example was created for this book.

## Practical exercise — test report contents

1. Question and relevance to the case
2. Test conditions (comparison table with crash conditions)
3. Method and equipment (including calibration information)
4. Results (all runs including invalid runs)
5. Uncertainty evaluation (Type A and Type B, combined)
6. Conclusion (scope answered by the test)
7. Limits (different conditions and their effects)
8. Raw data list (file names and hash values)

## Using the practice lab

- The practice lab "Drag test" gives readings from dragging several times and has the user find friction coefficient with the Reconstruction calculator. Directly finding the mean and variability of the readings lets the user practice the flow of Author's calculation 1 in this chapter.
- Practical mode in the "Collision simulator" inserts values such as coefficient of restitution and impulse ratio as test values and shows, through "finding a speed range," how measurement error spreads into the speed range. A range obtained by experiment can be inserted.

## Comparison by country

| Item | United States | United Kingdom | Korea |
|---|---|---|---|
| Tests in training | Drag factor testing and staged collision practical training in core courses [3] [4] | — | Korea Road Traffic Authority (KoROAD) research tests [9] [10] [11] [12] |
| Accreditation | ACTAR practical examination using instrumented collision test data [5] | The current Code, version 2, removes collision investigation from its scope; video speed estimation requires ISO/IEC 17025 accreditation [20] [19] | Road Traffic Accident Appraiser (Chapter 1) |
| Method validation | By institution | Validation expected before use in a case [14] | No public standard |
| Road control | By institution | — | Road Traffic Act, Article 6 [16] |

### Which standard to follow

- **Method validation.** Korea has no public standard. The U.K. Forensic Science Regulator expects every method used in criminal justice to be validated before it is used in casework [14]. The error of the results of an unvalidated test method is unknown. Follow the U.K. standard: when planning a reconstruction test, keep the results of repeating the method under the same conditions together with its uncertainty.
- **Road control.** In Korea, control is carried out under Article 6 of the Road Traffic Act. Prohibition or restriction of traffic on a defined section is ordered by the commissioner of the metropolitan or provincial police agency (paragraph 1) or the chief of a police station (paragraph 2), and in an emergency a police officer may prohibit or restrict traffic temporarily (paragraph 4) [16]. Because preventing injury during the test comes first, first follow the procedure for prohibition or restriction of passage by the provincial or metropolitan police chief (Step 5).

## Common mistakes

- Doing "crash reconstruction" without a question.
- Using a value measured on a different road surface or different vehicle type without writing the difference.
- Measuring only once and using that value as the result.
- Using a test value for an ABS vehicle type for locked-wheel marks.
- Erasing failed runs.
- Not writing equipment calibration information.
- Not distinguishing a test value from crash speed calculated with that value.
- Experimenting on a public road without a control basis.
- Writing test participants' reaction time as the crash driver's reaction time.

## Checklist

- [ ] Wrote the question as value to measure, unit, and required accuracy
- [ ] Made a table of differences between crash conditions and test conditions
- [ ] Changed one variable at a time and shuffled run order
- [ ] Repeated at least 5 times and increased the number if variability was large
- [ ] Wrote equipment calibration certificate numbers and validity periods
- [ ] Determined safety officer, blocking, emergency medical care, and stop criteria
- [ ] Checked and publicly announced bases for place use and road control
- [ ] Recorded all runs (including invalid runs) and preserved raw data with hash values
- [ ] Combined Type A and Type B uncertainty and wrote the result as a range
- [ ] Separated test conclusion and calculation conclusion in the report and wrote limits

## Exercises

1. In one recent case, write all input values filled with literature values and write the Step 1 "question" for the one that changes the conclusion most.
2. Complete the "test plan form" for the test in Exercise 1. Make a table of points different from crash conditions.
3. A drag factor test was conducted 7 times, obtaining 0.71, 0.75, 0.73, 0.76, 0.72, 0.74, and 0.75. Find the mean, standard deviation, and 95% range, and find the speed range from an 18.0 m mark.
4. By the method in Author's calculation 2, find the number of runs needed to reduce the half-width of the 95% range to within ±0.02 when standard deviation is 0.03.
5. Design a nighttime pedestrian visibility test. Write what will not be told to observers, what will be measured, and what conditions will inevitably differ from the crash.
6. The point of impact is a four-lane two-way urban road. When a test must be conducted on that road surface, write step by step who must do what under Road Traffic Act, Article 6.
7. Discussion: Write, using Step 3 of this chapter and Chapter 13, the problem with the claim "because mean participant reaction time in the test was 1.2 seconds, the defendant also should have reacted within 1.2 seconds."

## Further reading

- 한인환·박승범 (2010) [8] — Korean research measuring variability in traffic crash measurement through repeated tests.
- 김길배 et al. (2012) [9] — Design and results of Korean real-vehicle braking tests.
- JCGM 100:2008 (GUM) [13] — International guide to expression of measurement uncertainty.

## References

- [1] Northwestern University Center for Public Safety. [The Core Sequence — Crash Investigation & Reconstruction](https://sps.northwestern.edu/center-for-public-safety/crash/crashsequence.html). NUCPS.
- [2] Northwestern University Center for Public Safety. [NUCPS ACTAR-accredited classes](https://sps.northwestern.edu/center-for-public-safety/crash/nucps-actar-accredited-classes.html). NUCPS.
- [3] Institute of Police Technology and Management. [Traffic Crash Reconstruction — Level 2 (강좌 안내 [course information])](https://form.jotform.com/260235912246150). IPTM 강좌 등록 안내 [course registration information].
- [4] Pennsylvania Department of Education. [Institute for Law Enforcement Education — Collision investigation related courses](https://www.pa.gov/agencies/education/programs-and-services/instruction/institute-for-law-enforcement-education/course-descriptions/collision-investigation-related-courses). — CL-303, CL-305.
- [5] Accreditation Commission for Traffic Accident Reconstruction. [The ACTAR Examination Explained](https://actar.org/accreditation/exam). ACTAR.
- [6] Michigan State Police. [Traffic Crash Reconstruction Training](https://www.michigan.gov/msp/divisions/spec-ops/inside-sod/traffic-crash-reconstruction-unit/traffic-crash-reconstruction-training). MSP.
- [7] Connecticut POST (2022). [Specialized collision reconstruction training — Connecticut State Police](https://portal.ct.gov/-/media/POST/PDF_Documents/In-Service/2022/Specialized-collision-reconstruction-training---Connecticut-State-Police.pdf). — IPTM 보행자·자전거 고급 과정 안내 [pedestrian and bicycle advanced course information].
- [8] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성 [Measurement uncertainty in vehicle crash analysis]](https://koreascience.kr/article/JAKO201019547059776.pdf). 대한교통학회지 28(3), pp. 119–130.
- [9] 김길배, 정우택, 류태선, 오영태 (2012). [불완전 제동구간과 활주구간의 감속도 변화에 관한 연구 [Study on deceleration changes in the pre-skid braking phase and sliding phase]](https://koreascience.kr/article/JAKO201233355897782.pdf). 대한교통학회지 30(5), pp. 83–90.
- [10] 임창식, 최양원 (2010). [노면 포장별 차량의 제동경과시간 및 마찰계수에 관한 실험적 연구 [Experimental study on vehicle braking elapsed time and friction coefficient by road surface pavement]](https://koreascience.or.kr/article/JAKO201001660924325.page). 대한토목학회논문집 30(6D), pp. 587–597. doi:10.12652/Ksce.2010.30.6D.587
- [11] 류태선, 전진우, 박홍한, 이수범 (2009). [활주 직전과 제동 직전 속도의 상관관계 규명에 관한 연구 [Study to identify the correlation between speed at the start of sliding and speed at the start of braking]](https://koreascience.kr/article/JAKO200920258463119.page). 대한교통학회지 27(1), pp. 43–51.
- [12] 김민태, 이상수, 이철기 (2010). [인체와 노면간의 마찰계수 추정에 관한 연구 [Study on estimation of the friction coefficient between the human body and the road surface]](https://koreascience.kr/article/JAKO201015537945366.pdf). 한국ITS학회논문지 9(6), pp. 54–62.
- [13] JCGM (2008). [JCGM 100:2008 Evaluation of measurement data — Guide to the expression of uncertainty in measurement](https://www.bipm.org/en/doi/10.59161/jcgm100-2008e). BIPM. doi:10.59161/JCGM100-2008E — Section 4 (Type A and Type B evaluation). Monte Carlo is JCGM 101:2008.
- [14] Forensic Science Regulator (2024). [Forensic science providers: validation (FSR-G-201), Issue 2](https://www.gov.uk/government/publications/forensic-science-providers-validation). GOV.UK.
- [15] Forensic Science Regulator (2021). [Codes of Practice and Conduct, FSR-C-100 Issue 7](https://assets.publishing.service.gov.uk/media/651594106a423b0014f4c593/100_Codes_of_Practice_and_Conduct_-_Issue_7_-_Obsolete_version.pdf). — Obsolete version: required ISO 17020 accreditation for traffic crash investigation. Current version: [20].
- [16] 법제처 (2026). [「도로교통법」(법률 제21728호, 2026. 12. 3. 시행) [Road Traffic Act (Act No. 21728, effective Dec. 3, 2026)]](https://www.law.go.kr/법령/도로교통법). 국가법령정보센터 [Korean Law Information Center] — Article 6.
- [17] 장명순, 이성관, 김진수, 홍성민, 이강진 (2011). [운전자 인지반응시간의 시대적 진화 연구 [Study on the historical evolution of driver perception-reaction time]](https://koreascience.or.kr/article/JAKO201113663900912.pdf). 교통 기술과 정책 8(6).
- [18] Green, M. (2000). [“How Long Does It Take to Stop?” Methodological Analysis of Driver Perception-Brake Times](https://www.informahealthcare.com/doi/abs/10.1207/STHF0203_1). Transportation Human Factors 2(3), pp. 195–216.
- [19] Forensic Science Regulator (2024). Regulator's notification 02/2024: estimating vehicle speed from video footage. GOV.UK — Chapter 1 [15].
- [20] Forensic Science Regulator (2025). [Forensic science activities: statutory code of practice — version 2](https://www.gov.uk/government/publications/forensic-science-activities-statutory-code-of-practice-version-2/forensic-science-activities-statutory-code-of-practice-version-2-accessible). GOV.UK — in force Oct. 2, 2025. Collision investigation (INC 101) is not an activity to which the Code applies; estimating vehicle speed from video is (Chapter 1).
