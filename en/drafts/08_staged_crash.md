---
title: "Investigating Deliberate and Staged Crashes"
lang: en
status: 검토 중
source_file: source/drafts/08_staged_crash.md
source_commit: 0c2d955
draft: 외부 초안 1차(2026-12-19)
---

# Investigating Deliberate and Staged Crashes

Traffic crashes are dealt with on the premise that they occurred through negligence. Some crashes, however, were deliberate collisions, fabricated crashes that did not occur, or reports inflated beyond the actual injury or damage. The work of a traffic accident investigator (KNPA) is not to conduct a criminal investigation of this at the level of a criminal organization, but to confirm with evidence whether the reported crash physically occurred in that way. This chapter covers physical indicators that raise suspicion of deliberateness or staging, the measurements and calculations to confirm them, and the handling when they are confirmed. For video and EDR see Chapter 5, speed and distance calculation Chapter 10, human factors Chapter 13, and vehicle damage comparison Chapter 4. This is the Practitioner level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** criminal investigation of insurance-fraud organizations and accomplices, tracing insurance-payment accounts and communications, inquiries into insurer and Financial Supervisory Service data, suspect interrogation, and review of the appropriateness of hospitalization at medical institutions.

## Learning objectives

- State the differences among deliberate crashes, staged crashes, and exaggeration of injury or damage, and the disposition criteria for each.
- Measure, in dashcam video, avoidance behavior, acceleration, and time to collision, and use them as grounds for judging deliberateness.
- Compare lane-change distance and stopping distance and calculate whether the collision could have been avoided.
- Review, from damage and change in velocity (delta-V), whether the claimed crash and injury physically fit.
- Record the result of the determination and, if definite intent is confirmed, hand the case over to the competent function.

## Key concepts

- **Disposition criteria (Korea).** A case in which another person is injured or killed, or an object is damaged, with definite intent is not dealt with as a traffic crash but is handed over to the competent business function. If, however, the driver could have avoided it, it is dealt with as a traffic crash (Traffic Accident Investigation Rules, Article 21(1) and (2)) [1].
- **Insurance fraud.** An act of deceiving an insurer about the occurrence, cause, or content of an insured event and claiming insurance money (Special Act on Prevention of Insurance Fraud, Article 2(1)) [2].
- **Three types.** Insurance fraud is divided, according to whether there was prior planning, into hard insurance fraud, in which a false report is made or an excessive claim is filed under a prior plan, and soft insurance fraud, in which the duty of disclosure at enrollment is breached or injury or damage is inflated at the time of claim [9]. Korean criminal-investigation practice materials also divide it into the same two branches [3]. Put as the investigator's questions, they are ① did the driver collide deliberately (deliberate inducement), ② did that crash actually occur in that way (staging and manipulation), and ③ could that much injury or damage arise from that crash (exaggeration)?
- **Role of the investigator.** The investigator answers the three questions with physical evidence and records the grounds. Judgment of whether the offense of fraud is established and criminal investigation of accomplices are matters after handover.

## 1. Questions and evidence by type

| Type | Investigator's question | Main evidence | Related chapter |
|---|---|---|---|
| Deliberate inducement | After the danger arose, did the driver try to avoid it, or rather move toward it? | Position and speed at each time in both dashcams and CCTV, brake lamps and steering, EDR acceleration and braking records | Section 2, Chapters 5 and 10 |
| Staging and manipulation | Does that damage arise at the reported place, time, and in the reported manner? | Presence or absence of scene traces, damage pairing (matching contact damage) (height, shape, paint exchange), video times | Section 3, Chapters 2 and 4 |
| Exaggeration of injury or damage | Could that injury arise from a collision of that size? | Measurement of damage to both vehicles, calculation of collision speed and delta-V, occupant position and seat belt | Section 4, Chapters 4 and 10 |
| Substitution of driver or occupant | Who was riding where? | Occupant injury, airbag and seat-belt traces, seat position, video (Appendix 91, D3 and E10) | Chapter 4 |

## 2. Deliberate inducement — avoidance behavior and acceleration

In a deliberate collision, movement in which the driver does not avoid the danger after it arises, or rather accelerates, remains in video. A study analyzing dashcam video of insurance-fraud cases reported that a vehicle that collided deliberately did not avoid the danger for 2.692 seconds after the collision risk arose and accelerated at 0.105 g, colliding at a speed 14.163 km/h higher than an ordinary lane-changing vehicle [4]. That study considered that analyzing acceleration time, time from formation of the danger to collision, and the state of steering-wheel operation can be used to judge deliberateness [4].

### Video analysis procedure

1. **Secure originals.** The investigator secures originals of video from both vehicles and the surroundings and leaves hash values (Chapters 5 and 15).
2. **Time reference.** The investigator corrects frame times, and defines and records the point at which the danger arose (lighting of the other vehicle's turn signal, entry across the lane boundary line, etc.).
3. **Position and speed.** Using lane and road markings as references, the investigator measures position in each frame and obtains speed and acceleration (Chapters 5, 9, and 10).
4. **Avoidance behavior.** The investigator writes whether there was brake-lamp lighting, deceleration, or steering after formation of the danger, and the times.
5. **Avoidability.** From the speed and distance at the point of formation of the danger, the investigator calculates whether the driver could have stopped or avoided it (below).
6. **Comparison.** If movement of other vehicles at the same place and in the same situation is in the video, the investigator compares it.

![Speed change after the hazard arises — avoidance versus no braking and acceleration (concept diagram)](../../fig50_staged_speed.svg)

### Avoidability calculation

When, at the moment the other vehicle changed course, the distance between the two vehicles is d, the speed of the following vehicle is v (m/s), perception-reaction time is t, and deceleration is a, the distance needed to stop is s = v·t + v² ÷ (2a) (Chapters 10 and 13). Because the other vehicle keeps moving, in practice the relative motion of the two vehicles is calculated at each time, but the first judgment is made with this equation.

**Worked example.** Following vehicle 60 km/h (16.7 m/s), distance at the moment of lane change 30 m. If perception-reaction is 1.0–1.5 seconds and deceleration is 6.9 m/s² (friction coefficient 0.7),

- reaction distance: 16.7–25.0 m
- braking distance: 16.7² ÷ (2 × 6.9) ≈ 20.2 m
- stopping distance: about 36.9–45.3 m

The stopping distance is longer than the distance of 30 m, so it is a condition in which it is difficult for the following vehicle to avoid the collision by stopping alone. If, under the same conditions, there is no braking at all in the video and acceleration appears, recording that fact becomes grounds for judgment. Conversely, if the distance had been 50 m, the reason for colliding despite being able to stop must be explained separately.

- This calculation is given as a range for each condition. For the range of perception-reaction time see Chapter 13, and for the friction coefficient Chapter 10.

## 3. Staging and manipulation — did that crash occur in that way?

The scene and the vehicles tell whether the reported crash actually occurred in the reported manner.

| Check | If it fits | If it does not fit |
|---|---|---|
| Traces at the reported place | Debris, paint, tire marks, and fluid are at the reported position | There are no traces at all at the reported place |
| Damage pairing (matching contact damage) | The height, shape, and direction of damage to the two vehicles mesh, and paint has transferred to each other | The heights do not fit, or the direction of damage differs from the reported direction of collision |
| Whether the damage is fresh | There is no rust or dust on the damaged surface and fragments remain | The damaged surface is old, or other damage overlaps |
| Times | Video, report, and dispatch times fit | The video time does not fit the content of the report |
| Occupants | Occupant injury and seat-belt traces fit the seats | The stated seats and traces inside the vehicle differ |

- For damage pairing and paint collection see Chapter 4, and for recording scene traces Chapter 2.

## 4. Exaggeration of injury or damage — size of collision and injury

Whether a person is injured in the same collision depends, rather than on collision speed, on the change in velocity (delta-V) and acceleration experienced by the vehicle occupied (Chapter 10). A Korean study that simulated 100 low-speed rear-end situations with a multibody human model (MADYMO) reported that between vehicles of the same weight, injury can arise at a rear-end speed of 15 km/h or more, and, without regard to weight difference, the possibility of injury is estimated at about 36% at 15 km/h and about 84% at 20 km/h [5].

| Stage | Work to do |
|---|---|
| Damage measurement | Measure the position, depth, and extent of damage to both vehicles and leave photographs (Chapter 4) |
| Collision speed | Obtain a collision-speed range from video, EDR, and damage (Chapters 5 and 10) |
| Delta-V | Calculate the delta-V range of the struck vehicle from the masses of the two vehicles (including occupants and load) (Chapter 10) |
| Occupant state | Occupant position, head-restraint position, seat belt, posture (statements and video) |
| Comparison | Compare the calculated range with research results, and write the result as a range and limits |

- Judgment of whether there is injury is a medical judgment. The investigator reports the size of the collision as a range of physical quantities and makes it material for medical judgment. Because research results are simulations under specific conditions, they are not used as a criterion for asserting injury in one case.
- The Supreme Court held that even if a minor injury was sustained in an insured event, if the injury is exaggerated, the person is hospitalized for a long period, and excessive insurance money is received, the offense of fraud is established for the whole insurance money. In that case, however, the court considered that the causal relationship between the fact that the cause of injury was not a traffic crash and the insurer's mistake had not been sufficiently examined, and reversed the lower-court judgment [6]. The relationship between injury and crash must be shown with physical evidence.

## 5. Judgment and handling

| Result of determination | Handling |
|---|---|
| Definite intent is confirmed by physical evidence | Do not deal with it as a traffic crash; hand it over to the competent function (Traffic Accident Investigation Rules, Article 21(1)2) [1]. Hand over the material grounding the determination together with it |
| Intent is suspected but cannot be established | Investigate it as a traffic crash, but leave the grounds for suspicion (video analysis, calculations, damage comparison) in the record |
| Even if there was deliberate inducement, the other driver could have avoided it | Deal with the other driver's crash as a traffic crash (same Article, paragraph (2)) [1] |
| Staging or exaggeration is confirmed | Hand it over to the competent function together with the material grounding the determination |

- Even in a case that received a final judgment as a negligent traffic crash, because the basic facts are not the same as the offense of fraud of deliberately causing the same crash and claiming insurance money, the effect of the final judgment does not extend to it [7]. Even if it was first dealt with as a negligent crash, video and calculation records left behind can become evidence later revealing intent.

## Case law and cases

| Decision | Issue | Implication for investigation |
|---|---|---|
| Supreme Court Decision 2010Do17512 (Feb. 24, 2011) [6] | Exaggerated claim and fraud for the whole insurance money; causal relationship between crash and injury | If a minor injury is exaggerated and excessive insurance money is received, fraud is established for the whole. Examination of whether the injury arose from a traffic crash was insufficient, however, so the lower-court judgment was reversed (reversed and remanded) |
| Supreme Court Decision 2009Do14263 (Feb. 25, 2010) [7] | Final judgment for negligence under the Act on Special Cases Concerning the Settlement of Traffic Accidents and fraud for a deliberate crash | Because the basic facts differ, res judicata does not extend to it (appeal dismissed). Leave records even of cases dealt with as negligence |
| Suwon District Court, Pyeongtaek Branch Decision 2022Godan874 (Aug. 24, 2022) [8] | Deliberate crash against a lane-changing vehicle | Imprisonment for 6 months. A type of deliberate collision against a lane-changing vehicle |

- For case law by crash type, see cards E9 and E10 in Appendix 91.

## Practice lab links

- With the Reconstruction calculator, recalculate the stopping distance in the worked example in Section 2 over ranges of perception-reaction time and friction coefficient, and make a table of avoidability at distances of 20, 30, 40, and 50 m.
- In a lane-change rear-end case from the Case generator, define the point of formation of danger and organize the six stages of the video analysis procedure into a recording form.

## Common mistakes

| Mistake | Correction |
|---|---|
| Looking only at one side's dashcam | Secure video from both sides and the surroundings, all in original form |
| Measuring time without defining the point of formation of danger | First set the reference event (turn signal, entry across the lane boundary) |
| Stating the possibility of injury from collision speed alone | Calculate delta-V from the masses of the two vehicles and write it as a range [5] |
| Using a numerical value from research results as the injury criterion for one case | Write the difference between the research conditions and the case conditions and leave it to medical judgment |
| Delaying traffic-crash handling on suspicion alone | If it is not established, investigate it as a traffic crash and leave the grounds for suspicion [1] |
| Not preserving video after dealing with it as a negligent crash | Preserve the records, because intent may later be revealed [7] |
| The investigator directly tracing insurance history and accomplice relationships | Hand it over to the competent function together with the grounds for determination |

## Courtroom Q&A

> **Defense counsel:** The defendant says the other vehicle suddenly cut in and could not be avoided.
> **Investigator:** I took the time when the other vehicle's turn signal lit as the point of formation of danger. At that time, the distance between the two vehicles was ○–○ m by video analysis, and the speed of the defendant's vehicle was ○–○ km/h. Under these conditions, the distance needed to stop is calculated as ○–○ m, shorter than the distance. In the video, the brake lamps of the defendant's vehicle did not light for ○ seconds after that, and its speed rose by ○ km/h. The measurement and calculation process is at page ○ of the report.

> **Defense counsel:** What are the grounds that a person could not be injured in a collision of this degree?
> **Investigator:** Judgment of whether the person was injured is a medical judgment, so I did not assert it. What I reported is that the change in velocity of the struck vehicle, calculated from the damage and masses of the two vehicles, is ○–○ km/h, and how the conditions of the low-speed rear-end research differ from the conditions of this case.

## Checklist

- [ ] Secured originals and hash values of video from both vehicles and the surroundings
- [ ] Defined the point of formation of danger and measured position and speed at each time
- [ ] Recorded the presence or absence and times of avoidance behavior (braking, steering)
- [ ] Calculated avoidability as a range
- [ ] Recorded traces at the reported place and damage pairing
- [ ] Calculated a delta-V range from damage measurements and masses
- [ ] Decided, according to the result of determination, on traffic-crash handling or handover and left the grounds

## Key points

- A crash with definite intent is not a traffic crash and is handed over to the competent function. Even if there was deliberate inducement, if the other party could have avoided it, that crash is a traffic crash [1].
- The investigator's questions are three. Did the driver collide deliberately, did it occur in that way, and could that much injury or damage arise?
- A deliberate collision remains in video as acceleration without avoidance after formation of the danger [4]. Avoidability is shown by stopping-distance calculation.
- The possibility of injury is considered from delta-V and acceleration, not collision speed; the result is written as a range and used as material for medical judgment [5].
- Even if first dealt with as negligence, records become evidence for a later judgment of intent [7].

## Exercises

1. Recalculate the worked example in Section 2 with following-vehicle speeds of 40 km/h and 80 km/h, and organize in a table at what distance in meters or more at the moment of lane change stopping is possible.
2. In dashcam video, from when the other vehicle's turn signal lit to collision was 2.5 seconds, and during that time the speed of the driver's own vehicle rose from 50 km/h to 58 km/h. Obtain the average acceleration in units of g, and write the limits of using this value as grounds for judgment.
3. In a parking lot, a reversing vehicle struck a stopped vehicle "lightly," and three occupants of the stopped vehicle were hospitalized. According to the table in Section 4, write the items to investigate and the material needed.
4. There was no debris at all at the reported place, and the damage heights of the two vehicles differed by 15 cm. Write what each of these two facts could mean and whether there are other explanations.
5. Divide and write what to write respectively in the on-site investigation report (*silhwang josaseo*) and the analysis report for a case in which intent is suspected but cannot be established (see Chapter 15).

## References

- [1] 경찰청 (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정)](https://www.law.go.kr/행정규칙/교통사고조사규칙) [Korean National Police Agency (2026). Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026)]. Korean Law Information Center — Article 21.
- [2] 보험사기방지 특별법(법률 제21066호, 2025. 10. 1. 시행) 제2조 제1호 [Special Act on Prevention of Insurance Fraud (Act No. 21066, in force Oct. 1, 2025), Article 2(1)]. [Korean Law Information Center](https://www.law.go.kr/법령/보험사기방지특별법).
- [3] 서울지방경찰청 (2015). 교통범죄수사매뉴얼(내부 자료) [Seoul Metropolitan Police Agency (2015). Traffic Crime Criminal Investigation Manual (internal material)]. 서울지방경찰청 [Seoul Metropolitan Police Agency] — 「보험사기 여부의 판단」(127쪽 이하) ["Judging whether insurance fraud occurred" (p. 127 et seq.)].
- [4] 류종익 (2021). [블랙박스 영상에서 고의충돌 차량 운전자의 차량 제어 특성 고찰](https://scholar.kyobobook.co.kr/article/detail/4010028381447) [A study of vehicle-control characteristics of drivers of deliberately colliding vehicles in dashcam video]. 안전문화연구 11, 65–74쪽. doi:10.52902/kjsc.2021.11.65 — abstract.
- [5] 김명주, 윤일수 (2019). [저속 추돌사고에서 목 상해 조건에 대한 연구](https://koreascience.kr/article/JAKO201914456457859.page) [A study of neck-injury conditions in low-speed rear-end crashes]. 한국ITS학회논문지 18(2), 58–76쪽. doi:10.12815/kits.2019.18.2.58 — abstract.
- [6] 대법원 2011. 2. 24. 선고 2010도17512 판결 [Supreme Court Decision 2010Do17512 (Feb. 24, 2011)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2010도17512)).
- [7] 대법원 2010. 2. 25. 선고 2009도14263 판결 [Supreme Court Decision 2009Do14263 (Feb. 25, 2010)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2009도14263)).
- [8] 수원지방법원 평택지원 2022. 8. 24. 선고 2022고단874 판결 [Suwon District Court, Pyeongtaek Branch Decision 2022Godan874 (Aug. 24, 2022)]. [CaseNote judgment text](https://casenote.kr/수원지방법원평택지원/2022고단874).
- [9] 이규성 (2019). [보험사기 유형에 따른 방지 대책](https://www.kiri.or.kr/report/downloadFile.do?docId=285) [Prevention measures by type of insurance fraud]. 보험연구원 글로벌 이슈(2019. 11. 11.), 12쪽 [Korea Insurance Research Institute, Global Issue (Nov. 11, 2019), p. 12].
