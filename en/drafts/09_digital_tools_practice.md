---
title: "Digital Analysis Tools in Practice — Surveying, Diagrams, Video, and EDR Reading"
lang: en
status: 검토 중
source_file: source/drafts/09_digital_tools_practice.md
source_commit: 0c2d955
draft: 외부 초안 1차(2026-12-19)
---

# Digital Analysis Tools in Practice — Surveying, Diagrams, Video, and EDR Reading

The tools of traffic crash investigation have widened from tape measures and chalk to laser surveying equipment, drones, video-reading programs, and event data recorder (EDR) reading equipment. Even if the tools change, the principle is the same. Set reference points, measure, record, and check how accurate that value is with an independent value. This chapter organizes the sequence for practicing, with digital tools, the content covered in Chapter 2 (scene measurement), Chapter 5 (EDR and video), and Chapter 10 (reconstruction calculation). The practice lab programs are used as the practice setting. For the general principles of 3D scanning and drone photography, see [Chapter 15](https://ekfxhr.github.io/csr-handbook/book/15-video-3d-drone.html) of the Crime Scene Examination Handbook, and for management of video and photograph originals, [Chapter 14](https://ekfxhr.github.io/csr-handbook/book/14-scene-photography.html) of the same book. This is the Practitioner level of this book (Chapter 1, Section 4).

**Not covered in this chapter:** operating methods and purchase procedures for specific products, forensic analysis of digital devices such as mobile telephones and vehicle navigation systems (Digital Forensic Criminal Investigation Handbook), and details of aviation statutes such as drone flight approval.

## Learning objectives

- Apply, with digital tools, the method of fixing the point of impact and the scene diagram requirements prescribed by the Traffic Accident Investigation Rules.
- Compare the uses and limits of tape measures, laser distance meters, total stations, satellite positioning (GNSS), laser scanners, and drone photogrammetry.
- Place reference points and check points separately, and calculate root mean square error (RMSE) from check-point residuals.
- Separate original material and working material, and leave the processing process so that another person can produce the same result.
- Put video and event data recorder reading results, together with scene measurement values, into reconstruction calculation.

## Key concepts

- **Accuracy and precision.** Accuracy is the degree of closeness to the true value, and precision is the degree of scatter when the same measurement is repeated. Precision is measured by repeated measurement, and accuracy by comparison with a more accurate reference (total station, RTK positioning) [3] [6].
- **Reference points and check points.** Reference points (ground control points, GCPs) are used to fit the coordinates of the result, and check points are used only to check the result. If the same point is used for both tasks, the error appears small [2].
- **Original and working copy.** The original is kept without change, and processing is done on a copy. Each time it is copied, a hash value is left [8].
- **Processing record.** Leave which program (version number), which settings, and in which order processing was done. With a record, a reviewer can produce the same result [5].
- **Validation.** Confirm in advance whether the method works appropriately for this case, and write that state in the report [5] [4].

## 1. What Korean regulations require

| Regulation | Content | Point to observe with digital tools |
|---|---|---|
| Investigation equipment (Article 3) | Prepare measuring equipment such as tape measures, measuring wheels, and breath alcohol testers, a camera capable of night photography, crash-scene marker lamps, and the like [1] | Surveying equipment, drones, and scanners are not separately written in the equipment list in the Rules. When using them, write the equipment name, version number, and calibration state in the investigation record |
| Fixing the point of impact (Article 11(1)) | The two-point method, measuring the distance from two origin points to a needed point, and the three-point method, measuring from three origin points [1] | A total station and GNSS are the same principle of measuring distance and direction from reference points. Leave the positions and names of the origin points (reference points) |
| Points to confirm (Article 11(2)) | Course, point at which discovery was possible, point of danger recognition and emergency measures, point of collision, point of falling, witness position, tire marks, etc. [1] | Attach a name to each point and use the same name in the measurement log and the diagram |
| Scene diagram (Article 14) | Plan view at a scale of 1:400 in principle, a three-dimensional view if needed, indication of direction, offender course points 1, 2, and 3, victim course points Ga, Na, and Da, moving points as dotted lines and stopped points as solid lines, rank and name of the preparer [1] | A digital diagram also uses scale, direction, and symbols under the same rules. A 3D model corresponds to a three-dimensional view |
| Scene investigation system (Article 4-2) | The police officer dispatched to the scene enters, by work mobile telephone, matters of scene diagram preparation and photography, linked with the Traffic Police Work Management System (TCS) [1] | Preserve photographs and diagrams taken by mobile telephone as originals as well, and leave the entry time |

- The Ministry of Science and ICT and the Korean National Police Agency began, in 2025, research on an artificial-intelligence-based traffic crash analysis system as a first-year task of "Research and Development Tailored to Policing Scenes (Police Lab 3.0)." The goal is to synthesize fragmentary information such as dashcam video and scene photographs and reproduce the situation at the time of the crash in three dimensions. The project period is 2025–2030, and the planned input amount is about 36 billion won [7]. Even if such tools are introduced, the principle that the grounds for the result (input material, processing, validation) must be written is the same.

## 2. Tool comparison

| Tool | What it measures | Basis for accuracy | Advantages | Limits |
|---|---|---|---|---|
| Tape measure and measuring wheel | Distance between two points | In repeated measurement, tape-measure straight-line distance had small scatter [3] | Inexpensive and usable anywhere | A wide scene takes a long time, and the investigator must stand in the roadway for a long time |
| Laser distance meter | Distance from one point to another point | Equipment specifications and calibration certificate | Fast | The aiming point must be accurate |
| Total station | Angle and distance of each point from a reference point → coordinates | Recommended for measuring the radius of a curved mark [9] | Coordinates remain for each point | A point with obstructed line of sight requires moving and setting up again |
| Satellite positioning (RTK GNSS) | Coordinates of each point | Equipment specifications in one study: 1–2 cm in plan, 2–3 cm in height [2] | Good for reference-point surveying | Weakens between buildings and trees |
| Terrestrial laser scanner | Point cloud of the whole scene | In a foreign staged-crash scene test, distances differed from police tape measurements by up to 6 cm on average (up to 17 cm in the coarsest point cloud) [2] | Leaves marks, vehicles, and road all at once | Equipment is expensive, and points are sparse at a distance |
| Drone photogrammetry | Orthoimage and point cloud made from photographs | Depending on reference-point placement, 3–8 cm in plan, 4–40 cm in height (study below) [2] | Leaves a wide scene quickly; time standing in the roadway is reduced | If there are few reference points, height error is large. Flight restrictions |

- A value obtained by calculation, such as the radius of a curve, is greatly magnified by a small measurement error. In a Korean repeated-measurement study, the standard deviation of curve radius was large, about 297 cm [3]. Measure a yaw-mark radius several times, and if possible measure it with a total station or laser scan [3] [9].

### Research table — accuracy of drone photogrammetry

| Item | Content [2] |
|---|---|
| Test | Four simulated crash scenes in Spain (length about 220–660 m), small drone in the 249 g class (12 megapixels), flight at a height of 40 m |
| Reference | RTK satellite positioning (1–2 cm in plan, 2–3 cm in height), 12 reference-point placements (spacing 200, 150, 100, and 50 m) |
| Results | In a placement of four reference points, 6.5–8.0 cm in plan and 33.9–40.4 cm in height. In the densest placement, 3.0–4.0 cm in plan and 3.6–5.0 cm in height |
| Conclusion | It was best when reference points were placed staggered on both sides and at both ends of the scene at intervals of 50–100 m and flight was in two overlapping strips. The authors concluded that a root mean square error below 5 cm can be obtained |
| Limits | Simulated scenes, not actual crashes; one model |

- If there are few reference points, height error becomes much larger than plan error [2]. When using drone material for gradient (Chapter 10) or height difference (fall calculation), place separate height check points.

## 3. Practice 1 — reference-point and check-point design and surveying

1. **Set reference points.** Choose two or more fixed objects that remain after the crash (center of a manhole cover, curb corner, base of a utility pole) and attach names (Article 11 two-point and three-point methods) [1].
2. **Open a measurement log.** Write the point name, measurement method, value, measurer, and time. The practice lab "Scene measurement" leaves the measurement log as CSV.
3. **Measure marks and vehicles.** Measure from things likely to disappear (Chapter 2). For marks, measure the start, end, and bending points; for a curve, the chord and middle ordinate; and for a vehicle, the four tire contact points.
4. **When using a drone or scanner.** Place check points separately from reference points. Do not put check points into processing; measure them separately with a tape measure or total station [2].
5. **Measure the same distance by two methods.** For a value that changes the conclusion, such as mark length, measure it with both a tape measure and coordinate surveying and compare.

![Layout of ground control points and check points for drone photogrammetry (concept diagram)](../../fig51_gcp_checkpoints.svg)

### Author's calculation (assumed values) — obtaining RMSE from check-point residuals

- In drone surveying, the plan residuals of five check points were 2.1, 3.4, 1.8, 4.6, and 2.9 cm.
- RMSE = √(Σd² ÷ n) = √((2.1² + 3.4² + 1.8² + 4.6² + 2.9²) ÷ 5) ≈ 3.1 cm. It is a little larger than the mean (3.0 cm), because a large residual is reflected more greatly.
- If the height residuals are 3.0, 6.5, 4.2, 9.8, and 5.1 cm, the height RMSE ≈ 6.2 cm. If a curb with a height difference of 20 cm is measured with this material, the error can reach 30% of the result. Measure curb height separately with a tape measure.
- In the report, write "five check points, plan RMSE 3.1 cm, height RMSE 6.2 cm (processing program and version number, number of reference points)."

## 4. Practice 2 — preparing a diagram

- **Scale and precision.** In a 1:400 diagram, 1 mm is 0.4 m in reality [1]. Because line thickness alone changes it by tens of centimeters, a distance used in calculation is not measured from the diagram; the value in the measurement log is used.
- **Symbols and lines.** Offender course points 1, 2, and 3, victim course points Ga, Na, and Da, movement as a dotted line, stopping as a solid line, indication of direction [1]. In a digital diagram, divide layers to distinguish measurement points, marks, vehicles, and estimated paths.
- **Distinguishing measured values and estimated values.** Distinguish measured points from points drawn by calculation or estimation (estimated point of collision, estimated course) by different lines or symbols and write them in the legend.
- **3D model.** A point cloud or 3D model can be used as a three-dimensional view (Article 14(3)) [1]. For a value measured from a model, write from which material (point-cloud name, processing version) it was measured.

## 5. Practice 3 — video reading

1. Secure the original file, leave a hash value, and then work on a copy [8] (Chapter 5).
2. Check the actual frame interval. Recorders often save only some frames at irregular intervals [4].
3. Set two fixed points visible in the video and measure the distance between them at the scene (Practice 1).
4. With the practice lab "Video speed analysis," find the frames passing the two fixed points and obtain speed over a range of one frame before and after.
5. Write in the report the validation state of the method, uncertainty, and review by a second practitioner [4].

## 6. Practice 4 — reading an event data recorder (EDR) report

1. Write whether reading is supported for the vehicle model and the reading equipment and software version numbers (Chapter 5).
2. Read pre-crash data (speed, accelerator pedal, braking, steering) in time order, and write that time 0 is the recording start point (Chapter 5).
3. Read the maximum delta-V and direction and compare them with the momentum and delta-V calculations in Chapter 10.
4. With a practice report from the practice lab "EDR reading," try writing the speed immediately before collision, the braking start point, and the maximum delta-V as ranges.

## 7. Practice 5 — connecting to calculation and simulation

- Put the values from Practices 1–4 into the practice lab Reconstruction calculator. For a value with a range, put in both the minimum and the maximum (Chapter 10).
- Values put into the Collision simulator (mass, point of collision, stopped position) are taken from the measurement log, and the difference between the simulation result and the measured values is written (Chapter 12).
- At the end, check that the same value is the same in the measurement log, diagram, calculation table, and report.

## Using the practice lab

- Receive a case number from the Case generator and do Practices 1–5 in sequence as one case. The same case number is the same case for everyone, so results can be compared by group.
- Practice attaching the CSV and plan PNG from "Scene measurement" as an appendix to a report.

## Courtroom Q&A

**Q.** The witness's diagram was made from drone photographs; how do you know its accuracy?
**A.** I measured five check points not used in processing separately with a tape measure and a total station and compared them. The root mean square of plan error was about 3 cm, and height about 6 cm. A distance used for the conclusion, such as mark length, I measured again with a tape measure and confirmed that it was the same.

**Q.** Is the point of collision in the diagram measured, or estimated?
**A.** It is estimated. In the diagram, measured points were drawn with solid-line symbols and estimated points with different symbols, and the grounds for estimation (debris start point, gouging position) were written in the legend and the appendix calculation table.

**Q.** If another person processes the same material, will the same result come out?
**A.** I submitted the original photographs and hash values, the processing program and version number, reference-point coordinates, and settings all as an appendix. If processing is done with the same material and settings, the same result can be confirmed.

## Comparison by country

| Item | Korea | United Kingdom | United States |
|---|---|---|---|
| Equipment under regulations | Tape measures, measuring wheels, etc. (Traffic Accident Investigation Rules, Article 3) [1] | By agency | By agency |
| Measurement method | Two-point and three-point methods, diagram at 1:400 in principle [1] | Total station and laser scan recommended for measuring curved marks [9] | Total stations, scanners, and drones used by agency |
| Method validation | No public criterion | Method validation and writing its state required; notification on estimating vehicle speed from video [4] [5] | By agency and certification criterion |
| Research and development | Research on an artificial-intelligence-based traffic crash analysis system begun (2025, Police Lab 3.0) [7] | — | — |

### Which standard to follow

- **Measurement method.** The Korean rules set the two-point and three-point methods and the 1/400 diagram principle [1], and the U.S. material recommends a total station or laser scanning for measuring curved marks [9]. The Korean rules guard against being unable to find the same point again; the U.S. recommendation guards against the error of measuring a curve with a tape. Where tape error is large, as with curved marks, measuring with equipment is better. Extract the two-point distances of key points from the coordinates captured by the equipment, record them, and print the diagram at 1/400, and both standards are met.
- **Method validation.** Korea has no public standard. The United Kingdom requires that methods be validated and that their validation status be stated [4] [5]. The error of a result from an unvalidated tool is unknown. Follow the U.K. standard: before using new equipment or software, test it on an object of known distance, and record the result and the tool's name and version in the report.

## Common mistakes

| Mistake | Correct practice |
|---|---|
| Using reference points and check points as the same points | Do not put check points into processing [2] |
| Using height and gradient from a drone diagram as they are | Place height check points, and measure gradient separately [2] |
| Measuring a diagram with a ruler and using it in calculation | Use the values in the measurement log |
| Drawing measured points and estimated points with the same symbol | Divide them by symbol and legend |
| Not leaving the processing program version number and settings | Submit the processing record as an appendix [5] |
| Working on the original file | Keep the original and work on a copy, leaving a hash value [8] |

## Checklist

- [ ] Set two or more reference points as fixed objects and attached names
- [ ] Wrote method, value, measurer, and time in the measurement log
- [ ] Placed check points separately and calculated RMSE
- [ ] Measured a distance used for the conclusion by two methods
- [ ] Put scale, direction, symbols, and legend in the diagram and divided measured points and estimated points
- [ ] Left hash values of video, EDR, and photograph originals
- [ ] Wrote equipment and program names and version numbers and calibration state
- [ ] Checked that the same values in the measurement log, diagram, calculation table, and report are the same as each other

## Key points

- Digital tools also follow the principle of the two-point and three-point methods: "measure from reference points, record, and check with an independent value" [1].
- In drone photogrammetry, depending on reference-point placement, error varies from several centimeters in plan to tens of centimeters in height [2]. Write check points and RMSE together.
- A diagram is a picture showing the result, and the basis for calculation is the measurement log.
- Original preservation, processing record, and validation state must be left so that another person can confirm the same result [4] [5] [8].

## Exercises

1. When the same point is fixed by the two-point method and the three-point method of Article 11 of the Traffic Accident Investigation Rules, write the advantage given by the three-point method from the viewpoint of error.
2. When the plan residuals of six check points are 1.5, 2.8, 3.9, 2.2, 6.1, and 2.4 cm, obtain the RMSE and calculate how it changes if the 6.1 cm point is removed. Discuss whether that point may be removed.
3. Obtain what a line thickness of 0.5 mm in a 1:400 diagram is as an actual distance, and write why mark length must not be measured from a diagram.
4. With one case from the practice lab Case generator, do Practices 1–5 and make a measurement log, diagram, calculation table, and one paragraph of conclusion.
5. You intend to obtain the height difference of a fall crash from a drone diagram. Write, as a plan, the check-point placement needed and the values to measure separately.

## References

- [1] 경찰청 (2026). [「교통사고 조사규칙」(경찰청훈령 제1213호, 2026. 7. 24. 일부개정)](https://www.law.go.kr/행정규칙/교통사고조사규칙) [Korean National Police Agency (2026). Traffic Accident Investigation Rules (KNPA Directive No. 1213, partially amended July 24, 2026)]. Korean Law Information Center — Articles 3, 4-2, 11, and 14.
- [2] Pérez, J. A., Gonçalves, G. R., Morillo Barragan, J. R., Fuentes Ortega, P., Caracol Palomo, A. A. M. (2024). [Low-cost tools for virtual reconstruction of traffic accident scenarios](https://pmc.ncbi.nlm.nih.gov/articles/PMC11064080). Heliyon 10(9), e29709. doi:10.1016/j.heliyon.2024.e29709 — test design, Tables 3 and 5–7. The laser-scanner values are from the abstract of the prior study cited by this paper, Kamnik, Nekrep Perc and Topolšek (2020, Accident Analysis & Prevention 135, 105391, doi:10.1016/j.aap.2019.105391). Pérez et al. cite this study as "4–6 mm," but the original abstract reports an average absolute difference of up to 6 cm from police measurements, and up to 17 cm in the coarsest point cloud.
- [3] 한인환, 박승범 (2010). [차량 사고 분석에서 측정의 불확실성](https://koreascience.kr/article/JAKO201019547059776.pdf) [Measurement uncertainty in vehicle crash analysis]. 대한교통학회지 28(3), 119–130쪽.
- [4] Forensic Science Regulator (2024). [Regulator's notification 02/2024: estimating vehicle speed from video footage](https://www.gov.uk/government/publications/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage/regulators-notification-02-2024-estimating-vehicle-speed-from-video-footage-accessible). GOV.UK.
- [5] Forensic Science Regulator (2024). [Forensic science providers: validation (FSR-G-201), Issue 2](https://www.gov.uk/government/publications/forensic-science-providers-validation). GOV.UK.
- [6] JCGM (2008). [JCGM 100:2008 Evaluation of measurement data — Guide to the expression of uncertainty in measurement](https://www.bipm.org/en/doi/10.59161/jcgm100-2008e). BIPM.
- [7] 과학기술정보통신부, 경찰청 (2025. 7. 21.). [치안현장 맞춤형 연구개발(폴리스랩3.0) 신규과제 착수보고회 개최](https://www.msit.go.kr/bbs/view.do?sCode=user&mId=307&mPid=208&bbsSeqNo=94&nttSeqNo=3186021) [Ministry of Science and ICT, Korean National Police Agency (July 21, 2025). Holding of a kickoff meeting for new tasks in Research and Development Tailored to Policing Scenes (Police Lab 3.0)]. 보도자료(2025. 7. 22. 조간) [press release (for morning papers of July 22, 2025)].
- [8] SWGDE (2025). [Best Practices for Maintaining the Integrity of Imagery, 17-I-001-1.1](https://www.swgde.org/wp-content/uploads/2025/03/2025-03-03-Best-Practices-for-Maintaining-the-Integrity-of-Imagery-17-I-001-1.1.pdf). SWGDE.
- [9] The Royal Society, Royal Society of Edinburgh (2022). [Forensic collision investigation: a primer for courts](https://royalsociety.org/-/media/about-us/programmes/science-and-law/des7309science-and-the-law-primercollision63101.pdf). The Royal Society — measuring the radius of curved marks.
