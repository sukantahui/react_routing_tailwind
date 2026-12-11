# GATE CSE 2027 – Question Sets & Teaching Segments Continuation Plan

> **Purpose:** Blueprint enabling any developer or AI agent to continue expanding GATE CSE 2027 **Segment 1 Question Sets** (20 Question Sets per subject) and later build **Segments 2+** conceptual teaching modules without losing context or breaking conventions.
>
> **Source Course Outline:** [GATE_CSE_2027_Detailed_Course.txt](./GATE_CSE_2027_Detailed_Course.txt)  
> **Track Config:** `src/components/study/GATE/gate-roadmap.json`  
> **Routes:** `/gate/roadmap` · `/gate/module/:slug` · `/gate/topic/:moduleSlug/:topicIndex`

---

## 1. Strict Organizational Rule (User Architectural Mandate)

1. **ONLY Segment 1 (`gate-segment-1-question-sets`) contains Question Set Modules** (`001_001_` through `001_012_`).
2. **Segments 2+ are reserved exclusively for future full-length subject teaching/lecture modules** (kept cleanly empty `modules: []` until teaching lessons are authored).
3. **Segment 1 · Module 1 (`001_001_c-programming-gate-question-sets`) = C Programming (Priority #1)**:
   - Contains **20 Question Sets (`Topic0.jsx` through `Topic19.jsx`)** totaling **400 unique GATE MCQ / MSQ / NAT problems** (`20` per set) with answers and step-by-step traces (`cSetsPart1.js`, `cSetsPart2.js`, `cSetsExtra1to5.js`, `cSetsExtra6to10.js`, `cSetsExtra11to15.js`, `cSetsExtra16to20.js`).
4. **All Remaining Subjects in Segment 1 (`001_002_` through `001_012_`) follow the EXACT SAME 20-Set Method**:
   - Each subject module lives under `src/components/study/GATE/topics/001_<MMM>_<subject>-gate-question-sets/`
   - Target per subject module: **20 Question Sets (`Topic0.jsx` .. `Topic19.jsx`)**, with **20 GATE-Exam-standard questions in EVERY set** (`400` questions per complete subject module).

---

## 2. Official GATE CSE Exam Blueprint (Verified Pattern)

| Item | Specification |
| :--- | :--- |
| **Total Questions / Marks** | **65 Questions · 100 Marks · 180 Minutes** |
| **Section Weightage** | **General Aptitude:** 15 Marks · **Engg Math:** ~13 Marks · **Core CSE:** ~72 Marks |
| **MCQ** | 4 options, 1 correct. Wrong = `-1/3` (1M) or `-2/3` (2M). |
| **MSQ** | 4 options, >=1 correct. Exact match required; **0 negative marking**. |
| **NAT** | Numerical value / range. **0 negative marking**. |

---

## 3. Naming & Slug Guard Note (`StudyTopicView.jsx`)

- `StudyTopicView.jsx` restricts any slug starting with `006_` or segmentId containing `segment-6` / `006` to Teacher/Admin login (intended for CBSE Class 12 sample papers).
- Because all Question Set modules live inside **Segment 1**, their slugs start with **`001_`** (`001_001_`..`001_012_`), and Segments 2+ use descriptive teaching IDs (`gate-teaching-coa`, etc.) — **zero `006_` auth clash**!

---

## 4. Segment 1 Subject Modules Checklist (20 Question Sets Per Subject Target)

| Order | Module Slug | Subject | Live Sets | Next Action for Resuming Agent |
| :---: | :--- | :--- | :---: | :--- |
| **1 (P1)** | `001_001_c-programming-gate-question-sets` | **C Programming** *(Subject 4, Modules 1–7)* | **40 / 40 Sets × 20 Qs `[x]`** (800 Qs) | Complete! (20 Topic Sets + 20 Mixed Practice Sets) |
| **2 (P2)** | `001_002_data-structures-gate-question-sets` | **Data Structures** *(Subject 4, Modules 8–10)* | **40 / 40 Sets × 20 Qs `[x]`** (800 Qs) | Complete! (20 Topic Sets + 20 Mixed Practice Sets) |
| **3 (P3)** | `001_003_algorithms-gate-question-sets` | **Algorithms** *(Subject 5, Modules 1–7)* | **40 / 40 Sets × 20 Qs `[x]`** (800 Qs) | Complete! (20 Topic Sets + 20 Mixed Practice Sets) |
| **4 (P4)** | `001_004_engineering-math-gate-question-sets` | **Engineering Mathematics** *(Subject 1, Modules 1–6)* | **40 / 40 Sets × 20 Qs `[x]`** (800 Qs) | Complete! (20 Topic Sets + 20 Mixed Practice Sets) |
| **5 (P5)** | `001_005_digital-logic-gate-question-sets` | **Digital Logic** *(Subject 2, Modules 1–6)* | **20 / 20 Sets × 20 Qs `[x]`** (400 Qs) | Done (Sets 1–20 complete) |
| **6 (P6)** | `001_006_coa-gate-question-sets` | **Computer Organization & Arch** *(Subject 3, Modules 1–7)* | **20 / 20 Sets × 20 Qs `[x]`** (400 Qs) | Done (Sets 1–20 complete) |
| **7 (P7)** | `001_007_toc-gate-question-sets` | **Theory of Computation** *(Subject 6, Modules 1–7)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |
| **8 (P8)** | `001_008_compiler-design-gate-question-sets` | **Compiler Design** *(Subject 7, Modules 1–6)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |
| **9 (P9)** | `001_009_operating-systems-gate-question-sets` | **Operating Systems** *(Subject 8, Modules 1–7)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |
| **10 (P10)** | `001_010_dbms-gate-question-sets` | **DBMS** *(Subject 9, Modules 1–7)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |
| **11 (P11)** | `001_011_computer-networks-gate-question-sets` | **Computer Networks** *(Subject 10, Modules 1–8)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |
| **12 (P12)** | `001_012_general-aptitude-gate-question-sets` | **General Aptitude** *(Subject 11, Modules 1–6)* | **1 / 20 Sets × 20 Qs `[ ]`** (20 Qs) | Expand Sets 2–20 (20 Qs per set) |

---

## 5. Exact How-To: Expanding a Subject Module to 20 Question Sets (Same Method as C)

Look at `src/components/study/GATE/components/cTopicHelper.js`, `cSetsPart1.js`, `cSetsPart2.js`, and `cSetsExtra*.js` as the reference pattern:

1. Create `components/<subj>SetsPart1.js` (Sets 1–10) and `<subj>SetsPart2.js` (Sets 11–20) — or split 5-set expansion modules — with **exact `20` MCQ/MSQ/NAT questions per set** matching the schema:
   `{ id, qType: "MCQ"|"MSQ"|"NAT", marks: 1|2, yearTag, syllabusTopic, question, code?, options?, answer, explanation }`
2. Create `components/<subj>TopicHelper.js` exporting `get<Subj>SetData(setIndex)` (supplying `setIndex`, `totalSets: 20`, `setTitles`, `meta`, `syllabusChecklist`, `keyTraps`, `questions`, `noteText`).
3. Generate `Topic0.jsx` .. `Topic19.jsx` inside `topics/001_<MMM>_<subj>-gate-question-sets/`, each calling `<GateSyllabusTopicPage data={get<Subj>SetData(i)} />`.
4. Add the 20 set titles into `modules[idx].topics` inside `gate-roadmap.json`.
5. Update the progress table in this file (`1 / 20` -> `20 / 20 [x]`).
6. Validate `gate-roadmap.json` (`JSON.parse`), run `esbuild.transform` (`warnings=0`), and test `/gate/roadmap` + `/gate/topic/001_<MMM>_.../{0,19}` in headless Chromium Playwright (`BROWSER_ERRORS=0`).
