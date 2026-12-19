---
title: "Collision Simulation Software — Principles and Limits of PC-Crash and MADYMO"
lang: en
status: 검토 중
source_file: source/drafts/12_simulation_software.md
source_commit: 2c02c09
draft: 외부 초안 1차(2026-12-19)
---

# Collision Simulation Software — Principles and Limits of PC-Crash and MADYMO

In traffic crash reconstruction, computers are used in three ways: calculation (for example, finding speed from damage), animation (a picture showing "what if …"), and simulation (a model in which vehicles and people follow the laws of physics) [1]. This chapter covers what simulation software calculates, how results are fitted to scene evidence, and how far those results can be trusted. The focus is not how to operate a program, but how to read and review results and explain them in court. See Chapter 10 for the underlying equations, Chapter 11 for pedestrian motion, and Chapter 14 for obtaining input values by experiment. This is the Advanced level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** menus and operation of specific programs, and purchase and licensing procedures.

## Learning objectives

- Explain the difference between calculation, animation, and simulation.
- Distinguish the uses and limits of momentum-based collision models, multibody human models, and finite element models.
- Explain the process of fitting simulation results to scene evidence and its risk (fitting with unrealistic input values).
- State error ranges from published validation studies.
- Organize items to write in a simulation report and perform sensitivity analysis.

## Key concepts

- **Animation and simulation.** Animations are used to answer "what if …" questions; their creator has complete control of the velocity and direction of all objects, "with the risk that they might put forward scenarios that actually violate the laws of physics." In simulations, vehicles and people are "constrained to obey the laws of physics" [1]. When presenting either in court, distinguish and state which it is.
- **Fitting.** A simulation repeatedly solves "the equations of motion, momentum, etc over successive small time increments," and the predicted outcome "is then compared with the known data, such as the tyre marks found at the scene"; the starting conditions are adjusted until the fit is satisfactory [1].
- **Limits of validation.** "There is no universally accepted method to test the accuracy and reliability of a simulation other than to check the sensitivity of its predictions to the input data, assuming it is based on correct physics." No validation test will encompass all possible scenarios, and "it is not possible to rank the various programs in order of merit" [1].
- **Default values.** Every simulation program is based on "a series of idealised mathematical models" and a library of default settings. It may need to be clarified "not only which default values have been overwritten, but also whether it was appropriate to do so." Altering parameters "to unrealistic values in order to get a match" can degrade accuracy in a manner that is hard to detect [1].

## 1. Types of programs and principles

| Type | What it calculates | Example | Use and limits |
|---|---|---|---|
| Momentum-based collision and trajectory model | Impulse exchange at the moment of collision (coefficient of restitution and friction), vehicle trajectories before and after collision (tire model) | PC-Crash [2] [3] | There are several published validation studies comparing it with staged collisions [2] [3] [4]. Input values such as point of impact, center of impulse, and coefficient of restitution greatly change the result [2] |
| Multibody human model | Treats the human body as several rigid bodies connected by joints and calculates contact with the vehicle and throw | MADYMO. Used in Korean pedestrian throw research [6] | Pedestrian and occupant motion. The human model's build and posture change the result (Chapter 11) |
| Finite element model | Divides vehicle body structure finely and calculates deformation | LS-Dyna, Pam-Crash [1] | For manufacturers' research and development; parameters held only by the manufacturer are needed, so it is almost never used in crash investigation [1] |
| Damage-based speed calculation | Calculates absorbed energy and delta-V from crush depth and stiffness coefficients | CRASH family [1] | Claims about the accuracy of stiffness coefficients should be doubted, and how the coefficients were obtained must be stated [1] (Chapter 10) |

### What a momentum-based model does

1. **Before collision:** It advances each vehicle's position, speed, direction, braking, and steering at each time interval.
2. **Collision:** It determines the point where the two vehicles meet and the contact surface, and divides impulse by coefficient of restitution and tangential friction to find speeds and rotation immediately after collision. This adds rotation (angular momentum) and the position of the impulse point to the momentum equations in Chapter 10.
3. **After collision:** It puts friction and braking state for each wheel in and calculates the sliding and rotating trajectory to produce rest positions.
4. **Fitting:** It compares calculated rest positions and marks with scene measurements and adjusts pre-impact speed, impulse point, and coefficient of restitution to reduce the difference. A program's optimizer automatically changes selected parameters to find the combination with the smallest weighted error [3].

## 2. Validation studies

| Study | Test | Result | Point to note |
|---|---|---|---|
| Cliff·Montgomery (1996) [2] | Reconstructed already published staged collision data with PC-Crash and compared marks, rest positions, and speeds | Abstract checked (body values: secondary check pending) | Validation is done by comparison with real collision test data |
| Bailey et al. (2000) [4] | 5 staged collisions in which both vehicles were moving (speed ratios 1:1 and 2:1, pre-impact 19–56 km/h) | Pre-impact speed error for 10 vehicles reconstructed with the optimizer was −3.3–+4.1 km/h | Error in staged collisions where rest positions and trajectories were well measured. Measurement in real crashes is rougher |
| Cliff·Moser (2001) [3] | Reconstructed 20 staged collisions with the optimizer | Abstract checked (body values: secondary check pending) | The more unknowns there are, the longer fitting takes |
| 김종덕·윤준규 (2012) [5] | Compared measured braking distance by road surface friction coefficient and speed with PC-Crash; intersection collisions (light car, mid-size car, bus) | Maximum impact speed error 1.2%, 1.8%, and 3.1% (vehicle weight differences). Error increased as friction coefficient decreased | Take more care at low friction, such as on a wet road surface |
| Baek et al. (2014) [7] | Reproduced real-vehicle driving in 6 double lane changes and 1 slalom in PC-Crash using event data recorder data (acceleration–steering angle input, acceleration–travel path input) | Derived the input method with good path reproducibility by comparing both input methods with the real vehicle (abstract) | Event data recorder data can be used as simulation input (Chapter 5) |

- Most published validation studies are staged collisions with good measurement. No validation covers all crashes [1]. Instead of "this program has been validated," write "in tests under these conditions, the error was this much."

## 3. Input values and sensitivity

| Input value | Basis | Effect on result |
|---|---|---|
| Mass, wheelbase, center of mass, yaw moment of inertia | Specification table, actual measurement (including load) | Rotation and trajectory |
| Road surface friction coefficient | Test on the same road surface (Chapters 10 and 14) | Rest position → back-calculated speed |
| Wheel state (braking, locked, damaged) | Vehicle examination (Chapter 4) | Trajectory after collision |
| Point of impact, angle, impulse point | Scene marks (Chapter 2), damage pairing (Chapter 4) | Distribution of speed immediately after collision |
| Coefficient of restitution and tangential friction | Literature and tests, assumed range | Delta-V and rotation |
| Rest position and direction | Scene measurement (Chapter 2) | Target of fitting |

- **Sensitivity analysis.** Change input values one at a time to the ends of their ranges and see how much the result moves. A Monte Carlo method, drawing input values at random many times from a set distribution and running the model, is also used [1]. Present the result as a range, not a single value.
- **Changed default values.** If a program default value was changed, write that value and the reason [1].

## 4. Procedure and reporting

1. **Define the question.** What do you want to know (pre-impact speed, collision sequence, visibility, etc.)?
2. **Make an input value table.** Write values, ranges, and bases (table in Section 3).
3. **Set fitting criteria.** Set in advance, for example, rest position difference within how many m and direction within how many degrees.
4. **Run and fit.** Record input values and results for each attempt.
5. **Examine sensitivity.** Obtain the result range from both ends of the ranges and random repetitions.
6. **Compare with other methods.** Check agreement with hand momentum calculation (Chapter 10), EDR delta-V (Chapter 5), and video (Chapter 5).
7. **Report.** Write the program name and version, changed default values, input value table and bases, fitting criteria and results, sensitivity range, comparison with other methods, and limits. The expert presenting the evidence must explain in court whether that software fits this case and the basis for the values used [1].

## 5. Animation and court

- Animation is used to answer "what if …" questions, but there is a risk of showing a scene that violates the laws of physics [1]. State whether it is based on simulation results or made only as a picture.
- It can be used to show a range, such as the time range over which a pedestrian becomes increasingly visible [1]. Do not make one scene look like "fact." When showing a screen, state that the scene is one combination within the range of results, and give the input ranges and result range with it.

## Using the practice lab

- The practice lab "Collision simulator" runs a right-angle intersection collision with a momentum and rigid-body collision model. It runs only when the input conditions table is fully completed, and the user fits rest positions while varying impact speed. Practical mode also shows rotation, coefficient of restitution, and impulse ratio, finding a speed range (random repetitions), crush energy checking, and comparison with public collision tests (NCAP).
- Solve the same case also with the momentum calculation in the "Reconstruction calculator" and compare the two results (Step 6).

## Courtroom Q&A

**Q.** The simulation exactly reproduced the crash scene, so is that speed not correct?
**A.** A simulation is a result calculated from physics using the values entered. That the rest position matched means one combination of input values does not contradict the evidence; it does not mean that combination is the only correct answer. So I varied friction coefficient and impulse point within their ranges to obtain a result range, and that range was ○–○ km/h.

**Q.** Did you change the program's default values?
**A.** For road surface friction coefficient, I entered the scene test values 0.○○–0.○○ instead of the default, and I varied coefficient of restitution over the range 0–0.2. The changed values and reasons are written in the appendix table to the report. All other values are the defaults unchanged.

**Q.** Has this program been validated?
**A.** There are published studies comparing it with staged collision tests, and a report that in 5 tests pre-impact speed error was about −3–+4 km/h. However, there is no validation covering all crash situations. In this case, I also compared it with hand calculation and event data recorder values to check whether the results agreed.

## Comparison by country

| Item | Korea | United Kingdom |
|---|---|---|
| Guidance | No public standard. Korean reliability studies [5] [7] | Primer for courts summarizes simulation limits, validation, and disclosure of default values [1] |
| Research | Studies comparing with actual measurement [5] [7], pedestrian multibody model study [6] | Citation of staged collision validation studies [1] |

### Which standard to follow

- **Guidance.** Korea has no public standard but has reliability studies [5] [7]. The U.K. primer for courts sets out the limits of simulation, validation, and disclosure of default values [1]. The risk the U.K. primer guards against is producing a desired result by changing default values or fitting inputs without that fact becoming visible. Follow the U.K. standard: record in the report the program name and version, the default values changed and why, and the results of a sensitivity analysis in which input values were varied.

## Common mistakes

| Mistake | Correct approach |
|---|---|
| Showing animation as if it were a reconstruction result | State whether it is simulation or a picture [1] |
| Using a single value as the conclusion because rest position matched | Present a range through sensitivity analysis [1] |
| Changing friction coefficient and coefficient of restitution unrealistically to obtain a fit | Change them only within a substantiated range and record the changes [1] |
| Not writing program version and changed default values | Write all of them in the report [1] |
| Writing only "validated program" | Write in what test and with what error [4] |
| Not comparing with hand calculation and EDR | Check against other methods (Chapters 10 and 5) |

## Checklist

- [ ] Defined the question and fitting criteria first
- [ ] Wrote value, range, and basis for each input value
- [ ] Wrote changed default values and reasons
- [ ] Obtained a result range through sensitivity analysis
- [ ] Compared with hand calculation, EDR, and video
- [ ] Wrote program name, version, and validation basis
- [ ] If presenting animation, stated its character

## Key points

- A simulation is a result calculated from physics using input values, and a match means that combination does not contradict the evidence.
- There is no universal validation method, and programs cannot be ranked. Show reliability through sensitivity analysis and comparison with other methods [1].
- In staged collision validation, pre-impact speed error was on the order of a few km/h [4]. In real crashes, measurement is rougher, so error can increase.
- Write changed default values, bases for input values, and the result range all in the report.

## Exercises

1. Fit one practical case in the practice lab "Collision simulator," then tabulate how much impact speed changes when only road surface friction coefficient is varied by ±0.05.
2. Solve the same case with the momentum calculation in the "Reconstruction calculator" and explain the difference from the simulator result.
3. You received a simulation report in which rest position matches but coefficient of restitution was entered as 0.6. What would you ask in a review opinion?
4. Write an explanatory statement to attach when presenting animation in court (character of the picture, basis data, limits).
5. Choose one published validation study and write at least three differences between test conditions and real crash conditions.

## References

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — Sections 5.1–5.4 (pp. 37–41).
- [2] Cliff, W. E., Montgomery, D. T. (1996). [Validation of PC-Crash — A Momentum-Based Accident Reconstruction Program](https://saemobilus.sae.org/content/960885). SAE Technical Paper 960885 — abstract.
- [3] Cliff, W. E., Moser, A. (2001). [Reconstruction of Twenty Staged Collisions with PC-Crash's Optimizer](https://saemobilus.sae.org/content/2001-01-0507). SAE Technical Paper 2001-01-0507 — abstract.
- [4] Bailey, M. N., Lawrence, J. M., Fowler, S. J., Williamson, P. B., Cliff, W. E., Nickel, J. S. (2000). [Data from Five Staged Car to Car Collisions and Comparison with Simulations](https://saemobilus.sae.org/content/2000-01-0849). SAE Technical Paper 2000-01-0849 — abstract.
- [5] 김종덕, 윤준규 (2012). [PC-Crash 프로그램을 이용한 교통사고 충돌해석에 관한 신뢰성 연구 [Reliability study on traffic crash collision analysis using the PC-Crash program]](https://koreascience.kr/article/JAKO201233356079808.page). 한국인터넷방송통신학회논문지 12(5), pp. 115–122. doi:10.7236/JIWIT.2012.12.5.115 — abstract.
- [6] 권선민, 장현봉 (2017). [보행자와 승용차의 충돌 위치에 따른 전도거리 패턴 분석 [Analysis of tumbling distance patterns by collision position between a pedestrian and a passenger car]](https://koreascience.or.kr/article/JAKO201711656578855.pdf). 한국ITS학회논문지 16(1), pp. 90–100.
- [7] Baek, S.-R. et al. (2014). [사고기록장치를 이용한 교통사고재현에 관한 신뢰성 연구 [Reliability study on traffic crash reconstruction using an event data recorder]](https://koreascience.kr/article/JAKO201433150758560.pdf). 한국인터넷방송통신학회논문지 14(5), pp. 179–187. doi:10.7236/JIIBC.2014.14.5.179 — abstract.
