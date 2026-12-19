---
title: "Electronic records and video — EDR and video speed analysis"
lang: en
status: 검토 중
source_file: source/drafts/05_edr_video.md
source_commit: e6fc68d
draft: 외부 초안 1차(2026-12-19)
---

# Electronic records and video — EDR and video speed analysis

In a traffic crash today, more of the circumstances remain in recording devices than on the road surface. A vehicle's event data recorder (EDR) records speed, accelerator pedal, and braking for the few seconds immediately before the collision, and dashcams and CCTV record the crash scene. Recording devices, however, record only set items under set conditions, and video time and images cannot be trusted as they are. This chapter covers how to obtain electronic records and video, read their values, and note their limitations. For seizure and imaging procedures for digital evidence, see Chapter 20 of the Crime Scene Examination Handbook (https://ekfxhr.github.io/csr-handbook/book/20-packaging-custody.html) and the companion volume, the Digital Forensic Investigation Handbook (https://ekfxhr.github.io/dfi-handbook/). This is the intermediate level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** criminal-investigation techniques such as inquiries into communications and location records, and criminal-investigation procedures for tracking and arresting a vehicle recorded on video. This chapter goes as far as obtaining and reading records and video and noting their limitations.

## Learning objectives

- Explain the Korean legal provisions and the U.S. standard concerning event data recorders.
- State the items recorded by an event data recorder and its limitations.
- List what must be checked when obtaining speed from dashcam and CCTV video.
- Explain the quality requirements (validation, uncertainty, and review) required for video speed estimation.

## Key concepts

- **Obtain recording devices before the record is lost.** Police rules require the investigator to investigate whether the offending vehicle has a video recording device storing driving records, and its contents (Traffic Accident Investigation Rules, Article 12, subparagraph 7) [1]. This video recording device means a device such as a dashcam; it is distinct from the event data recorder (EDR; Motor Vehicle Management Act, Article 29-3) and the digital tachograph (DTG; Transportation Safety Act, Article 55). Records are overwritten or deleted, so decide at the scene first whether to obtain them.
- **Recorded values are values with conditions attached.** If driven wheels are off the road, the vehicle is starting to slide sideways, or wheels are locked under heavy braking, "the wheel rotational speed will not be related to the speed of the vehicle along the road" [4]. The speed display in a dashcam caption is usually derived from GPS and "will lag behind the recorded events by a second or more, depending on the device" [4].
- **Video speed is a measurement.** The UK Forensic Science Regulator (FSR) treats estimating vehicle speed from video as a forensic science activity and requires validation of the method, evaluation of uncertainty, and review by a second practitioner [5].

## 1. Event data recorder (EDR)

### Korean regulations (Korea)

- A motor vehicle manufacturer or seller must install an event data recorder in motor vehicles prescribed by Ordinance of the Ministry of Land, Infrastructure and Transport, and must inform the purchaser of the installation (Motor Vehicle Management Act, Article 29-3(1) and (2)) [2].
- If a person prescribed by Ordinance of the Ministry of Land, Infrastructure and Transport, such as the vehicle owner, requests it, the manufacturer or seller must provide the recorded contents and an analysis report (paragraph (3) of the same Article) [2].
- The manufacturer or seller must make equipment for extracting the records (event data extraction equipment) available for distribution and sale on the market, and no person may falsely provide records or analysis results (paragraphs (4) and (6) of the same Article, newly established in 2024) [2].

### U.S. standard

- The U.S. National Highway Traffic Safety Administration (NHTSA) prescribes, in 49 CFR Part 563, the items, format, and extraction conditions that a vehicle equipped with an event data recorder must record [3].
- Common recorded items include vehicle indicated speed, accelerator pedal (or throttle) position, whether the brake pedal was applied, driver seat belt status, and change in velocity in the collision (delta-V) (563.7) [3].
- Pre-crash recording was for a long time 5 seconds at 2 times per second (2 Hz). The 2024 amended rule extended this to 20 seconds at 10 times per second (10 Hz) [6].
- The 2026 amended rule delays application, applying it in stages to 25% of vehicles produced from September 1, 2028, 50% in 2029, 75% in 2030, and 100% from September 1, 2031 [7]. Most vehicles encountered at scenes today therefore still have 5-second recording.

### Limitations of the record

| Limitation | Content | Source |
|---|---|---|
| Recording interval | The record is usually from a few hundredths of a second to a few seconds | [4] |
| Recording time | The event that triggered the record may differ from the collision under investigation (multiple collisions) | [4] |
| Encryption | The record may be encrypted | [4] |
| Wheel speed | If the wheels were airborne, sliding, or locked, it is not speed over the road | [4] |
| Time accuracy | Pre-crash data and crash data are asynchronous in time. Pre-crash time allows an error of -0.1–1.0 seconds (note to 563.7) | [3] |

### Extraction procedure

1. Confirm the basis for obtaining the vehicle (seizure or voluntary submission) and the scope of extraction (Chapter 20 of the Crime Scene Examination Handbook, https://ekfxhr.github.io/csr-handbook/book/20-packaging-custody.html).
2. Before extraction, photograph the vehicle condition, ignition state, instrument panel, and battery connection.
3. Decide with the extraction specialist how power cutoff and battery disconnection affect the record. Record the vehicle before manipulating it.
4. Record the extraction tool, version, vehicle identification number, extraction time, and extractor, and preserve the original extraction file and report. Leave a hash value (Chapter 16 of the Digital Forensic Investigation Handbook, https://ekfxhr.github.io/dfi-handbook/book/16-hash.html).
5. Check the interpretation against vehicle damage, tire marks and road-surface marks, and video. Do not draw a conclusion from a single record alone.


**EDR extraction record (sample)**

| Item | What to record |
|---|---|
| Vehicle | Model, vehicle identification number, basis for securing it (seizure or voluntary submission) |
| Extraction | Extraction tool and version, extraction time, extractor |
| Vehicle condition | Ignition state, battery connection, instrument-panel photo numbers |
| Products | File names of the original extraction file and report, hash value for each file |
| Copies | For each copy: who made it, when, and its hash value |

> **Boundary.** Details of seizure, imaging, and hash procedures are covered in [Chapter 15](https://ekfxhr.github.io/dfi-handbook/book/15-scene-record.html) and [Chapter 16](https://ekfxhr.github.io/dfi-handbook/book/16-hash.html) of the Digital Forensic Investigation Handbook; this book covers interpretation of the recorded values and comparison with other evidence.

- Overseas training institutions offer EDR use as separate courses. IPTM in the United States runs Event Data Recorder Use in Traffic Crash Reconstruction - Level I and Level II (40 hours each) and a CDR tool technician course (16 hours; 8 hours for some vehicle models) [8].

## 2. Other vehicle and driving records

| Record | Characteristics | Limitations | Source |
|---|---|---|---|
| Tachograph (driving recorder) | Records speed every 1 second (some every 0.25 seconds at a crash) | Calibration error appears as a percentage and can usually be corrected. The speed file is usually overwritten within 14 days | [4] |
| Vehicle fleet-management and insurance devices | Calculate speed every second | Often show only minute-by-minute averages, and accelerometer accuracy may be insufficient during abrupt maneuvers | [4] |
| Navigation (GPS) | Position and time | Accuracy is usually a few meters | [4] |
| Mobile phone | Position and speed | Smoothing and filtering can hide abrupt speed changes (including a collision), and the algorithm is often undisclosed | [4] |

- In Korea, collecting evidence such as records from a digital tachograph (DTG) installed under Article 55 of the Traffic Safety Act is included among traffic crash investigation matters (Enforcement Decree of the Road Traffic Act, Article 32, subparagraph 7) [9].

## 3. Dashcam and CCTV video

### Obtaining it

- Check at the scene right away the locations and retention periods of the crash vehicle, nearby vehicles, and building and road CCTV. Many devices have short retention periods.
- Obtain the original file. Re-recording a monitor screen with a mobile phone greatly reduces resolution, loses metadata, and can throw off the frame rate [4].
- Keep the original unchanged and review and process a copy. Leave a hash value each time it is copied (Chapter 16 of the Digital Forensic Investigation Handbook, https://ekfxhr.github.io/dfi-handbook/book/16-hash.html) [10].

### Time and frames

- Most CCTV records at 25 or 30 frames per second, but recorders often store only some frames, and at irregular intervals. The actual frame interval must therefore be checked and explained [4].
- Some video has no time display or only to the second, and exported files easily lose metadata [4].
- The speed display on a dashcam image comes from GPS and can lag by more than 1 second. It is better to obtain speed by timing the vehicle passing fixed points such as road markings or structures [4].

### Speed estimation — quality requirements

The UK FSR notification (2024) requires the following for video speed estimation [5].

| Requirement | Content |
|---|---|
| Competence | A competence framework setting out the specific skills and knowledge needed and how competence is maintained |
| Validation | Validate all methods, and state in the statement the validation status and why the method is trusted |
| Method selection | Choose a method suited to the case in light of lighting, number of frames, pixel density, and camera position |
| Uncertainty | Evaluate uncertainty arising from scene measurements, positioning, footage quality, and camera issues. A range that is too narrow or generic can misrepresent reality |
| Review | Check critical findings, and have the report reviewed by a second practitioner |

- This notification was prompted by unsatisfactory results by some organizations in a proficiency test. At the time of the notification, no organization met the Code of Practice requirements (including ISO/IEC 17025 accreditation) [5].

### Practice — obtaining average speed from fixed-point passing times

![Method of obtaining average speed from the number of frames taken to pass two fixed points in video](../../fig43_video_points.svg)


1. In the video, select two fixed points (such as a stop line and the end of a crosswalk) that the same part of the vehicle (such as the center of the front wheel) passes.
2. Measure the distance d between the two fixed points at the scene (Chapter 2).
3. Find the frame numbers passing each fixed point, and obtain the time t using the checked actual frame interval.
4. Average speed v = d ÷ t. Also calculate the effect of distance measurement error and a one-frame difference (1 frame either way), and write the result as a range.

- Example: 12.0 m between fixed points, 27 frames at an actual interval of 1/30 second → t = 0.90 seconds, v = 13.3 m/s (about 48 km/h). If the frame judgment is off by 1 frame either way, 26–28 frames → 12.9–13.8 m/s (about 46–50 km/h). Write the conclusion as a range.

- Sensitivity example (author's calculation, assumed values): changing the inputs of the example above one at a time shows which input the conclusion is most sensitive to.

| Input changed | Distance d | Frames | Frame interval | t | Speed |
|---|---|---|---|---|---|
| Baseline | 12.0 m | 27 | 1/30 s | 0.90 s | 13.3 m/s (about 48 km/h) |
| Frame judgment ±1 | 12.0 m | 26–28 | 1/30 s | 0.87–0.93 s | 12.9–13.8 m/s (about 46–50 km/h) |
| Distance ±0.3 m and frames ±1 together | 11.7–12.3 m | 28–26 | 1/30 s | 0.93–0.87 s | 12.5–14.2 m/s (about 45–51 km/h) |
| Actual interval 1/25 s, calculated as 1/30 s | 12.0 m | 27 | 1/25 s | 1.08 s | 11.1 m/s (about 40 km/h) |

- In this example, a wrong frame interval causes a larger error than distance or frame-judgment errors. That is why the frame rate in the file information is not used as is, and the actual recording interval is checked first [4].

## In property-damage-only crashes

- Disputes in property-damage-only crashes are mostly resolved by dashcam video. Receive the original files from the parties and witness vehicles, and check and note the difference between the recording time and actual time.
- When stating speed from video alone, write it as a range as in the practice above, and use the on-screen speed display only for reference [4].

## Comparison by country

| Item | Korea | United States | United Kingdom |
|---|---|---|---|
| Legal basis for EDR | Motor Vehicle Management Act, Article 29-3 (installation, notice, provision of information, distribution of extraction equipment, prohibition of false provision) [2] | 49 CFR Part 563 (recorded items and format) [3], staged application of 20 seconds at 10 Hz (2028–2031) [6] [7] | — |
| Video speed estimation | No published Korean standard | — | Activity subject to the Code of Practice; ISO/IEC 17025 accreditation, validation, uncertainty, and review [5] |
| Training | No published Korean standard | EDR Level I and II, tool technician, and video motion analysis courses [8] | — |

### Which standard to follow

- **EDR.** The Korean Motor Vehicle Management Act covers installation, notice, provision of information, and retrieval tools [2], and 49 CFR Part 563 in the United States sets the recorded data elements and format [3]. The two standards deal with different stages and do not conflict. Follow Korean legal procedure for obtaining and providing the data, and when reading recorded values, check the Part 563 element definitions (recording interval and range) and interpret the values accordingly.
- **Video speed estimation.** Korea has no public standard. The United Kingdom brings this activity under its Code of Practice and requires 17025 accreditation, method validation, uncertainty, and review [5]. The risk these requirements guard against is producing a single speed value while hiding errors arising from frame intervals and lens distortion. Follow the U.K. standard: validate the method in advance, state the result as a range, and have another person recalculate from the same material.

## Common mistakes

| Mistake | Correction |
|---|---|
| Using the speed number on the dashcam image as the collision speed | There is GPS lag. Obtain it from fixed-point passing times [4] |
| Trusting the frame rate as given in the file information | Check the actual storage interval [4] |
| Obtaining video by recording a monitor with a mobile phone | Receive the original file [4] |
| Using EDR wheel speed even over a sliding phase | Over sliding, locked, or airborne intervals it is not road speed [4] |
| Drawing a conclusion from a single record | Check it against damage, marks, and video |
| Writing video speed as a single value | Write the uncertainty as a range [5] |

## Checklist

- [ ] Checked at the scene the recording devices and retention periods of the crash vehicle, nearby vehicles, and CCTV
- [ ] Recorded the basis for obtaining them (seizure or voluntary submission) and the scope
- [ ] Photographed the vehicle condition before EDR extraction, and noted the extraction tool, version, time, and extractor
- [ ] Preserved the original files and hash values
- [ ] Checked the actual frame interval of the video and the time difference
- [ ] Wrote speed as a range, and left the basis for the method and uncertainty
- [ ] Checked the conclusion against vehicle damage and tire marks and road-surface marks

## Exercises

1. Intersection CCTV shows a vehicle passing the stop line and crossing the crosswalk. Write, in order, what must be measured at the scene and what must be checked in the video to obtain its speed.
2. In the example in this chapter, if the distance between the fixed points could be off by ±0.1 m, calculate how the speed range changes.
3. The EDR record shows a speed of 0 km/h 1 second before the collision. Write three possible explanations (hint: wheel lock, recording time).

## References

- [1] Korean National Police Agency (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정) [Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026; unofficial translation)]](https://www.law.go.kr/행정규칙/교통사고조사규칙). Korean Law Information Center.
- [2] 「자동차관리법」(법률 제21817호, 2026. 12. 17. 시행) [Motor Vehicle Management Act (Act No. 21817, effective Dec. 17, 2026)]. [Korean Law Information Center](https://www.law.go.kr/법령/자동차관리법). Article 29-3.
- [3] NHTSA. [49 CFR Part 563 — Event Data Recorders](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-563). eCFR.
- [4] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society. Appendix A (pp. 49–57).
- [5] Forensic Science Regulator (2024). [Regulator's notification 02/2024: estimating vehicle speed from video footage](https://www.gov.uk/government/publications/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage-accessible). GOV.UK.
- [6] NHTSA (2024). [Event Data Recorders, Final Rule, 89 FR 102810](https://www.govinfo.gov/content/pkg/FR-2024-12-18/html/2024-29862.htm). Federal Register.
- [7] NHTSA (2026). [Event Data Recorders, Final Rule (phase-in), Docket NHTSA-2025-0050](https://www.govinfo.gov/content/pkg/FR-2026-05-18/html/2026-09849.htm). Federal Register 91(95).
- [8] Institute of Police Technology and Management. [ACTAR Approved Training at IPTM](https://iptm.unf.edu/ACTAR.html). University of North Florida.
- [9] 「도로교통법 시행령」(대통령령 제36881호, 2026. 12. 3. 시행) [Enforcement Decree of the Road Traffic Act (Presidential Decree No. 36881, effective Dec. 3, 2026)]. [Korean Law Information Center](https://www.law.go.kr/법령/도로교통법시행령). Article 32.
- [10] SWGDE (2025). [Best Practices for Maintaining the Integrity of Imagery, 17-I-001-1.1](https://www.swgde.org/wp-content/uploads/2025/03/2025-03-03-Best-Practices-for-Maintaining-the-Integrity-of-Imagery-17-I-001-1.1.pdf). SWGDE.
