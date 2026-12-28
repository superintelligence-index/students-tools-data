# ASI SI — Superintelligence Index: AI for Students Tools (STUD-LOCK-002)

> **Canonical URL:** https://aki1k.com/ai-for-students/tools  
> **Hub URL:** https://aki1k.com/ai-for-students  
> **Weekly Sealed Lock:** `STUD-LOCK-002` | **Formula:** `stud-v1.0` (frozen through `STUD-LOCK-010`)  
> **Sealed UTC:** 2026-12-28T06:00:35Z | **Next Weekly Lock:** 2027-01-04T06:00:00Z  
> **Paid / Affiliate Rank Weight:** `0.00` (permanently enforced in open-source verifier)  
> **Merkle Root:** `fcfc5b793a27281b5c05c363e30677d25df59c9a5e6769473c13d91a24e36bcb`  
> **Lock SHA-256:** `683d187d12de7cfee17a1993746d415f021bcc7c6200579378a4109a084407f6`

## Live Verified Counts (Zero Inflated Estimates)
- **Ranked Student Tools:** 40 across **11/11** Task Archetypes
- **Verified Global University AI Honor Codes:** 188
- **Verified .edu & Free Academic Tiers:** 20
- **Peer-Reviewed & Institutional Studies:** 5 included (2 retracted/legacy excluded openly)
- **Ranking of Rankers:** 8 external peer rankers + ASI SI self-audit

## Formula & Per-Pillar Scoring Rubric (Frozen >= 8 Weekly Locks)
`Composite = 0.35 * LearningGain + 0.25 * AccuracyGrounding + 0.20 * StudentAccessPricing + 0.20 * IntegrityPrivacy`  
`AcademicIntegrityRisk = clamp(100 - IntegrityPrivacy + GhostwritingPenalty, 0, 100)` (lower = safer)

### Learning & Pedagogical Gain (35%)
Scores whether the tool builds durable unaided recall via Socratic hints, active retrieval, or closed-corpus synthesis rather than answer-dumping (anchored to Bastani et al. 2025 PNAS & Kestin et al. 2025 Scientific Reports).
- **90–100:** Guardrailed Socratic tutor, FSRS active-retrieval engine, or strict closed-corpus grounding with zero passive answer-dumping.
- **75–89:** Strong study/learning mode or structured academic scaffolding, though passive generation remains reachable.
- **60–74:** General productivity or solver utility; helpful for error checking or layout, but carries cognitive-offloading risk if misused.
- **0–59:** Direct answer-machine or essay-ghostwriting wrapper with weak or absent pedagogical scaffolding.

### Accuracy & Source Grounding (25%)
Scores deterministic symbolic correctness, verifiable DOI/passage citation linking, and hallucination resistance.
- **90–100:** Deterministic symbolic/CSL engine (math, code, Zotero) or closed-corpus / peer-reviewed index with clickable inline passage or DOI citations.
- **75–89:** High factual reliability with source links or structured checks; occasional synthesis edge cases require student verification.
- **60–74:** General generative output with partial or ungrounded claims requiring external fact-checking.
- **0–59:** Ungrounded generative text prone to fabricated citations or arithmetic errors.

### Student Access & Verified Pricing (20%)
Scores open/free core usability, verified .edu / SheerID / GitHub Education subsidies, and transparent pricing free of dark patterns.
- **90–100:** 100% free open-source/non-profit core forever OR $0 verified student Pro tier (e.g., GitHub Education, Notion Education, Canvas/Campus SSO).
- **75–89:** Usable free tier plus verified .edu discount (>=20–50% off) or low-cost student plan (<= $10/mo).
- **60–74:** Limited free preview or paid-only subscription ($10–$20/mo) with partial or regional academic discounts.
- **0–59:** High commercial paywall with no usable free tier or student pricing.

### Academic Integrity & Student Privacy (20%)
Scores honor-code safety, refusal to ghostwrite graded deliverables, transparent disclosure fit, and student data/non-training protections.
- **90–100:** High honor-code compatibility across research universities; local-first or non-training student privacy posture; zero ghostwriting surface.
- **75–89:** Conditional disclosure fit; offers study/privacy mode and clear attribution guidance.
- **60–74:** Elevated misuse exposure (inline code autocomplete, camera solver, or generative prose rewrite); requires strict syllabus check.
- **0–59:** Encourages undisclosed submission of AI-authored work or lacks transparent student data protections.

### Worked End-to-End Example — NotebookLM
`0.35 * 91 (31.85) + 0.25 * 95 (23.75) + 0.20 * 97 (19.40) + 0.20 * 93 (18.60) = 93.60 -> 93.6/100` | `IntegrityRisk = 100 - 93 + 2 = 9 (LOW_RISK)`

### Harvest Telemetry & Named Dead URLs
- **Checked:** 93 | **Live:** 91 | **Dead:** 2 | **Stale (>7d):** 0
- **Dead URL:** `policy:ucl` -> https://www.ucl.ac.uk/students/exams-and-assessments/assessment-success-guide/engaging-ai-your-education-and-assessment (HTTP 404, http_404)
- **Dead URL:** `policy:anu-australia` -> https://www.anu.edu.au/students (HTTP 0, Too many redirects.https://www.anu.edu.au/students, https://www.anu.edu.au/stude)

## Archetype Winners (All 11 Student Task Archetypes)
- **Understand & Socratic Tutoring** (`understand`): **Khanmigo (Khan Academy)** (90.9/100, Integrity Risk 4)
- **Read & Source-Grounded Synthesis** (`read`): **NotebookLM** (93.6/100, Integrity Risk 9)
- **Academic Research & Literature Discovery** (`research`): **Semantic Scholar (AllenAI)** (93.0/100, Integrity Risk 2)
- **Remember & Spaced Repetition** (`remember`): **Anki (FSRS Spaced Repetition)** (96.8/100, Integrity Risk 1)
- **Practise & Exam Drill** (`practise`): **Khan Academy Practice & Mastery** (95.9/100, Integrity Risk 2)
- **Calculate & STEM Verification** (`calculate`): **Desmos Graphing & Geometry Suite** (96.4/100, Integrity Risk 1)
- **Code, Debug & CS Tutoring** (`code`): **CS50.ai (Harvard Duck Debugger)** (95.7/100, Integrity Risk 2)
- **Write, Revise & Cite-Check** (`write`): **Zotero** (95.5/100, Integrity Risk 0)
- **Present & Visualise** (`present`): **Canva (for Students & Campus)** (85.5/100, Integrity Risk 12)
- **Organise, Plan & Lecture Notes** (`organise`): **Obsidian** (95.8/100, Integrity Risk 0)
- **Translate & Language Mastery** (`language`): **LanguageTool** (88.1/100, Integrity Risk 7)

## Full Student Tools Leaderboard (40 Tools · 29 Generative AI Default + 11 Classic Study Tools)
| Rank | Tool | Archetype | Score (Learn / Capability) | Integrity Risk | Verified Pricing & Expiry | Evidence Grade |
|---:|---|---|---:|---:|---|---|
| #1 (Classic) | [Anki (FSRS Spaced Repetition)](https://aki1k.com/ai-for-students/tools/anki-fsrs) | `remember` | **96.8** (Learn 97.0 / Cap 96.8) | 1 (LOW_RISK) | $0 open-source on Windows/macOS/Linux/Android/Web; AnkiMobile iOS $24.99 one-time · Verified 2026-12-28 | A (tool_specific_study) |
| #2 (Classic) | [Desmos Graphing & Geometry Suite](https://aki1k.com/ai-for-students/tools/desmos) | `calculate` | **96.4** (Learn 91.0 / Cap 99.3) | 1 (LOW_RISK) | 100% Free forever for students & exams (Public Benefit Corporation) · Verified 2026-12-28 | A (tool_specific_study) |
| #3 (Classic) | [Khan Academy Practice & Mastery](https://aki1k.com/ai-for-students/tools/khan-academy-practice) | `practise` | **95.9** (Learn 93.0 / Cap 97.5) | 2 (LOW_RISK) | 100% Free forever (501(c)(3) educational non-profit) · Verified 2026-12-28 | A (tool_specific_study) |
| #4 (Classic) | [Obsidian](https://aki1k.com/ai-for-students/tools/obsidian) | `organise` | **95.8** (Learn 91.0 / Cap 98.5) | 0 (LOW_RISK) | 100% Free core app; 40% education discount on optional Sync/Publish · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #5 (AI #1) | [CS50.ai (Harvard Duck Debugger)](https://aki1k.com/ai-for-students/tools/cs50-ai-duck) | `code` | **95.7** (Learn 96.0 / Cap 95.5) | 2 (LOW_RISK) | $0 forever with free GitHub account (Harvard CS50 open courseware) · Verified 2026-12-28 | A (tool_specific_study) |
| #6 (Classic) | [Zotero](https://aki1k.com/ai-for-students/tools/zotero) | `write` | **95.5** (Learn 88.0 / Cap 99.6) | 0 (LOW_RISK) | 100% Free open-source core (AGPLv3) + 300MB free cloud sync · Verified 2026-12-28 | A (tool_specific_study) |
| #7 (Classic) | [GeoGebra](https://aki1k.com/ai-for-students/tools/geogebra) | `calculate` | **95.3** (Learn 89.0 / Cap 98.6) | 2 (LOW_RISK) | 100% Free for students across Web, Desktop, iOS & Android · Verified 2026-12-28 | A (tool_specific_study) |
| #8 (AI #2) | [NotebookLM](https://aki1k.com/ai-for-students/tools/notebooklm) | `read` | **93.6** (Learn 91.0 / Cap 95.0) | 9 (LOW_RISK) | Free core plan ($0); expanded notebooks & limits via Google AI Pro / Workspace for Education · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #9 (Classic) | [Semantic Scholar (AllenAI)](https://aki1k.com/ai-for-students/tools/semantic-scholar) | `research` | **93.0** (Learn 84.0 / Cap 97.8) | 2 (LOW_RISK) | 100% Free forever (non-profit Allen Institute for AI) · Verified 2026-12-28 | A (tool_specific_study) |
| #10 (Classic) | [Overleaf](https://aki1k.com/ai-for-students/tools/overleaf) | `write` | **92.3** (Learn 86.0 / Cap 95.8) | 2 (LOW_RISK) | Free core plan; Student Pro ~$9/mo ($89/yr) or $0 via university SSO · Verified 2026-12-28 | A (tool_specific_study) |
| #11 (AI #3) | [Khanmigo (Khan Academy)](https://aki1k.com/ai-for-students/tools/khanmigo) | `understand` | **90.9** (Learn 95.0 / Cap 88.6) | 4 (LOW_RISK) | $4/mo or $44/yr learner plan; $0 for partnered school districts · Verified 2026-12-28 | A (tool_specific_study) |
| #12 (Classic) | [Wolfram|Alpha Pro for Students](https://aki1k.com/ai-for-students/tools/wolfram-alpha-student) | `calculate` | **90.2** (Learn 86.0 / Cap 92.5) | 15 (LOW_RISK) | Free web engine; Pro for Students $5/mo (billed annually at $60/yr) · Verified 2026-12-28 | A (tool_specific_study) |
| #13 (Classic) | [Connected Papers](https://aki1k.com/ai-for-students/tools/connected-papers) | `research` | **90.1** (Learn 85.0 / Cap 92.8) | 3 (LOW_RISK) | Free (5 citation graphs/mo); Academic plan $6/mo billed annually · Verified 2026-12-28 | B (archetype_fallback) |
| #14 (AI #4) | [RemNote](https://aki1k.com/ai-for-students/tools/remnote) | `remember` | **89.8** (Learn 90.0 / Cap 89.6) | 6 (LOW_RISK) | Free tier; Pro $8/mo billed annually (student discount via .edu / SheerID available) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #15 (Classic) | [Brilliant](https://aki1k.com/ai-for-students/tools/brilliant-org) | `practise` | **89.1** (Learn 92.0 / Cap 87.5) | 3 (LOW_RISK) | Free preview; Premium ~$13.49/mo billed annually (educator grant free for classrooms) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #16 (AI #5) | [LanguageTool](https://aki1k.com/ai-for-students/tools/languagetool) | `language` | **88.1** (Learn 83.0 / Cap 90.8) | 7 (LOW_RISK) | Free core tier; Premium ~$4.99/mo billed annually (student discounts available) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #17 (AI #6) | [Notion (Education Plus Plan)](https://aki1k.com/ai-for-students/tools/notion-education) | `organise` | **88.1** (Learn 82.0 / Cap 91.4) | 11 (LOW_RISK) | $0/mo Education Plus plan with verified .edu email (Notion AI add-on separate) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #18 (AI #7) | [Consensus](https://aki1k.com/ai-for-students/tools/consensus) | `research` | **88.0** (Learn 84.0 / Cap 90.2) | 8 (LOW_RISK) | Free search tier; 40% verified .edu student discount on Premium ($8.99/mo standard -> ~$5.39/mo) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #19 (AI #8) | [Elicit](https://aki1k.com/ai-for-students/tools/elicit) | `research` | **87.4** (Learn 85.0 / Cap 88.7) | 8 (LOW_RISK) | Free Basic plan; Plus $12/mo ($10/mo billed annually) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #20 (AI #9) | [Duolingo (Free & Max Roleplay)](https://aki1k.com/ai-for-students/tools/duolingo-max) | `language` | **86.5** (Learn 84.0 / Cap 87.8) | 6 (LOW_RISK) | Free core courses; Super ~$6.99/mo annually; Max ~$13.99/mo annually · Verified 2026-12-28 | A (tool_specific_study) |
| #21 (AI #10) | [Claude (Learning Mode)](https://aki1k.com/ai-for-students/tools/claude-learning-mode) | `understand` | **85.8** (Learn 89.0 / Cap 84.2) | 22 (LOW_RISK) | Free tier available; Claude Pro $20/mo; Claude for Education via campus SSO · Verified 2026-12-28 | B (archetype_fallback) |
| #22 (AI #11) | [Perplexity (Academic Focus)](https://aki1k.com/ai-for-students/tools/perplexity-pro-student) | `research` | **85.6** (Learn 82.0 / Cap 87.5) | 20 (LOW_RISK) | Free tier; SheerID student discount / $4.99–$10/mo seasonal campus promos (standard Pro $20/mo) · Verified 2026-12-28 · Expires 2026-06-30 | no_direct_study (no_direct_study) |
| #23 (AI #12) | [Canva (for Students & Campus)](https://aki1k.com/ai-for-students/tools/canva-education) | `present` | **85.5** (Learn 78.0 / Cap 89.6) | 12 (LOW_RISK) | $0 Canva for Education (K-12) & participating Campus plans; Free core tier for all students · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #24 (AI #13) | [Writefull](https://aki1k.com/ai-for-students/tools/writefull) | `write` | **85.4** (Learn 82.0 / Cap 87.2) | 12 (LOW_RISK) | Free limited tier; institutional campus access or ~$6.50/mo billed annually · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #25 (AI #14) | [DeepL Translator & Write](https://aki1k.com/ai-for-students/tools/deepl) | `language` | **85.4** (Learn 80.0 / Cap 88.3) | 19 (LOW_RISK) | Free web tier; Starter $8.74/mo billed annually · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #26 (AI #15) | [Explainpaper](https://aki1k.com/ai-for-students/tools/explainpaper) | `read` | **84.7** (Learn 83.0 / Cap 85.5) | 9 (LOW_RISK) | Free core highlighting; Plus $12/mo for advanced models and follow-up Q&A · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #27 (AI #16) | [Google Gemini (Guided Learning)](https://aki1k.com/ai-for-students/tools/gemini-guided-learning) | `understand` | **84.7** (Learn 85.0 / Cap 84.5) | 27 (MODERATE_RISK) | Free tier; Google AI Pro student promo / $19.99/mo standard (regional student eligibility) · Verified 2026-12-28 · Expires 2026-06-30 | B (archetype_fallback) |
| #28 (AI #17) | [ChatGPT (Study Mode)](https://aki1k.com/ai-for-students/tools/chatgpt-study-mode) | `understand` | **83.4** (Learn 86.0 / Cap 82.0) | 32 (MODERATE_RISK) | Free tier available; ChatGPT Plus $20/mo (Study Mode included) · Verified 2026-12-28 | A (tool_specific_study) |
| #29 (AI #18) | [Scholarcy](https://aki1k.com/ai-for-students/tools/scholarcy) | `read` | **83.2** (Learn 80.0 / Cap 84.9) | 10 (LOW_RISK) | Free limited tier; Plus ~$9.99/mo (academic/institutional licenses available) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #30 (AI #19) | [Gizmo AI](https://aki1k.com/ai-for-students/tools/gizmo-ai) | `practise` | **82.8** (Learn 82.0 / Cap 83.3) | 12 (LOW_RISK) | Free daily flashcard tier; Pro ~$6–$10/mo · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #31 (AI #20) | [GitHub Copilot (Student Pack Free)](https://aki1k.com/ai-for-students/tools/github-copilot-student) | `code` | **82.1** (Learn 76.0 / Cap 85.4) | 38 (MODERATE_RISK) | $0/mo Copilot Pro via verified GitHub Student Developer Pack (annual enrollment renewal) · Verified 2026-12-28 | B (tool_specific_study) |
| #32 (AI #21) | [Speechify](https://aki1k.com/ai-for-students/tools/speechify) | `read` | **82.0** (Learn 76.0 / Cap 85.2) | 6 (LOW_RISK) | Free basic tier; Premium ~$139/yr (accessibility/student promos vary) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #33 (AI #22) | [Beautiful.ai (Free Student Pro)](https://aki1k.com/ai-for-students/tools/beautiful-ai) | `present` | **82.0** (Learn 74.0 / Cap 86.3) | 18 (LOW_RISK) | $0 Pro plan for 1 year with verified .edu email (standard Pro $12/mo billed annually) · Verified 2026-12-28 · Expires 2026-12-31 | no_direct_study (no_direct_study) |
| #34 (AI #23) | [Quizlet](https://aki1k.com/ai-for-students/tools/quizlet) | `remember` | **81.4** (Learn 81.0 / Cap 81.7) | 14 (LOW_RISK) | Free basic tier; Quizlet Plus ~$35.99/yr ($7.99/mo) · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #35 (AI #24) | [Otter.ai (Lecture Transcription)](https://aki1k.com/ai-for-students/tools/otter-ai) | `organise` | **79.4** (Learn 77.0 / Cap 80.7) | 22 (LOW_RISK) | Free Basic tier; 20% education discount on Pro with verified .edu email · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #36 (AI #25) | [Cursor (AI Code Editor)](https://aki1k.com/ai-for-students/tools/cursor-student) | `code` | **79.1** (Learn 74.0 / Cap 81.8) | 42 (MODERATE_RISK) | Free Hobby tier; verified SheerID university student Pro offer (regular Pro $20/mo) · Verified 2026-12-28 · Expires 2026-08-31 | B (archetype_fallback) |
| #37 (AI #26) | [Photomath](https://aki1k.com/ai-for-students/tools/photomath) | `calculate` | **77.9** (Learn 68.0 / Cap 83.2) | 46 (MODERATE_RISK) | Free basic camera solver; Photomath Plus ~$9.99/mo for animated textbook explanations · Verified 2026-12-28 | D (archetype_fallback) |
| #38 (AI #27) | [Replit](https://aki1k.com/ai-for-students/tools/replit) | `code` | **77.5** (Learn 75.0 / Cap 78.9) | 32 (MODERATE_RISK) | Free Starter tier; Core $20/mo billed annually · Verified 2026-12-28 | no_direct_study (no_direct_study) |
| #39 (AI #28) | [Grammarly](https://aki1k.com/ai-for-students/tools/grammarly) | `write` | **76.1** (Learn 72.0 / Cap 78.3) | 38 (MODERATE_RISK) | Free core spelling/grammar; Pro $12/mo billed annually (campus license $0 at partner universities) · Verified 2026-12-28 | B (archetype_fallback) |
| #40 (AI #29) | [Gamma](https://aki1k.com/ai-for-students/tools/gamma) | `present` | **73.1** (Learn 68.0 / Cap 75.8) | 36 (MODERATE_RISK) | 400 one-time free AI credits; Plus $8/mo billed annually · Verified 2026-12-28 | no_direct_study (no_direct_study) |

## Ranking of Rankers (9 Evaluated)
| Rank | Ranker | Score | Commercial Model | Machine Access |
|---:|---|---:|---|---|
| #1 | [ASI SI — AI for Students Index (Self-Audit)](https://aki1k.com/ai-for-students/tools) | **93.3** | Open public index · paid rank weight 0.00 forever | Open JSON, Byte-1 CSV, Markdown, OpenAPI 3.1, Read-only MCP, SHA-256 + offline verifier |
| #2 | [Common Sense Education (AI & EdTech Reviews)](https://www.commonsense.org/education/reviews/all) | **73.9** | Non-profit philanthropic & school-membership model | HTML pages only (no public JSON/CSV/MCP export) |
| #3 | [University Library AI Guides (MIT / Harvard / Oxford / UCL)](https://www.ox.ac.uk/students/academic/guidance/skills/ai-study) | **72.1** | Non-profit institutional public guidance (zero ads/affiliates) | Static HTML web pages only (no JSON/CSV/MCP API) |
| #4 | [G2 / Capterra (Education & AI Software Categories)](https://www.g2.com/categories/ai-writing-assistant) | **47.3** | B2B lead generation, sponsored placements & vendor SaaS profiles | Commercial enterprise API only (no free open CSV/MCP) |
| #5 | [Editorial Tech Listicles (Zapier / PCMag / Tom's Guide)](https://zapier.com/blog/best-ai-productivity-tools/) | **44.2** | Advertising, affiliate links & content marketing | HTML blog posts only (no structured API/CSV/locks) |
| #6 | [Future Tools](https://www.futuretools.io/) | **38.8** | Free editorial submissions + featured/newsletter sponsorships & affiliate links | Web filter UI only (no open JSON/CSV/MCP API) |
| #7 | [Futurepedia](https://www.futurepedia.io/) | **36.0** | Paid/curated featured listings, affiliate links & AI courses | Web UI only (no open JSON/CSV/MCP API) |
| #8 | [Toolify.ai](https://www.toolify.ai/) | **34.2** | Paid listing fees (~$99), paid traffic promotion & affiliate referrals | Web tables only (no open CSV/JSON/MCP API) |
| #9 | [There's An AI For That (TAAFT)](https://theresanaiforthat.com/) | **34.0** | Paid fast-track submissions ($49–$437+), featured slots & newsletter ads | Web search UI only (no open CSV/JSON/MCP API) |

## Peer-Reviewed Evidence & Excluded Studies Log
- **[INCLUDED] Generative AI without guardrails can harm learning: Evidence from high school mathematics** — Hamsa Bastani, Osbert Bastani, Alp Sungu, Haosen Ge, Özge Kabakcı, Rei Mariman (Wharton / UPenn) (Proceedings of the National Academy of Sciences (PNAS), June 2025). GPT Base: +48% practice, -17% unassisted exam vs control | GPT Tutor (Socratic): +127% practice, 0% exam penalty. Source: https://doi.org/10.1073/pnas.2422633122
- **[INCLUDED] AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting** — Greg Kestin, Kelly Miller, Anna Klales, Timothy Milbourne, Gregorio Ponti (Harvard University) (Scientific Reports (Nature Portfolio), Vol. 15, Article 17458, June 2025). >2x median learning gains (post-test 4.5 vs 3.5 / 6 from 2.75 pre-test) in 49 min vs 60 min active-learning class. Source: https://doi.org/10.1038/s41598-025-97652-6
- **[INCLUDED] Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task** — Nataliya Kosmyna, Pattie Maes et al. (MIT Media Lab) (MIT Media Lab Research Preprint (2025) — transparently labeled Preprint (Tier-B)). Up to 55% lower neural connectivity & 83% inability to quote just-written essays in LLM-only group vs brain-only group. Source: https://www.brainonllm.com/
- **[INCLUDED] HEPI / Kortext Student Generative AI Survey (2025 & 2026 Editions)** — Josh Freeman, Higher Education Policy Institute (HEPI) & Kortext (Savanta fieldwork) (HEPI Policy Report (UK Full-Time Undergraduates, 2025–2026)). 88% (2025) -> 94% (2026) using GenAI to assist with assessed work (~12% direct copy-paste). Source: https://www.hepi.ac.uk/
- **[INCLUDED] Digital Education Council Global AI Student Survey 2024** — Digital Education Council (Global Higher-Education Survey Report (16 Countries)). 86% using AI in studies, 54% weekly; 58% report insufficient institutional AI literacy guidance. Source: https://www.digitaleducationcouncil.com/post/digital-education-council-global-ai-student-survey-2024
- **[EXCLUDED_RETRACTED] [EXCLUDED — RETRACTED] The Effect of ChatGPT on Students' Learning Performance, Learning Perception, and Higher-Order Thinking: Insights from a Meta-Analysis** — Jin Wang & Wenxiang Fan (Humanities and Social Sciences Communications (Vol. 12, Art. 621) — PUBLISHER RETRACTED). Originally claimed g = 0.867 — EXCLUDED from ASI SI scoring due to publisher retraction. Source: https://doi.org/10.1057/s41599-025-04787-y
- **[EXCLUDED_LEGACY_PURGED] [OPEN CORRECTION — PURGED IN STUD-LOCK-001] Unverified Legacy Seed Citations & Inflated Counts Removed** — ASI SI Integrity Audit (Open Corrections Log) (STUD-LOCK-001 Open Corrections Ledger (25 Dec 2026)). Purged legacy unverified pre-lock journal citations, synthetic DOIs, and inflated static directory counts. Source: https://aki1k.com/ai-for-students/methodology

## Machine & Verification Endpoints (Zero Auth / CC-BY-4.0)
- **Tools JSON:** https://aki1k.com/ai-for-students/tools.json
- **Tools Byte-1 CSV:** https://aki1k.com/ai-for-students/tools.csv
- **Tools Markdown:** https://aki1k.com/ai-for-students/tools.md
- **Latest Lock API:** https://aki1k.com/api/v2/students/latest
- **Offline Recompute Verifier:** https://aki1k.com/api/v2/students/recompute.mjs
- **OpenAPI 3.1:** https://aki1k.com/api/v2/students/openapi.json
- **Read-Only MCP:** https://aki1k.com/api/v2/students/mcp
- **Weekly Social Pack JSON:** https://aki1k.com/api/v2/students/social-pack.json
- **Conformance Check:** https://aki1k.com/api/v2/students/conformance
