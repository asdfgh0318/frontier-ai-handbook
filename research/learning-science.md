# Learning science and learning-product design. Source extracts and design decisions

Status: research file, written 2026-12-10. It is a derived document. The downloaded files named in section 1 are authoritative; where this file and a source disagree, the source governs. Re-check this file if a source listed as missing in section 1.3 is later supplied (several would change the strength ratings in section 3).

Scope: what the science of learning says, how the strongest learning products are laid out, and what follows for THIS handbook: one adult programmer, phone-first, self-paced, technical material with interactive figures and labs. This file contains research and recommendations only. It changes no site code.

## 0. How to use this file

- Every quoted passage in section 2 was checked by script against the local copy of its source (`research/learning-raw/verify_quotes.py`; it prints one line per quote and must end in `FAILED 0`). The check ignores case, whitespace, punctuation, hyphenation and accents, because PDF extraction breaks those. Letters and digits must match exactly. In three PDFs the extraction prints `=` as `5`; the quotes here restore `=` and the checker allows for it.
- "PDF p.N" is the page index in the downloaded PDF, not the journal page number.
- "Establishes" lines are my one-line readings. Anything the quote does not itself say is marked "inference".
- Depth of reading is stated per source in section 1. Where it says "abstract and targeted passages", I searched the full text for the claims I needed and read those passages; I did not read the paper end to end. I make no claim beyond the quoted passages.
- Product pages describe intent, written by the people selling the product. They are evidence of what a product does and why its makers say so. They are not evidence that the pattern works. Section 3 keeps the two apart.
- Who was studied: almost all of the experimental evidence below comes from school pupils and undergraduates, in laboratories or classrooms, with a teacher or experimenter setting the pace. Nothing here was measured on a self-paced adult programmer reading on a phone. Every design decision in section 3 is an extrapolation in that respect, and says so once here rather than twenty times below.

## 0.1 The findings in ten points

1. Trying to recall something strengthens memory of it more than reading it again, and the advantage shows on delayed tests, not immediate ones. Meta-analyses put it near g = 0.5 (ROW, YANG). Feedback after the attempt made it larger in one meta-analysis (ROW) and made no difference in another (ADE). See 2.1.
2. Spreading practice over time beats massing it, and the best gap grows with how long you want to remember. Costs of a gap that is too short are much larger than costs of one that is too long (CEP08). Whether gaps should expand or stay equal is unsettled; what matters is that they are long (KBA11, CARP). See 2.2.
3. Learners misjudge all of this. They rate massing, rereading and fluent lectures as more effective while their own scores show the opposite (RK06, KOB08, KB11, DESL). A design that lets the reader steer by feel will steer wrong. See 2.4.
4. Mixing problem types during practice lowers practice scores and raises later test scores, mainly where the reader must tell similar things apart. It is not a general rule: for word lists blocking won, and for expository text the result is ambiguous (BRUN). See 2.3.
5. Novices learn more from studying worked examples than from solving the same problems, and best from examples whose steps are faded out one at a time. The advantage reverses as the learner gains knowledge (SWE, REN, KAL). See 2.5.
6. Mayer's multimedia findings (small learner-paced segments, names of parts taught first, nothing decorative, labels next to the thing labelled) all come from one research group's short lessons, with large effect sizes from few experiments each (MM). Directionally they agree with cognitive load theory. See 2.6.
7. Clicking and dragging is not learning. ICAP separates manipulating (active) from generating something new (constructive) and predicts more learning from the second (ICAP). Prompted self-explanation has a pooled g = .55 (BIS). A figure that asks for a prediction first moves the reader from the first mode to the second. See 2.7.
8. Attempting a question before being taught the answer helps later learning of that answer, provided feedback follows (RICH, KHB). The classroom evidence grade is low (IES). Productive failure works when the follow-up instruction builds on the learner's attempt and tends to fail when it does not (SK19). Unguided discovery is worse than guided instruction for novices (KSC). See 2.8.
9. Bloom's two-sigma figure rests on two dissertations with narrow tests and extra testing and feedback for the tutored group; meta-analyses of tutoring find about a third of a standard deviation, and group mastery learning shows essentially nothing on standardised tests (BLOOM, VONH, SLAV). Mastery gating is a reasonable ordering device, not a proven accelerator. See 2.9.
10. Streaks, points and leaderboards are measured almost entirely on engagement and retention of users, not on learning. Broken streaks reduce engagement; being able to repair them softens that (SB23, DUO). The one gamification meta-analysis retrieved reports a large pooled effect with an effect near zero for higher-education users (LI23). See 2.10.

## 1. Source table

All accessed 2026-12-10. Local paths are relative to `/home/adam/ŻYCIE/VIBECODING/FRONTIER/`. Each PDF has a `.txt` (layout) and `.raw.txt` (reading order) extraction beside it.

### 1.1 Papers and reports (PART 1)

| ID | Source | Retrieved from | Depth read | Local path |
|---|---|---|---|---|
| DUN | Dunlosky, Rawson, Marsh, Nathan, Willingham 2013, "Improving Students' Learning With Effective Learning Techniques", Psychol. Sci. Public Interest 14(1). DOI 10.1177/1529100612453266 | wku.edu mirror | summary, ratings table, sections on practice testing, distributed practice, rereading, self-explanation | papers/ls-dunlosky2013.pdf |
| DH | Donoghue and Hattie 2021, "A Meta-Analysis of Ten Learning Techniques", Front. Educ. DOI 10.3389/feduc.2021.581216 | frontiersin.org | abstract | papers/ls-donoghue-hattie2021.pdf |
| RK06 | Roediger and Karpicke 2006, "Test-Enhanced Learning", Psychol. Sci. 17(3). DOI 10.1111/j.1467-9280.2006.01693.x | learninglab.psych.purdue.edu | full | papers/ls-roediger-karpicke2006a.pdf |
| KR08 | Karpicke and Roediger 2008, "The Critical Importance of Retrieval for Learning", Science 319. DOI 10.1126/science.1152408 | learninglab.psych.purdue.edu | results | papers/ls-karpicke-roediger2008.pdf |
| KB11 | Karpicke and Blunt 2011, "Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping", Science 331. DOI 10.1126/science.1199327 | learninglab.psych.purdue.edu | results | papers/ls-karpicke-blunt2011.pdf |
| ROW | Rowland 2014, "The Effect of Testing Versus Restudy on Retention: A Meta-Analytic Review of the Testing Effect", Psychol. Bull. 140(6). DOI 10.1037/a0037559 | gwern.net mirror | abstract and targeted passages | papers/ls-rowland2014.pdf |
| ADE | Adesope, Trevisan, Sundararajan 2017, "Rethinking the Use of Tests: A Meta-Analysis of Practice Testing", Rev. Educ. Res. 87(3). DOI 10.3102/0034654316689306 | gwern.net mirror | targeted passages | papers/ls-adesope2017.pdf |
| YANG | Yang, Luo, Vadillo, Yu, Shanks 2021, "Testing (Quizzing) Boosts Classroom Learning", Psychol. Bull. 147(4). DOI 10.1037/bul0000309 | gwern.net mirror | abstract | papers/ls-yang2021.pdf |
| CEP06 | Cepeda, Pashler, Vul, Wixted, Rohrer 2006, "Distributed Practice in Verbal Recall Tasks", Psychol. Bull. 132(3) (in-press manuscript) | escholarship.org | abstract and targeted passages | papers/ls-cepeda2006.pdf |
| CEP08 | Cepeda, Vul, Rohrer, Wixted, Pashler 2008, "Spacing Effects in Learning: A Temporal Ridgeline of Optimal Retention", Psychol. Sci. 19(11) (in-press manuscript). DOI 10.1111/j.1467-9280.2008.02209.x | escholarship.org | full | papers/ls-cepeda2008.pdf |
| KBA11 | Karpicke and Bauernschmidt 2011, "Spaced Retrieval: Absolute Spacing Enhances Learning Regardless of Relative Spacing", JEP:LMC 37(5). DOI 10.1037/a0023436 | learninglab.psych.purdue.edu | abstract | papers/ls-karpicke-bauernschmidt2011.pdf |
| CARP | Carpenter, Cepeda, Rohrer, Kang, Pashler 2012, "Using Spacing to Enhance Diverse Forms of Learning", Educ. Psychol. Rev. 24 | ERIC ED536925 | targeted passages | papers/ls-carpenter2012-spacing.pdf |
| BB11 | Bjork and Bjork 2011, "Making Things Hard on Yourself, But in a Good Way: Creating Desirable Difficulties to Enhance Learning" (book chapter) | bjorklab.psych.ucla.edu | full | papers/ls-bjork2011.pdf |
| BDK | Bjork, Dunlosky, Kornell 2013, "Self-Regulated Learning: Beliefs, Techniques, and Illusions", Annu. Rev. Psychol. 64 | gwern.net mirror | targeted passages | papers/ls-bjork-dunlosky-kornell2013.pdf |
| RT07 | Rohrer and Taylor 2007, "The shuffling of mathematics problems improves learning", Instr. Sci. 35. DOI 10.1007/s11251-007-9015-8 | gwern.net mirror | full | papers/ls-rohrer-taylor2007.pdf |
| RT06 | Rohrer and Taylor 2006, "The Effects of Overlearning and Distributed Practice on the Retention of Mathematics Knowledge", Appl. Cogn. Psychol. 20 | ERIC ED505642 | abstract | papers/ls-rohrer-taylor2006-overlearning.pdf |
| ROH15 | Rohrer, Dedrick, Stershic 2015, "Interleaved Practice Improves Mathematics Learning", J. Educ. Psychol. 107. DOI 10.1037/edu0000001 | ERIC ED557355 | abstract, results | papers/ls-rohrer2015-interleaved.pdf |
| ROH19 | Rohrer, Dedrick, Hartwig, Cheung 2019/2020, "A Randomized Controlled Trial of Interleaved Mathematics Practice", J. Educ. Psychol. (author manuscript) | ERIC ED595322 | abstract | papers/ls-rohrer2019-rct.pdf |
| BRUN | Brunmair and Richter 2019, "Similarity Matters: A Meta-Analysis of Interleaved Learning and Its Moderators", Psychol. Bull. 145(11) (authors' in-press version). DOI 10.1037/bul0000209 | psychologie.uni-wuerzburg.de | abstract | papers/ls-brunmair2019.pdf |
| FIRTH | Firth, Rivers, Boyle 2021, "A systematic review of interleaving as a concept learning strategy", Rev. Educ. DOI 10.1002/rev3.3266 | strathprints.strath.ac.uk | abstract | papers/ls-firth2021-interleaving.pdf |
| KOB08 | Kornell and Bjork 2008, "Learning Concepts and Categories: Is Spacing the 'Enemy of Induction'?", Psychol. Sci. 19(6). DOI 10.1111/j.1467-9280.2008.02127.x | bjorklab.psych.ucla.edu | abstract, results | papers/ls-kornell-bjork2008.pdf |
| VERK | Verkoeijen and Bouwmeester 2014, "Is spacing really the 'friend of induction'?", Front. Psychol. 5:259 (preregistered replication of KOB08) | frontiersin.org | abstract | papers/ls-verkoeijen2014-replication.pdf |
| KOR05 | Koriat and Bjork 2005, "Illusions of Competence in Monitoring One's Knowledge During Study", JEP:LMC 31(2). DOI 10.1037/0278-7393.31.2.187 | bjorklab.psych.ucla.edu | abstract, discussion | papers/ls-koriat-bjork2005.pdf |
| DESL | Deslauriers, McCarty, Miller, Callaghan, Kestin 2019, "Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom", PNAS 116(39). DOI 10.1073/pnas.1821936116 | Europe PMC full-text XML (PMC6765278); the PDF was blocked | targeted passages | papers/ls-deslauriers2019-PMC6765278.xml |
| SWE | Sweller, van Merrienboer, Paas 1998, "Cognitive Architecture and Instructional Design", Educ. Psychol. Rev. 10(3) | docdrop.org copy of the JSTOR scan (OCR text) | sections on load types, goal-free, worked example, completion, split-attention, redundancy | papers/ls-sweller1998.pdf |
| KAL | Kalyuga 2007, "Expertise Reversal Effect and Its Implications for Learner-Tailored Instruction", Educ. Psychol. Rev. 19. DOI 10.1007/s10648-007-9054-3 | uky.edu course copy | targeted passages | papers/ls-kalyuga2007.pdf |
| REN | Renkl, Atkinson, Maier 2000, "From Studying Examples to Solving Problems: Fading Worked-Out Solution Steps Helps Learning", Proc. CogSci 22 | escholarship.org | full | papers/ls-renkl2000-fading.pdf |
| KSC | Kirschner, Sweller, Clark 2006, "Why Minimal Guidance During Instruction Does Not Work", Educ. Psychol. 41(2). DOI 10.1207/s15326985ep4102_1 | mrbartonmaths.com copy | abstract | papers/ls-kirschner2006.pdf |
| MM | Mayer and Moreno 2003, "Nine Ways to Reduce Cognitive Load in Multimedia Learning", Educ. Psychol. 38(1). DOI 10.1207/S15326985EP3801_6 | uky.edu course copy | full | papers/ls-mayer-moreno2003.pdf |
| CHI94 | Chi, de Leeuw, Chiu, LaVancher 1994, "Eliciting Self-Explanations Improves Understanding", Cogn. Sci. 18. DOI 10.1207/s15516709cog1803_3 | chilab.asu.edu (scan; first page OCR is scrambled, body is usable) | method and results | papers/ls-chi1994.pdf |
| BIS | Bisra, Liu, Nesbit, Salimi, Winne 2018, "Inducing Self-Explanation: a Meta-Analysis", Educ. Psychol. Rev. DOI 10.1007/s10648-018-9434-x | gwern.net mirror | abstract and targeted passages | papers/ls-bisra2018.pdf |
| ICAP | Chi and Wylie 2014, "The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes", Educ. Psychol. 49(4). DOI 10.1080/00461520.2014.965823 | chilab.asu.edu | framework sections | papers/ls-chi-wylie2014.pdf |
| FREE | Freeman et al. 2014, "Active learning increases student performance in science, engineering, and mathematics", PNAS 111(23). DOI 10.1073/pnas.1319030111 | ece.northeastern.edu course copy | full | papers/ls-freeman2014.pdf |
| BLOOM | Bloom 1984, "The 2 Sigma Problem", Educ. Res. 13(6). DOI 10.3102/0013189X013006004 | comp.dit.ie copy with text layer (the web.mit.edu copy, kept as ls-bloom1984-scan.pdf, has none) | first two pages | papers/ls-bloom1984.pdf |
| SLAV | Slavin 1987, "Mastery Learning Reconsidered" (Report No. 7, Center for Research on Elementary and Middle Schools; the report version of the Rev. Educ. Res. article) | ERIC ED294891 | abstract | papers/ls-slavin1987.pdf (journal scan with poor OCR also kept: ls-slavin1987-rer.pdf) |
| VONH | von Hippel 2024, "Two-Sigma Tutoring: Separating Science Fiction from Science Fact", Education Next | educationnext.org | full | research/learning-raw/vonhippel-2sigma.html (+ .txt) |
| RICH | Richland, Kornell, Kao 2009, "The Pretesting Effect: Do Unsuccessful Retrieval Attempts Enhance Learning?", JEP:Applied 15(3). DOI 10.1037/a0016496 | learninglab.uchicago.edu | abstract, discussion | papers/ls-richland2009.pdf |
| KHB | Kornell, Hays, Bjork 2009, "Unsuccessful Retrieval Attempts Enhance Subsequent Learning", JEP:LMC 35(4). DOI 10.1037/a0015729 | bjorklab.psych.ucla.edu | abstract, discussion | papers/ls-kornell-hays-bjork2009.pdf |
| KAP | Kapur 2015, "Learning from productive failure", Learning: Research and Practice 1(1) (accepted manuscript). DOI 10.1080/23735082.2015.1002195 | repository.nie.edu.sg | targeted passages | papers/ls-kapur2015-learning-from-pf.pdf |
| SK19 | Sinha and Kapur 2019, "When Productive Failure Fails", Proc. CogSci 41 | escholarship.org | abstract and targeted passages | papers/ls-when-pf-fails.pdf |
| IES | Pashler, Bain, Bottge, Graesser, Koedinger, McDaniel, Metcalfe 2007, "Organizing Instruction and Study to Improve Student Learning", IES Practice Guide NCER 2007-2004 | ERIC ED498555 | recommendations and evidence levels | papers/ls-pashler2007-ies-guide.pdf |
| W85 | Wilson, Shenhav, Straccia, Cohen 2019, "The Eighty Five Percent Rule for optimal learning", Nat. Commun. 10:4646. DOI 10.1038/s41467-019-12552-4 | nature.com | abstract, setup | papers/ls-wilson2019-85.pdf |
| LI23 | Li, Ma, Shi 2023, "Examining the effectiveness of gamification as a tool promoting teaching and learning in educational settings: a meta-analysis", Front. Psychol. 14. DOI 10.3389/fpsyg.2023.1253549 | frontiersin.org | abstract, moderator table, discussion | papers/ls-li2023-gamification.pdf |
| SB23 | Silverman and Barasch 2023, "On or Off Track: How (Broken) Streaks Affect Consumer Decisions", J. Consum. Res. (accepted manuscript). DOI 10.1093/jcr/ucac029 | udspace.udel.edu | abstract, study overview | papers/ls-silverman-barasch2023.pdf |
| HLR | Settles and Meeder 2016, "A Trainable Spaced Repetition Model for Language Learning", Proc. ACL | aclanthology.org | sections 1 to 2, experiment paragraph | papers/ls-settles-meeder2016.pdf |
| LEIT | Reddy, Labutov, Banerjee, Joachims 2016, "Unbounded Human Learning: Optimal Scheduling for Spaced Repetition", arXiv 1602.07032 | arxiv.org | first page | papers/ls-reddy2016-leitner.pdf |

Downloaded but not quoted (kept for the owner): papers/ls-roediger-karpicke2006b.pdf (the 2006 review "The Power of Testing Memory"), papers/ls-tabibian2019.pdf (arXiv 1712.01856, "Optimizing Human Learning"), papers/ls-bangertdrowns1991.pdf (scrambled text layer).

### 1.2 Products and design writing (PART 2)

All under `research/learning-raw/` (HTML as fetched plus a `.txt` conversion).

| ID | Source | URL | Local file |
|---|---|---|---|
| TTFT | Matuschak and Nielsen 2019, "How can we develop transformative tools for thought?" | https://numinous.productions/ttft/ | ttft.html |
| QC | Matuschak and Nielsen, "Quantum computing for the very curious" (the essay itself; its introduction explains the medium) | https://quantum.country/qcvc | quantum-country-qcvc.html |
| PROMPTS | Matuschak, "How to write good prompts: using spaced repetition to create understanding" | https://andymatuschak.org/prompts/ | matuschak-prompts.html |
| BOOKS | Matuschak, "Why books don't work" | https://andymatuschak.org/books/ | matuschak-books.html |
| MAHOW | Math Academy, "How It Works" | https://mathacademy.com/how-it-works | mathacademy-how.html |
| MAPED | Math Academy, "Pedagogy" | https://mathacademy.com/pedagogy | mathacademy-pedagogy.html |
| MAW | Skycak, "The Math Academy Way" (working draft; 150,000 words, searched not read through) | https://www.justinmath.com/files/the-math-academy-way.pdf | papers/ls-math-academy-way.pdf |
| BRIL | Brilliant, "How Brilliant teaches math and helps understanding stick" (last updated November 23, 2026) | https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/ | brilliant-teaches-math.html |
| KHAN | Khan Academy Help Center, "How do Khan Academy's Mastery levels work?" (via the Help Center API; the HTML page returned 403) | https://support.khanacademy.org/hc/en-us/articles/5548760867853 | khan-mastery.json (+ .txt) |
| KHANPCT | Khan Academy Help Center, "How is my mastery percentage calculated?" | https://support.khanacademy.org/hc/en-us/articles/48411237993357 | khan-mastery-pct.json (+ .txt) |
| KHANPROG | Khan Academy Help Center, "Where can I view my skill progress in Khan Academy Reimagined?" | https://support.khanacademy.org/hc/en-us/articles/47078681852045 | khan-skill-progress.json (+ .txt) |
| EPGATE, EPRECALL, EPSTATE, EPSHORT, EPMISS | Matuschak's working notes on Execute Program (five notes, dated 2020; SECONDARY: Execute Program's own site could not be fetched) | https://notes.andymatuschak.org/Execute_Program | matuschak-ep-z*.html |
| DUOSTREAK | Duolingo blog, post on separating the streak from the daily goal | https://blog.duolingo.com/improving-the-streak | duo-streak-improving.html |
| DUOHABIT | Duolingo blog, "How Duolingo streak builds habit" | https://blog.duolingo.com/how-duolingo-streak-builds-habit | duo-streak-habit.html |
| DUOPATH | Duolingo blog, the 2022 home-screen "path" redesign | https://blog.duolingo.com/new-duolingo-home-screen-design/ | duo-path.html |
| DUOBB | Duolingo blog, "Learning how to help you learn: introducing Birdbrain" | https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain/ | duo-birdbrain.html |
| DUOHLR | Duolingo blog, "How we learn how you learn" | https://blog.duolingo.com/how-we-learn-how-you-learn/ | duo-hlr-blog.html |
| SM2 | Wozniak 1990/1998, "SuperMemo 2: Algorithm" | https://super-memory.com/english/ol/sm2.htm | supermemo-sm2.html |
| ANKI | Anki manual, "Deck Options" | https://docs.ankiweb.net/deck-options.html | anki-deck-options.html |
| FSRS | open-spaced-repetition, "ABC of FSRS" (wiki) | https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS | fsrs-ABC-of-FSRS.md (also fsrs-The-Algorithm.md, not quoted) |
| DISTILL | Hohman, Conlen, Heer, Chau 2020, "Communicating with Interactive Articles", Distill | https://distill.pub/2020/communicating-with-interactive-articles/ | distill-interactive.html |
| VICTOR | Bret Victor 2011, "Explorable Explanations" | https://worrydream.com/ExplorableExplanations/ | victor-explorable.html |
| CASEHOW | Nicky Case, "How I Make Explorable Explanations" | https://blog.ncase.me/how-i-make-an-explorable-explanation/ | case-explorables-howto.html |
| CASEREM | Nicky Case, "How To Remember Anything Forever-ish" | https://ncase.me/remember/ | case-remember.html |
| B1B | 3Blue1Brown lesson page, "But what is a neural network?" | https://www.3blue1brown.com/lessons/neural-networks | 3b1b-lesson-nn.html |
| ZTH | Karpathy, "Neural Networks: Zero to Hero" course page | https://karpathy.ai/zero-to-hero.html | karpathy-zth.html |

### 1.3 Asked for in the brief and NOT retrieved

No claim in this file rests on any of these. Each is also a line in `research/MISSING.md` with what failed.

| Source | DOI / URL | Substitute actually read |
|---|---|---|
| Kulik, Kulik, Bangert-Drowns 1990 (mastery learning meta-analysis) | 10.3102/00346543060002265 | none; the mastery-learning effect size from this paper is therefore not stated anywhere below |
| Sailer and Homner 2020 (gamification meta-analysis) | 10.1007/s10648-019-09498-w | LI23 |
| VanLehn 2011 (human vs computer tutoring) | 10.1080/00461520.2011.611369 | VONH for the tutoring meta-analyses it cites |
| Kapur 2014; Sinha and Kapur 2021 (productive failure, primary and meta-analysis) | 10.1111/cogs.12107; 10.3102/00346543211019105 | KAP, SK19 |
| Kalyuga, Ayres, Chandler, Sweller 2003; Renkl and Atkinson 2003; Atkinson, Renkl, Merrill 2003; Sweller and Cooper 1985 | 10.1207/S15326985EP3801_4; 10.1207/S15326985EP3801_3; 10.1037/0022-0663.95.4.774; 10.1207/s1532690xci0201_3 | KAL, REN, SWE |
| Mayer 2008 | 10.1037/0003-066X.63.8.760 | MM |
| Latimier, Peyre, Ramus 2021 (spaced retrieval meta-analysis) | 10.1007/s10648-020-09572-8 | KBA11, CARP, CEP06 |
| Soderstrom and Bjork 2015; Pashler et al. 2008 (learning styles); Hanus and Fox 2015; Deci, Koestner, Ryan 1999; Chi et al. 1989 | see MISSING.md | none |
| Ye, Su, Cao 2022 (the FSRS paper) | 10.1145/3534678.3539081 | FSRS wiki |
| Execute Program's own pages | https://www.executeprogram.com/ | Matuschak's notes (2020) |
| Brilliant lesson screens; Duolingo lesson-structure post | login wall; 404 | BRIL; DUOPATH. No claim is made about "one interaction per screen" as a Brilliant layout, because no retrieved page shows it |

## 2. Extracts

Format: `[ID-n]` (location) "verbatim quote", then what it establishes.

### 2.1 Retrieval practice (the testing effect)

**DUN: Dunlosky et al. 2013**

- **[DUN-1]** (PDF p.2, Summary) "Practice testing and distributed practice received high utility assessments because they benefit learners of different ages and abilities and have been shown to boost students’ performance across many criterion tasks and even in educational contexts."
  - Establishes: the two techniques rated highest of the ten reviewed.
- **[DUN-2]** (PDF p.2, Summary) "Elaborative interrogation, self-explanation, and interleaved practice received moderate utility assessments."
  - Establishes: the middle tier. The same paragraph says they fell short of "high" because evidence is limited, not because effects were small.
- **[DUN-3]** (PDF p.2, Summary) "Five techniques received a low utility assessment: summarization, highlighting, the keyword mnemonic, imagery use for text learning, and rereading."
  - Establishes: the bottom tier. "Summarization" here means the learner writing summaries.
- **[DUN-4]** (PDF p.43, Closing remarks) "recent surveys have indicated that students most often endorse the use of rereading and highlighting, two strategies that we found to have relatively low utility."
  - Establishes: what learners choose by default is the low tier.
- **[DUN-5]** (PDF p.26, Rereading) "The relative disadvantage of rereading to other techniques is the largest strike against rereading and is the factor that weighed most heavily in our decision to assign it a rating of low utility."
  - Establishes: rereading does something; it loses on comparison with the alternatives for the same time.
- **[DUN-6]** (PDF p.28, Practice testing) "It is important to note that practice tests can benefit learning even when the format of the practice test does not match the format of the criterion test."
  - Establishes: a recall prompt can help with a later task of a different shape.
- **[DUN-7]** (PDF p.11, Self-explanation) "One final concern has to do with the nontrivial time demands associated with self-explanation, at least at the dosages examined in most of the research that has shown effects of this strategy."
  - Establishes: self-explanation costs time; use it at chosen points, not everywhere.

**DH: Donoghue and Hattie 2021** (a later meta-analysis of the same ten techniques)

- **[DH-1]** (PDF p.1, abstract) "is based on 242 studies, 1,619 effects, 169,179 unique participants, with an overall mean of 0.56."
- **[DH-2]** (PDF p.1, abstract) "The most effective techniques are Distributed Practice and Practice Testing and the least effective (but still with relatively high effects) are Underlining and Summarization."
  - Establishes: the ranking of DUN holds up quantitatively.
- **[DH-3]** (PDF p.1, abstract) "A major limitation was that the majority of studies in the meta-analysis were based on surface or factual outcomes, and there is caution needed when applying these findings to deeper and more relational outcomes."
  - Establishes: the boundary that matters most for this handbook. The evidence is strongest for remembering facts, weaker for understanding.

**RK06: Roediger and Karpicke 2006**

- **[RK06-1]** (PDF p.1, abstract) "However, on the delayed tests, prior testing produced substantially greater retention than studying, even though repeated studying increased students’ confidence in their ability to remember the material."
  - Establishes: the benefit appears on delayed tests, and confidence moves the other way.
- **[RK06-2]** (PDF p.3, Exp. 1) "After 2 days, the initially tested group recalled more than the additional-study group (68% vs. 54%), t(39) = 6.97, d = 0.95."
- **[RK06-3]** (PDF p.3, Exp. 1) "The benefits of initial testing were also observed after 1 week: The tested group recalled 56% of the material, whereas the restudy group recalled only 42%, t(39) = 6.41, d = 0.83."
- **[RK06-4]** (PDF p.5, Exp. 2) "On the 5-min retention test, subjects in the SSSS condition recalled more than subjects in the STTT condition"
  - Establishes: on an immediate test, four study periods (SSSS) beat one study period plus three tests (STTT). Testing looks worse if you measure straight away.
- **[RK06-5]** (PDF p.5, Exp. 2) "students in the repeated-testing condition recalled much more after a week than did students in the repeated-study condition (61% vs. 40%), even though students in the former condition read the passage only 3.4 times and those in the latter condition read it 14.2 times."
  - Establishes: the reversal after a week. Materials: prose passages, free recall, no feedback, undergraduates.

**KR08: Karpicke and Roediger 2008**

- **[KR08-1]** (PDF p.3) "In the learning conditions that required repeated retrieval practice (ST and SNT), students correctly recalled about 80% of the pairs on the final test."
- **[KR08-2]** (PDF p.3) "In the other conditions in which items were dropped from repeated testing (STN and SNTN), students recalled just 36% and 33% of the pairs."
  - Establishes: dropping an item from testing after the first correct recall cost more than half of one-week retention (Swahili-English word pairs). One success is not the point to stop asking.
- **[KR08-3]** (PDF p.2, abstract) "In addition, students’ predictions of their performance were uncorrelated with actual performance."

**KB11: Karpicke and Blunt 2011**

- **[KB11-1]** (PDF p.3) "Collapsed across question type (verbatim and inference), the advantage of retrieval practice (M = 0.67) over elaborative studying with concept mapping (M = 0.45) represented about a 50% improvement in long-term retention scores"
  - Establishes: retrieval practice beat an elaborative "active" study method on a science text, on inference questions as well as verbatim ones. The paper reports d = 1.50 for this comparison.
- **[KB11-2]** (PDF p.3) "Students’ judgments of learning, solicited in the initial learning session, reflected little metacognitive knowledge of the benefits of retrieval practice"

**ROW: Rowland 2014** (meta-analysis, laboratory studies, testing vs restudy)

- **[ROW-1]** (PDF p.14) "the mean weighted effect size from the random-effects model, g = 0.50 (CI [0.42, 0.58]), was greater than 0, indicating a reliable testing effect"
- **[ROW-2]** (PDF p.14) "Studies classified as published had a larger mean weighted effect size (g = 0.58, CI [0.49, 0.67]) than those unpublished (g = 0.25, CI [0.10, 0.41]), although both were reliably greater than 0."
  - Establishes: published studies overstate the effect; the unpublished estimate is half the size and still positive.
- **[ROW-3]** (PDF p.17) "studies providing feedback (i.e., a re-presentation of originally studied information at least once after a testing opportunity) yielding larger testing effects (g = 0.73, CI [0.61, 0.86]) than studies not providing feedback (g = 0.39, CI [0.29, 0.49])."
  - Establishes: show the answer after the attempt.
- **[ROW-4]** (PDF p.6) "study (and restudy) provides a modest increase to memory strength, whereas testing provides a more substantial increase, but only to those items successfully retrieved."
  - Establishes: the "bifurcation" account. A test without feedback helps only what was recalled; another reason feedback matters.

**ADE: Adesope et al. 2017** (meta-analysis of practice testing)

- **[ADE-1]** (PDF p.15) "The weighted mean effect sizes do not differ significantly when feedback was given (g = 0.63; k = 119) or not (g = 0.60; k = 153)."
  - Establishes: CONTESTED. This meta-analysis found no feedback advantage, against ROW-3.
- **[ADE-2]** (PDF p.25) "differences between multiple-choice and short-answer practice test formats emerged (g = 0.70 and g = 0.48, respectively)."
  - Establishes: multiple-choice practice was not inferior here. DUN (p.28) cites single studies where free recall beat recognition practice. Format is not settled; use both.
- **[ADE-3]** (PDF p.27) "Our results show that it is more effective when students take a single practice test prior to the final test than when they take several practice tests."
  - Establishes: CONTESTED. This runs against KR08 and against YANG-3, which lists number of test repetitions as a moderator. I do not rest a decision on it.

**YANG: Yang et al. 2021** (meta-analysis, classrooms)

- **[YANG-1]** (PDF p.1, abstract) "The current review integrated 48,478 students’ data, extracted from 222 independent studies"
- **[YANG-2]** (PDF p.1, abstract) "The results show that overall testing (quizzing) raises student academic achievement to a medium extent (g = 0.499)."
  - Establishes: the laboratory effect carries into real courses at about the same size.
- **[YANG-3]** (PDF p.1, abstract) "The magnitude of the effect is modulated by a variety of factors, including learning strategy in the control condition, test format consistency, material matching, provision of corrective feedback, number of test repetitions, test administration location and timepoint, treatment duration, and experimental design."

**IES: Pashler et al. 2007, IES Practice Guide** (an expert panel grading evidence for seven recommendations)

- **[IES-1]** (PDF p.32) "Recommendation 5b: Use quizzes to re-expose students to information."
- **[IES-2]** (PDF p.32) "Level of evidence: Strong"
  - Establishes: quizzing is one of two recommendations the panel graded "strong". The other is asking deep explanatory questions (IES-10, IES-11 in 2.7).
- **[IES-3]** (PDF p.16) "Recommendation 1: Space learning over time."
- **[IES-4]** (PDF p.16) "Level of evidence: Moderate"
- **[IES-5]** (PDF p.20) "Recommendation 2: Interleave worked example solutions and problem-solving exercises."
- **[IES-6]** (PDF p.20) "The panel judges the level of evidence supporting this recommendation to be moderate."
- **[IES-7]** (PDF p.30) "Recommendation 5a: Use pre-questions to introduce a new topic."
- **[IES-8]** (PDF p.30) "Level of evidence: Low The panel judges the level of evidence supporting this recommendation to be low based on a series of laboratory experiments primarily carried out on learning from reading written text."

### 2.2 Spacing

**CEP06: Cepeda et al. 2006** (meta-analysis)

- **[CEP06-1]** (PDF p.2, abstract) "This review found 839 assessments of distributed practice in 317 experiments located in 184 articles."
- **[CEP06-2]** (PDF p.2, abstract) "Analyses suggest that inter-study interval (ISI) and retention interval operate jointly to affect final test retention; specifically, the ISI producing maximal retention increased as retention interval increased."
  - Establishes: there is no single best gap. It depends on how long you want to remember.
- **[CEP06-3]** (PDF p.11) "Unfortunately, large standard errors, indicative of large between-study variability, make conclusions drawn from expanding versus fixed interval data necessarily tentative."

**CEP08: Cepeda et al. 2008** (one large internet study, over 1350 people; obscure facts; two study sessions separated by a gap of up to 3.5 months; final test up to a year later)

- **[CEP08-1]** (PDF p.2, abstract) "The optimum gap value was about 20% of the test delay for delays of a few weeks, falling to about 5% when delay was one year."
- **[CEP08-2]** (PDF p.5) "For a fixed amount of study time, the optimal gap provided a 64% increase, d = 1.1, in final recall, and a 26% increase, d = 1.5, in final recognition, as compared to a zero-day gap"
- **[CEP08-3]** (PDF p.5) "For the RIs of 7, 35, 70, and 350 days, the optimal gaps (of those included in the study) were 1, 11, 21, and 21 days, respectively, for recall data"
  - Establishes: to remember for a year, the best gap tested between first study and review was three weeks. RI = retention interval.
- **[CEP08-4]** (PDF p.7) "while there are costs to using a gap that is longer than the optimal value, these costs are much smaller than the costs of using too small a gap value"
  - Establishes: the asymmetry that drives the scheduling rule in section 5. When unsure, wait longer.

**DUN on spacing**

- **[DUN-8]** (PDF p.34, Distributed practice) "In brief, criterion performance was best when the lag between sessions was approximately 10– 20% of the desired retention interval."
  - Establishes: DUN's summary of CEP08 as a rule of thumb.

**KBA11: Karpicke and Bauernschmidt 2011**

- **[KBA11-1]** (PDF p.1, abstract) "Repeated retrieval with long intervals between each test produced a 200% improvement in long-term retention relative to repeated retrieval with no spacing between tests."
- **[KBA11-2]** (PDF p.1, abstract) "However, there was no evidence that a particular relative spacing schedule (expanding, equal, or contracting) was inherently superior to another."
  - Establishes: total spacing matters; the shape of the schedule did not. Scale: spacing was counted in trials inside one learning session (15, 30 or 90 trials between the three tests), with the final test one week later. It is evidence about the shape of a schedule, not about gaps of days or weeks.

**CARP: Carpenter et al. 2012**

- **[CARP-1]** (PDF p.4) "Experiments comparing fixed and expanding schedules have produced equivocal results."
- **[CARP-2]** (PDF p.5) "Any form of spacing—whether it is fixed or expanding— appears to promote learning."

**RT06: Rohrer and Taylor 2006**

- **[RT06-1]** (PDF p.1, abstract) "performance on the four-week test was virtually doubled when students distributed 10 practice problems across two sessions instead of massing the same 10 problems in one session."
- **[RT06-2]** (PDF p.1, abstract) "In Experiment 2, students solved 3 or 9 practice problems in a single session, but this manipulation had no effect on either the one-week or four-week test."
  - Establishes: for a mathematical procedure, tripling same-session practice bought nothing at one or four weeks. More problems in one sitting is not the lever.

### 2.3 Desirable difficulties and interleaving

**BB11: Bjork and Bjork 2011**

- **[BB11-1]** (PDF p.4) "Storage strength reflects how entrenched or interassociated a memory representation is with related knowledge and skills, whereas retrieval strength reflects the current activation or accessibility of that representation"
- **[BB11-2]** (PDF p.4) "The key idea for present purposes is that conditions that most rapidly increase retrieval strength differ from the conditions that maximize the gain of storage strength."
  - Establishes: the theoretical reason performance during study is a bad guide to learning.
- **[BB11-3]** (PDF p.4) "Such desirable difficulties (Bjork, 1994) include varying the conditions of learning, rather than keeping them constant and predictable; interleaving instruction on separate topics, rather than grouping instruction by topic (called blocking); spacing, rather than massing, study sessions on a given topic; and using tests, rather than presentations, as study events."
- **[BB11-4]** (PDF p.4) "If, however, the learner does not have the background knowledge or skills to respond to them successfully, they become undesirable difficulties."
  - Establishes: the boundary condition. Difficulty helps only when the learner can meet it. This is the link to worked examples for novices (2.5).
- **[BB11-5]** (PDF p.3) "Rereading a chapter a second time, for example, can provide a sense of familiarity or perceptual fluency that we interpret as understanding or comprehension, but may actually be a product of low-level perceptual priming."

**RT07: Rohrer and Taylor 2007** (college students, geometry volume formulas; Exp. 2 is small, t(14))

- **[RT07-1]** (PDF p.9, Exp. 1) "the Spacers’ mean test accuracy of 74% (SE = 8%) exceeded both the Massers’ average of 49% (SE = 10%) and the Light Massers’ average of 46% (SE = 7%)."
- **[RT07-2]** (PDF p.12, Exp. 2) "Practice session performance was impeded by mixture (Fig. 4b), as the Blockers’ average of 89% (SE = 4%) statistically exceeded the Mixers’ average of 60% (SE = 7%)"
- **[RT07-3]** (PDF p.12, Exp. 2) "the mean test performance of Mixers (63%, SE = 12%) was far greater than that of the Blockers (20%, SE = 9%), t(14) = 2.64, p < 0.05, d = 1.34"
  - Establishes: blocked practice looked better during practice (89% vs 60%) and far worse a week later (20% vs 63%).

**ROH15, ROH19: classroom studies, seventh-grade mathematics**

- **[ROH15-1]** (PDF p.1, abstract) "Interleaved practice requires students to choose a strategy on the basis of the problem itself, as they must do when they encounter a problem during a comprehensive examination or subsequent course."
  - Establishes: the proposed mechanism. Blocked practice tells you which method to use before you read the problem.
- **[ROH15-2]** (PDF p.6) "Students tested 1 day after the review showed a moderate benefit of interleaving, 80% (SD = 33%) vs. 64% (SD = 42%)"
- **[ROH19-1]** (PDF p.2, abstract) "Each of 54 seventh-grade mathematics classes periodically completed interleaved or blocked assignments over a period of four months"
- **[ROH19-2]** (PDF p.2, abstract) "One month later, students took an unannounced test, and the interleaved group outscored the blocked group, 61% vs. 38%, d = 0.83."

**BRUN: Brunmair and Richter 2019** (meta-analysis; authors' in-press version)

- **[BRUN-1]** (PDF p.2, abstract) "A multilevel meta-analysis revealed a moderate overall interleaving effect (Hedges’ g = 0.42)."
- **[BRUN-2]** (PDF p.2, abstract) "Results for studies using mathematical tasks revealed a small interleaving effect (g = 0.34), whereas results for expository texts and tastes were ambiguous with nonsignificant overall effects."
- **[BRUN-3]** (PDF p.2, abstract) "An advantage of blocking compared to interleaving was found for studies based on words (g = -0.39)."
  - Establishes: interleaving is material-dependent. It helps discrimination between similar categories and problem types; it does not help, and can hurt, elsewhere. Do not shuffle the order of explanatory prose.

**FIRTH: Firth et al. 2021**

- **[FIRTH-1]** (PDF p.1, abstract) "Interleaving was found to be of greatest use when differences between items are subtle"
- **[FIRTH-2]** (PDF p.1, abstract) "The review revealed that the literature is dominated by laboratory studies of university undergraduates"

### 2.4 Illusions of competence and prediction

**KOB08 and its replication**

- **[KOB08-1]** (PDF p.1, abstract) "Participants rated massing as more effective than spacing, even after their own test performance had demonstrated the opposite."
- **[KOB08-2]** (PDF p.4) "Overall, 78% of the participants did better with spaced presentations than they did with massed presentations, but 78% of the participants said that massing was as good as or better than spacing."
- **[VERK-1]** (PDF p.1, abstract) "The findings from the present replication attempt revealed a medium-sized advantage of spacing over massing in inductive learning, which was comparable to the original effect in the experiment by Kornell and Bjork (2008)."
  - Establishes: the learning result replicated in a preregistered replication. (The replication abstract quoted here covers the learning effect; I did not check whether it re-measured the judgments.)

**KOR05: Koriat and Bjork 2005**

- **[KOR05-1]** (PDF p.7) "the foresight bias occurs when predictions about one’s success in recalling the correct answer are made in the presence of that answer."
  - Establishes: judging "do I know this?" while the answer is on screen inflates the judgment. A self-rating must be made before the answer is revealed.

**DESL: Deslauriers et al. 2019** (Harvard introductory physics, randomised crossover)

- **[DESL-1]** (full-text XML, abstract) "Compared with students in traditional lectures, students in active classes perceived that they learned less, while in reality they learned more."
- **[DESL-2]** (full-text XML) "when students experience the increased cognitive effort associated with active learning, they initially take that effort to signify poorer learning."

**BDK: Bjork, Dunlosky, Kornell 2013**

- **[BDK-1]** (PDF p.18) "learners often interpret high fluency as signaling a high rate of improvement when it can actually, under some circumstances, signal just the opposite."
- **[BDK-2]** (PDF p.19) "A variety of research findings suggest, by contrast, that making errors is often an essential component of efficient learning."

(See also RK06-1, KR08-3, KB11-2 above: in each, predictions failed to track the condition that produced more learning.)

### 2.5 Cognitive load, worked examples, fading, expertise reversal

**SWE: Sweller, van Merrienboer, Paas 1998**

- **[SWE-1]** (PDF p.10) "Intrinsic cognitive load cannot be altered by instructional interventions because it is intrinsic to the material being dealt with, whereas extraneous cognitive load is unnecessary cognitive load and can be altered by instructional interventions."
- **[SWE-2]** (PDF p.25) "In their studies, the use of worked examples improved schema construction and the ability to solve new algebra problems more than conventional problem solving."
  - Establishes: the worked-example effect, here reporting Sweller and Cooper 1985 and Cooper and Sweller 1987 (the primary papers were not retrieved).
- **[SWE-3]** (PDF p.25) "Trafton and Reiser (1993) found that college students learning aspects of the LISP programming language benefitted more after studying worked examples than after solving the equivalent problems."
  - Establishes: one programming-domain instance, as reported by SWE.
- **[SWE-4]** (PDF p.27) "Particular instructional strategies may start with completion problems that provide almost complete solutions, and gradually work to completion problems for which all or most of the solution must be generated by the learners."
  - Establishes: the "completion strategy": a partly worked solution the learner finishes.
- **[SWE-5]** (PDF p.26) "worked examples that require learners to integrate different sources of information (e.g., text and diagrams) are often not effective because they yield a high extraneous cognitive load"
  - Establishes: the split-attention effect. An example whose text and diagram sit apart loses its advantage.
- **[SWE-6]** (PDF p.35) "The redundancy effect occurs when students who are not presented with redundant information perform better on tests than students who are presented with redundant information."

**REN: Renkl, Atkinson, Maier 2000**

- **[REN-1]** (PDF p.4) "(1) a complete example, (2) an example with the last solution step left out, (3) an example with the last two steps omitted, and (4) a problem where all three steps were missing."
  - Establishes: the fading sequence, concretely.
- **[REN-2]** (PDF p.2, abstract) "In a field experiment and in a more controlled lab experiment, we found that the fading procedure fosters learning, at least when near transfer performance is considered."
- **[REN-3]** (PDF p.6) "yielded a significant difference for near transfer performance (F(1,51) = 4.58; p < .05), but not for far transfer (F < 1)."
  - Establishes: fading beat example-problem pairs on problems like the ones practised, not on far transfer. Two small studies.

**KAL: Kalyuga 2007**

- **[KAL-1]** (PDF p.2) "The reversal in the relative effectiveness of instructional methods as levels of learner knowledge in a domain change has been referred as an expertise reversal effect."
- **[KAL-2]** (PDF p.11) "The techniques for reducing extraneous cognitive load that were effective for novice learners (e.g., integrating sources of information or using dual-modality formats in split-attention situations, or using worked examples instead of conventional problem solving) became ineffective and often resulted in negative rather than positive or neutral effects for more knowledgeable learners."
- **[KAL-3]** (PDF p.18) "studying worked examples is a redundant activity for these learners"
  - Establishes: the scaffolding that helps on first reading gets in the way later. It has to be removable.

**KSC: Kirschner, Sweller, Clark 2006**

- **[KSC-1]** (PDF p.1, abstract) "minimally guided instruction is less effective and less efficient than instructional approaches that place a strong emphasis on guidance of the student learning process."
- **[KSC-2]** (PDF p.1, abstract) "The advantage of guidance begins to recede only when learners have sufficiently high prior knowledge to provide “internal” guidance."
  - Establishes: a position paper (it argues from cited studies; it is not itself a meta-analysis) and the standard counterweight to "let them discover it".

### 2.6 Multimedia principles

**MM: Mayer and Moreno 2003.** All effect sizes are from the authors' own experiments on short narrated animations with transfer tests. The paper's Table 3 was flattened by text extraction; my reading of it, by position, is: modality 1.17 (6 experiments), segmentation 1.36 (1), pretraining 1.00 (3), coherence 0.90 (5), signaling 0.74 (1), spatial contiguity 0.48 (1), redundancy 0.69 (3), temporal contiguity 1.30 (8). The prose sentences below confirm 1.17, 1.36, 1.00, .90 and .69; treat 0.74 and 0.48 as read from the table only.

- **[MM-1]** (PDF p.5) "In segmenting, the presentation is broken down into bite-size segments."
- **[MM-2]** (PDF p.5) "The effect size in the one study we conducted was 1.36."
  - Establishes: learner-controlled segments; one experiment.
- **[MM-3]** (PDF p.5) "We refer to this result as a pretraining effect: Students understand a multimedia presentation better when they know the names and behaviors of the components in the system."
- **[MM-4]** (PDF p.5) "The median effect size comparing the pretrained and nonpretrained groups was 1.00."
- **[MM-5]** (PDF p.6) "We refer to this result as a coherence effect: Students understand a multimedia explanation better when interesting but extraneous material is excluded rather than included."
- **[MM-6]** (PDF p.6) "We refer to this result as a signaling effect: Students understand a multimedia presentation better when it contains signals concerning how to process the material."
- **[MM-7]** (PDF p.7) "We refer to this result as a spatial contiguity effect: Students understand a multimedia presentation better when printed words are placed near rather than far from corresponding portions of the animation."
- **[IES-9]** (PDF p.15) "Recommendation 3: Combine graphics with verbal descriptions."

### 2.7 Self-explanation, ICAP, active learning

**CHI94: Chi et al. 1994** (eighth graders reading a text on the circulatory system; 14 prompted, 10 unprompted)

- **[CHI94-1]** (PDF p.13) "Reading it twice (as opposed to three or four times) engaged the unprompted students with the text for roughly the same amount of time as having the prompted students read and explain the text."
  - Establishes: the control was rereading for about equal time.
- **[CHI94-2]** (PDF p.15) "The prompted group improved by 22.6% versus only 12.5% for the unprompted group"
  - Establishes: on the harder question categories, prompting to explain each sentence roughly doubled the gain. N = 24.

**BIS: Bisra et al. 2018** (meta-analysis)

- **[BIS-1]** (PDF p.1, abstract) "The overall weighted mean effect size using a random effects model was g = .55."
- **[BIS-2]** (PDF p.10) "all categories of inducement were associated with a statistically detectable effect except multiple-choice inducements and metacognitive self-explanations."
  - Establishes: asking the learner to produce an explanation worked; asking them to pick an explanation from options did not show a detectable effect.
- **[BIS-3]** (PDF p.10) "we found most studies did not report separate mean durations for each group’s study activities nor statistically compared durations across groups."
  - Establishes: the time-on-task confound is mostly uncontrolled in this literature.

**ICAP: Chi and Wylie 2014**

- **[ICAP-1]** (PDF p.2, abstract) "The ICAP hypothesis predicts that as students become more engaged with the learning materials, from passive to active to constructive to interactive, their learning will increase."
- **[ICAP-2]** (PDF p.4) "Learners’ engagement with instructional materials can be operationalized as active if some form of overt motoric action or physical manipulation is undertaken."
- **[ICAP-3]** (PDF p.5) "Our taxonomy defines constructive behaviors as those in which learners generate or produce additional externalized outputs or products beyond what was provided in the learning materials."
- **[ICAP-4]** (PDF p.5) "we are distinguishing them from overt activities that are carried out mindlessly."
  - Establishes: in ICAP's terms, dragging a slider is "active" at best. A prediction, an explanation or a completed step is "constructive". ICAP is a framework with supporting studies, not a single measured effect; "interactive" in ICAP means dialogue with a partner, which a solo reader does not have.

**IES on explanatory questions**

- **[IES-10]** (PDF p.40) "Recommendation 7: Help students build explanations by asking and answering deep questions."
- **[IES-11]** (PDF p.40) "Level of evidence: Strong The panel judges the level of evidence supporting this recommendation to be strong based on over a dozen experimental studies"
- **[IES-12]** (PDF p.40) "By deep explanations we mean explanations that appeal to causal mechanisms, planning, well-reasoned arguments, and logic."
  - Establishes: "why" and "what follows if" questions with modelled answers carry the panel's top grade. The guide adds that this applies once students "have acquired a basic set of knowledge" on the topic (same page), so these questions belong after the basics of a segment, not before.

**FREE: Freeman et al. 2014** (meta-analysis, undergraduate STEM courses)

- **[FREE-1]** (PDF p.1, abstract) "student performance on examinations and concept inventories increased by 0.47 SDs under active learning (n = 158 studies), and that the odds ratio for failing was 1.95 under traditional lecturing (n = 67 studies)."
- **[FREE-2]** (PDF p.1) "Average failure rates were 21.8% under active learning but 33.8% under traditional lecturing"
- **[FREE-3]** (PDF p.2) "average effect sizes were lower when the outcome variable was an instructor-written course examination as opposed to performance on a concept inventory"
  - Establishes: doing beats listening in classrooms. "Active learning" in this paper is a broad category of classroom activities compared with lecturing; it says nothing specific about interactive figures.

### 2.8 Pretesting, productive failure, guidance

**RICH: Richland, Kornell, Kao 2009**

- **[RICH-1]** (PDF p.1, abstract) "Posttest performance was better in the test condition than in the extended study condition in all experiments—a pretesting effect— even though only items that were not successfully retrieved on the pretest were analyzed."
- **[RICH-2]** (PDF p.1, abstract) "To distinguish the effects of testing from attention direction, the authors emphasized the tested concepts in both conditions"
  - Establishes: a failed attempt before reading beat extra reading time, and the gain was not just a pointer to what matters. Five experiments, one essay about vision, undergraduates.

**KHB: Kornell, Hays, Bjork 2009**

- **[KHB-1]** (PDF p.1, abstract) "Unsuccessful retrieval attempts enhanced learning with both types of materials."
- **[KHB-2]** (PDF p.9) "unsuccessful tests are helpful, not hurtful (with the stipulation that providing feedback is critical)."

**KAP: Kapur 2015** (review of the author's own programme)

- **[KAP-1]** (PDF p.5) "four core, interdependent mechanisms: a) activation and differentiation of prior knowledge in relation to the targeted concepts, b) attention to critical conceptual features of the targeted concepts, c) explanation and elaboration of these features, and d) organization and assembly of the critical conceptual features into the targeted concepts."
- **[KAP-2]** (PDF p.7) "a pre-posttest, quasi-experimental study with 133, ninth-grade mathematics students (14-15 year olds) from a public school in Singapore"
- **[KAP-3]** (PDF p.9) "PF students significantly outperformed their DI counterparts on conceptual understanding and transfer without compromising procedural fluency."
  - Establishes: the claim and its base: quasi-experimental classroom studies of school mathematics, in which students first worked on the problem face to face in groups of three and a teacher-led consolidation phase followed. PF = productive failure, DI = direct instruction.

**SK19: Sinha and Kapur 2019**

- **[SK19-1]** (PDF p.2, abstract) "We analyze 95 experimental comparisons from 57 studies reported in 44 articles into the extent to which they conform to PF design criteria."
- **[SK19-2]** (PDF p.2, abstract) "Results suggest lack of design fidelity as a critical factor for when PF fails to outperform alternative instructional approaches on conceptual knowledge and/or transfer."
- **[SK19-3]** (PDF p.3) "in none of the comparisons did follow-up instruction build on failed or suboptimal learner generated solutions, or include group work as the participation structure."
  - Establishes: (the sentence describes the cluster of 7 comparisons with negative results for PF against instruction-first) the failures cluster where instruction did not build on the attempt. Group work cannot be reproduced for a solo reader; building on the attempt can.

**W85: Wilson et al. 2019**

- **[W85-1]** (PDF p.1, abstract) "For all of these stochastic gradient-descent based learning algorithms, we find that the optimal error rate for training is around 15.87% or, conversely, that the optimal training accuracy is about 85%."
- **[W85-2]** (PDF p.2) "In particular, we focus on the class of stochastic gradientdescent based learning algorithms."
  - Establishes: the "85% rule" is a derivation for gradient-descent learners on binary classification tasks. It is not a measured optimum for a person learning concepts, and should not be used to tune question difficulty.

### 2.9 Bloom's two sigma and mastery learning

**BLOOM: Bloom 1984**

- **[BLOOM-1]** (PDF p.1) "it was typically found that the average student under tutoring was about two standard deviations above the average of the control class"
- **[BLOOM-2]** (PDF p.1) "The average student under mastery learning was about one standard deviation above the average of the control class"
- **[BLOOM-3]** (PDF p.1) "This tutoring instruction is followed periodically by formative tests, feedback-corrective procedures, and parallel formative tests as in the mastery learning classes."
  - Establishes: in Bloom's own description the tutored condition included the test, correct, re-test loop as well as the tutor.

**VONH: von Hippel 2024** (a re-reading of the two dissertations behind Bloom's figure; magazine article by a researcher, not peer-reviewed)

- **[VONH-1]** "A 1982 meta-analysis by Peter Cohen, James Kulik, and Chen-Lin Kulik—published two years before Bloom’s essay but cited only half as often—reported that the average effect of tutoring was about 0.33 standard deviations"
- **[VONH-2]** "But it’s easier to produce a large effect when students are starting from zero."
- **[VONH-3]** "At the end of each unit, all students took a quiz, but any tutored student who scored below 80 percent (in Anania’s study) or 90 percent (in Burke’s) received feedback and correction on concepts that they had missed."
- **[VONH-4]** "On a post-test given at the end of the three-week experiment, the mastery-learning students scored about 1.1 standard deviations higher than the students who received whole-class instruction."
  - Establishes: about half of the "two sigma" was the testing-and-feedback loop, measured on a narrow test of a new topic after three weeks.

**SLAV: Slavin 1987**

- **[SLAV-1]** (PDF p.1, abstract) "There was essentially no evidence to support the effectiveness of group-based mastery learning on standardized achievement measures."
- **[SLAV-2]** (PDF p.1, abstract) "Effects were generally positive, though moderate, on experimenter-made measures, with little evidence that they were maintained over time."
  - Establishes: the main critique of mastery learning. Scope: group-based mastery learning in schools, studies of at least four weeks. The counter-meta-analysis (Kulik et al. 1990) was not retrieved, so no pooled effect size for mastery learning is given in this file.

### 2.10 Gamification, streaks, scheduling models

**LI23: Li, Ma, Shi 2023** (meta-analysis; the stricter Sailer and Homner 2020 was not retrieved)

- **[LI23-1]** (PDF p.1, abstract) "Results from random effects models showed an overall significant large effect size (g = 0.822 [0.567 to 1.078])."
- **[LI23-2]** (PDF p.10, moderator table; cells in row order: k, g, SE, lower, upper) "Elementary school user 12 1.293 0.379 0.550 2.035 Secondary school user 29 0.869 0.163 0.550 1.188 Higher education user 8 0.014 0.141 −0.263 0.291"
  - Establishes: the pooled effect is carried by school pupils. For higher-education users the estimate is g = 0.014 with an interval spanning zero (8 effects). Adults are the relevant group here.
- **[LI23-3]** (PDF p.13) "It is worth noting that the “gameful” experience lasting “<1 week” did not have a statistically significant effect size compared to other types."
  - Establishes: (with the preceding sentences in the paper) interventions longer than a semester showed the largest effects. Outcomes pooled here include engagement and motivation as well as academic performance.

**SB23: Silverman and Barasch 2023**

- **[SB23-1]** (PDF p.3, abstract) "In seven studies, we find that intact streaks highlighted via behavioral logs increase consumers’ subsequent engagement in that behavior, relative to when broken streaks are highlighted."
- **[SB23-2]** (PDF p.3, abstract) "the effect of intact (vs. broken) logged streaks is amplified when consumers attribute a break in the streak to themselves rather than to external factors, and attenuated when consumers can “repair” a broken streak."
  - Establishes: a displayed streak cuts both ways. The measured outcome is engagement (choosing to do the activity again), not learning. Domains: step counts, exercise, language-learning tasks, games.

**HLR: Settles and Meeder 2016**

- **[HLR-1]** (PDF p.1, abstract) "Finally, HLR was able to improve Duolingo daily student engagement by 12% in an operational user study."
  - Establishes: the published outcome of Duolingo's scheduling model is engagement. The paper's other headline result is prediction error for recall. It does not report a learning-outcome comparison.
- **[HLR-2]** (PDF p.3) "These meters represent the average probability that the student can, at any moment, correctly recall a random target word from the lessons in this skill"
- **[HLR-3]** (PDF p.3) "Practice sessions are identical to lessons, except that the exercises are taken from those indexed with words (lexeme tags) due for practice according to student model."

**LEIT: Reddy et al. 2016**

- **[LEIT-1]** (PDF p.1) "leading to a trade-off between teaching new material and reviewing what has already been taught."
- **[LEIT-2]** (PDF p.1) "If the user does not recall the item, the item is added to the bottom of deck i−1; else, it is added to the bottom of deck i+1."
  - Establishes: the Leitner rule in one sentence (this variant demotes by one deck).

### 2.11 Products: the mnemonic medium (Quantum Country) and prompt writing

**TTFT**

- **[TTFT-1]** (section "Introducing the mnemonic medium") "Embedded within the text of the essay are 112 questions about that text."
- **[TTFT-2]** (same section) "a few days after first reading the essay, the user receives an email asking them to sign into a review session."
- **[TTFT-3]** (same section) "Questions start out with the time interval “in-text”, meaning the user is being tested as they read the essay. That rises to five days, if the user remembers the answer to the question. The interval then continues to rise upon each successful review, from five days to two weeks, then a month, and so on. After just five successful reviews the interval is at four months. If the user doesn't remember at any point, the time interval drops down one level, e.g., from two weeks to five days."
  - Establishes: the whole schedule. Levels: in-text, 5 days, 2 weeks, 1 month, then (inference from "five successful reviews ... four months") 2 months and 4 months. A miss drops one level.
- **[TTFT-4]** (section "The early impact of the prototype mnemonic medium") "By a card's “demonstrated retention” we mean the maximum time between a successful review of that card, and the prior review of that card."
- **[TTFT-5]** (same section) "But by the sixth review that rises to an average of 54 days of demonstrated retention. That typically takes about 95 minutes of total review time to achieve. Given that the essay takes about 4 or so hours to read, this suggests that a less than 50% overhead in time commitment can provide many months or years of retention for almost all the important details in the essay."
  - Establishes: the cost. Inference: 112 questions x 6 reviews in 95 minutes is about 8.5 seconds per review.
- **[TTFT-6]** (same section) "These are small-but-promising results. Of course, our experiment was only done over two weeks"
  - Establishes: the authors' own evidence is informal, from users who chose to keep reviewing. It is a design existence proof, not a controlled result.
- **[TTFT-7]** (section "Improving the mnemonic medium: making better cards") "cards are fundamental building blocks of the mnemonic medium, and card-writing is better thought of as an open-ended skill."

**QC**

- **[QC-1]** (essay introduction) "This spaced-repetition approach is why the questions only require a few seconds to read and answer. They’re not complex exercises, in the style of a textbook."
- **[QC-2]** (essay introduction) "That review session isn’t this full essay – rather, it looks just like the question set you answered above, but contains instead all the questions which are due, so you can quickly run through them. The time commitment will usually be a few minutes per session"
- **[QC-3]** (essay introduction) "This comes at some cost: you’re committing to future review."
  - Establishes: layout and flow. Prose with small question sets embedded at intervals; a separate review session made only of due questions; the reader is told the deal up front. Phone behaviour is not described in the fetched text.

**PROMPTS**

- **[PROMPTS-1]** "Retrieval practice prompts should be focused."
- **[PROMPTS-2]** "Retrieval practice prompts should be precise about what they're asking for."
- **[PROMPTS-3]** "Retrieval practice prompts should produce consistent answers"
- **[PROMPTS-4]** "Retrieval practice prompts should be tractable."
- **[PROMPTS-5]** "Retrieval practice prompts should be effortful."
- **[PROMPTS-6]** "Discourage pattern matching."
- **[PROMPTS-7]** "SuperMemo's algorithms (also used by most other major systems) are tuned for 90% accuracy. Each review would likely have a larger impact on your memory if you targeted much lower accuracy numbers"
- **[PROMPTS-8]** "Just because you can answer a factual question about an idea, that doesn't mean the idea will spontaneously occur to you when it's useful."
  - Establishes: the author's own statement of the medium's limit. Recall prompts do not by themselves give transfer. The guide answers with "salience prompts" tied to situations of use; this handbook has labs for that.

**BOOKS**

- **[BOOKS-1]** "Like lectures, books have no carefully-considered cognitive model at their foundation, but the medium does have an implicit model. And like lectures, that model is transmissionism."
- **[BOOKS-2]** "Books are static. Prose can frame or stimulate readers’ thoughts, but prose can’t behave or respond to those thoughts as they unfold"

### 2.12 Products: Math Academy

- **[MAHOW-1]** "The assessment adjusts as it progresses and will place the student in the exact right place within the course they need to be."
- **[MAHOW-2]** "First, our lessons are highly scaffolded into knowledge points so that each next step in the process is very small"
- **[MAHOW-3]** "every knowledge point starts with a fully worked out example for students to follow along with."
- **[MAHOW-4]** "Next come a series of up to 5 practice problems. If the student gets two practice problems correct in a row, then they move on to the next example, otherwise, they're given additional problems."
  - Establishes: the lesson unit: worked example, then similar problems, with an explicit advance rule (two in a row).
- **[MAHOW-5]** "a quiz is made available to students every 150 XP and covers a variety of recent topics."
- **[MAHOW-6]** "Quizzes are timed and students may not refer back to examples and lesson material during the quiz."
- **[MAHOW-7]** "Any topics missed during the quizzes are then immediately assigned as review topics."
  - Establishes: closed-book mixed quizzes at fixed intervals of work; misses feed the review queue.
- **[MAHOW-8]** "Students have a daily XP goal, with each XP being roughly equivalent to 1-minute of focused effort."
- **[MAHOW-9]** "Students are placed into leagues depending on how quickly they're earning XP"
- **[MAHOW-10]** "Math Academy practices non-interference by teaching new concepts alongside dissimilar material."
- **[MAPED-1]** "Students are solving problems (and receiving feedback) within minutes of starting a new lesson, after a minimum necessary dose of initial explanation."
- **[MAPED-2]** "Students are not pushed forward along learning paths until they have mastered the prerequisite skills."
- **[MAW-1]** (PDF p.74) "Each knowledge point contains a worked example and asks questions similar to the worked example."
- **[MAW-2]** (PDF p.75) "Each knowledge point is linked to one or more key prerequisite topics that represent the prerequisite knowledge that is most directly being used in that knowledge point."
  - Establishes: when a step fails, the system knows which earlier topic to send the learner back to.
- **[MAW-3]** (PDF p.77) "The main idea is that whenever a student is due to review some previously-learned material, we serve them the smallest possible set of learning tasks that encompasses all the due review."
  - Establishes: review by doing a later task that exercises the earlier one. The product's name for the mechanism is in the source; the idea borrowed here is only "an advanced question can stand in for the review of its prerequisites".
- **[MAW-4]** (PDF p.153) "Some students prefer not to participate in Math Academy’s weekly leaderboards, and that is totally fine."

Screen layout: not described in the fetched pages beyond "a set of learning tasks they can choose from". Phone behaviour: not described. The pages cite the research literature for each mechanism but publish no controlled outcome data of their own in what I read.

### 2.13 Products: Brilliant, Khan Academy, Execute Program

**BRIL** (the company's own description of its method; it cites FREE, RK06 and RT07 as its sources)

- **[BRIL-1]** "Brilliant often asks a question before presenting a procedure. That first attempt gives the explanation a purpose and surfaces what the learner already understands. But guided discovery is not the same as leaving someone to guess."
- **[BRIL-2]** "Each section focuses on a manageable idea, begins with the simplest useful case, and increases the complexity as the learner’s understanding grows."
- **[BRIL-3]** "A learner might drag a tangent line and watch its slope change"
- **[BRIL-4]** "Brilliant’s interactive problems respond while the learner’s reasoning is still fresh, giving them a chance to revise rather than simply marking the attempt wrong."
- **[BRIL-5]** "During independent practice, scaffolding, visual aids, and tutoring support fall away so the learner must retrieve and apply the idea independently."
- **[BRIL-6]** "Checks close the loop: a skill check at the end of each concept, and unit checks that test everything in a unit plus the earlier material it builds on. If a miss traces back to an earlier idea, concepts to review it are added to the learner's plan."
- **[BRIL-7]** "It does not promise mastery from one concept"
  - Establishes: sequence: question first, manipulable model, feedback that invites revision, then practice with supports removed, then a check that mixes in earlier material. The per-screen layout is not visible in any page I could fetch.

**KHAN**

- **[KHAN-1]** "Familiar Students completed an exercise with 70%-99% of the questions correct."
- **[KHAN-2]** "Proficient Students completed an exercise with 100% of the questions correct. Or, students were already at the Familiar and correctly answered questions on this skill on a mixed-skill assessment. Or students were at Mastered and missed questions on this skill."
- **[KHAN-3]** "Mastered Students were already at the Proficient and correctly answered questions on this skill on a mixed-skill assessment."
  - Establishes: the top level cannot be reached inside the skill's own exercise. It needs a correct answer later, in a mixed assessment; and levels go down on a miss.
- **[KHANPCT-1]** "Skills at any other level—Not started, Attempted, or Familiar—do not count toward the percentage."
- **[KHANPCT-2]** "skill levels can move up or down based on your performance as you continue practicing"
- **[KHANPROG-1]** "Each skill in your learning path and list view displays its current mastery icon"
  - Establishes: progress is shown per skill as a level icon on the path, and summarised as a count of skills at the upper levels.

**Execute Program, through Matuschak's 2020 notes** (secondary; may be out of date)

- **[EPGATE-1]** "Lessons only unlock once {all their dependencies have not only been read, but also recently reviewed (via embedded Spaced repetition memory system mechanisms)}."
- **[EPRECALL-1]** (quoting the product's interface) "That [assumption] allows us to write shorter lessons with fewer reminders of ideas you already learned. It also makes you less likely to get stuck in the new lessons."
- **[EPSHORT-1]** "Lessons in Execute Program are just a few minutes long. You read a few paragraphs about a new concept, try it out immediately, and repeat a few times to cover some core details about that concept."
- **[EPSTATE-1]** "The presentation tops out at “Learned,” which is achieved when the reader has reviewed a lesson only once. It makes no distinction between demonstrated retention of one month and one day."
- **[EPSTATE-2]** "they broadly feel like they’re “done.”"
  - Establishes: a progress display that tops out early tells the reader to stop reviewing.
- **[EPMISS-1]** "the system was changed so that incorrect responses no longer “count” as failing, so long as the student eventually produces a correct answer."
  - Establishes: strict machine grading produced false negatives that blocked progress, and the product had to soften it.

### 2.14 Products: Duolingo

- **[DUOSTREAK-1]** "learners with an “intense” daily goal — our highest tier — were the least likely to be on a streak"
- **[DUOSTREAK-2]** "separating the two mechanics led to a 3.3% increase in Day 14 retention (the percentage of learners still active 14 days later); a 1% increase in our overall daily active learners"
- **[DUOSTREAK-3]** "Not everything was positive — fewer learners were actually reaching their daily goals without the motivation of the streak"
  - Establishes: a small daily minimum kept more people coming back than an ambitious goal did, and the measured outcomes are retention and activity. The post reports relative changes only.
- **[DUOHABIT-1]** "This is when we tap into “loss aversion,”"
- **[DUOHABIT-2]** "If you lose a day and break your streak, it can have the opposite effect, and actually feel quite demotivating."
- **[DUOHABIT-3]** "Duolingo learners who reach a streak of just 7 days are 3.6 times more likely to complete their course."
  - Establishes: (the last figure) a correlation from the company's data, not an experiment. People who persist have streaks.
- **[DUOPATH-1]** "Practice is built into your path (so you won’t have to worry about jumping around or going back to “cracked” skills)"
- **[DUOPATH-2]** "Now you’ll see a mix of lessons, with some that cover brand-new concepts and some that cover previously introduced concepts you need to review."
  - Establishes: one linear path that already contains the reviews, replacing a tree where the learner had to decide when to go back.
- **[DUOBB-1]** "Birdbrain makes an educated guess about whether a learner will get a given exercise right."
- **[DUOHLR-1]** "The probability p of remembering a word decays exponentially: p = 2-∆/h, where ∆ is the “lag time” since your last practice and h is the “half-life” of the word in your memory"
  - Establishes: the forgetting model behind the strength meter: p = 2^(−Δ/h) (the exponent is flattened in the HTML-to-text conversion).

### 2.15 Scheduling systems: SM-2, Anki, FSRS, the Leitner box

- **[SM2-1]** "Split the knowledge into smallest possible items."
- **[SM2-2]** "I(1):=1 I(2):=6 for n>2: I(n):=I(n-1)*EF"
  - Establishes: SM-2 intervals: 1 day, 6 days, then multiply by the item's easiness factor (starting at 2.5).
- **[SM2-3]** "If EF is less than 1.3 then let EF be 1.3."
- **[SM2-4]** "Items having E-Factors lower than 1.3 were repeated annoyingly often and always seemed to have inherent flaws in their formulation"
  - Establishes: an item that keeps failing is usually a badly written item. Fix the item, not the schedule.
- **[ANKI-1]** "The default value of 90% will schedule cards so you have a 90% chance of remembering them when they come up for review again."
- **[ANKI-2]** "As desired retention approaches 100%, the workload increases drastically."
- **[FSRS-1]** "In FSRS, an interval is considered optimal if it corresponds to a specific probability of recalling a card."
- **[FSRS-2]** "To estimate the DSR values, FSRS analyzes the user’s review history and uses machine learning to calculate parameters that best fit it. The latest version, FSRS-7, uses 34 parameters in its formulas for D, S, and R."
  - Establishes: FSRS is a fitted model. It needs a review history and an optimiser. That is out of proportion for a few hundred prompts in localStorage.
- **[FSRS-3]** "FSRS is also much better at scheduling cards that have been reviewed late"
- **[CASEREM-1]** "All new flashcards start at Level 1."
- **[CASEREM-2]** "we review Level 1 cards every day, Level 2 every two days, Level 3 every FOUR days, Level 4 every EIGHT days"
- **[CASEREM-3]** "But if you review a card, and get it wrong... it has to go all the way back down to Level 1."
- **[CASEREM-4]** "(At the end of a daily game of Spaced Repetition, leave no cards in Level 1. Test yourself until you can get them all right, and move them up to Level 2!)"
- **[CASEREM-5]** "(If you're new to Spaced Repetition, I recommend starting with 5 new cards a day.)"
- **[CASEREM-6]** "Each daily review takes 20-30 minutes."
  - Establishes: the Leitner box as taught in the comic: seven levels, gap doubles per level, a miss returns to level 1, missed cards are repeated in the same session until right. The comic itself is laid out as short panels with the reader's own flashcards embedded; it states its card-writing rule as small, connected, meaningful.

### 2.16 Interactive articles and explorables

**DISTILL: Hohman et al. 2020**

- **[DISTILL-1]** (section "Challenges") "There is limited empirical evaluation of the effectiveness of interactive articles."
- **[DISTILL-2]** (same) "The New York Times provided one of the few available data points, stating that only a fraction of readers interact with non-static content, and suggested that designers should move away from interactivity"
- **[DISTILL-3]** (same) "However, other research found that many readers, even those on mobile devices, are interested in utilizing interactivity when it is a core part of the article’s message"
  - Establishes: the honest state of evidence for interactive figures: thin. Interactivity earns its place when the article cannot make its point without it.
- **[DISTILL-4]** (section "Prompting Self-Reflection") "Only after readers make their prediction are they shown the actual data. Kim et al. showed that using visualizations as a prompt is an effective way to encourage readers to engage in self explanation and improve their recall of the information"
  - Establishes: the predict-then-reveal figure, with one cited study behind it (Kim et al., not retrieved).
- **[DISTILL-5]** (section "Reducing Cognitive Load") "One interaction technique used to prevent a cognitive overload within a reader is “details-on-demand.”"
- **[DISTILL-6]** (same) "the solidified standard for details-on-demand in data visualization manifests as a tooltip, typically summoned on a cursor mouseover"
  - Establishes: the standard desktop pattern depends on hover. Inference: on a phone it must become tap-to-pin.

**VICTOR**

- **[VICTOR-1]** "An active reader asks questions, considers alternatives, questions assumptions, and even questions the trustworthiness of the author."
- **[VICTOR-2]** "A reactive document allows the reader to play with the author's assumptions and analyses, and see the consquences."
- **[VICTOR-3]** "It can be read at multiple levels, depending on the reader's level of interest. The hurried reader can skim it. The casual reader can read it as-is. The curious reader can adjust the author's scenarios."
  - Establishes: the default state of every figure must already make the point; interaction is an extra level, never a toll gate. A design essay, no outcome data.

**CASEHOW**

- **[CASEHOW-1]** "you've got to make your reader / viewer / player curious – you've got to make them love your question."
- **[CASEHOW-2]** "The very first thing you should do is give the reader a concrete experience."
- **[CASEHOW-3]** "At the end of most of my explorables, I have a "Sandbox Mode"."
- **[CASEHOW-4]** "In the beginning, I start by giving the player my question. And at the end, I want them to explore their own questions."
  - Establishes: the arc: a question, a concrete experience, steps upward joined by "but" and "therefore", a sandbox last.

**B1B, ZTH**

- **[B1B-1]** "The program above can identify hand-drawn digits 0-9 reasonably accurately. Give it a whirl if you haven't already!"
- **[B1B-2]** "This lesson is all about motivating and understanding the structure and mathematical description of a neural network, while the next lesson will focus on how to train it with labeled examples."
  - Establishes: the lesson page opens with a working demo of the end result before any explanation, states its scope, and hands off to the next lesson. The page as fetched is prose and figures with no embedded questions.
- **[ZTH-1]** "A course by Andrej Karpathy on building neural networks, from scratch, in code."
- **[ZTH-2]** "We start with the basics of backpropagation and build up to modern deep neural networks, like GPT."
- **[ZTH-3]** "Prerequisites: solid programming (Python), intro-level math (e.g. derivative, gaussian)."
- **[ZTH-4]** "We take the 2-layer MLP (with BatchNorm) from the previous video and backpropagate through it manually without using PyTorch autograd's loss.backward()"
  - Establishes: structure: one artefact per lesson, each built on the previous lesson's artefact, with the library call replaced by a by-hand version before the library is trusted. The page is a syllabus of long videos (56 minutes to 2 hours 25 minutes in the entries read); it has no review or progress mechanism.

## 3. Ranked design decisions for this handbook

Ranked by (strength of evidence) x (how much of the reader's time it governs). "Strength" grades the evidence that the pattern improves learning, on four levels:

- **Strong**: several meta-analyses agree, including classroom data.
- **Moderate**: a meta-analysis or several independent experiments, with known boundary conditions or contested points.
- **Weak**: a few experiments, a single lab, or laboratory-only with a low classroom grade.
- **Practice only**: products do it and explain why; no outcome evidence retrieved.

| # | Decision | Evidence | Strength | Pattern borrowed |
|---|---|---|---|---|
| 1 | Put recall prompts inside the chapter text, each directly after the idea it tests. Three to eight per chapter. | RK06, KR08, KB11, ROW-1, YANG-2, DUN-1, IES-1/2 | Strong for remembering what is asked. Weaker for understanding (DH-3) and for spontaneous use (PROMPTS-8) | Questions embedded in the essay (TTFT-1, QC-1) |
| 2 | Bring those prompts back on a spaced schedule, and make "reviews due" the first thing a session offers. | CEP06-2, CEP08, KBA11-1, DUN-1, IES-3/4 | Strong that spacing helps; Moderate on which intervals (CEP08 is one study with two sessions) | Separate review session of due questions (QC-2); reviews before new lessons (EPGATE-1); reviews built into one path (DUOPATH) |
| 3 | Always show the answer after an attempt, and ask a missed prompt again before the session ends. Never retire a prompt after one success. | ROW-3, ROW-4, KHB-2, KR08-1/2 | Moderate (ADE-1 found no feedback advantage; nobody found a cost) | "Leave no cards in Level 1" (CASEREM-4); feedback that invites revision (BRIL-4) |
| 4 | Progress shows what the reader has recalled after a delay, not what he has scrolled past. Replace the self-declared "learned" switch as the main signal with memory level per concept. Tell him plainly, once, that feeling fluent is not the measure. | RK06-1, KOB08, KB11-2, DESL, KOR05, BDK-1 | Strong that self-judgment misleads; Practice only for the display itself | Levels that need a later, mixed check and can go down (KHAN-2/3); demonstrated retention as the metric (TTFT-4); the failure mode to avoid (EPSTATE-1) |
| 5 | Every interactive figure asks for a commitment first: a predicted value, a drawn curve, a choice. Then it reveals, then it lets the reader play. | ICAP-2/3/4, RICH-1, KHB, DISTILL-4, BIS-1 | Moderate for prediction and self-explanation in general; Weak for interactive figures specifically (DISTILL-1) | Predict-then-reveal charts (DISTILL-4); question before procedure (BRIL-1) |
| 6 | Teach each new procedure as: one fully worked example, then the same shape with the last step blank, then more steps blank, then a bare problem. Labs follow the same fade: read a working cell, complete a cell, write a cell. | SWE-2/3/4, REN, IES-5/6, BB11-4 | Moderate (near transfer; small fading studies) | Knowledge point = worked example + similar problems with an advance rule (MAHOW-3/4, MAW-1) |
| 7 | Let returning or knowledgeable readers skip the scaffolding: worked examples collapse, "I know this, test me" jumps to the check. | KAL-1/2/3, KSC-2 | Moderate | Placement by diagnostic (MAHOW-1); supports fall away in practice (BRIL-5) |
| 8 | One idea per screenful, in segments the reader advances himself. Define the parts and their names before the figure that uses them. Put labels on the figure, not in a legend or a paragraph above. Cut anything that is only decoration. | MM-1 to MM-7, SWE-5/6, IES-9 | Moderate (large effects, one research group, short lessons) | Lessons of a few minutes (EPSHORT-1); small steps (MAHOW-2, BRIL-2) |
| 9 | At two or three chosen steps per chapter, after the basics of the segment, ask "why does this step follow?" in free text, then show a model explanation to compare. Not graded. | CHI94, BIS-1/2, IES-10/11, DUN-2, DUN-7 | Moderate to Strong (IES grades it strong; DUN rates it moderate; time cost is real and mostly uncontrolled, BIS-3) | Explanation prompts (PROMPTS; DISTILL "Prompting Self-Reflection") |
| 10 | End each chapter with a short closed-book check that mixes this chapter's questions with earlier chapters', and make the review queue draw across tracks. Mix where the reader must choose a method ("which of these three techniques fits this case?"). Do not shuffle reading order. | RT07-2/3, ROH15, ROH19-2, BRUN-1/2/3, FIRTH-1 | Moderate, and only for discrimination between similar things | Timed closed-book mixed quizzes whose misses become reviews (MAHOW-5/6/7); unit checks that include earlier material (BRIL-6) |
| 11 | Open each chapter with a concrete question or a working demo of the end result that the reader cannot yet explain, take his guess, and build the explanation on that guess. Keep it to a minute or two and follow it with direct instruction. | RICH, KHB, KAP, SK19-2/3; against going further: KSC-1, IES-7/8 | Weak to Moderate | Start with the question and a concrete experience (CASEHOW-1/2); demo first (B1B-1); question before procedure, guided (BRIL-1) |
| 12 | Keep the prerequisite map, show memory state on each node, and warn (do not lock) when a chapter's prerequisites are weak or overdue. A failed step links back to the specific prerequisite. | BLOOM-2/3 for the idea; SLAV-1/2 and VONH against large claims | Weak for gating as such; the review it triggers is covered by rows 1 to 3 | Prerequisite graph and key prerequisites (MAPED-2, MAW-2); unlock after review (EPGATE-1) |
| 13 | Write prompts to a standard: one detail each, unambiguous, one right answer, answerable but not guessable from the wording. Flag a prompt that keeps failing for rewriting. | Product practice; SM2-4 | Practice only | PROMPTS-1 to 6; SM2-1; small, connected, meaningful (CASEREM) |
| 14 | Depth on demand: derivations, edge cases and history behind a tap, off the main line. On a phone, anything that would be a hover tooltip is tap-to-pin. | KAL (what helps a novice is clutter to others); DISTILL-5/6 | Weak | Details-on-demand (DISTILL-5); multiple reading levels (VICTOR-3) |
| 15 | Motivation by small scope, not by score: a session is ten minutes and can be completed. Show a calendar of days studied this month without a "streak at risk" alarm, and never punish a gap: after a break the queue is capped and re-sorted, not dumped. No points, no leagues. | DUOSTREAK-1/2 (small minimum keeps people returning), SB23-1/2, DUOHABIT-2, LI23-2 | Weak, and the outcome measured is engagement, not learning | One-lesson minimum (DUOSTREAK); streak repair and slack (SB23-2, DUOHABIT); opt-out leaderboards (MAW-4) |
| 16 | End each chapter with a sandbox: the chapter's main figure with every control unlocked, and one open question. | No learning evidence retrieved | Practice only | Sandbox mode (CASEHOW-3/4); reactive documents (VICTOR-2) |
| 17 | Course spine: each chapter builds one working artefact on top of the last one, by hand before by library. | No learning evidence retrieved | Practice only | ZTH-1/2/4 |

Notes on the ranking.

- Rows 1 to 4 are the rebuild. They are where the evidence is strongest and where the current shell has nothing: today a chapter is prose, figures and a "learned" switch. Rows 5 to 10 change how chapters are written. Rows 11 to 17 are cheap and worth doing, with modest expectations.
- Row 4 is ranked above the figure work on purpose. The illusion-of-competence findings are the most consistent result in this file after the testing effect itself, and they bear directly on a self-paced reader with no teacher: nothing else in the design will tell him he is fooling himself.
- Row 5: the handbook's figures are its distinctive feature and the evidence that interactive figures teach better than static ones is thin (DISTILL-1). The decision is therefore conservative: keep them, make each one demand a prediction (which has its own evidence), and make sure the default view carries the point for the reader who never touches it (VICTOR-3, DISTILL-2).
- Row 10: BRUN is clear that interleaving is not a general good. In this handbook the natural places are comparisons the brief itself is full of: which quantization scheme, which serving optimisation, which optimizer. Those are discrimination problems.
- Row 12: hard locks are what Execute Program and Math Academy do. I recommend a warning instead because the evidence for gating as an accelerator is weak (SLAV, VONH), the reader is one adult who will sometimes have good reason to read ahead, and a locked page on a phone with ten minutes is a reason to close the app.

## 4. Lesson anatomy and session anatomy

### 4.1 A chapter, in order

Each item says what it is, how long it should take, and which row of section 3 it serves. Names in `code` are existing components from CONTRACT.md; the rest would be new and need a shell change.

1. **Header.** Title, lede, reading time, hardware tier. The existing prerequisites strip, with each prerequisite showing its memory level (row 12). If any is weak or overdue: one line, "2 prerequisites are due for review (1 min)", with a button. Never a lock.
2. **Warm-up: two or three recall prompts from prerequisite chapters** (under 1 minute). Chosen from the due queue first, otherwise the prerequisites' oldest prompts. This is spaced retrieval placed where it also loads the ideas the chapter needs (rows 2, 12; MM-3 pretraining).
3. **The opening question** (1 to 2 minutes). A concrete case the chapter will resolve: a number to predict, a result that looks wrong, a small demo of the finished thing. The reader commits to an answer by tapping or typing. No grade. The chapter comes back to his answer by name later (row 11; SK19-3 is the reason the return matters).
4. **Segments, three to six.** Each fits in about two phone screens and has the same four beats (rows 5, 6, 8):
   a. *Names first.* The one or two new terms, defined (`span.term`).
   b. *The idea*, 150 to 300 words, with one figure placed directly under the sentence that needs it. Labels on the figure. The figure opens in predict mode: a question and an input; "Reveal" shows the result beside the guess; then controls unlock.
   c. *A worked example* where the segment teaches a procedure: every step shown, each step with its reason.
   d. *One recall prompt* on the segment's main point, self-graded, which enters the schedule (row 1).
   A "next" control ends the segment; the reading position already saved by core.js becomes the segment boundary.
5. **Faded practice** (3 to 6 minutes, only in chapters that teach a procedure). The worked example again with the last step blank, then two steps blank, then a bare problem (REN-1). Each with immediate feedback and the full solution on demand.
6. **One or two "explain why" boxes** at the steps where the reasoning is least obvious. Free text, kept in localStorage, then the model explanation appears for comparison (row 9). Skippable; the page says it costs time and why it is worth it.
7. **Lab card(s).** Tier and time as now. Three additions: a "predict before you run" line on each lab (what number or curve do you expect?), a completion structure in the code (given cells, cells with blanks, one cell to write), and a one-line check question after the run whose answer the reader types back into the chapter (rows 5, 6).
8. **Recall, then summary.** First a blank prompt: "List the three ideas of this chapter" (free recall, self-checked). Then the "key idea" callouts are shown as the answer. The summary is feedback on a retrieval attempt, not a substitute for one (rows 1, 3).
9. **Mixed check** (2 to 3 minutes). Four to six questions, closed-book in the sense that the chapter collapses above it. Half from this chapter, half from earlier chapters, chosen to force a choice between similar ideas where such neighbours exist (row 10). Misses go into the queue at the lowest level. Passing this check is what moves the chapter's map nodes from "read" to the first memory level (row 4).
10. **What happens next.** "First review of this chapter: in 5 days. 6 prompts, about 1 minute." Then prev/next.
11. **Below the line:** sandbox (row 16), `details.deeper` blocks (row 14), sources.

For a second visit: a control at the top, "I have read this: collapse to prompts and checks", hides beats 4b and 4c and leaves the questions (row 7).

Counts per chapter: three to eight scheduled prompts (one per segment plus the best of the check). At roughly 40 chapters that is 120 to 320 prompts for the whole handbook, which is the same order as one mnemonic essay (TTFT-1: 112).

### 4.2 A session: the reader opens the app with ten minutes

What he sees is one screen with one primary action, and a plan that fits the time.

```
Today                                   ~10 min
  1. Review     9 prompts due            ~2 min   [Start]
  2. Continue   Quantization, part 3 of 5 ~7 min
  3. Done       next review in 3 days
```

1. **Review first (up to about 3 minutes).** Due prompts, oldest and lowest level first, capped (see 5.3). One prompt per screen: question, a "Show answer" button across the bottom, then the answer with two buttons at thumb height, "Forgot" and "Remembered". Prompts from all tracks are mixed. Anything marked "Forgot" comes round again at the end of the block. A thin bar shows the count going down; there is an end.
2. **Continue where he stopped (about 7 minutes).** The app opens the saved chapter at the saved segment. He reads one or two segments, each with its figure prediction and its in-text prompt. He stops at a segment boundary; the position is saved.
3. **Close-out (10 seconds).** What changed: "2 concepts moved up a level", which nodes, and when the next reviews fall due. A month calendar with today filled in. No score.

Variants the home screen must handle:

- **Two minutes only:** the review block alone is a complete session and is shown as one.
- **No reviews due:** step 1 disappears; the plan is reading only.
- **After a long break:** the queue may be large. Show "40 due. Today: the 12 oldest." Nothing is marked failed for being late (5.3).
- **Chapter finished inside the session:** the mixed check replaces further reading; do not start a new chapter in the last two minutes.
- **A weekend hour on the laptop or Colab:** labs are offered here, not in the ten-minute phone plan. The home screen lists "Labs waiting: 2" separately so they do not make the short session look unfinishable.

Phone specifics, all following from the constraints in the brief: one column; the answer button and the two grading buttons are full-width and at least 44 px tall, at the bottom of the viewport; no hover anywhere (definitions and figure readouts are tap-to-pin); figure prediction inputs are a tap on the plot, a stepper or a choice, never typing a decimal on a phone keyboard; the session works offline because all state is in localStorage and the service worker already caches the pages.

Which principle each part serves: review-first is rows 2 and 3; the cap and the visible end are row 15; segment-sized reading is row 8; the close-out is row 4.

## 5. A scheduling rule for plain JS and localStorage

### 5.1 The rule

A fixed ladder of intervals. A prompt moves up one rung when remembered and down one when forgotten.

| Level | Meaning | Next review after |
|---|---|---|
| 0 | answered in the text, not yet reviewed | 5 days |
| 1 | | 14 days |
| 2 | | 30 days |
| 3 | | 60 days |
| 4 | | 120 days |
| 5 | top | 120 days again |

- Remembered: level + 1 (maximum 5); due = today + interval of the new level's row above. A prompt answered correctly in the text enters at level 0 and is due in 5 days.
- Forgotten: level − 1 (minimum 0); ask it again at the end of the current session until it is answered; then due = today + 5 days if level is 0, otherwise the interval of the level it dropped to.
- Forgotten when first met in the text: the same as any miss at level 0.

### 5.2 Where each part comes from

- **The ladder and the one-level drop** are Quantum Country's published schedule (TTFT-3): in-text, five days, two weeks, a month, and four months after five successful reviews. The 60-day rung is my reading of the gap between "a month" and "four months". It is the only schedule in this file with published usage data for technical prose with embedded prompts (TTFT-5), and those data are informal (TTFT-6).
- **Why long first gaps are acceptable:** for a one-year horizon CEP08-3 found the best first gap tested was 21 days, and CEP08-4 says erring long costs much less than erring short. Five days is on the cautious side of that.
- **Why not tune the shape:** KBA11-2 and CARP-1/2 found no reliable advantage of expanding over equal gaps; what mattered was that the gaps were long. A fixed ladder is enough. This would be the first thing to revisit if Latimier et al. 2021 (not retrieved) is supplied.
- **Why drop one level, not to the bottom:** the Leitner box as usually taught sends a missed card to level 1 (CASEREM-3); LEIT-2 describes the one-deck demotion; Quantum Country drops one level. With a few hundred conceptual prompts and intervals of weeks, a full reset is expensive and nothing I retrieved shows it is better. This is a choice, not a finding.
- **Why repeat a miss in the same session:** ROW-4 (a test helps only what was retrieved, unless feedback follows), KHB-2, CASEREM-4.
- **Why keep asking at the top level:** KR08-1/2.
- **Why two buttons:** PROMPTS-3 asks for prompts with consistent answers, which makes a binary judgment sufficient; SM-2's six-point scale and Anki's four buttons exist to feed an easiness factor that this rule does not have. Self-grading avoids the false negatives of strict machine grading (EPMISS-1). The answer must stay hidden until the reader has committed (KOR05-1).
- **Why not FSRS or SM-2:** FSRS-2 (34 fitted parameters, needs history); SM-2 needs per-item easiness and graded responses. Either can replace `LADDER` later without changing the stored record.

### 5.3 Session limits and lateness

- Cap a review block at 12 prompts or about 3 minutes, whichever comes first. Basis: about 8.5 seconds per review in TTFT-5 (inference from its totals) gives roughly 2 minutes for 12 short prompts; conceptual prompts will run longer. The cap is a design choice (row 15), not a finding.
- Order: due date ascending, ties by lower level first, then shuffle within the block so that tracks mix (row 10).
- Late reviews are not penalised. A prompt answered correctly 40 days after it was due at a 14-day interval has demonstrated more retention than the schedule asked for (TTFT-4), so it moves up one level as usual. Optional refinement, my inference only: if the actual gap is at least the interval of the next level, move up two.
- New prompts are rate-limited by reading, since they only enter when a segment is read. No separate "new cards per day" setting is needed.

### 5.4 Reference implementation

Storage: one key, a map from prompt id to a four-number record. Days are local calendar days so that "due today" does not flip at an odd hour.

```js
// handbook.srs.v1  ->  { "<promptId>": [level, lastDay, dueDay, lapses], ... }
var SRS_KEY = 'handbook.srs.v1';
var LADDER = [5, 14, 30, 60, 120, 120];   // days until next review, by level 0..5
var BLOCK = 12;                            // prompts per review block

function today() {                         // local day number
  var d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}
function load() { try { return JSON.parse(localStorage.getItem(SRS_KEY) || '{}'); } catch (e) { return {}; } }
function save(db) { try { localStorage.setItem(SRS_KEY, JSON.stringify(db)); } catch (e) {} }

// Call when a prompt is answered, in the text or in review. Returns true if it must be asked again this session.
function grade(db, id, remembered) {
  var t = today(), r = db[id];
  if (!r) {                                // first meeting, in the text
    db[id] = [0, t, t + LADDER[0], remembered ? 0 : 1];
    return !remembered;
  }
  if (remembered) { if (t >= r[2]) r[0] = Math.min(r[0] + 1, LADDER.length - 1); }  // early repeats do not promote
  else { r[0] = Math.max(r[0] - 1, 0); r[3] += 1; }
  r[1] = t; r[2] = t + LADDER[r[0]];
  return !remembered;
}

function dueBlock(db) {                    // ids to review now
  var t = today(), ids = Object.keys(db).filter(function (id) { return db[id][2] <= t; });
  ids.sort(function (a, b) { return db[a][2] - db[b][2] || db[a][0] - db[b][0]; });
  ids = ids.slice(0, BLOCK);
  for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = ids[i]; ids[i] = ids[j]; ids[j] = x; }
  return ids;
}

// Optional display only: estimated chance of recall now, from the forgetting curve in DUOHLR-1,
// taking the current interval as the half-life. An assumption for a progress bar, not a fitted model.
function strength(r) { return Math.pow(2, -(today() - r[1]) / LADDER[r[0]]); }

// A prompt that keeps failing is probably badly written (SM2-4). Surface it for rewriting.
function isLeech(r) { return r[3] >= 4; }  // threshold is a choice
```

Behaviour to check when it is implemented: a prompt answered in the text and then met again the same day in the chapter's mixed check does not jump a level (the `t >= r[2]` guard); a miss is re-asked in-session by the caller using the returned flag; clearing site data loses the schedule, so the settings page should offer export and import of the one JSON value.

A concept's level on the map is the minimum level of its prompts. That gives row 4 its display without a second store.

## 6. What NOT to do

Each of these feels productive or is common in learning products. The evidence retrieved does not support it, or supports the opposite.

1. **A "mark as learned" switch as the measure of progress, or a percent-read bar.** Self-judged learning does not track actual learning (RK06-1, KR08-3, KOB08-2, KB11-2), and judgments made with the answer in view are inflated (KOR05-1). A display that tops out after one pass tells the reader to stop (EPSTATE-1/2).
2. **Designing for rereading.** "Revisit this chapter" as the review mechanism, highlighting tools, a notes-and-highlights view. Both are in DUN's low tier (DUN-3/4/5) and rereading produces the fluency that misleads (BB11-5).
3. **Sliders with no question.** Manipulation without generation is the weaker engagement mode (ICAP-2/3/4), the evidence that interactivity by itself helps is thin (DISTILL-1), and many readers will not touch the control at all (DISTILL-2). A figure whose point is only visible after interaction fails the reader who does not interact (VICTOR-3).
4. **Decoration.** Mascots, ambient animation, "fun facts", ornamental illustrations. Interesting but extraneous material lowered understanding in MM-5.
5. **Text and figure apart.** "See the figure above", legends in a separate box, a paragraph of explanation followed by a figure one scroll away. On a 390 px screen this is the default failure. SWE-5, MM-7.
6. **Blocked practice judged by how it went.** Five questions of the same type in a row feel good and score well in the moment (RT07-2: 89% vs 60%) and fail a week later (RT07-3: 20% vs 63%). The reader's sense that a chapter's exercises "went well" is not evidence.
7. **More problems in one sitting, or a long cram session, as the route to retention.** RT06-2 (three versus nine problems: no difference at one and four weeks); CEP08-2/4.
8. **Retiring a prompt after the first correct answer.** KR08-2.
9. **Tests without answers, or attempts with nothing built on them.** A pretest or a "try it first" helps when feedback follows (KHB-2) and when the instruction afterwards uses the attempt (SK19-2/3). An opening puzzle the chapter never returns to is decoration.
10. **Unguided discovery for a novice.** "Here is a notebook, figure out why it diverges." KSC-1; BB11-4. Guidance can recede only as knowledge grows (KSC-2).
11. **Worked examples the expert cannot skip.** The mirror image of item 10. KAL-2/3.
12. **Interleaving everything.** Shuffling the order of explanatory text, or mixing unrelated topics for the sake of it. BRUN-2/3: ambiguous for expository text, negative for words. Mix problems that must be told apart.
13. **Points, levels, leagues and leaderboards as the engine.** What the product sources measure is return visits (DUOSTREAK-2, HLR-1). The one meta-analysis retrieved finds an effect near zero for higher-education users (LI23-2) and no significant effect for interventions under a week (LI23-3). A solo reader has no one to rank against anyway.
14. **A loss-framed streak.** "Don't lose your 12-day streak." The product's own account is that this works through loss aversion (DUOHABIT-1) and that a broken streak demotivates (DUOHABIT-2); SB23-1 measures the same drop. If a run of days is shown at all, show it as a record, allow gaps, and never send the reader a threat.
15. **An ambitious daily goal.** The readers with the highest goal were the least likely to keep the habit (DUOSTREAK-1). Ten minutes that is finished beats thirty that is abandoned. (Evidence on engagement only.)
16. **Promising two sigma, or hard-locking chapters in its name.** BLOOM's figure does not survive VONH and SLAV. Gate softly, for ordering and to trigger review.
17. **Tuning question difficulty to "85% correct".** W85 is about gradient-descent learners on binary classification. The retrieved human evidence says only that retrieval should take effort (PROMPTS-5, BB11) and that the learner must be able to meet the difficulty (BB11-4).
18. **Strict machine grading of typed answers.** EPMISS-1. Use self-grading for recall, and machine grading only where the answer is a number within a tolerance or a choice.
19. **An adaptive scheduler with fitted parameters.** FSRS-2. It optimises a workload this handbook does not have, and no retrieved study shows schedule shape mattering once gaps are long (KBA11-2).
20. **Long prompts and prompts copied from the text with a word blanked.** They train recognition of the sentence, not recall of the idea (PROMPTS-6).
21. **Treating the recall prompts as the whole of learning.** DH-3 and PROMPTS-8: recall of facts is where the evidence is strongest and it is not the same as being able to use an idea. The labs, the faded problems and the "which method fits" checks are there for that, and their evidence is weaker. Say so in the handbook rather than implying the review queue is sufficient.

## 7. Contested or unreplicated points, in one place

- **Feedback after a test:** larger effect with feedback in ROW-3; no difference in ADE-1. No source found a cost.
- **One practice test or several:** ADE-3 favours one; KR08 and the spacing literature favour repeated retrieval; YANG-3 lists repetitions as a moderator.
- **Practice-test format:** multiple-choice g = 0.70 against short-answer 0.48 in ADE-2; single studies cited in DUN favour free recall.
- **Expanding versus equal intervals:** unresolved (CEP06-3, CARP-1, KBA11-2). The one meta-analysis aimed at it was not retrieved.
- **Spacing and induction (KOB08):** replicated (VERK-1).
- **Interleaving:** positive overall, negative for word lists, ambiguous for expository text (BRUN).
- **Productive failure:** positive results come largely from one research programme; failures are attributed by the same authors to low design fidelity (SK19). Its meta-analysis was not retrieved.
- **Mayer's principles:** large effects, few experiments each, one group (MM).
- **Bloom's two sigma:** not supported as a tutoring effect (VONH); group mastery learning near zero on standardised measures (SLAV). The favourable meta-analysis (Kulik et al. 1990) was not retrieved.
- **Gamification:** LI23 reports a large pooled effect with strong dependence on who the learners are; the stricter meta-analysis was not retrieved. Streak evidence is about engagement.
- **Publication bias:** visible where it was measured (ROW-2: published 0.58, unpublished 0.25).
- **Not covered at all for lack of a retrieved source:** learning styles, intrinsic-motivation effects of rewards, human versus computer tutoring effect sizes.
