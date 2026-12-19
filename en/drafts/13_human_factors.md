---
title: "Human Factors — Perception, Reaction, and Visibility"
lang: en
status: 검토 중
source_file: source/drafts/13_human_factors.md
source_commit: 0c2d955
draft: 외부 초안 1차(2026-12-19)
---

# Human Factors — Perception, Reaction, and Visibility

Crash reconstruction establishes physically how a vehicle moved (Chapter 10). But the question "could it have been avoided?" involves a person. The investigator must examine when the driver could see the hazard, how long after seeing it the driver reacted, and how far the vehicle traveled in between. This chapter covers how to investigate perception-reaction time, visibility and conspicuity, and driver state, and how to calculate avoidability. Perception and reaction belong not to physics but to psychology, so there are only general principles, not laws [1]. The core of this chapter is therefore not a single value, but writing the basis and range of values. This is the Advanced level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** interrogation techniques for assessing the credibility of driver statements, medical diagnosis of disease and drugs (the domain of medical examination), and alcohol measurement procedures.

## Learning objectives

- Explain the stages of perception-reaction time and differences among values used in Korean road design standards, foreign primers, and court decisions.
- State the human-factors items among scene confirmation points and at-fault party investigation items prescribed by the Investigation Rules.
- Determine the point at which perception was possible and calculate avoidability as a range using reaction distance and braking distance.
- Calculate "could it have been avoided if the speed limit had been obeyed?" and explain the relationship between speeding and the crash.
- Record visual obstructions, nighttime lighting, glare, distraction, and driver state.

## Key concepts

- **Perception-reaction time (PRT).** The time from when the driver sees an object or situation until the driver first shows a reaction. It is divided into four stages: perception, identification, judgment, and reaction [2]. The United Kingdom primer for courts also explains it as the sum of four stages: (1) detection, (2) perception, (3) recognition and (4) physical response [1].
- **Point at which perception was possible and actual perception point.** The point at which perception was possible is the point at which the driver became able to see the hazard; the actual perception point is the point at which the driver actually noticed it. Investigation determines the former from evidence (video and visibility reconstruction) and compares the latter with statements and marks (start of braking).
- **Avoidability.** Whether, by reacting and braking at the point at which perception was possible, the driver could have stopped before the collision or avoided the collision. Courts use this as the factual basis for judging professional negligence and causation [6] [7] [8].
- **Source of values.** Reaction time varies severalfold depending on measurement conditions (whether the stimulus was expected, whether it was in a laboratory, whether it was on a real road) [1] [2]. Write the source and conditions of the value used together with it.

## 1. What Korean regulations require

| Provision | Content | Human factors investigation |
|---|---|---|
| Determination of point of impact (Article 11(2)) | The point at which the at-fault party could discover the victim, the point at which the victim was actually discovered, the point at which hazard prevention measures were taken, the point at which danger was felt, the point at which emergency measures were taken, and their positional relationships [5] | Basis for marking the point at which perception was possible, the actual perception point, and the reaction point on the diagram |
| Investigation of the at-fault party (Article 18(1)) | Psychological state at the time of the crash (subparagraph 6), physical state such as disease, fatigue, drowsiness, alcohol, and drugs (subparagraph 7), immediately preceding circumstances such as chatting, smoking, mobile phone use, and watching video (subparagraph 9), time and position of discovering the victim and judgment, and distance when the hazard was recognized (subparagraph 11), and if the crash was not recognized, whether it could have been recognized if attention had been paid (subparagraph 13) [5] | Items for taking statements. Statements are checked against video, EDR, and marks |

- The discovery point and distance obtained from statements are confirmed with video frames, the EDR braking start time, and the start point of braking marks (Chapters 5, 9, and 10).

## 2. Perception-reaction time — which value to use

| Source | Value | Conditions and character |
|---|---|---|
| Korean road design standards [2] | 2.5 seconds (stopping sight distance), signalized intersection 1.0 second, unsignalized intersection 2.0 seconds | Design values following United States AASHTO standards. Introduced as the 95th percentile value from 1950s experiments. Values set generously to cover most drivers |
| United Kingdom primer for courts [1] | "between 0.5 and 3.5 seconds or more" for an alert driver confronted with a hazard on the road in good daylight | The shortest laboratory reaction to an expected single visual stimulus is 180 ms, and an unexpected hazard can take up to ten times as long. There is no table of reliable representative values |
| Example Korean appellate court decision [8] | "General hazard perception-reaction time (0.7–1.0 seconds)" | Value used by the court in judging avoidability. The source is not stated in the decision |
| Older driver study [3] | 17,693 cases aged 65 and over: median 1.323 seconds at ages 65–66 → 1.710 seconds at age 85 and over; 85th percentile 2.509 seconds → 3.604 seconds. It increases with age and increases greatly at age 85 and over | Data from the Korea Road Traffic Authority (KoROAD) older driver cognitive function test (simulator), so mechanical delay is almost excluded. The authors say the 2.5-second standard should be raised to reflect aging |
| Distraction study [4] | Braking reaction to a sudden situation while texting or searching navigation was significantly slower than when only driving | Driving simulator, 19 university students. Distance to the vehicle ahead also changed |

- **Design values and investigation values have different purposes.** The 2.5 seconds in road design is a value set generously to cover most drivers [2]. Using this value as is in crash investigation tilts toward "no one could have avoided it," and using a short value such as 0.7 seconds tilts the other way. Insert a range and show how the conclusion changes.
- **The starting point changes the result.** Whether to measure from when the hazard became discoverable or from when the driver is first expected to see it is an open question [1]. Write from what point it was measured and the basis for that.
- **An experimental value is not that driver's value.** Reaction time in an experiment or study is the value for participants under those conditions. When transferring it to the crash driver, write the difference in conditions (Chapter 14).

## 3. Avoidability calculation

### Procedure

1. **Determine the point at which perception was possible.** Determine it from the first frame in video (dashcam and CCTV) in which the hazard (pedestrian or vehicle) appears, or by reconstructing visibility at the same time and lighting (Chapter 14). Measure the position and height of visual obstructions (Chapters 2 and 3).
2. **Determine speed at that point.** A range obtained from video, EDR, and marks (Chapters 5 and 10).
3. **Calculate stopping distance.** Stopping distance = reaction distance (v × t) + braking distance (v² ÷ 2μg). Insert reaction time t as the range in Section 2 and friction coefficient as the test value for the same road surface (Chapter 10).
4. **Compare.** Compare the distance from the point at which perception was possible to the point of impact with stopping distance. If stopping distance is shorter, the driver could have stopped; if it is longer, impact speed remains by that difference.
5. **Recalculate at the speed limit.** If there was speeding, repeat the same calculation at the speed limit. If it could not have been avoided even at the speed limit, causation between speeding and the crash is disputed [7].
6. **Write as a range.** Show the boundary at which the conclusion changes across ranges of reaction time, speed, and friction coefficient.

![Avoidability — comparing the distance from the point of possible perception to the point of impact with the stopping distance](../../fig49_avoidability.svg)

### Author's calculation (assumed values) — stopping distance table (friction coefficient 0.70)

| Speed | Reaction 0.7 seconds | Reaction 1.0 second | Reaction 1.5 seconds | Reaction 2.5 seconds |
|---|---|---|---|---|
| 30 km/h | 5.8 + 5.1 = 10.9 m | 8.3 + 5.1 = 13.4 m | 12.5 + 5.1 = 17.6 m | 20.8 + 5.1 = 25.9 m |
| 40 km/h | 7.8 + 9.0 = 16.8 m | 11.1 + 9.0 = 20.1 m | 16.7 + 9.0 = 25.7 m | 27.8 + 9.0 = 36.8 m |

- The first number in the table is reaction distance and the second is braking distance. At the same speed, changing only the reaction time assumption changes stopping distance by more than twofold.
- Korean design data also calculate reaction distance at 60 km/h with a reaction time of 2.5 seconds as 41.7 m [2]. It is the same equation.

### Avoidability calculation seen in court decisions

- In a case in which a taxi sped through a late-night tollgate Hi-Pass section with a speed limit of 30 km/h and collided with a motorcycle that entered across a safety zone, Korea Road Traffic Authority (KoROAD) analysis estimated the distance to the motorcycle at the collision hazard perception point as about 12–13 m and braking distance when traveling at 30 km/h as 10.2–14.1 m. The National Forensic Service (NFS) examination response commissioned by the court of first instance estimated that distance as about 9.3 m and braking distance when traveling at 30 km/h as 11.1 m [7]. The Supreme Court held that unless there were circumstances showing the collision could have been avoided if the speed limit had been obeyed, adequate causation between speeding and the crash could not be recognized, reversed the appellate court and court of first instance, and dismissed the public prosecution [7].
- In a motorcycle case striking a pedestrian jaywalking at night on a three-lane two-way road, the appellate court found that the distance from the start of the straight section to the collision was only about 16.93 m and, considering general perception-reaction time and braking distance, it was difficult to conclude that it could have been avoided even if the speed limit had been obeyed, and acquitted the defendant [8]. Putting 50 km/h, reaction 0.7–1.0 seconds, and friction coefficient 0.70 into this chapter's equation gives a stopping distance of about 23.8–27.9 m, longer than 16.93 m (author's calculation).
- In both cases, the conclusion hinges on "the distance to the point at which perception was possible." Determining that distance on a substantiated basis from video and scene measurement is the investigator's task.

## 4. Visibility and conspicuity

- **Visual obstructions.** Measure the position and height of parked and stopped vehicles, pillars, signs, and street trees. Courts also cite as facts when judging duty of care a road situation in which a parked vehicle near an unsignalized crosswalk made a pedestrian hard to see [6].
- **Driver's seat viewpoint reconstruction.** Sit in the driver's seat of the crash vehicle (same vehicle type), place a person or dummy at the crash position, and measure the point at which the person begins to become visible. For large vehicles, the area immediately in front of the body and below to the right are blind spots (Chapter 3).
- **Nighttime lighting.** At the same point in the crash time period, measure illuminance and record streetlight operation and position, headlamp state (Chapter 4), and pedestrian clothing color (Chapter 3). There is also a case in which glare from an oncoming vehicle's headlamps was disputed [8]. For a visibility experiment with matched conditions, follow Chapter 14.
- **Road situation.** There is a decision recognizing a duty to reduce speed further and look carefully in places where a person is likely to be lying down, such as a narrow alley or slope late at night [9]. There is also a decision that a following vehicle whose visibility is blocked by the vehicle ahead has a duty to keep a sufficient distance and look carefully [10]. This is why time, lighting, road width and slope, and distance to the vehicle ahead must be recorded.

## 5. Distraction and driver state

- **Mobile phones and video devices.** The Investigation Rules require investigation of mobile phone use and video watching immediately before the crash [5]. In a simulator study, texting and navigation searching delayed braking reaction to a sudden situation [4]. Use is confirmed with objective data such as in-vehicle video and call and data records, but the record inquiry procedure belongs to criminal investigation.
- **Fatigue, drowsiness, alcohol, drugs, and disease.** These are at-fault party investigation items in the Investigation Rules [5]. Investigation goes as far as recording driving behavior before and after the crash (lane keeping, speed change, whether braking occurred) from video and EDR. Medical examination judges the effects of disease or drugs.
- **Age.** Korean research shows that reaction time increases in older drivers [3]. Because this is a group tendency, not an individual value, write it for the crash driver as a range together with conditions.

## Case law and cases

| Decision | Issue | Summary from an investigation perspective |
|---|---|---|
| Supreme Court Decision 2022Do1401 (June 16, 2022) [6] | Pedestrian near an unsignalized crosswalk, principle of trust | In a situation with a shopping district, many pedestrians, and a narrow road, the principle of trust can be excluded, and if failure to exercise care sufficient to avoid the result was the direct cause, causation is recognized (acquittal below reversed and remanded) |
| Supreme Court Decision 2025Do1049 (June 12, 2025) [7] | Causation between speeding and the crash | Two examinations of perception point distance and braking distance (Korea Road Traffic Authority (KoROAD) and National Forensic Service (NFS)). If it could not have been avoided even at the speed limit, adequate causation between speeding and the crash is denied (reversed and rendered, public prosecution dismissed) |
| Suwon District Court Decision 2018No7638 (Oct. 10, 2019) [8] | Nighttime jaywalking, avoidability | Straight section about 16.93 m, perception-reaction 0.7–1.0 seconds and braking distance → avoidability cannot be concluded (judgment below reversed, acquittal) |
| Supreme Court Decision 2010Do17506 (May 26, 2011) [9] | Running over a person lying on a sloped alley late at night | Duty to reduce speed further and look carefully in view of time and road situation (acquittal below reversed and remanded) |
| Supreme Court Decision 2001Do5005 (Dec. 11, 2001) [10] | Successively running over a person lying down following a preceding vehicle | Following vehicle's duty to keep a safe distance and look ahead when visibility is blocked by the vehicle ahead; causation recognized (appeal dismissed) |

## Using the practice lab

- With "Video speed analysis," find the time and distance between the frame in which the hazard first appears and the collision frame.
- Put a reaction time range (for example, 0.7–2.5 seconds) into the time–distance calculation in the "Reconstruction calculator" and find the boundary at which the conclusion changes.
- With the pedestrian crossing case (PED) in the "Case generator," carry out the Section 3 procedure from start to finish.

## Courtroom Q&A

**Q.** The witness put in reaction times from 0.7 seconds to 2.5 seconds. What was the defendant's actual reaction time?
**A.** There is no data directly measuring the defendant's reaction time. The 0.7–1.0 seconds is a range cited by courts as a general value, and 2.5 seconds is the Korean road design standard. Whichever value in the range was inserted, stopping distance came out longer than the distance at which perception was possible, so I stated that the conclusion does not change with the reaction time assumption.

**Q.** How did you determine the point at which perception was possible?
**A.** I found the frame in which the pedestrian first appears on screen in the victim vehicle's dashcam video and converted the vehicle position in that frame using distances to fixed objects at the scene (utility pole and stop line). I checked again by sitting in the driver's seat of the same vehicle type at the same time and in the same lighting, and the difference between the two values was ○ m.

**Q.** Could it have been avoided if the speed limit had been obeyed?
**A.** Calculating at the speed limit from the same point at which perception was possible gives a stopping distance of ○–○ m. The distance from the point at which perception was possible to the point of impact is ○ m, so the calculation is that the vehicle could not have stopped even at the speed limit. However, this calculation depends greatly on the position of the point at which perception was possible, so I wrote the basis for that position in an appendix.

## Comparison by country

| Item | Korea | United Kingdom | United States |
|---|---|---|---|
| Reaction time standard | Road design 2.5 seconds (signalized intersection 1.0 second, unsignalized intersection 2.0 seconds) [2], court decision example 0.7–1.0 seconds [8] | No table of representative values, range of 0.5–3.5 seconds cited [1] | Road design AASHTO 2.5 seconds [2] |
| Legal judgment | Avoidability and causation judged from examination results [7] [8] | Expert states range and basis [1] | By institution and court |

### Which standard to follow

- **Reaction time.** Korean road design uses 2.5 seconds (1.0 second at signalized intersections, 2.0 seconds at unsignalized intersections) [2], and there are decisions that used 0.7–1.0 second [8]. The U.K. primer gives no table of representative values and cites a range of 0.5 to 3.5 seconds or more [1]. Design values are set generously to cover most drivers, so using one unchanged as the reaction time of the driver in a particular case risks misjudging avoidability. The U.K. approach of using a range rather than a single value is better. Use the design value and the values in decisions as end points of the range or as comparison values, and record which value was chosen for this case and why, with the grounds.
- **Legal judgment.** Korean courts judge avoidability and causation on the basis of expert results [7] [8]. The U.K. primer asks experts to state a range and its grounds [1]. The two standards do not conflict: expert results given as a range with grounds become material on which the court can judge.

## Common mistakes

| Mistake | Correct approach |
|---|---|
| Concluding that the road design value of 2.5 seconds is the crash driver's reaction time | State the character of the design value and calculate as a range [2] |
| Saying "could have been avoided / could not have been avoided" with one reaction time | Calculate as a range and show the boundary at which the conclusion changes [1] |
| Determining the point at which perception was possible from statements alone | Determine it from video, visibility reconstruction, and marks and compare with statements |
| Writing that if there was speeding, it was immediately the cause of the crash | Recalculate at the speed limit and show causation [7] |
| Using experiment participants' mean reaction time as the defendant's value | Write the difference in conditions and use a range (Chapter 14) |
| Not recording lighting in a nighttime crash | Record illuminance, streetlights, and headlamps in the crash time period (Chapter 3) |

## Checklist

- [ ] Determined the point at which perception was possible from video and visibility reconstruction and wrote the basis
- [ ] Wrote reaction time value and source and starting point
- [ ] Calculated stopping distance across ranges of reaction time, speed, and friction coefficient
- [ ] If there was speeding, recalculated at the speed limit
- [ ] Recorded position and height of visual obstructions, lighting, and glare factors
- [ ] Compared statements on Investigation Rules Article 18(1)7 (physical condition) and 9 (mobile phone use, etc.) items such as mobile phone use, fatigue, and alcohol with objective data
- [ ] Wrote that parts requiring medical judgment were referred for examination

## Key points

- There is no single correct value for perception-reaction time. The Korean design value of 2.5 seconds [2], the United Kingdom primer's 0.5–3.5 seconds [1], and the court decision example of 0.7–1.0 seconds [8] differ in purpose and conditions.
- Avoidability is a comparison of "the distance to the point at which perception was possible" and "stopping distance," and the conclusion depends on the basis for the point at which perception was possible.
- Even if there was speeding, if it could not have been avoided at the speed limit, causation can be denied [7]. Present the speed-limit calculation together with it.
- Record visibility, lighting, and driver state from the scene and objective data, and leave medical judgment to examination.

## Exercises

1. A vehicle at 40 km/h traveled 18.0 m from the point at which perception was possible to the point of impact. Find stopping distance for reaction times of 0.7, 1.0, 1.5, and 2.5 seconds and friction coefficient 0.65–0.75, and find the reaction time at which the conclusion changes.
2. In the same case, actual speed was 55 km/h and the speed limit was 40 km/h. Calculate at both speeds and explain the relationship between speeding and the crash.
3. Explain, from the character of a design value, why the road design value of 2.5 seconds must not be used as is in a crash report.
4. Write a visibility reconstruction plan for a nighttime pedestrian crash (same time and lighting, vehicle type, dummy, measurement points, number of repetitions, safety measures).
5. In 2025Do1049 in the Case law and cases table, the two examination institutions' estimated distances differed. Infer step by step in the investigation where that difference may have come from, and write the parts an investigator can reduce.

## References

- [1] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — Section 6 (perception and reaction).
- [2] 장명순, 이성관, 김진수, 홍성민, 이강진 (2011). [운전자 인지반응시간의 시대적 진화 연구 [Study on the historical evolution of driver perception-reaction time]](https://koreascience.or.kr/article/JAKO201113663900912.pdf). 교통 기술과 정책 8(6) — p. 55 (definition and design standards), p. 57, Table 2 (stopping sight distance by design speed).
- [3] 이대희, 박진수 (2019). [고령운전자 인지반응시간에 대한 연구 [Study on older driver perception-reaction time]](https://koreascience.or.kr/article/JAKO201917659636783.page). 한국안전학회지 34(1), pp. 70–75. doi:10.14346/JKOSOS.2019.34.1.70 — pp. 72–73 (Table 4).
- [4] 이수정 et al. (2011). [Effects of Secondary Tasks on Vehicle Speed and Distance during Driving and Brake Response Time during Unexpected Situation](https://www.koreascience.or.kr/article/JAKO201119950686951.pdf). 대한인간공학회지 30(3), pp. 403–408. doi:10.5143/JESK.2011.30.3.403
- [5] 경찰청 (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정) [Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026)]](https://www.law.go.kr/행정규칙/교통사고조사규칙). 국가법령정보센터 [Korean Law Information Center] — Article 11(2), Article 18(1).
- [6] 대법원 2022. 6. 16. 선고 2022도1401 판결 [Supreme Court Decision 2022Do1401 (June 16, 2022)]. [국가법령정보센터 [Korean Law Information Center]](https://www.law.go.kr/판례/(2022도1401)).
- [7] 대법원 2025. 6. 12. 선고 2025도1049 판결 [Supreme Court Decision 2025Do1049 (June 12, 2025)]. [국가법령정보센터 [Korean Law Information Center]](https://www.law.go.kr/판례/(2025도1049)).
- [8] 수원지방법원 2019. 10. 10. 선고 2018노7638 판결 [Suwon District Court Decision 2018No7638 (Oct. 10, 2019)]. [케이스노트 수록 판결서 [Decision text in CaseNote]](https://casenote.kr/수원지방법원/2018노7638).
- [9] 대법원 2011. 5. 26. 선고 2010도17506 판결 [Supreme Court Decision 2010Do17506 (May 26, 2011)]. [국가법령정보센터 [Korean Law Information Center]](https://www.law.go.kr/판례/(2010도17506)).
- [10] 대법원 2001. 12. 11. 선고 2001도5005 판결 [Supreme Court Decision 2001Do5005 (Dec. 11, 2001)]. [국가법령정보센터 [Korean Law Information Center]](https://www.law.go.kr/판례/(2001도5005)).
