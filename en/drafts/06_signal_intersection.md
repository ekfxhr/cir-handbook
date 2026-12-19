---
title: "Signalized-intersection crashes — signal phase analysis and judging signal violations"
lang: en
status: 검토 중
source_file: source/drafts/06_signal_intersection.md
source_commit: e6fc68d
draft: 외부 초안 1차(2026-12-19)
---

# Signalized-intersection crashes — signal phase analysis and judging signal violations

In a crash at a signalized intersection, the parties almost always say, "My side was green." The investigator judges not from statements but by matching how the signal changed, in what order and for how long (the signal phases), against when each vehicle crossed the stop line. This chapter covers the legal meaning of signals, how to establish entry times from signal operation data and video, how to calculate whether the driver could have stopped on a yellow signal, and the facts needed to judge whether a signal violation was the direct cause of the crash. For video time correction and speed analysis, see Chapters 5 and 9; for speed and distance calculations, Chapter 10; for perception-reaction time, Chapter 13. This is the intermediate level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** signal phase design and signal timing optimization, and the operation of unmanned traffic enforcement equipment.

## Learning objectives

- State the legal meaning of green, yellow, and red signals and flashing signals, right turns, and unprotected left turns.
- Establish the signal state at the time of the crash and each vehicle's stop-line crossing time from signal operation data and video.
- Calculate whether the driver could have stopped before the stop line when the signal changed to yellow.
- Organize the facts needed to judge whether a signal violation was the direct cause of the crash.

## Key concepts

- **Signal violations and the disposition criteria.** Where a person is injured by violating a traffic signal or a signal given by a police officer or other person directing traffic, or the instructions of a no-entry or stop safety sign, prosecution may be brought even if the victim does not want punishment or the driver is insured (Act on Special Cases Concerning the Settlement of Traffic Accidents, Article 3(2), proviso subparagraph 1) [1]. Here, "driving in violation of a signal given by a traffic signal device" means a case in which the signal violation was the direct cause of the crash [2].
- **Meaning of signals.** The types of signals displayed by a traffic signal device and their meanings are prescribed by Appendix 2 of the Enforcement Rule of the Road Traffic Act [3].
- **Phase and cycle.** A phase is a signal stage that gives the right of way to one group of traffic flows, and a cycle is the time for all phases to come around once. In each phase, yellow follows green, and where it is operated, an all-red interval follows.
- **Dilemma zone.** The zone in which, at the moment the signal changes to yellow, the vehicle can neither stop before the stop line at a set deceleration nor clear the intersection before the yellow ends [4].

## 1. Meaning of signals and case law

| Signal | Meaning (summary of Appendix 2) [3] | What to look for in the investigation |
|---|---|---|
| Green signal | Straight ahead and right turn permitted. Left turn permitted where an unprotected-left-turn sign or marking is present | Whether an unprotected-left-turn sign or marking is present (photograph) |
| Yellow signal | Stop immediately before the stop line or crosswalk if there is one, otherwise immediately before the intersection. If the vehicle has already entered the intersection even in part, proceed promptly out of the intersection. Right turn permitted, but must not obstruct a crossing pedestrian | Time the yellow began and the vehicle's position at that time |
| Red signal | Stop immediately before the stop line, crosswalk, or intersection. To turn right, stop immediately before it, then turn right without obstructing other traffic proceeding in accordance with the signal. If a three-color right-turn signal is red, a right turn is not permitted | Whether the vehicle stopped (video), whether a three-color right-turn signal is present |
| Flashing yellow signal | Proceed while paying attention to other traffic and safety signs | Hours of flashing operation |
| Flashing red signal | Stop temporarily immediately before the stop line, crosswalk, or intersection, then proceed while paying attention to other traffic | Whether the vehicle stopped temporarily |
| Flashing green pedestrian signal | Must not start crossing; if already crossing, finish promptly or return to the sidewalk | Time the pedestrian started crossing |

- Notes to Appendix 2: where there is a three-color right-turn signal, drivers follow it notwithstanding other signals. Where there is no bicycle traffic signal, bicycles and the like follow the vehicle signal; at a bicycle crossing without a bicycle crossing signal, they follow the pedestrian signal [3].
- **On yellow, there is no choice.** The Supreme Court held that if the signal changed to yellow before the vehicle entered the intersection, the driver must stop at the stop line or immediately before the intersection, and the driver cannot choose whether to stop or proceed. The same applies at an intersection with no stop line or crosswalk [5].
- **Without an unprotected-left-turn marking, a left turn is not permitted.** At an intersection with only a three-color green-yellow-red signal and no unprotected-left-turn or U-turn marking, left turns and U-turns are not permitted. The lower court's judgment, which held that a driver who made a U-turn on a green signal bears responsibility for a signal violation even toward a following vehicle traveling in the same direction, was upheld [6].

## 2. Data used to establish the signal state

| Data | What it gives | Obtaining it and cautions |
|---|---|---|
| Signal operation data (phase order, green/yellow/all-red time for each phase, operation plan by time of day) | The basis for calculating which direction had which signal at the time of the crash | Request the operation data for the date and time of the crash from the signal operating agency. The plan may differ by time of day |
| Signal malfunction and flashing-operation records | Whether operation was normal at the time of the crash | Records of the operating agency. Photograph and preserve the damaged state of the signal device (Traffic Accident Investigation Rules, Article 8(2)5) [7] |
| Vehicle dashcam video | The time the signal ahead of the vehicle itself changed, and the stop-line crossing time | Obtain the original; correct frame times (Chapter 5) |
| Nearby CCTV | Vehicles in several directions and signals in one frame | Correct the difference between video time and standard time (Chapter 5) |
| Video showing pedestrian signals and pedestrian movement | Indirect estimation of the vehicle signal (the pedestrian signal in the same phase) | Check the relationship between the pedestrian signal and the vehicle signal in the phase table |
| Event data recorder (EDR) | Speed and braking immediately before the crash | Match with video time to calculate the stop-line crossing time (Chapters 5 and 10) |
| Photographs of signals and signs | Unprotected-left-turn signs, three-color right-turn signals, positions of the stop line and crosswalk | Investigation of the presence, position, and type of signal devices and road signs under Article 10 of the Traffic Accident Investigation Rules [7] |

### Procedure for establishing entry times

1. **Use a single reference time.** For each video, find the difference between the on-screen time and standard time and align them on one time axis (Chapter 5).
2. **Find the moment the signal changed.** Find the frame in the video in which the signal changes and record that time. If the signal is not directly visible, estimate it from the pedestrian signal in the same phase, the departure of vehicles on the opposite side, and the like, and note that it is an estimate.
3. **Match it to the phase table.** Matching the time found to the phase order and times in the operation data allows the signals for other directions at that moment to be calculated as well.
4. **Stop-line crossing time.** Find the time of the frame in which each vehicle crossed the stop line (or, if there is none, the entrance to the intersection) and its speed at that time (Chapters 5, 9, and 10).
5. **Compare.** Place the crossing time alongside the timetable for that direction's signal. Write it as, for example, "crossed ○.○ seconds after the yellow began," and also note the uncertainty arising from the frame interval (for example, ±0.033 seconds at 30 fps).

## 3. Could the driver have stopped on the yellow signal?

In Korean signal operation, the yellow time is set from the intersection width and approach speed, and the yellow is kept to no more than 5 seconds, with an all-red interval used together where necessary [4]. The legal duty, as in the case law, is to stop if the vehicle has not yet entered the intersection [5], but whether the driver could have stopped before the stop line is factual material for judging the circumstances of the crash and negligence, so calculate and report it.

Let the distance to the stop line at the moment the yellow begins be x, the speed v (m/s), the perception-reaction time t, and the deceleration a. Then:

- Distance needed to stop: v·t + v² ÷ (2a)
- Distance that can be traveled during the yellow time Y: v·Y

**Worked example.** At 50 km/h (13.9 m/s), with a yellow of 3 seconds, perception-reaction of 1.0 second, and deceleration of 3.0–4.5 m/s²:

- Distance needed to stop: 13.9 + 13.9² ÷ (2 × 4.5) ≈ 35.4 m (deceleration 4.5) to 13.9 + 13.9² ÷ (2 × 3.0) ≈ 46.1 m (deceleration 3.0)
- Distance that can be traveled during the yellow: 13.9 × 3 ≈ 41.7 m

If the vehicle was farther than 46.1 m from the stop line when the yellow began, it could have stopped even at a comfortable deceleration (3.0 m/s²); if it was closer than 35.4 m, stopping before the stop line would have been difficult even at a strong deceleration (4.5 m/s²). At distances in between, the judgment depends on the deceleration assumed.

![Whether the vehicle could stop, by distance to the stop line when the yellow began (calculation example)](../../fig47_yellow_zone.svg)

- Between 41.7 and 46.1 m, the vehicle cannot stop with comfortable deceleration and also cannot pass the stop line within the 3-second yellow. Because whether the vehicle was in this range is often the center of the dispute, establish the vehicle position at the start of the yellow as a range from video and marks.

- The deceleration of 3.0–4.5 m/s² is an assumed value for the worked example. In a case, set the range by reference to road-surface friction (Chapter 10), vehicle type, and the actual deceleration measured from video.
- For the range of perception-reaction time, see Chapter 13.
- Report the result not as a single phrase, "could/could not stop before the stop line," but as a distance range together with the range of assumed values (Chapter 15).

## 4. Signal violations and the direct cause of the crash

The mere existence of a signal violation does not make proviso subparagraph 1 apply. The violation must be the direct cause of the crash [2]. In a case in which a taxi, even on a red signal, did not stop immediately before the stop line but crossed the stop line at considerable speed and entered the crosswalk, and then, when the signal changed to green, continued straight and, immediately upon entering the intersection, struck the other vehicle, which had almost passed through the intersection, the Supreme Court recognized a direct cause, holding it clear that the crash would not have occurred if the taxi had stopped immediately before the stop line on red [2].

Record the facts used to judge direct causation as follows.

| Fact | Evidence |
|---|---|
| Time and content of the violation (signal when crossing the stop line) | The time axis from the procedure in Section 2 |
| Where and when the vehicle would have been if it had not violated the signal | The position assuming it stopped at the stop line, and the signal sequence after that |
| Position, speed, and signal of the other vehicle | Video and EDR, phase for the other direction |
| Position and time of the collision | Scene marks (Chapter 2), video |

## Case law and cases

| Decision | Issue | Implication for investigation |
|---|---|---|
| Supreme Court Decision 2011Do17117 (Mar. 15, 2012) [2] | Meaning of "signal violation" in proviso subparagraph 1 | The signal violation must be the direct cause of the crash. Direct causation recognized in a case of crossing the stop line on red and then entering after the signal changed to green (reversed and remanded) |
| Supreme Court Decision 2018Do14262 (Dec. 27, 2018) [5] | Yellow signal before entry | The driver must stop at the stop line or immediately before the intersection and cannot choose to stop or proceed. The same applies at an intersection with no stop line or crosswalk (reversed and remanded) |
| Supreme Court Decision 2004Do5848 (July 28, 2005) [6] | Left turn and U-turn at a three-color-signal intersection without an unprotected-left-turn marking | Not permitted. Responsibility for a signal violation even toward a following vehicle in the same direction (appeal dismissed) |

- For other decisions on signalized intersections, unprotected left turns, and flashing signals, see cards B1–B4 in Appendix 91.

## Practice lab links

- In the signalized-intersection case in the "Case generator," follow the entry-time procedure in Section 2 and write the two vehicles' stop-line crossing times alongside the signal timetable.
- With the "Reconstruction calculator," change the worked example in Section 3 to speeds of 40 and 60 km/h and yellows of 3 and 4 seconds, and make a table of the distance over which stopping is possible and the distance over which crossing is possible.

## Common mistakes

| Mistake | Correction |
|---|---|
| Determining the signal state from the parties' statements | Build a time axis from operation data and video |
| Using each video's on-screen time as it is | Correct the difference from standard time and align them on one time axis (Chapter 5) |
| Not checking the operation plan by time of day | Request the plan applied at the time of the crash |
| Summarizing entry on yellow as "it was a dilemma, so it could not be helped" | The legal duty is to stop [5]. Calculate the possibility of stopping separately, together with the range of assumed values, and report it |
| Not leaving a photograph of whether there was an unprotected-left-turn sign | Photograph signs and markings [6] |
| Confirming only the signal violation and not examining its relationship to the crash | Show on the time axis what would have happened without the violation [2] |
| Not noting the uncertainty arising from the frame interval | Write it as "○.○ seconds ± frame interval" |

## Courtroom Q&A

> **Defense counsel:** The defendant says that at the moment the signal changed to yellow, the vehicle was already too close to stop.
> **Investigator:** In the dashcam video from the defendant's vehicle, I found the frame in which the signal ahead changed to yellow; at that time the vehicle was ○–○ m from the stop line and its speed was ○–○ km/h. Assuming a perception-reaction time of ○–○ seconds and deceleration of ○–○ m/s², the distance needed to stop is ○–○ m. The results for each assumed value are as in the table on page ○ of the report. How these facts are to be assessed legally is for the court to judge.

> **Prosecutor:** What was the signal on the other vehicle's side?
> **Investigator:** The signal for the other direction is not directly visible in the video. I matched the time at which the signal on the defendant's side changed to the phase order in the signal operation data and calculated it; as a result, at the time the other vehicle crossed the stop line, the other direction was ○.○ seconds after the start of green. The pedestrian signal in the same phase was recorded on CCTV, and I checked that it matched this calculation.

## Checklist

- [ ] Obtained the signal operation data applied at the time of the crash (phase order, times, mode of operation)
- [ ] Checked whether the signal was malfunctioning or in flashing operation
- [ ] Photographed unprotected-left-turn signs, three-color right-turn signals, and the positions of the stop line and crosswalk
- [ ] Aligned all videos on one time axis
- [ ] Recorded, frame by frame, the time the signal changed and each vehicle's stop-line crossing time
- [ ] If there was entry on yellow, calculated the possibility of stopping over a range of assumed values
- [ ] Organized on the time axis what would have happened without the violation

## Key points

- The meaning of signals is prescribed by Appendix 2 of the Enforcement Rule. On yellow before entry, the driver must stop and cannot choose [3] [5].
- A signal violation under proviso subparagraph 1 must be the direct cause of the crash [2].
- The signal state is established by placing operation data and video on one time axis. Statements are compared against that time axis.
- The possibility of stopping is calculated and reported over a range of assumed values, from the stopping distance and the distance traveled during the yellow [4].

## Exercises

1. In dashcam video (30 fps), the frame in which the signal ahead changed to yellow is frame 1,204, and the frame in which the front of the vehicle crossed the stop line is frame 1,262. Find how many seconds after the yellow began the vehicle crossed the stop line, together with the uncertainty.
2. Recalculate the worked example in Section 3 at 60 km/h with a yellow of 4 seconds, and find the distance zones in which stopping is possible, impossible, and dependent on the assumptions.
3. The signal for the other direction is not visible in the video. Give at least three kinds of data from which the other direction's signal can be estimated, and note the limitations of each.
4. Draw the facts of Decision 2011Do17117 as a time-axis diagram, and mark on the diagram the grounds for concluding that the collision would not have occurred if the defendant had stopped immediately before the stop line.
5. Compare the handling of a crash in which a vehicle turning left on green collides with a through vehicle, at an intersection with an unprotected-left-turn sign and at a three-color-signal intersection without one.

## References

- [1] Act on Special Cases Concerning the Settlement of Traffic Accidents (Act No. 20634, effective June 4, 2025), Article 3(2), proviso subparagraph 1. [Korean Law Information Center](https://www.law.go.kr/법령/교통사고처리특례법).
- [2] 대법원 2012. 3. 15. 선고 2011도17117 판결 [Supreme Court Decision 2011Do17117 (Mar. 15, 2012)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2011도17117)).
- [3] Enforcement Rule of the Road Traffic Act (Ordinance of the Ministry of the Interior and Safety No. 658, effective Dec. 3, 2026), Article 6(2), Appendix 2, "Types of Signals Displayed by Traffic Signal Devices and Meanings of Signals" (amended Jan. 21, 2022). [Korean Law Information Center](https://www.law.go.kr/법령/도로교통법시행규칙).
- [4] 손현호, 성상훈, 이철기, 이현수 (2023). [접근속도와 상충지점 기반 동적황색신호시간 산정 연구 [A Study on Dynamic Yellow Signal Time Estimation Based on Approach Speed and Conflict Point]](https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002989268). 한국ITS학회논문지 [Journal of Korean Society of Intelligent Transport Systems] 22(4), 14–34. doi:10.12815/kits.2023.22.4.14 — pp. 15–16.
- [5] 대법원 2018. 12. 27. 선고 2018도14262 판결 [Supreme Court Decision 2018Do14262 (Dec. 27, 2018)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2018도14262)).
- [6] 대법원 2005. 7. 28. 선고 2004도5848 판결 [Supreme Court Decision 2004Do5848 (July 28, 2005)]. [Korean Law Information Center](https://www.law.go.kr/판례/(2004도5848)).
- [7] Korean National Police Agency (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정) [Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026; unofficial translation)]](https://www.law.go.kr/행정규칙/교통사고조사규칙). Korean Law Information Center — Articles 8 and 10.
