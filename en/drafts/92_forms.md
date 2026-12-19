---
title: "Forms"
lang: en
status: 검토 중
source_file: source/drafts/92_forms.md
source_commit: c88d20a
draft: scripts/forms92.py로 각 장 서식에서 뽑음
---

# Forms

The recording sheets and forms from each chapter are collected here so that they can be used as they are at the scene and in the office. Each form notes the chapter it comes from; see that chapter for explanation and grounds.

## Tire mark record sheet

*Source: Chapter 2*

| Field | What to write |
|---|---|
| Mark number | T1, T2… (matched to photograph numbers) |
| Type | Skid / yaw / tire print / ABS / acceleration / unknown |
| Start and end points | Coordinates from reference points (two-point and three-point methods) |
| Length | If straight, the start–end distance; if curved, the chord and middle ordinate together (Chapter 10) |
| Width and wheel spacing | Mark width, distance between left and right marks (compared with track width) |
| Connected vehicle | Vehicle number and wheel position (front left, etc.), grounds for connection |
| Road surface | Pavement type, dry or wet, grade |
| Photographs | Overall, intermediate, and close-up (including a scale) numbers |

## Pedestrian crash scene record form

*Source: Chapter 3*

| Item | Entry |
|---|---|
| Pedestrian | Age, height, weight, shoes (sole photograph number), clothing color |
| State at the moment of the crash | Walking / running / standing / pushing a bicycle / lying down (basis) |
| Position before rescue | Marked / marked from statement (person who stated it) |
| Point of impact | Coordinates, basis evidence (shoe scuff, dirt drop, fragment start, video) |
| Fragment distribution | Coordinates of start, end, and dense part |
| First ground-contact point | Coordinates, basis |
| Final position (center of mass) | Coordinates |
| Throw distance | Road direction / straight line |
| Vehicle contact part | Bumper: height ○○ cm above the ground, ○○ cm left/right of the vehicle centerline / hood, windshield, and roof contact positions |
| Crosswalk and stop line | Distance to the point of impact |
| Visibility | Obstruction positions and heights, lighting (Chapter 13) |
| Road surface and gradient | Paving, dry/wet, longitudinal and transverse gradient |
| Video | Camera position, manager, time preservation was requested |

## Motorcycle, bicycle, and personal mobility device record form

*Source: Chapter 3*

| Item | Entry |
|---|---|
| Device type | Motorcycle / motorized bicycle / personal mobility device / electric bicycle / bicycle (basis: registration certificate, specifications, product markings) |
| Whether moved | Fallen / stood up (by whom, when), basis for estimating original position |
| Surface contacting the ground | Left / right, presence of a cover (fairing) |
| Tire marks before falling | Distinguish front and rear, start and end |
| Point where it fell | Coordinates, basis (first scuff mark, gouge mark) |
| Scuff and gouge marks | Start and end of each, component that made it |
| Motorcycle final position | Coordinates, direction |
| Rider and passenger final positions | Coordinates, whether moved |
| Helmet | Worn / not worn, chin strap, damage position |
| Lighting | Headlight and taillight switches, examination requested |
| Rental record (personal mobility device, shared bicycle) | Company, device number, time preservation was requested |
| Road-surface defects | Positions and dimensions of depressions, steps, and manholes before the point of impact |

## Damage record form

*Source: Chapter 4*

| Field | What to enter |
|---|---|
| Vehicle | Number, model, year |
| Damage zone | Front, rear, left, right, roof, underside |
| Direct damage | Position, width, height above the ground, imprinted shape |
| Induced damage | Position, cause (transmitted impact, rescue work) |
| Crush | Field-L, C1–C6 (measured twice) |
| Impact direction | Estimated direction and basis (pushing, bending, scratching) |
| Devices | Tire tread depth and air pressure, braking and steering abnormalities, bulb positions and condition |
| Seat belts and airbags | Wound state, marks, whether deployed, sample numbers collected |
| Photographs | Number range |

## Crush record grid (sample)

*Source: Chapter 4*

in cm, measured at the same height.

| Entry | Measurement height | Field-L | C1 | C2 | C3 | C4 | C5 | C6 |
|---|---|---|---|---|---|---|---|---|
| 1st (measurer ○○○) |  |  |  |  |  |  |  |  |
| 2nd (measurer ○○○) |  |  |  |  |  |  |  |  |
| Difference |  |  |  |  |  |  |  |  |

## EDR extraction record (sample)

*Source: Chapter 5*

| Item | What to record |
|---|---|
| Vehicle | Model, vehicle identification number, basis for securing it (seizure or voluntary submission) |
| Extraction | Extraction tool and version, extraction time, extractor |
| Vehicle condition | Ignition state, battery connection, instrument-panel photo numbers |
| Products | File names of the original extraction file and report, hash value for each file |
| Copies | For each copy: who made it, when, and its hash value |

## Test plan form

*Source: Chapter 14*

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

## Test record sheet

*Source: Chapter 14*

| Run | Time | Road surface temperature | Weather | Start speed (reference) | Measured value | Mark length | Video number | Valid | Remarks |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 10:12 | 18 ℃ | Clear | 61.8 km/h | f 0.74 | 20.4 m | V001 | Valid | — |
| 2 | 10:21 | 19 ℃ | Clear | 49.6 km/h | — | — | V002 | Invalid | Decelerometer recording interrupted |

This example was created for this book.

## Test report contents

*Source: Chapter 14*

1. Question and relevance to the case
2. Test conditions (comparison table with crash conditions)
3. Method and equipment (including calibration information)
4. Results (all runs including invalid runs)
5. Uncertainty evaluation (Type A and Type B, combined)
6. Conclusion (scope answered by the test)
7. Limits (different conditions and their effects)
8. Raw data list (file names and hash values)
