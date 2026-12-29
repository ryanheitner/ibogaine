// ============================================================
//  IBOGAINE ISRAEL FOUNDATION — MAIN JS
// ============================================================

// ---- Language Data ---- //
const LANG = {
  en: {
    "skipLink": "Skip to main content",
    "navHome": "Home",
    "navPetition": "Sign Petition",
    "navAbout": "About",
    "navIbogaine": "Ibogaine",
    "navResearch": "Research",
    "navIsrael": "Israel",
    "navFounders": "Our Team",
    "navBlog": "Blog",
    "navContact": "Contact",
    "langToggle": "\u05e2\u05d1\u05e8\u05d9\u05ea",
    "heroLabel": "Israelis for Ibogaine",
    "heroH1": "Healing Trauma, Restoring Hope",
    "heroSub": "Championing ibogaine-assisted therapy as a breakthrough treatment for PTSD, traumatic brain injury, and addiction \u2014 when Israel needs it most.",
    "heroCta1": "Learn More",
    "heroCtaPetition": "Sign the Petition",
    "heroCta2": "Get Involved",
    "heroBadgeNum": "85,000+",
    "heroBadgeText": "Israelis currently receiving treatment for war-related psychological trauma",
    "statLabel1": "Reduction in PTSD symptoms after ibogaine treatment (Stanford, 2024)",
    "statNum1": "88%",
    "statLabel2": "IDF soldiers treated for PTSD since Oct. 7, 2023",
    "statNum2": "85,000+",
    "statLabel3": "Team members dedicated to change",
    "statNum3": "3",
    "statLabel4": "Years of ibogaine advocacy in Israel",
    "statNum4": "35+",
    "missionLabel": "Mission",
    "missionH2": "A National Imperative for Resilience, Recovery, and Brain Repair",
    "missionP1": "Israelis for Ibogaine's mission is to advance public understanding and responsible medical access to ibogaine for PTSD, traumatic brain injuries, addiction, and co-occurring mental health conditions.",
    "missionP2": "We promote scientific research, reduce stigma, and educate the public to accelerate the safe, evidence-based adoption of ibogaine therapy, restoring the cognitive and emotional health of a nation through neuro-regeneration, one mind at a time.",
    "missionBadge1": "Non-Profit Organization",
    "missionBadge2": "Clinical Research",
    "missionBadge3": "Bilingual Support",
    "missionBadge4": "Evidence-Based",
    "missionNum": "35+ Years",
    "missionNumLabel": "Combined ibogaine experience",
    "crisisLabel": "The Crisis",
    "crisisH2": "A Mental Health Emergency of Historic Scale",
    "crisisIntro": "Since October 7th and the ensuing regional conflict, Israel has entered a mental health crisis with no modern precedent. The scale of psychological and neurological injury now threatens not only individuals and families, but the nation's long-term resilience, workforce capacity, and social fabric.",
    "crisisStat1Num": "3M+",
    "crisisStat1Label": "Israelis affected — estimated citizens currently experiencing PTSD, anxiety, or clinical depression",
    "crisisStat2Num": "40%",
    "crisisStat2Label": "Dropout rate — trauma patients abandoning standard SSRI and talk-therapy protocols within 12 months",
    "crisisStat3Num": "1/3",
    "crisisStat3Label": "Of IDF combat personnel returning from active duty show markers of treatment-resistant PTSD or TBI",
    "problemLabel": "The Problem",
    "problemH2": "Four Dimensions of an Unmet Crisis",
    "problem1Title": "\ud83e\udde0 The Trauma Surge",
    "problem1Text": "Over 3 million Israelis are symptomatic. Civilian survivors, Nova attendees, displaced families, and reserve soldiers are overwhelming an already strained mental health system unprepared for this volume or severity.",
    "problem2Title": "\ud83d\udca5 The TBI Epidemic",
    "problem2Text": "Blast injuries from modern warfare are driving a surge of Traumatic Brain Injuries among IDF personnel — frequently comorbid with treatment-resistant PTSD, creating a dual-diagnosis crisis that standard care cannot address.",
    "problem3Title": "\ud83d\udc8a Failure of the Status Quo",
    "problem3Text": "SSRIs and talk therapy show high dropout rates and limited efficacy for severe trauma and chronic addiction. Patients are left in a revolving door of partial treatment, relapse, and deterioration.",
    "problem4Title": "\ud83d\udd2c The Biological Bottleneck",
    "problem4Text": "Neurodegeneration and loss of synaptic plasticity in trauma victims prevent conventional therapies from 'taking hold.' Without addressing the neurological substrate, psychological interventions fail at the cellular level.",
    "scienceLabel": "The Science",
    "scienceH2": "Ibogaine: A Catalyst for Genuine Neurological Repair",
    "scienceIntro1": "<strong>Why Ibogaine Is Different:</strong> Ibogaine is not a recreational psychedelic. It is an oneirogen \u2014 a dream-state compound derived from the West African Tabernanthe iboga shrub that triggers deep neurological repair mechanisms unavailable to any other known substance or therapy.",
    "scienceIntro2": "The Stanford MISTIC study demonstrated dramatic symptom reduction in PTSD and TBI in as few as one to two sessions \u2014 results unmatched in conventional psychiatric literature.",
    "scienceMech1Title": "GDNF Release",
    "scienceMech1Text": "Triggers Glial Cell-Derived Neurotrophic Factor, physically repairing white matter tracts and rebuilding damaged neural pathways, the biological foundation of trauma recovery.",
    "scienceMech2Title": "Dopamine Reset",
    "scienceMech2Text": "Resets the reward system, interrupting opioid, alcohol, and nicotine dependence and opening a critical 'biological window' for long-term sobriety.",
    "scienceMech3Title": "Rapid Remission",
    "scienceMech3Text": "Clinical evidence confirms significant, durable reduction of PTSD and TBI symptoms with minimal sessions reducing patient burden and system cost.",
    "solutionLabel": "The Solution",
    "solutionH2": "Repairing the Brain from the Inside Out",
    "solutionIntro": "Ibogaine's mechanism is fundamentally distinct from any approved psychiatric medication. By acting directly on the neurotrophin pathway, it addresses the <strong>biological substrate of trauma</strong>, not merely its symptoms. Where SSRIs modulate mood, ibogaine rebuilds the architecture of the mind.",
    "solution1Title": "For PTSD",
    "solution1Text": "Disrupts the hyperactive fear-memory consolidation cycle, enabling patients to process trauma without re-traumatisation.",
    "solution2Title": "For TBI",
    "solution2Text": "Promotes axonal regeneration and myelin repair via GDNF, restoring cognitive function lost to blast injury and concussive trauma.",
    "solution3Title": "For Addiction",
    "solution3Text": "Eliminates acute withdrawal and resets craving pathways, providing a clean neurological slate for sustained recovery programmes.",
    "mandateLabel": "The Mandate",
    "mandateH2": "Four Pillars of Action",
    "mandateIntro": "Israelis for Ibogaine operates across four focused pillars \u2014 from immediate patient safety to clinical research, observational data, and a lawful framework for medically supervised care. We contribute to the national conversation on PTSD, including through discussions at the Knesset.",
    "mandate1Title": "Safety and Standards of Care",
    "mandate1Text": "Advancing clinical protocols at the retreat centres Israelis currently attend.",
    "mandate2Title": "Clinical Research",
    "mandate2Text": "Funding a Phase 1 clinical trial of ibogaine for PTSD in Israel.",
    "mandate3Title": "Real-World Evidence",
    "mandate3Text": "Sustaining observational research into ibogaine's safety and outcomes.",
    "mandate4Title": "A Pathway to Legal Access",
    "mandate4Text": "Working towards the lawful, medically supervised use of ibogaine in Israel for indications supported by rigorous evidence.",
    "ecoLabel": "Ecosystem",
    "ecoH2": "The Israelis for Ibogaine Umbrella",
    "ecoIntro": "Israelis for Ibogaine is designed to function as the <strong>central connective node</strong> of a broader national ecosystem, bridging academia, healthcare, civil society, and biotechnology.",
    "eco1Title": "Standards, Evidence & Access",
    "eco1Text": "Retreat safety protocols, observational research, and a lawful pathway to medically supervised care",
    "eco2Title": "Clinical Trials",
    "eco2Text": "Planned Phase 1b safety trial of ibogaine-assisted therapy at Hadassah, Rambam and Sheba",
    "eco3Title": "Core Mission",
    "eco3Text": "National hub for ibogaine-based brain health reform",
    "legalLabel": "Legal Strategy",
    "legalH2": "A Clear Regulatory Pathway",
    "legalTaxTitle": "Entity & Tax Structure",
    "legalTaxText": "<strong>Israelis for Ibogaine is a registered 501(c)(3) nonprofit organization in the United States.</strong> In Israel, the organization operates as a formal <strong>Amuta</strong> (Non-Profit Association) registered with the Israeli Ministry of Justice.",
    "legal1Title": "1. Evidence-Based Regulatory Framework",
    "legal1Text": "Working towards the lawful, medically supervised use of ibogaine in Israel for indications supported by rigorous clinical and observational evidence.",
    "legal2Title": "2. Hospital-Based Clinical Research",
    "legal2Text": "Supporting regulated clinical trials in Israeli medical centres to generate domestic safety and outcome data under formal ethical and medical oversight.",
    "legal3Title": "3. Public & Parliamentary Dialogue",
    "legal3Text": "We contribute to the national conversation on PTSD, including through discussions at the Knesset, alongside clinicians, researchers, and policymakers.",
    "legalEntityTitle": "Legal Entity",
    "legalEntityNameHeLabel": "Official Name (Hebrew):",
    "legalEntityNameEnLabel": "Official Name (English):",
    "legalEntityRegNoLabel": "Registration Number:",
    "legalEntityAddressLabel": "Registered Address:",
    "legalEntityAddressValue": "41 Yigal Yadin St., Modi’in-Maccabim-Re’ut 7171604, Israel",
    "legalEntityAuthorityLabel": "Registered Authority:",
    "legalEntityAuthorityValue": "Israeli Registrar of Associations (Rasham Ha\u2019Amutot)",
    "legalBrandNotice": "The website brand name may differ from the legal registered entity name. All operations, activities, and services are conducted under the registered amutah listed above.",
    "orgLabel": "Organisation",
    "orgH2": "Operational Structure & Year 1 Budget",
    "orgIntro": "A lean, mission-driven budget structured around 5 key operational pillars. Total projected operational overhead for Year 1: <strong>\u20aa1,000,000 ILS</strong>.",
    "projLabel": "2026\u20132027 Projects",
    "projH2": "Key Initiatives: Turning Vision into Evidence",
    "proj1Title": "Project 'Iron Mind'",
    "proj1Text": "A funded observational study of <strong>50 IDF veterans</strong> with comorbid TBI and PTSD, utilising the Magnesium-Ibogaine protocol to generate Israel's first domestic clinical dataset.",
    "proj2Title": "The Ibogaine Registry",
    "proj2Text": "A secure, anonymised database tracking health outcomes for Israelis who have sought ibogaine treatment abroad.",
    "proj3Title": "Survivor Outreach",
    "proj3Text": "Building a national network connecting Nova massacre survivors, displaced families, and bereaved communities with ibogaine-assisted therapy pathways.",
    "proj4Title": "Planned Patient Subsidy Fund",
    "proj4Text": "A planned financial assistance programme that may provide grants and subsidies to Israelis who cannot afford treatment. Any launch, eligibility rules, and funding details will be announced separately.",
    "pathLabel": "The Path Forward",
    "pathH2": "Pioneering the Next Wave of Ibogaine Research",
    "pathIntro": "Building on initial successes, future research initiatives will broaden the scope of inquiry, refine treatment protocols, and deepen our understanding of ibogaine\u2019s therapeutic mechanisms. This strategic expansion is vital for establishing ibogaine as a widely accepted neurorestorative therapy.",
    "path1Title": "Expanded Clinical Trials",
    "path1Text": "Beyond TBI and PTSD, studies will explore ibogaine\u2019s efficacy in other neurological and psychiatric conditions, including severe depression, anxiety disorders, and neurodegenerative conditions, utilising larger, more diverse cohorts.",
    "path2Title": "Neuroimaging \u0026 Biomarkers",
    "path2Text": "Advanced fMRI, PET scans, and genetic sequencing will uncover the precise neural circuits and biological markers associated with ibogaine\u2019s brain repair effects, paving the way for personalised medicine approaches.",
    "path3Title": "Long-term Efficacy \u0026 Safety",
    "path3Text": "Longitudinal studies tracking patients over several years will provide critical data on sustained therapeutic benefits, relapse prevention, and long-term safety profiles, addressing concerns for chronic conditions.",
    "pathClosing": "These studies will cement Israel\u2019s role as a leader in psychedelic neuroscience, transforming treatment paradigms for a range of complex conditions.",
    "caseLabel": "The Case",
    "caseH2": "Why Israel? Why Now?",
    "case1Title": "The 'Startup Nation' Advantage",
    "case1Text": "Israel is already a global leader in medical cannabis regulation and MDMA-assisted therapy research. The regulatory infrastructure, scientific talent, and institutional appetite are uniquely mature.",
    "case2Title": "An Existential Necessity",
    "case2Text": "With a significant proportion of the civilian workforce and reserve military force impacted by trauma, brain health is national security. An untreated generation represents a compounding threat to Israel's economic productivity, social cohesion, and defensive capacity. The cost of inaction is not abstract. It is strategic.",
    "impLabel": "The Imperative",
    "impH2": "The Window Is Open \u2014 It Will Not Stay Open",
    "impQuote": "\"We are not asking Israel to experiment. We are asking Israel to lead as it has done with cannabis, with trauma medicine, and with every other frontier where necessity met scientific courage.\"",
    "impClosingJoin": "Join us. The nation is ready to heal.",
    "imp1Title": "For Policymakers",
    "imp1Text": "The science is credible, the precedent is clear, and the patient population is waiting.",
    "imp2Title": "For Future Partners",
    "imp2Text": "Future partners can help strengthen clinical safety standards, expand domestic observational data, and support a lawful regulatory pathway for indications backed by rigorous evidence.",
    "imp3Title": "For Health Leaders",
    "imp3Text": "Standard care leaves too many patients without durable relief. Israelis for Ibogaine offers a structured, evidence-driven, safety-first framework to evaluate ibogaine rigorously and responsibly.",
    "impactLabel": "Impact",
    "impactH2": "Voices of Recovery",
    "impact1Quote": "\"I got my life back. After years of night terrors and isolation, Ibogaine helped me reconnect with my family. It felt like my brain was rewired, clearing out the static.\"",
    "impact1Author": "\u2014 Former IDF Commando (PTSD)",
    "impact2Quote": "\"The weight is lifted. I carried such a heavy burden. Ibogaine gave me a chance to process the unspeakable, to find peace in my mind. It's a profound reset button for the soul.\"",
    "impact2Author": "\u2014 Nova Festival Survivor (Complex Trauma)",
    "impact3Quote": "\"A pathway to healing. Battling both professional burnout and a growing dependency, Ibogaine was the intervention I desperately needed. It addressed the root cause offering true brain repair.\"",
    "impact3Author": "\u2014 Healthcare Professional (Burnout & Addiction)",
    "researchLabel": "Published Evidence",
    "researchH2": "Ibogaine in PTSD, Traumatic Brain Injury (TBI) and Multiple Sclerosis (MS)",
    "research1Title": "Post-Traumatic Stress Disorder (PTSD)",
    "research1Meta": "Evidence status: Preliminary \u2014 small open-label and observational cohorts",
    "research1Text": "<p>In a prospective open-label observational study of 30 male U.S. Special Operations Forces veterans with predominantly mild TBI \u2014 23 of whom met criteria for PTSD \u2014 a magnesium\u2013ibogaine protocol (MISTIC) was associated with reductions in clinician-rated PTSD (CAPS-5), depression, and anxiety scores at one month, with no serious adverse events reported (<a href=\"https://doi.org/10.1038/s41591-023-02705-w\" target=\"_blank\" rel=\"noopener\">Cherian et al., <em>Nature Medicine</em>, 2024</a>). Earlier observational veteran cohorts treated in clinical programmes combining ibogaine with 5-MeO-DMT similarly reported lower PTSD symptom scores in retrospective self-report (<a href=\"https://doi.org/10.1177/2470547020939564\" target=\"_blank\" rel=\"noopener\">Davis et al., <em>Chronic Stress</em>, 2020</a>) and at 1\u20136 months of prospective follow-up alongside reduced alcohol misuse (<a href=\"https://doi.org/10.1080/08995605.2022.2156200\" target=\"_blank\" rel=\"noopener\">Armstrong et al., <em>Military Psychology</em>, 2023</a>).</p><p class=\"evidence-limit\"><strong>Limits:</strong> All clinical PTSD data to date are preliminary \u2014 derived from small, predominantly male, uncontrolled cohorts with short follow-up, and in two studies confounded by co-administration of 5-MeO-DMT. Controlled clinical trials are required to establish safety and efficacy.</p>",
    "research2Title": "Traumatic Brain Injury (TBI)",
    "research2Meta": "Evidence status: Preliminary \u2014 single open-label cohort, exploratory neuroimaging, and survey data",
    "research2Text": "<p>The primary outcome of the Stanford MISTIC observational study was functional disability (WHODAS-2.0) in 30 male Special Operations veterans with predominantly mild TBI, reporting significant score reductions immediately and one month after treatment (<a href=\"https://doi.org/10.1038/s41591-023-02705-w\" target=\"_blank\" rel=\"noopener\">Cherian et al., <em>Nature Medicine</em>, 2024</a>). A follow-up multimodal neuroimaging study (ASL and BOLD fMRI) in the same 30-veteran cohort reported regional cerebral blood flow increases in paralimbic, cortical, and striatal regions that correlated with improvements in TBI-related disability (<a href=\"https://doi.org/10.1016/j.bpsc.2026.02.001\" target=\"_blank\" rel=\"noopener\">Sridhar et al., <em>Biological Psychiatry: Cognitive Neuroscience and Neuroimaging</em>, 2026</a>). Separately, a cross-sectional analysis of the Global Psychedelic Survey examined 145 respondents with TBI who used psychedelics for brain-injury symptoms, predominantly psilocybin (<a href=\"https://doi.org/10.1016/j.pnpbp.2026.111624\" target=\"_blank\" rel=\"noopener\"><em>Progress in Neuro-Psychopharmacology and Biological Psychiatry</em>, 2026</a>).</p><p class=\"evidence-limit\"><strong>Limits:</strong> Direct clinical and neuroimaging evidence for ibogaine in TBI comes from a single uncontrolled, open-label cohort of 30 male veterans; the authors note the neuroimaging results are exploratory and hypothesis-generating. Survey data are self-reported and not specific to ibogaine.</p>",
    "research3Title": "Multiple Sclerosis (MS)",
    "research3Meta": "Evidence status: Highly preliminary \u2014 two-patient case report and preclinical animal data",
    "research3Text": "<p>Published clinical evidence in multiple sclerosis is limited to a two-patient case report (one patient with relapsing-remitting MS and one with secondary progressive MS) describing MRI white-matter lesion volume reduction in one patient and functional improvements in both following a magnesium\u2013ibogaine protocol and low-dose maintenance regimen (<a href=\"https://doi.org/10.3389/fimmu.2025.1535782\" target=\"_blank\" rel=\"noopener\">Chen et al., <em>Frontiers in Immunology</em>, 2025</a>). In preclinical research, an animal study in Sprague Dawley rats reported upregulation of myelination markers (CNP and MBP) in white matter after ibogaine administration following repeated morphine exposure (<a href=\"https://doi.org/10.3389/fnins.2024.1378841\" target=\"_blank\" rel=\"noopener\">Govender et al., <em>Frontiers in Neuroscience</em>, 2024</a>).</p><p class=\"evidence-limit\"><strong>Limits:</strong> Evidence for ibogaine in MS is highly preliminary. No clinical trials have been conducted, a two-patient uncontrolled case report cannot establish safety or efficacy, and rodent biomarker findings do not translate directly to human disease modification.</p>",
    "evidenceCaveat": "Important note: Ibogaine is not an approved medical treatment for PTSD, TBI, or multiple sclerosis, and carries significant cardiac risks requiring continuous medical monitoring. No published study to date proves clinical efficacy or cure; rigorous, regulated clinical trials remain essential.",
    "gardnerVideoLabel": "Dr. Raquel Gardner — Ibogaine for Traumatic Brain Injury & PTSD",
    "gardnerBio": "Dr. Raquel Gardner is a U.S. board-certified behavioral neurologist, Associate Professor at Tel Aviv University School of Medicine, and Director of Clinical Research at the Joseph Sagol Neuroscience Center, Sheba Medical Center. Her NIH- and DoD-funded research focuses on traumatic brain injury, aging, and neurodegenerative disease — and since October 7, war-related TBI across the full spectrum of severity. <a href=\"https://www.gardnerlab.health/\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--gold);\">GardnerLab</a> · <a href=\"https://eng.sheba.co.il/Raquel-C-Gardner\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--gold);\">Sheba Medical Center</a>",
    "foundersLabel": "Our Team",
    "foundersH2": "Our Team",
    "founder1Name": "Yonatan Zairi",
    "founder1Role": "Co-CEO",
    "founder1Bio": "Yonatan serves as Co-CEO of Israelis for Ibogaine, bringing extensive expertise in clinical research and psychedelic therapy to the organization's leadership. With a foundation in Psychology from Reichman University, he has led pivotal research initiatives as a clinical trial manager overseeing breakthrough psilocybin and MDMA therapy studies. His background includes conducting specialized fMRI studies on NOVA festival survivors within a neuroscience laboratory at the Weizmann Institute of Science, deepening the clinical understanding of trauma and neuropharmacology. Additionally, Yonatan bridges the gap between scientific innovation and strategic development through his advisory work at the NEGEV fund, positioning him at the forefront of advancing novel therapeutic frameworks in Israel.",
    "founder2Name": "Jonathan Sinyor",
    "founder2Role": "Co-CEO",
    "founder2Bio": "Jonathan Sinyor is Co-CEO of Israelis for Ibogaine and Clinical & Academic Partnerships Lead at MSICS Pharma, a pharmaceutical company producing psilocybin. Originally from the UK and now based in Tel Aviv, he was part of the founding team that built a startup, and has experience investing in the psychedelics space at an investment fund. He has organised educational events for mental health professionals working with emerging therapies and research, and is a member of the Psychedelic Action Task Force, which lobbies the UK government for regulatory reform.",
    "founder3Name": "Ryan Heitner",
    "founder3Role": "Technology & Advocacy",
    "founder3Bio": "A technologist with 35 years building and leading across continents, Ryan has shipped technology in organizations of every size and shape — startups to enterprises, spanning sectors from healthcare to consumer tech. His international career has given him a rare fluency in turning complex ideas into things that actually work. He is driven by a deep conviction in the healing power of psychedelics and a long-standing personal commitment to meditation and inner work. He is unafraid to challenge the status quo on access to ibogaine for those who need it most.",
    "contactLabel": "Reach Out",
    "contactH2": "Contact Israelis for Ibogaine",
    "contactP": "Whether you are a patient seeking information, a researcher interested in collaboration, a journalist, or someone who simply wants to get involved \u2014 we want to hear from you.",
    "contactDonationNotice": "We are not currently accepting donations. Please contact us about research, advocacy, volunteering, or future partnership opportunities.",
    "formName": "Full Name",
    "formEmail": "Email Address",
    "formPhone": "Phone (optional)",
    "formSubject": "Subject",
    "formSubjectOpt1": "I am a patient / family member seeking help",
    "formSubjectOpt2": "Research collaboration inquiry",
    "formSubjectOpt3": "Media / Press inquiry",
    "formSubjectOpt4": "Future partnership / support",
    "formSubjectOpt5": "Volunteer",
    "formSubjectOpt6": "Other",
    "formMessage": "Message",
    "formSubmit": "Send Message",
    "formSuccess": "\u2713 Thank you! We will be in touch soon.",
    "contactEmail": "info@israelisforibogaine.org",
    "contactCity": "41 Yigal Yadin St., Modi’in-Maccabim-Re’ut 7171604, Israel",
    "footerDesc": "Israelis for Ibogaine is a non-profit organization dedicated to advancing ibogaine-assisted therapy for PTSD, TBI, addiction, and neurological conditions. We advocate for evidence-based policy, clinical access, and public education.",
    "footerLinks": "Quick Links",
    "footerResources": "Resources",
    "footerRes1": "Stanford Study",
    "footerRes2": "Ibogaine History",
    "footerRes3": "Israel Crisis",
    "footerRes4": "Parkinson's",
    "footerRes5": "All Articles",
    "footerLegal": "Legal",
    "footerLegal1": "Privacy Policy",
    "footerLegal2": "Terms of Use",
    "footerLegal3": "Medical Disclaimer",
    "footerSocial": "Social",
    "footerXLink": "X (Twitter)",
    "footerLinkedIn": "LinkedIn",
    "footerFacebook": "Facebook",
    "footerCopy": "\u00a9 2026 Israelis for Ibogaine. All rights reserved.",
    "footerLegalEntity": "This website is operated by Iboga Bush (R.A.) / \u05e1\u05e0\u05d4 \u05d0\u05d9\u05d1\u05d5\u05d2\u05d4 (\u05e2\u201d\u05e8), Israeli nonprofit registration no. 580841922. Registered address: 41 Yigal Yadin St., Modi’in-Maccabim-Re’ut 7171604, Israel.",
    "disclaimer": "\u26a0\ufe0f This website is for educational and informational purposes only. Ibogaine is a controlled substance in many countries. Nothing here constitutes medical advice. Always consult a qualified physician.",
    "blogLabel": "Latest",
    "blogH2": "Articles \u0026 Insights",
    "post1Tag": "Research",
    "post1Title": "Stanford\u2019s Landmark Study: Ibogaine Reduces PTSD by 88% in Veterans",
    "post1Excerpt": "A peer-reviewed study published in Nature Medicine confirms ibogaine\u2019s extraordinary efficacy for traumatic brain injury and PTSD. Here\u2019s what it means for Israel.",
    "post2Tag": "History",
    "post2Title": "From Gabon to the Clinic: The Remarkable History of Ibogaine",
    "post2Excerpt": "The iboga plant has been sacred to Bwiti communities for centuries. We trace the journey from Central African rainforests to modern psychiatric clinics.",
    "post3Tag": "Israel",
    "post3Title": "October 7 and After: Israel\u2019s Mental Health Crisis Demands Bold Solutions",
    "post3Excerpt": "With 85,000 soldiers receiving psychological treatment and therapist shortages reaching crisis levels, conventional approaches are falling short.",
    "post4Tag": "Parkinson\u2019s",
    "post4Title": "Can Ibogaine Help Parkinson\u2019s Patients? Early Evidence Is Promising",
    "post4Excerpt": "Ibogaine\u2019s ability to stimulate GDNF \u2014 a key neurotrophic factor for dopamine neurons \u2014 is opening new possibilities for neurodegenerative disease treatment.",
    "post5Tag": "Advocacy",
    "post5Title": "Israel Needs Ibogaine: The Case for Fast-Tracking Regulatory Approval",
    "post5Excerpt": "As Texas allocates $50 million for ibogaine clinical trials, Israel must move swiftly to ensure its trauma survivors have access to the world\u2019s most promising new therapy.",
    "post6Tag": "Recovery",
    "post6Title": "Howard Lotsof\u2019s Gift: The Discovery That Changed Everything",
    "post6Excerpt": "In 1962, a 19-year-old heroin addict named Howard Lotsof took ibogaine and woke up free. His life\u2019s work created the global ibogaine treatment movement.",
    "post7Tag": "Breaking News",
    "post7Title": "Historic Executive Order: Federal Ibogaine Research for Veterans",
    "post7Excerpt": "President Trump signs landmark directive directing $50M+ in federal funding to accelerate ibogaine clinical development for veterans with PTSD and TBI.",
    "post8Tag": "Press",
    "post8Title": "Ibogaine \u2014 The Deadly Psychedelic That May Beat Addiction",
    "post8Excerpt": "Ynet\u2019s Dr. Roy Zucker examines ibogaine\u2019s extraordinary promise for addiction and PTSD \u2014 and the cardiac risks and regulatory hurdles that keep Big Pharma at bay. Plus: the Israeli firm PsyRx taking a safer microdose path.",
    "readMore": "Read More \u2192",
    "navMedia": "Media",
    "mediaLabel": "Watch \u0026 Listen",
    "mediaH2": "Media \u0026 Resources",
    "mediaIntro": "Explore curated podcasts, interviews, and videos about ibogaine from leading experts, advocates, and survivors.",
    "podcastsTitle": "Podcasts \u0026 Interviews",
    "videosTitle": "Videos \u0026 Presentations",
    "listenNow": "Listen Now",
    "featuredExpertTitle": "Featured Expert",
    "classicVideosTitle": "More Videos",
    "video1Label": "How Ibogaine Therapy is Changing Lives for Veterans",
    "video2Label": "Veterans Turn to Psychedelic Treatment",
    "video3Label": "Ibogaine: Rite of Passage — Full Documentary",
    "enPodcast1Title": "The Joe Rogan Experience #2477 - Rick Perry \u0026 W. Bryan Hubbard",
    "enPodcast1Desc": "Former U.S. Secretary of Energy Rick Perry and Americans for Ibogaine CEO W. Bryan Hubbard discuss policy, veteran access, and the legislative push for ibogaine clinical research.",
    "enPodcast2Title": "The Aubrey Marcus Podcast - W. Bryan Hubbard \u0026 Robert Gallery",
    "enPodcast2Desc": "A deep-dive conversation exploring the growing awareness of ibogaine, featuring advocacy insights and the personal healing journey of former NFL player Robert Gallery.",
    "enVideo1Title": "SXSW 2026 - Ibogaine in America: The Parable of Our Time",
    "enVideo1Desc": "A featured panel from South by Southwest (SXSW) exploring ibogaine's transition from the underground to a highly researched clinical tool for addressing modern mental health crises.",
    "enVideo1PlayHint": "Full session recording",
    "enVideo2PlayHint": "Full ACS Media segment",
    "enVideo2Title": "ACS Media - Ibogaine Saved Retired NFL Player Robert Gallery's Life",
    "enVideo2Desc": "A powerful short feature profiling former NFL offensive lineman Robert Gallery, his struggle with the long-term effects of repeated head trauma (TBI), and his recovery following ibogaine treatment.",
    "enVideo3Title": "Boaz Wachtel — Ibogaine: The Sacred Molecule of West Africa",
    "enVideo3Desc": "Israeli policy pioneer and ibogaine advocate Boaz Wachtel on iboga\u2019s traditional roots, decades of clinical experience with addiction interruption, and the push for evidence-based access and research.",
    "enVideo4TitleHtml": "Boaz Wachtel on Keshet 12 \u2014 \u201cAvri &amp; Sherki Plus\u201d <span class=\"lang-badge\">Hebrew</span>",
    "enVideo4DescHtml": "In-depth late-night interview with Israeli ibogaine pioneer Boaz Wachtel on Israel\u2019s mainstream Channel 12, with hosts Avri Gilad and Yaakov Sharki \u2014 covering ibogaine as a potential breakthrough for PTSD, traumatic brain injury and addiction, and the push for research and access in Israel. <strong>Interview is in Hebrew.</strong>",
    "enVideo4PlayCta": "Watch on mako VOD \u2192",
    "enVideo4PlayHint": "Keshet 12 \u00b7 Avri &amp; Sherki Plus \u00b7 25.5.26 \u00b7 Hebrew",
    "breakingNewsTitle": "Historic Executive Order Prioritizes Ibogaine Research",
    "breakingNewsText": "President Trump signs landmark directive directing $50M+ in federal funding to accelerate ibogaine clinical development for veterans with PTSD and TBI.",
    "breakingNewsHebrew": "",
    "breakingNewsCta": "Read Full Article \u2192",
    "footerSocial": "Social",
    "footerXLink": "X (Twitter)",
    "contactPrivacyNoteHtml": "Your information is handled in accordance with our <a href=\"legal.html#privacy\" data-href-en=\"legal.html#privacy\" data-href-he=\"legal-he.html#privacy\" style=\"color:var(--green-mid);text-decoration:underline;\">Privacy Policy</a>."
},
    he: {
    dir: 'rtl',
    skipLink: 'דלג לתוכן הראשי',
    navHome: 'בית',
    navPetition: 'חתמו על העצומה',
    navAbout: 'אודות',
    navIbogaine: 'איבוגאין',
    navResearch: 'מחקר',
    navIsrael: 'ישראל',
    navFounders: 'הצוות שלנו',
    navBlog: 'בלוג',
    navContact: 'יצירת קשר',
    langToggle: 'English',

    heroLabel: 'ישראלים למען איבוגאין',
    heroH1: 'ריפוי הטראומה, השבת התקווה',
    heroSub: 'אנו פועלים לקידום הטיפול בסיוע איבוגאין כפריצת דרך לטיפול בפוסט-טראומה (PTSD), בפגיעות ראש טראומטיות ובהתמכרויות — בשעה שישראל זקוקה לכך יותר מתמיד.',
    heroCta1: 'למידע נוסף',
    heroCtaPetition: 'חתמו על העצומה',
    heroCta2: 'הצטרפו אלינו',
    heroBadgeNum: '85,000+',
    heroBadgeText: 'ישראלים המקבלים כיום טיפול בגין טראומה נפשית הקשורה למלחמה',

    statLabel1: 'ירידה בתסמיני PTSD לאחר טיפול באיבוגאין (סטנפורד, 2024)',
    statNum1: '88%',
    statLabel2: 'חיילי צה"ל שקיבלו טיפול ב-PTSD מאז 7.10.23',
    statNum2: '85,000+',
    statLabel3: 'חברי צוות מחויבים לשינוי',
    statNum3: '3',
    statLabel4: 'שנות סנגור למען האיבוגאין בישראל',
    statNum4: '35+',

    gardnerVideoLabel: 'ד"ר רקל גרדנר — איבוגאין לפגיעות ראש טראומטיות ו-PTSD',
    gardnerBio: 'ד"ר רקל גרדנר היא נוירולוגית התנהגותית מוסמכת בארה"ב, פרופסור חבר בבית הספר לרפואה של אוניברסיטת תל אביב, ומנהלת המחקר הקליני במרכז מדעי המוח ע"ש יוסף סגול במרכז הרפואי שיבא. מחקריה, הממומנים על ידי ה-NIH ומשרד ההגנה של ארה"ב, מתמקדים בפגיעות ראש טראומטיות, בהזדקנות ובמחלות ניווניות של מערכת העצבים — ומאז 7 באוקטובר גם בפגיעות ראש הקשורות למלחמה בכל רמות החומרה. <a href="https://www.gardnerlab.health/" target="_blank" rel="noopener" style="color:var(--gold);">GardnerLab</a> · <a href="https://eng.sheba.co.il/Raquel-C-Gardner" target="_blank" rel="noopener" style="color:var(--gold);">המרכז הרפואי שיבא</a>',

    foundersLabel: 'הצוות שלנו',
    foundersH2: 'הצוות שלנו',
    founder1Name: 'יונתן זאירי',
    founder1Role: 'מנכ"ל משותף',
    founder1Bio: 'יונתן מכהן כמנכ"ל משותף של ישראלים למען איבוגאין, ומביא לצוות ההנהגה מומחיות נרחבת במחקר קליני ובטיפול פסיכדלי. עם רקע בפסיכולוגיה מאוניברסיטת רייכמן, הוא הוביל יוזמות מחקר מכוננות כמנהל ניסויים קליניים בניסויים פורצי דרך בטיפול בפסילוסיבין וב-MDMA. ניסיונו כולל ביצוע מחקרי fMRI ייעודיים על ניצולי פסטיבל נובה במעבדת מדעי המוח במכון ויצמן למדע, המעמיקים את ההבנה הקלינית של טראומה ונוירופרמקולוגיה. בנוסף, יונתן מגשר בין חדשנות מדעית לפיתוח אסטרטגי באמצעות עבודתו כיועץ בקרן נגב, וממקם אותו בחזית קידום מסגרות טיפוליות חדשניות בישראל.',
    founder2Name: 'ג\'ונתן סיניור',
    founder2Role: 'מנכ"ל משותף',
    founder2Bio: 'ג\'ונתן סיניור הוא מנכ"ל משותף של ישראלים למען איבוגאין ומוביל שותפויות קליניות ואקדמיות ב-MSICS Pharma, חברת תרופות המייצרת פסילוסיבין. יליד בריטניה ומתגורר כיום בתל אביב, היה חלק מצוות המייסדים שבנה סטארטאפ, ויש לו ניסיון בהשקעות בתחום הפסיכדליה בקרן השקעות. הוא ארגן אירועים חינוכיים לאנשי מקצוע בתחום בריאות הנפש העובדים עם טיפולים ומחקרים מתפתחים, והוא חבר בכוח המשימה לפעולה פסיכדלית, הפועל לרפורמה רגולטורית מול ממשלת בריטניה.',
    founder3Name: 'ריאן הייטנר',
    founder3Role: 'טכנולוגיה וסנגור',
    founder3Bio: 'טכנולוג עם 35 שנות ניסיון בבנייה והובלה ביבשות שונות, ריאן הטמיע טכנולוגיה בארגונים בכל גודל וצורה — מסטארטאפים ועד תאגידים, בתחומים החל מבריאות ועד טכנולוגיה צרכנית. הקריירה הבינלאומית שלו העניקה לו שטף נדיר בהפיכת רעיונות מורכבים לדברים שבאמת עובדים. הוא מונע על ידי אמונה עמוקה בכוח הריפוי של חומרים פסיכדליים ומחויבות אישית ארוכת שנים למדיטציה ולעבודה פנימית. הוא אינו חושש לאתגר את המצב הקיים בנושא הנגישות לאיבוגאין עבור מי שזקוק לו ביותר.',

    blogLabel: 'עדכונים אחרונים',
    blogH2: 'מאמרים ותובנות',
    post1Tag: 'מחקר',
    post1Title: 'מחקר סטנפורד פורץ הדרך: איבוגאין מפחית PTSD ב-88% בקרב ותיקי צבא',
    post1Excerpt: 'מחקר שפורסם ב-Nature Medicine, שנערך בביקורת עמיתים, מאשר את יעילותו יוצאת הדופן של האיבוגאין בטיפול בפגיעות ראש טראומטיות וב-PTSD. מה המשמעות עבור ישראל?',
    post2Tag: 'היסטוריה',
    post2Title: 'מגבון אל הקליניקה: ההיסטוריה המרתקת של האיבוגאין',
    post2Excerpt: 'צמח האיבוגה מקודש בקהילות הבוויטי זה מאות שנים. אנו מתחקים אחר המסע מיערות הגשם של מרכז אפריקה אל הקליניקות הפסיכיאטריות המודרניות.',
    post3Tag: 'ישראל',
    post3Title: '7 באוקטובר ולאחריו: משבר בריאות הנפש בישראל מחייב פתרונות נועזים',
    post3Excerpt: '85,000 חיילים מקבלים טיפול פסיכולוגי, המחסור במטפלים מגיע לממדי משבר, והגישות המסורתיות אינן מספקות עוד מענה.',
    post4Tag: "פרקינסון",
    post4Title: "האם איבוגאין יכול לסייע לחולי פרקינסון? עדויות ראשוניות מבטיחות",
    post4Excerpt: 'יכולתו של האיבוגאין לעורר הפרשת GDNF — גורם נוירוטרופי מרכזי עבור נוירונים דופמינרגיים — פותחת אפשרויות חדשות לטיפול במחלות ניווניות.',
    post5Tag: 'סנגור',
    post5Title: 'ישראל זקוקה לאיבוגאין: הנימוק להאצת האישור הרגולטורי',
    post5Excerpt: 'בעוד טקסס מקצה 50 מיליון דולר למחקרים קליניים באיבוגאין, על ישראל לפעול במהירות כדי להבטיח גישה לניצולי הטראומה שלה לטיפול המבטיח ביותר שפותח בשנים האחרונות.',
    post6Tag: 'החלמה',
    post6Title: 'המתנה של הווארד לוצוף: הגילוי ששינה הכול',
    post6Excerpt: 'ב-1962, נער בן 19 מכור להרואין בשם הווארד לוצוף נטל איבוגאין והתעורר חופשי מההתמכרות. מפעל חייו הוליד את תנועת הטיפול העולמית באיבוגאין.',
    post7Tag: 'חדשות דחופות',
    post7Title: 'צו נשיאותי היסטורי: מחקר פדרלי באיבוגאין לטובת ותיקי צבא',
    post7Excerpt: 'הנשיא טרמפ חתם על צו מכוון המקצה למעלה מ-50 מיליון דולר למחקר האיבוגאין, מאיץ פיתוח קליני ומודרניזציה של מסלולים רגולטוריים לוותיקי צבא עם PTSD ו-TBI.',
    post8Tag: 'עיתונות',
    post8Title: '"הקריז נעלם": החומר הפסיכדלי ש"מוחק" התמכרויות — ועלול להרוג',
    post8Excerpt: 'ד"ר רועי צוקר ב-ynet בוחן את הפוטנציאל יוצא הדופן של האיבוגאין לגמילה ולפוסט-טראומה — לצד הסיכונים הלבביים והחסמים הרגולטוריים. בנוסף: חברת PsyRx הישראלית שמנסה פרקטיקה בטוחה יותר.',
    readMore: 'להמשך קריאה ←',

    navMedia: 'מדיה',
    mediaLabel: 'צפייה והאזנה',
    mediaH2: 'מדיה ומשאבים',
    mediaIntro: 'גלו פודקאסטים, ראיונות וסרטונים נבחרים אודות איבוגאין ממומחים מובילים, פעילים וניצולים.',
    podcastsTitle: 'פודקאסטים וראיונות',
    videosTitle: 'סרטונים והרצאות',
    listenNow: 'Listen Now',
    listenNowHe: 'האזינו עכשיו',
    featuredExpertTitle: 'מומחית מובילה',
    classicVideosTitle: 'סרטונים נוספים',
    video1Label: 'כיצד טיפול באיבוגאין משנה חיים של חיילים משוחררים',
    video2Label: 'חיילים משוחררים פונים לטיפול פסיכדלי',
    video3Label: 'איבוגאין: טקס המעבר — סרט דוקומנטרי מלא',
    hePodcast1Title: 'ביחס לחומר — פרק 28: אקטיביזם פסיכדלי עם בועז וכטל',
    hePodcast1Desc: 'ד״ר רן ספיר משוחח עם בועז וכטל על אקטיביזם פסיכדלי בישראל, טיפול בהתמכרויות באיבוגאין בהולנד, וקידום מחקר וגישה חוקית לצמח האיבוגה — בפודקאסט Spotify.',
    heVideo1Title: 'איך איבוגאין עשוי לטפל בדיכאון ובחרדה — ד״ר נולן ויליאמס (TED)',
    heVideo1Desc: 'הרצאת TED של חוקר מוח מסטנפורד על מחקר MISTIC: איבוגאין בוותיקי כוחות מיוחדים עם פגיעת מוח טראומטית, שיפור בתסמיני PTSD, דיכאון וחרדה, והפוטנציאל גם בהקשר של התמכרויות.',
    heVideo2Title: 'בועז וכטל - ״איבוגאין - המולקולה הקדושה של מערב אפריקה״',
    heVideo2Desc: 'הרצאה מקיפה של בועז וכטל החולקת תובנות מניסויים קליניים ומניסיונו האישי בטיפול במטופלים.',
    heVideo3Title: 'הסרט המלא \'איבוגה\' (Iboga Documentary)',
    heVideo3Desc: 'סרט דוקומנטרי ישראלי של שי זאדה המספק הצצה נדירה לטקסים המסורתיים ולשילוב הרוחני של צמח האיבוגה בשבט בגבון.',
    heVideo4Title: 'בועז וכטל באולפן ״אברי ושרקי + אחד״ — קשת 12',
    heVideo4Desc: 'ראיון לילי מעמיק עם בועז וכטל, מחלוצי האיבוגאין בישראל, אצל אברי גלעד ויעקב שרקי בקשת 12 — על איבוגאין כפריצת דרך אפשרית לטיפול ב-PTSD, בפגיעות ראש טראומטיות ובהתמכרויות, ועל המאמץ לקדם מחקר ונגישות בישראל.',
    heVideo4PlayCta: 'צפו ב-mako VOD ←',
    heVideo4PlayHint: 'קשת 12 · אברי ושרקי + אחד · 25.5.26',
    breakingNewsTitle: 'צו נשיאותי היסטורי: מחקר פדרלי באיבוגאין',
    breakingNewsText: 'הנשיא טרמפ חתם על צו מכוון המקצה למעלה מ-50 מיליון דולר למחקר האיבוגאין ומאיץ פיתוח קליני לטיפול בוותיקי צבא.',
    breakingNewsHebrew: 'הנשיא טרמפ חתם על צו נשיאותי היסטורי המקצה למעלה מ-50 מיליון דולר למחקר האיבוגאין — פריצת דרך ענקית לטיפול ב-PTSD ופגיעות ראש טראומטיות בוותיקי צבא.',
    breakingNewsCta: 'לקריאת המאמר המלא \u2190',
    footerSocial: 'חברתי',
    footerXLink: 'X (טוויטר)',

    contactLabel: 'פנו אלינו',
    contactH2: 'צרו קשר עם העמותה',
    contactP: 'בין אם אתם מטופלים המחפשים מידע, חוקרים המתעניינים בשיתוף פעולה, אנשי תקשורת או פשוט מי שרוצה להיות שותף לדרך — נשמח לשמוע מכם.',
    contactDonationNotice: 'איננו מקבלים תרומות בשלב זה. ניתן לפנות אלינו בנושאי מחקר, סנגור, התנדבות או שותפות עתידית.',
    formName: 'שם מלא',
    formEmail: 'כתובת דוא"ל',
    formPhone: 'טלפון (לא חובה)',
    formSubject: 'נושא',
    formSubjectOpt1: 'אני מטופל / בן משפחה המחפש עזרה',
    formSubjectOpt2: 'פנייה לשיתוף פעולה מחקרי',
    formSubjectOpt3: 'פנייה תקשורתית / עיתונאית',
    formSubjectOpt4: 'שותפות / תמיכה עתידית',
    formSubjectOpt5: 'התנדבות',
    formSubjectOpt6: 'אחר',
    formMessage: 'הודעה',
    formSubmit: 'שליחת הודעה',
    formSuccess: '✓ תודה! ניצור איתכם קשר בקרוב.',
    contactEmail: 'info@israelisforibogaine.org',
    contactCity: 'רא״ל יגאל ידין 41, מודיעין-מכבים-רעות 7171604',

    missionLabel: 'המשימה',
    missionH2: 'הכרח לאומי לחוסן, להתאוששות ולתיקון המוח',
    missionP1: 'מטרתה של "ישראלים למען איבוגאין" היא לקדם הבנה ציבורית וגישה רפואית אחראית לאיבוגאין לטיפול בפוסט-טראומה (PTSD), בפגיעות ראש טראומטיות, בהתמכרויות ובמצבי בריאות נפש נלווים.',
    missionP2: 'אנו מקדמים מחקר מדעי, נלחמים בסטיגמה ומחנכים את הציבור, במטרה להאיץ אימוץ בטוח ומבוסס-ראיות של הטיפול באיבוגאין — ולהשיב לאומה את בריאותה הקוגניטיבית והרגשית באמצעות התחדשות עצבית, מוח אחד בכל פעם.',
    missionBadge1: 'עמותה רשומה',
    missionBadge2: 'מחקר קליני',
    missionBadge3: 'תמיכה דו-לשונית',
    missionBadge4: 'מבוסס ראיות',
    missionNum: '35+ שנה',
    missionNumLabel: 'ניסיון מצטבר באיבוגאין',

    crisisLabel: 'המשבר',
    crisisH2: 'מצב חירום נפשי בהיקף היסטורי',
    crisisIntro: 'מאז 7 באוקטובר והלחימה האזורית שבאה בעקבותיו, ישראל נכנסה למשבר בריאות נפש חסר תקדים. היקף הפציעות הנפשיות והנוירולוגיות מאיים כיום לא רק על יחידים ומשפחות, אלא על חוסנה של האומה לטווח ארוך, על כושר העבודה במשק ועל הרקמה החברתית.',
    crisisStat1Num: '3M+',
    crisisStat1Label: 'ישראלים מושפעים — אזרחים הסובלים כיום מ-PTSD, מחרדה או מדיכאון קליני',
    crisisStat2Num: '40%',
    crisisStat2Label: 'שיעור הנטישה בקרב מטופלי טראומה המפסיקים פרוטוקולים של SSRI וטיפול בשיחה בתוך 12 חודשים',
    crisisStat3Num: '1/3',
    crisisStat3Label: 'מכוחות הלוחמה של צה"ל החוזרים משירות פעיל מגלים סימנים של PTSD עמיד לטיפול או של פגיעת ראש טראומטית',

    problemLabel: 'הבעיה',
    problemH2: 'ארבעה ממדים של משבר ללא מענה',
    problem1Title: '🧠 גל הטראומה',
    problem1Text: 'למעלה מ-3 מיליון ישראלים מגלים תסמינים. ניצולים אזרחיים, משתתפי "נובה", משפחות מפונות וחיילי מילואים מציפים מערכת בריאות נפש עמוסה ממילא, שאינה ערוכה להיקף או לחומרה כאלה.',
    problem2Title: '💥 מגפת פגיעות הראש (TBI)',
    problem2Text: 'פציעות הדף בלחימה המודרנית יוצרות גל של פגיעות ראש טראומטיות בקרב לוחמי צה"ל — לעיתים קרובות בצד PTSD עמיד לטיפול — ומולידות משבר אבחנה כפולה שהטיפול הסטנדרטי אינו יכול להתמודד עמו.',
    problem3Title: '💊 כישלון המצב הקיים',
    problem3Text: 'תרופות SSRI וטיפולים מבוססי שיחה סובלים משיעורי נטישה גבוהים ומיעילות מוגבלת בטראומה קשה ובהתמכרות כרונית. המטופלים נותרים בדלת מסתובבת של טיפול חלקי, הישנות והחמרה.',
    problem4Title: '🔬 צוואר הבקבוק הביולוגי',
    problem4Text: 'ניוון עצבי ואובדן גמישות סינפטית אצל קורבנות טראומה מונעים מטיפולים הקונבנציונליים "להיקלט". ללא התייחסות לתשתית הנוירולוגית, ההתערבויות הפסיכולוגיות נכשלות ברמה התאית.',

    scienceLabel: 'המדע',
    scienceH2: 'איבוגאין: זרז לתיקון נוירולוגי אמיתי',
    scienceIntro1: '<strong>מדוע איבוגאין שונה:</strong> איבוגאין אינו חומר פסיכדלי לשימוש פנאי. זהו אוניירוגן — תרכובת המשרה מצב דמוי-חלום המופקת משיח ה-Tabernanthe iboga ממערב אפריקה, ומפעילה מנגנוני תיקון נוירולוגיים עמוקים שאינם מצויים באף חומר או טיפול אחר המוכר כיום.',
    scienceIntro2: 'מחקר MISTIC של סטנפורד הדגים הפחתה דרמטית בתסמיני PTSD ו-TBI בעקבות מפגש אחד או שניים בלבד — תוצאות שאין להן אח ורע בספרות הפסיכיאטרית הקונבנציונלית.',
    scienceMech1Title: 'שחרור GDNF',
    scienceMech1Text: 'האיבוגאין מגביר את רמות הגורם הנוירוטרופי המופרש מתאי גליה (GDNF), המתקן פיזית מסלולי חומר לבן ובונה מחדש נתיבים עצביים פגועים — הבסיס הביולוגי להתאוששות מטראומה.',
    scienceMech2Title: 'איפוס מערכת הדופמין',
    scienceMech2Text: 'האיבוגאין מאפס את מערכת הגמול, מפסיק תלות באופיואידים, באלכוהול ובניקוטין, ופותח "חלון ביולוגי" קריטי לגמילה ארוכת-טווח.',
    scienceMech3Title: 'רמיסיה מהירה',
    scienceMech3Text: 'עדויות קליניות מאשרות הפחתה משמעותית ובת-קיימא של תסמיני PTSD ו-TBI במספר מצומצם של מפגשים, וכך מפחיתות את הנטל על המטופלים ועל עלויות המערכת.',

    solutionLabel: 'הפתרון',
    solutionH2: 'תיקון המוח מבפנים החוצה',
    solutionIntro: 'מנגנון הפעולה של האיבוגאין שונה מהותית מכל תרופה פסיכיאטרית מאושרת. בפעולה ישירה על מסלול הנוירוטרופינים, הוא מתייחס ל<strong>תשתית הביולוגית של הטראומה</strong>, ולא רק לתסמיניה. בעוד SSRI מווסת מצב רוח, האיבוגאין בונה מחדש את ארכיטקטורת הנפש.',
    solution1Title: 'ב-PTSD',
    solution1Text: 'משבש את מחזור ההטמעה ההיפר-אקטיבי של זיכרון הפחד ומאפשר למטופלים לעבד את הטראומה ללא טראומה מחודשת.',
    solution2Title: 'ב-TBI',
    solution2Text: 'מקדם התחדשות אקסונלית ותיקון מעטפת המיאלין באמצעות GDNF, ומשיב תפקוד קוגניטיבי שאבד בעקבות פגיעות הדף וחבלות זעזוע.',
    solution3Title: 'בהתמכרות',
    solution3Text: 'מבטל תסמיני גמילה חריפים ומאפס את מסלולי הדחף, וכך מספק לוח נוירולוגי נקי לתוכניות החלמה ארוכות טווח.',

    mandateLabel: 'המנדט',
    mandateH2: 'ארבעה עמודי פעולה',
    mandateIntro: '"ישראלים למען איבוגאין" פועלת לאורך ארבעה עמודי פעולה ממוקדים — מבטיחות מטופלים מיידית, דרך מחקר קליני ותצפיתי ועד למסגרת חוקית לטיפול בפיקוח רפואי. אנו תורמים לשיח הלאומי בנושא פוסט-טראומה, לרבות באמצעות דיונים בכנסת.',
    mandate1Title: 'בטיחות וסטנדרטים של טיפול',
    mandate1Text: 'קידום פרוטוקולים קליניים במרכזי הריטריט שאליהם ישראלים פונים כיום.',
    mandate2Title: 'מחקר קליני',
    mandate2Text: 'מימון ניסוי קליני בשלב 1 של איבוגאין לטיפול ב-PTSD בישראל.',
    mandate3Title: 'ראיות מהעולם האמיתי',
    mandate3Text: 'קיום מחקר תצפיתי מתמשך על בטיחות האיבוגאין ותוצאותיו.',
    mandate4Title: 'מסלול לגישה חוקית',
    mandate4Text: 'פעולה להסדרת שימוש חוקי ומפוקח רפואית באיבוגאין בישראל עבור התוויות הנתמכות בראיות מדעיות קפדניות.',

    ecoLabel: 'מערכת אקולוגית',
    ecoH2: 'מטריית ישראלים למען איבוגאין',
    ecoIntro: '"ישראלים למען איבוגאין" מתוכננת לתפקד כ<strong>צומת המחברת המרכזית</strong> של מערכת אקולוגית לאומית רחבה, ומגשרת בין האקדמיה, מערכת הבריאות, החברה האזרחית והביוטכנולוגיה.',
    eco1Title: 'סטנדרטים, ראיות וגישה',
    eco1Text: 'פרוטוקולי בטיחות בריטריטים, מחקר תצפיתי ומסלול חוקי לטיפול בפיקוח רפואי',
    eco2Title: 'ניסויים קליניים',
    eco2Text: 'ניסוי בטיחות מתוכנן בשלב 1b של טיפול בסיוע איבוגאין בהדסה, ברמב״ם ובשיבא',
    eco3Title: 'משימת הליבה',
    eco3Text: 'מרכז לאומי לרפורמה בבריאות המוח המבוססת על איבוגאין',

    legalLabel: 'אסטרטגיה משפטית',
    legalH2: 'מסלול רגולטורי ברור',
    legalTaxTitle: 'מבנה משפטי ומיסוי',
    legalTaxText: '<strong>ישראלים למען איבוגאין היא ארגון 501(c)(3) רשום ללא מטרות רווח בארצות הברית.</strong> בישראל הארגון פועל כ<strong>עמותה</strong> רשמית הרשומה ברשם העמותות במשרד המשפטים.',
    legal1Title: '1. מסגרת רגולטורית מבוססת ראיות',
    legal1Text: 'פעולה להסדרת שימוש חוקי ומפוקח רפואית באיבוגאין בישראל עבור התוויות הנתמכות בראיות קליניות ותצפיתיות קפדניות.',
    legal2Title: '2. מחקר קליני בבתי חולים',
    legal2Text: 'תמיכה בניסויים קליניים מוסדרים במרכזים רפואיים בישראל להפקת נתוני בטיחות ותוצאות מקומיים תחת פיקוח אתי ורפואי מלא.',
    legal3Title: '3. שיח ציבורי ופרלמנטרי',
    legal3Text: 'אנו תורמים לשיח הלאומי בנושא פוסט-טראומה, לרבות באמצעות דיונים בכנסת, לצד קלינאים, חוקרים ומקבלי החלטות.',
    legalEntityTitle: 'הישות המשפטית',
    legalEntityNameHeLabel: 'שם רשמי (עברית):',
    legalEntityNameEnLabel: 'שם רשמי (אנגלית):',
    legalEntityRegNoLabel: 'מספר רישום:',
    legalEntityAddressLabel: 'כתובת רשומה:',
    legalEntityAddressValue: 'רא״ל יגאל ידין 41, מודיעין-מכבים-רעות 7171604',
    legalEntityAuthorityLabel: 'רשות רישום:',
    legalEntityAuthorityValue: 'רשם העמותות בישראל',
    legalBrandNotice: 'שם המותג של האתר עשוי להיות שונה משם הישות המשפטית הרשומה. כל הפעילויות והשירותים מתבצעים תחת העמותה הרשומה המפורטת לעיל.',

    orgLabel: 'ארגון',
    orgH2: 'מבנה תפעולי ותקציב לשנה הראשונה',
    orgIntro: 'תקציב רזה וממוקד-משימה, הבנוי סביב 5 עמודי תפעול מרכזיים. סך התקורה התפעולית הצפויה לשנה הראשונה: <strong>1,000,000 ₪</strong>.',

    projLabel: 'פרויקטים 2026–2027',
    projH2: 'יוזמות מרכזיות: מחזון לראיות',
    proj1Title: 'פרויקט "מוח פלדה"',
    proj1Text: 'מחקר תצפיתי ממומן על <strong>50 ותיקי צה"ל</strong> עם TBI ו-PTSD במקביל, תוך שימוש בפרוטוקול מגנזיום-איבוגאין, במטרה ליצור את מאגר הנתונים הקליניים הישראלי הראשון בתחום.',
    proj2Title: 'רשם האיבוגאין',
    proj2Text: 'מסד נתונים מאובטח ואנונימי המתעד תוצאות בריאותיות של ישראלים שפנו לטיפול באיבוגאין בחו"ל.',
    proj3Title: 'מעגל התמיכה בניצולים',
    proj3Text: 'בניית רשת לאומית המחברת את ניצולי טבח "נובה", משפחות מפונות וקהילות שכולות אל מסלולי טיפול בסיוע איבוגאין.',
    proj4Title: 'קרן מתוכננת לסבסוד מטופלים',
    proj4Text: 'תוכנית סיוע כספית מתוכננת שעשויה להעניק מענקים וסבסוד לישראלים שאין ביכולתם לממן את הטיפול. כל פרטי ההשקה, הזכאות והמימון יפורסמו בנפרד.',

    pathLabel: 'הדרך קדימה',
    pathH2: 'פריצת הדרך למחקר האיבוגאין הבא',
    pathIntro: 'בהסתמך על הצלחות ראשוניות, יוזמות המחקר העתידיות ירחיבו את תחום החקירה, ישכללו את פרוטוקולי הטיפול ויעמיקו את הבנתנו את המנגנונים הטיפוליים של האיבוגאין. הרחבה אסטרטגית זו חיונית לביסוס האיבוגאין כטיפול נוירו-רסטורטיבי מקובל.',
    path1Title: 'הרחבת הניסויים הקליניים',
    path1Text: 'מעבר ל-TBI ול-PTSD, מחקרים יבחנו את יעילות האיבוגאין במצבים נוירולוגיים ופסיכיאטריים נוספים, ובכללם דיכאון קשה, הפרעות חרדה ומחלות ניווניות, באמצעות קבוצות מחקר גדולות ומגוונות יותר.',
    path2Title: 'הדמיה עצבית וסמנים ביולוגיים',
    path2Text: 'טכנולוגיות fMRI מתקדמות, סריקות PET וריצוף גנטי יחשפו את מעגלי העצב המדויקים ואת הסמנים הביולוגיים הקשורים להשפעות האיבוגאין על תיקון המוח — ויסללו את הדרך לרפואה מותאמת אישית.',
    path3Title: 'יעילות ובטיחות לטווח ארוך',
    path3Text: 'מחקרים אורכיים שיעקבו אחר מטופלים לאורך מספר שנים יספקו נתונים קריטיים על יתרונות טיפוליים מתמשכים, מניעת הישנות ופרופילי בטיחות ארוכי-טווח.',
    pathClosing: 'מחקרים אלה יבססו את מעמדה של ישראל כמובילה במדעי המוח הפסיכדליים, וישנו את פרדיגמות הטיפול במגוון רחב של מצבים מורכבים.',

    caseLabel: 'הנימוק',
    caseH2: 'מדוע ישראל? מדוע עכשיו?',
    case1Title: 'יתרון "אומת הסטארט-אפ"',
    case1Text: 'ישראל כבר ניצבת בחזית העולמית ברגולציה של קנאביס רפואי ובמחקר של טיפול בסיוע MDMA. התשתית הרגולטורית, כוח האדם המדעי והנכונות המוסדית בשלים באופן ייחודי.',
    case2Title: 'הכרח קיומי',
    case2Text: 'כאשר חלק ניכר מכוח העבודה האזרחי וממערך המילואים הצבאי פגוע בטראומה, בריאות המוח היא עניין של ביטחון לאומי. דור ללא טיפול הוא איום מצטבר על הפריון הכלכלי של ישראל, על הלכידות החברתית ועל היכולת ההגנתית. עלות חוסר המעש אינה עניין מופשט — היא אסטרטגית.',

    impLabel: 'ההכרח',
    impH2: 'החלון פתוח — והוא לא יישאר פתוח לנצח',
    impQuote: '"אנחנו לא מבקשים מישראל להתנסות. אנחנו מבקשים מישראל להוביל — כפי שהובילה עם הקנאביס הרפואי, עם רפואת הטראומה, ועם כל גבול אחר שבו הצורך פגש באומץ מדעי."',
    impClosingJoin: 'הצטרפו אלינו. האומה מוכנה להחלים.',
    imp1Title: 'למקבלי ההחלטות',
    imp1Text: 'המדע מוצק, התקדים ברור, ואוכלוסיית המטופלים ממתינה.',
    imp2Title: 'לשותפים עתידיים',
    imp2Text: 'שותפים עתידיים יוכלו לסייע בחיזוק סטנדרטים של בטיחות קלינית, בהרחבת נתונים תצפיתיים מקומיים ובתמיכה במסלול רגולטורי חוקי עבור התוויות הנתמכות בראיות קפדניות.',
    imp3Title: 'למובילי מערכת הבריאות',
    imp3Text: 'הטיפול הסטנדרטי מותיר מטופלים רבים ללא הקלה מתמשכת. "ישראלים למען איבוגאין" מציעה מסגרת מובנית, מבוססת ראיות ובטיחותית לבחינה קפדנית ואחראית של האיבוגאין.',

    impactLabel: 'עדויות',
    impactH2: 'קולות ההחלמה',
    impact1Quote: '"קיבלתי את חיי בחזרה. אחרי שנים של סיוטי לילה ובידוד חברתי, האיבוגאין עזר לי להתחבר מחדש למשפחתי. זה הרגיש כאילו המוח שלי חובר מחדש, ניקה את הרעש ברקע."',
    impact1Author: '— לוחם קומנדו לשעבר בצה"ל (PTSD)',
    impact2Quote: '"המשקל הוסר מעליי. נשאתי עול כבד כל כך. האיבוגאין נתן לי הזדמנות לעבד את מה שלא ניתן להביע במילים, למצוא שלווה. זה כפתור איפוס עמוק לנשמה."',
    impact2Author: '— ניצולת פסטיבל "נובה" (טראומה מורכבת)',
    impact3Quote: '"מסלול לריפוי. בהתמודדות עם שחיקה מקצועית ועם תלות שהתחזקה, האיבוגאין היה ההתערבות שנזקקתי לה נואשות. הוא טיפל בשורש הבעיה והציע תיקון מוח אמיתי."',
    impact3Author: '— איש מקצוע מתחום הבריאות (שחיקה והתמכרות)',

    researchLabel: 'ראיות שפורסמו',
    researchH2: 'איבוגאין בפוסט-טראומה (PTSD), בפגיעות ראש טראומטיות (TBI) ובטרשת נפוצה (MS)',
    research1Title: 'הפרעת דחק פוסט-טראומטית (PTSD)',
    research1Meta: 'מעמד הראיות: ראשוני — מחקרים תצפיתיים ופתוחי-תווית קטנים',
    research1Text: '<p>במחקר תצפיתי פרוספקטיבי פתוח-תווית בקרב 30 גברים ותיקי יחידות מיוחדות בארה״ב עם TBI קל ברובו — שמתוכם 23 עמדו בקריטריונים ל-PTSD — פרוטוקול מגנזיום–איבוגאין (MISTIC) נקשר לירידה במדדי PTSD (CAPS-5), דיכאון וחרדה לאחר חודש, ללא אירועים חריגים חמורים (<a href="https://doi.org/10.1038/s41591-023-02705-w" target="_blank" rel="noopener">Cherian et al., <em>Nature Medicine</em>, 2024</a>). מחקרים תצפיתיים קודמים בקרב ותיקי צבא שטופלו בתוכניות ששילבו איבוגאין עם 5-MeO-DMT דיווחו אף הם על ירידה במדדי PTSD בדיווח עצמי רטרוספקטיבי (<a href="https://doi.org/10.1177/2470547020939564" target="_blank" rel="noopener">Davis et al., <em>Chronic Stress</em>, 2020</a>) ובמעקב פרוספקטיבי של 1–6 חודשים לצד ירידה בצריכת אלכוהול (<a href="https://doi.org/10.1080/08995605.2022.2156200" target="_blank" rel="noopener">Armstrong et al., <em>Military Psychology</em>, 2023</a>).</p><p class="evidence-limit"><strong>מגבלות:</strong> כלל הנתונים הקליניים ב-PTSD עד כה הם ראשוניים — מבוססים על קבוצות קטנות, בעיקר גברים, ללא קבוצת ביקורת ועם מעקב קצר, ובשני מחקרים משולב מתן 5-MeO-DMT. נדרשים ניסויים קליניים מבוקרים להערכת בטיחות ויעילות.</p>',
    research2Title: 'פגיעת מוח טראומטית (TBI)',
    research2Meta: 'מעמד הראיות: ראשוני — עוקבה פתוחת-תווית אחת, דימות מוחי חקרני ונתוני סקר',
    research2Text: '<p>המדד הראשי במחקר MISTIC של סטנפורד היה מוגבלות תפקודית (WHODAS-2.0) בקרב 30 גברים ותיקי יחידות מיוחדות עם TBI קל ברובו, ודווחה ירידה מובהקת מייד לאחר הטיפול וחודש אחריו (<a href="https://doi.org/10.1038/s41591-023-02705-w" target="_blank" rel="noopener">Cherian et al., <em>Nature Medicine</em>, 2024</a>). מחקר המשך בדימות מוחי רב-ממדי (ASL ו-BOLD fMRI) באותה קבוצה מצא עלייה בזרימת הדם המוחית האזורית באזורים פרלימביים, קורטיקליים וסטריאטליים שנקשרה לשיפור במוגבלות הקשורה ל-TBI (<a href="https://doi.org/10.1016/j.bpsc.2026.02.001" target="_blank" rel="noopener">Sridhar et al., <em>Biological Psychiatry: Cognitive Neuroscience and Neuroimaging</em>, 2026</a>). בנפרד, ניתוח חתך של הסקר הפסיכדלי הגלובלי בחן 145 משיבים עם TBI שהשתמשו בחומרים פסיכדליים לניהול תסמינים, בעיקר פסילוסיבין (<a href="https://doi.org/10.1016/j.pnpbp.2026.111624" target="_blank" rel="noopener"><em>Progress in Neuro-Psychopharmacology and Biological Psychiatry</em>, 2026</a>).</p><p class="evidence-limit"><strong>מגבלות:</strong> הראיות הקליניות והדימותיות הישירות לאיבוגאין ב-TBI נשענות על עוקבה יחידה של 30 גברים ללא קבוצת ביקורת; החוקרים מציינים כי ממצאי הדימות הם חקרניים ונועדו לייצר השערות. נתוני הסקר מבוססים על דיווח עצמי ואינם ייחודיים לאיבוגאין.</p>',
    research3Title: 'טרשת נפוצה (MS)',
    research3Meta: 'מעמד הראיות: ראשוני ביותר — דיווח מקרה על שני מטופלים ומחקר פרה-קליני בבעלי חיים',
    research3Text: '<p>הראיות הקליניות שפורסמו בטרשת נפוצה מוגבלות לדיווח מקרה על שני מטופלים (אחד עם טרשת נפוצה התקפית-הפוגתית ואחת עם טרשת נפוצה מתקדמת משנית) שתיאר הפחתה בנפח נגעי חומר לבן ב-MRI אצל מטופל אחד ושיפורים תפקודיים אצל שניהם לאחר פרוטוקול מגנזיום–איבוגאין ומינון תחזוקה נמוך (<a href="https://doi.org/10.3389/fimmu.2025.1535782" target="_blank" rel="noopener">Chen et al., <em>Frontiers in Immunology</em>, 2025</a>). במחקר פרה-קליני, ניסוי בחולדות Sprague Dawley דיווח על עלייה בביטוי סמני מיאלינציה (CNP ו-MBP) בחומר הלבן לאחר מתן איבוגאין בעקבות חשיפה חוזרת למורפין (<a href="https://doi.org/10.3389/fnins.2024.1378841" target="_blank" rel="noopener">Govender et al., <em>Frontiers in Neuroscience</em>, 2024</a>).</p><p class="evidence-limit"><strong>מגבלות:</strong> הראיות לאיבוגאין בטרשת נפוצה הן ראשוניות ביותר. לא נערכו ניסויים קליניים, דיווח מקרה בלתי מבוקר על שני מטופלים אינו יכול לבסס בטיחות או יעילות, וממצאי סמנים במכרסמים אינם מתורגמים ישירות להשפעה קלינית בבני אדם.</p>',
    evidenceCaveat: 'הערה חשובה: איבוגאין אינו טיפול רפואי מאושר ל-PTSD, ל-TBI או לטרשת נפוצה, וכרוך בסיכונים לבביים משמעותיים המחייבים ניטור רפואי רציף. אף מחקר שפורסם עד כה אינו מוכיח יעילות קלינית או ריפוי; ניסויים קליניים מבוקרים ומפוקחים נותרים הכרחיים.',

    footerDesc: 'ישראלים למען איבוגאין היא עמותה ללא מטרות רווח הפועלת לקידום טיפול בסיוע איבוגאין לטיפול ב-PTSD, בפגיעות ראש טראומטיות, בהתמכרויות ובמצבים נוירולוגיים. אנו תומכים במדיניות מבוססת ראיות, בנגישות קלינית ובחינוך הציבור.',
    footerLinks: 'קישורים מהירים',
    footerResources: 'משאבים',
    footerRes1: 'מחקר סטנפורד',
    footerRes2: 'היסטוריית האיבוגאין',
    footerRes3: 'משבר ישראל',
    footerRes4: 'פרקינסון',
    footerRes5: 'כל המאמרים',
    footerLegal: 'משפטי',
    footerLegal1: 'מדיניות פרטיות',
    footerLegal2: 'תנאי שימוש',
    footerLegal3: 'כתב ויתור רפואי',
    footerSocial: 'חברתי',
    footerXLink: 'X (טוויטר)',
    footerLinkedIn: 'לינקדאין',
    footerFacebook: 'פייסבוק',
    footerCopy: '© 2026 ישראלים למען איבוגאין. כל הזכויות שמורות.',
    footerLegalEntity: 'אתר זה מופעל על ידי סנה איבוגה (ע”ר) / Iboga Bush (R.A.), עמותה רשומה בישראל מס׳ 580841922. כתובת רשומה: רא״ל יגאל ידין 41, מודיעין-מכבים-רעות 7171604.',
    disclaimer: '⚠️ אתר זה מיועד למטרות חינוכיות ומידעיות בלבד! איבוגאין הוא חומר מבוקר במדינות רבות. אין באמור באתר זה משום ייעוץ רפואי. יש להתייעץ תמיד עם רופא מוסמך.',
    contactPrivacyNoteHtml: 'הפרטים שלך מוגנים ומטופלים בהתאם ל<a href="legal-he.html#privacy" data-href-en="legal.html#privacy" data-href-he="legal-he.html#privacy" style="color:var(--green-mid);text-decoration:underline;">מדיניות הפרטיות</a> שלנו.',
  }

};

// ============================================================
//  ADDITIONAL KEYS FOR THE MULTI-PAGE SITE (August 2026)
// ============================================================
Object.assign(LANG.en, {
  navHome: "Home",
  navMedia: "Media",
  navProjects: "Projects",
  navGovernance: "Governance",
  lastUpdatedLabel: "Last reviewed",
  lastUpdatedDate: "26 August 2026",
  readMore: "Read the article →",

  // --- page heads ---
  aboutLabel: "About the organization",
  aboutH1: "Who we are and what we are trying to change",
  aboutIntro: "Israelis for Ibogaine is a registered 501(c)(3) nonprofit organization in the United States, operating in Israel as a registered non-profit association — Iboga Bush (R.A.) / סנה איבוגה (ע\"ר), registration number 580841922. We exist because Israel faces a scale of psychological and neurological injury its mental-health system was never built to absorb, and because published early research warrants disciplined clinical evaluation. We are not a clinic and we do not provide treatment. Our work is structured around four pillars: safety and standards of care, clinical research, real-world evidence, and a pathway to legal access. We contribute to the national conversation on PTSD, including through discussions at the Knesset.",
  iboLabel: "The compound",
  iboH1: "What ibogaine is, and why researchers are studying it",
  iboIntro: "Ibogaine is an alkaloid found in the root bark of Tabernanthe iboga, a shrub native to West and Central Africa, where iboga has been used ceremonially for generations. Pharmacologically it is unlike any approved psychiatric medicine: rather than modulating a single neurotransmitter system day after day, a single supervised session appears to trigger a period of heightened neuroplasticity. This page explains the proposed mechanisms in plain language, what conditions ibogaine is being investigated for, and — just as importantly — the cardiac and other risks that make unsupervised use dangerous. Nothing on this page is medical advice.",
  isrLabel: "The situation in Israel",
  isrH1: "A mental health emergency of historic scale",
  isrIntro: "Israel's psychological casualty count from October 7th and the conflict that followed is not a marginal public-health problem — it is a national one. Tens of thousands of soldiers are in active treatment for war-related trauma, an estimated three million citizens are symptomatic, and roughly forty percent of trauma patients abandon standard SSRI and talk-therapy protocols within a year. Layered on top of that is a quieter emergency: blast-related traumatic brain injury, frequently co-occurring with treatment-resistant PTSD, which conventional psychiatric care was not designed to address.",
  resLabel: "Evidence",
  resH1: "What the published research actually shows",
  resIntro: "Serious policy and clinical work requires an accurate account of what the peer-reviewed literature does — and does not — establish. This page summarises published studies of ibogaine across post-traumatic stress disorder (PTSD), traumatic brain injury (TBI), and multiple sclerosis (MS), with direct links to each paper. Across all three indications, the available evidence is preliminary: small open-label cohorts, exploratory neuroimaging, case reports, and preclinical models. None constitutes proof of clinical efficacy or cure, and all underscore the need for rigorous, controlled clinical trials.",
  projLabel: "Programme of work",
  projH1: "What we are building in 2026 and 2027",
  projIntro: "These are the four initiatives we are actively working on, described honestly in terms of where each one currently stands. Some are observational studies awaiting ethics approval, one is a data infrastructure project, one is outreach work already underway with survivors, and one is a funding mechanism that is planned rather than operating. We would rather list a project as planned than imply it is running.",
  govLabel: "Governance",
  govH1: "Our legal status and regulatory strategy",
  govIntro: "An organization advancing clinical research and a lawful medical access pathway should be transparent about its governance. Israelis for Ibogaine is a registered 501(c)(3) nonprofit organization in the United States, and operates in Israel as an Amuta — a non-profit association registered with the Israeli Ministry of Justice — under the Hebrew name סנה איבוגה (ע\"ר) and the English name IBOGA BUSH (R.A.), registration number 580841922. We maintain board-approved conflict-of-interest and whistleblower policies, and we contribute to the national conversation on PTSD, including through discussions at the Knesset.",
  teamLabel: "People",
  teamH1: "The people behind the organization",
  teamIntro: "A small team, and deliberately so. Between us we bring clinical-trial management in psilocybin and MDMA studies, functional-neuroimaging research with survivors of the Nova festival attack, startup and investment experience in the psychedelics sector, and three and a half decades of building technology for organizations across sectors.",
  medLabel: "Watch & listen",
  medH1: "Talks, documentaries, podcasts and press",
  medIntro: "A curated library for people who want to go deeper than a summary — in English and Hebrew. Videos load only when you choose to play them, so this page stays fast. Inclusion here is not endorsement of every claim made by a speaker; we link material we think is worth your time and leave you to weigh it.",
  conLabel: "Reach out",
  conH1: "Contact the organization",
  conIntro: "Whether you are a patient or family member looking for information, a researcher or clinician interested in collaboration, a journalist on deadline, or someone who simply wants to help — we read and answer every message. We are based in Modi’in-Maccabim-Re’ut and we work in Hebrew and English. Please note two things: we are not a treatment provider and cannot arrange or supervise ibogaine treatment, and we are not currently accepting donations through this website.",
  blogLabel: "Articles",
  blogH1: "Articles & insights",
  blogIntro: "Explainers we have written for people who want the detail rather than the headline: what the Stanford results did and did not show, how iboga travelled from ritual use in Gabon to clinics in Mexico and Portugal, why blast-related brain injury behaves differently from psychological trauma alone, and the regulatory argument for a supervised access pathway in Israel.",

  // --- homepage mission summary ---
  homeMissionLabel: "Our mission",
  homeMissionH2: "Advancing research and responsible access to ibogaine in Israel",
  homeMissionP1: "Israelis for Ibogaine is a registered 501(c)(3) nonprofit organization in the United States, operating in Israel as a registered non-profit association — Iboga Bush (R.A.) / סנה איבוגה (ע\"ר), Amuta no. 580841922. We advance clinical standards, research, and responsible, evidence-based medical access to ibogaine.",
  homeMissionP2: "We are not a clinic and we do not provide or arrange treatment. Our work rests on four pillars: safety and standards of care at retreat centres Israelis currently attend, funding a Phase 1 clinical trial for PTSD in Israel, sustaining observational real-world evidence research, and building a lawful, medically supervised pathway to access. We contribute to the national conversation on PTSD, including through discussions at the Knesset.",
  homeMissionCta: "Read more about the organization",

  // --- explore grid ---
  exploreLabel: "Explore the site",
  exploreH2: "Where to start",
  exploreIntro: "Nine sections covering the science, the situation in Israel, the published evidence, our programme of work, and how to reach us. Each one is a full page — not a marketing summary.",
  expAboutT: "About the organization", expAboutD: "A registered Israeli non-profit — our mission, mandate, and the four pillars of our work.",
  expIboT: "What ibogaine is", expIboD: "The compound, the proposed mechanism of action, what it is studied for, and its risks.",
  expIsrT: "The crisis in Israel", expIsrD: "Three million symptomatic citizens, a 40% treatment dropout rate, and a TBI surge.",
  expResT: "The published research", expResD: "The Nature Medicine study in veterans with TBI, and the questions still unanswered.",
  expProjT: "Projects 2026–2027", expProjD: "Project Iron Mind, the Ibogaine Registry, survivor outreach, and a planned subsidy fund.",
  expGovT: "Governance & registration", expGovD: "Amuta no. 580841922, our policies, and the three regulatory pathways we pursue.",
  expTeamT: "Our team", expTeamD: "The three people leading the organization, and what each of them brings.",
  expMedT: "Watch & listen", expMedD: "Conference talks, documentaries, Israeli television, and long-form podcasts.",
  expBlogT: "Articles & insights", expBlogD: "Sourced long-form explainers on the science, the history, and the policy case.",

  // --- featured articles ---
  featuredLabel: "Start here",
  featuredH2: "Three articles worth your time",
  featuredAll: "See all articles",
  featur1T: "What the Stanford results actually showed",
  featur1D: "A magnesium–ibogaine protocol in special-operations veterans with traumatic brain injury produced large reductions in PTSD, depression and anxiety scores. Here is the study design, the numbers, and the limits.",
  featur1M: "Research",
  featur2T: "Israel's mental health crisis after October 7",
  featur2D: "The scale of psychological injury, why standard protocols are losing forty percent of patients within a year, and the quieter epidemic of blast-related brain injury underneath it.",
  featur2M: "Israel",
  featur3T: "From Gabon to the modern clinic",
  featur3D: "How a West African ceremonial plant became an addiction-interruption treatment, why it was scheduled in the United States, and how the research restarted decades later.",
  featur3M: "History",

  // --- related cards ---
  relatedH2: "Continue reading",
  relAboutT: "About Israelis for Ibogaine", relAboutD: "Our mission, mandate, and the four pillars of our work.",
  relIboT: "What ibogaine is", relIboD: "The compound, its mechanism of action, and what it treats.",
  relIsrT: "The crisis in Israel", relIsrD: "Why Israel faces a mental-health emergency without modern precedent.",
  relResT: "The research base", relResD: "Peer-reviewed studies and the research agenda ahead.",
  relProjT: "Our projects", relProjD: "What we are building in 2026 and 2027.",
  relGovT: "Governance & registration", relGovD: "Our legal status, registration number, and regulatory strategy.",
  relTeamT: "Who we are", relTeamD: "The people leading the organization.",
  relMedT: "Watch & listen", relMedD: "Talks, documentaries, podcasts, and press coverage.",
  relBlogT: "Articles & insights", relBlogD: "Long-form explainers on the science, history, and policy.",
  relConT: "Get in touch", relConD: "Patients, researchers, journalists, and volunteers.",

  // --- CTA band ---
  ctaH2: "Help make ibogaine therapy available in Israel",
  ctaText: "Add your name to the public petition, or contact us about research collaboration, clinical partnership, volunteering, or media enquiries. We reply to every message.",
  ctaBtn1: "Sign the petition",
  ctaBtn2: "Contact us",

  // --- footer ---
  footerLinks: "The organization",
  footerTopics: "Topics",
  footerResources: "Key articles",
  footerCopy: "© 2026 Israelis for Ibogaine. All rights reserved.",
});

Object.assign(LANG.he, {
  navHome: "בית",
  navMedia: "מדיה",
  navProjects: "פרויקטים",
  navGovernance: "ממשל תאגידי",
  lastUpdatedLabel: "עודכן לאחרונה",
  lastUpdatedDate: "26 באוגוסט 2026",
  readMore: "לקריאת הכתבה →",

  aboutLabel: "אודות העמותה",
  aboutH1: "מי אנחנו ומה אנחנו מבקשים לשנות",
  aboutIntro: "ישראלים למען איבוגאין היא ארגון 501(c)(3) רשום ללא מטרות רווח בארצות הברית, הפועל בישראל כעמותה רשומה — סנה איבוגה (ע\"ר) / Iboga Bush (R.A.), מספר רישום 580841922. אנו פועלים משום שישראל מתמודדת עם היקף של פגיעה נפשית ונוירולוגית שמערכת בריאות הנפש לא נבנתה להכיל, ומשום שמחקר ראשוני שפורסם מצדיק בחינה קלינית קפדנית. איננו מרפאה ואיננו מספקים טיפול. עבודתנו בנויה סביב ארבעה עמודים: בטיחות וסטנדרטים של טיפול, מחקר קליני, ראיות מהעולם האמיתי ומסלול לגישה חוקית. אנו תורמים לשיח הלאומי בנושא פוסט-טראומה, לרבות באמצעות דיונים בכנסת.",
  iboLabel: "החומר",
  iboH1: "מהו איבוגאין, ומדוע חוקרים אותו",
  iboIntro: "איבוגאין הוא אלקלואיד המצוי בקליפת השורש של Tabernanthe iboga, שיח הגדל במערב ובמרכז אפריקה, שם נעשה באיבוגה שימוש טקסי לאורך דורות. מבחינה פרמקולוגית הוא שונה מכל תרופה פסיכיאטרית מאושרת: במקום לווסת מערכת נוירוטרנסמיטרים אחת יום אחר יום, מפגש מפוקח בודד מעורר, כך נראה, תקופה של פלסטיסיות עצבית מוגברת. עמוד זה מסביר את המנגנונים המשוערים בשפה פשוטה, את המצבים הנחקרים — ולא פחות חשוב, את הסיכונים הקרדיולוגיים והאחרים שהופכים שימוש לא מפוקח למסוכן. אין באמור בעמוד זה ייעוץ רפואי.",
  isrLabel: "המצב בישראל",
  isrH1: "מצב חירום בבריאות הנפש בהיקף היסטורי",
  isrIntro: "מספר הנפגעים הנפשיים בישראל מ־7 באוקטובר ומהמערכה שבאה אחריו אינו בעיה שולית בבריאות הציבור — הוא בעיה לאומית. עשרות אלפי חיילים מטופלים כיום בשל טראומה מלחמתית, כשלושה מיליון אזרחים מדווחים על סימפטומים, וכ־40% ממטופלי הטראומה נוטשים פרוטוקולים של SSRI וטיפול בשיחות בתוך שנה. מעל כל אלה מונח מצב חירום שקט יותר: פגיעות מוח טראומטיות מהדף, לעיתים קרובות בתחלואה נלווית עם PTSD עמיד לטיפול, שהטיפול הפסיכיאטרי המקובל לא נבנה כדי להתמודד עמן.",
  resLabel: "עדויות מחקריות",
  resH1: "מה המחקר שפורסם אכן מראה",
  resIntro: "עבודת מדיניות וקליניקה רצינית מחייבת תיאור מדויק של מה שהספרות בביקורת עמיתים אכן מבססת — ומה לא. עמוד זה מרכז מחקרים שפורסמו על איבוגאין בהפרעת דחק פוסט-טראומטית (PTSD), בפגיעת מוח טראומטית (TBI) ובטרשת נפוצה (MS), עם קישור ישיר לכל מאמר. בכל שלוש ההתוויות הראיות הקיימות הן ראשוניות: עוקבות קטנות פתוחות-תווית, דימות מוחי חקרני, דיווחי מקרה ומודלים פרה-קליניים. אף אחד מהם אינו מהווה הוכחה ליעילות קלינית או לריפוי, וכולם מדגישים את הצורך בניסויים קליניים מבוקרים וקפדניים.",
  projLabel: "תוכנית העבודה",
  projH1: "מה אנחנו בונים ב־2026 וב־2027",
  projIntro: "אלה ארבע היוזמות שאנו פועלים עליהן, ומתוארות בכל הכנות לפי המצב שבו כל אחת מהן נמצאת בפועל. חלקן מחקרים תצפיתיים הממתינים לאישור ועדת הלסינקי, אחת היא פרויקט תשתית נתונים, אחת היא עבודת הסברה שכבר מתקיימת עם שורדים, ואחת היא מנגנון מימון מתוכנן ולא פעיל. אנו מעדיפים לציין פרויקט כמתוכנן מלרמוז שהוא פועל.",
  govLabel: "ממשל תאגידי",
  govH1: "המצב המשפטי שלנו והאסטרטגיה הרגולטורית",
  govIntro: "ארגון המקדם מחקר קליני ומסלול חוקי לגישה רפואית חייב לנהוג בשקיפות מלאה לגבי הממשל התאגידי שלו. ישראלים למען איבוגאין היא ארגון 501(c)(3) רשום ללא מטרות רווח בארצות הברית, הפועל בישראל כעמותה רשומה ברשם העמותות במשרד המשפטים, בשם העברי סנה איבוגה (ע\"ר) ובשם האנגלי IBOGA BUSH (R.A.), מספר רישום 580841922. אנו מקיימים מדיניות מאושרת למניעת ניגוד עניינים והגנה על חושפי שחיתויות, ותורמים לשיח הלאומי בנושא פוסט-טראומה, לרבות באמצעות דיונים בכנסת.",
  teamLabel: "אנשים",
  teamH1: "האנשים שמאחורי העמותה",
  teamIntro: "צוות קטן, ובמכוון. יחד אנו מביאים ניהול ניסויים קליניים בפסילוסיבין וב־MDMA, מחקר דימות מוחי תפקודי עם שורדי הטבח במסיבת נובה, ניסיון יזמי והשקעתי בתחום הפסיכדליים, ושלושה עשורים וחצי של בניית טכנולוגיה עבור ארגונים במגזרים שונים.",
  medLabel: "לצפייה ולהאזנה",
  medH1: "הרצאות, סרטים תיעודיים, פודקאסטים ותקשורת",
  medIntro: "ספרייה מוקפדת למי שרוצה להעמיק מעבר לתקציר — בעברית ובאנגלית. הסרטונים נטענים רק כשאתם בוחרים להפעיל אותם, כך שהעמוד נשאר מהיר. הכללת פריט כאן אינה אישור לכל טענה שמשמיע דובר; אנו מקשרים לחומר שלדעתנו שווה את זמנכם ומשאירים לכם לשקול אותו.",
  conLabel: "צרו קשר",
  conH1: "יצירת קשר עם העמותה",
  conIntro: "אם אתם מטופלים או בני משפחה המחפשים מידע, חוקרים או קלינאים המעוניינים בשיתוף פעולה, עיתונאים בלחץ זמן, או פשוט מי שרוצה לעזור — אנו קוראים ומשיבים לכל הודעה. אנו יושבים בתל אביב ופועלים בעברית ובאנגלית. שימו לב לשני דברים: איננו ספק טיפול ואיננו יכולים לארגן או לפקח על טיפול באיבוגאין, ואיננו מקבלים כיום תרומות באתר זה.",
  blogLabel: "כתבות",
  blogH1: "כתבות ותובנות",
  blogIntro: "הסברים שכתבנו למי שרוצה את הפרטים ולא את הכותרת: מה תוצאות סטנפורד הראו ומה לא, איך איבוגה עברה משימוש טקסי בגבון למרפאות במקסיקו ובפורטוגל, מדוע פגיעת מוח מהדף מתנהגת אחרת מטראומה נפשית בלבד, והטיעון הרגולטורי למסלול גישה מפוקח בישראל.",

  homeMissionLabel: "המשימה שלנו",
  homeMissionH2: "קידום מחקר וגישה אחראית לאיבוגאין בישראל",
  homeMissionP1: "ישראלים למען איבוגאין היא ארגון 501(c)(3) רשום ללא מטרות רווח בארצות הברית, הפועל בישראל כעמותה רשומה — סנה איבוגה (ע\"ר) / Iboga Bush (R.A.), מספר רישום 580841922. אנו מקדמים סטנדרטים קליניים, מחקר וגישה רפואית אחראית ומבוססת ראיות לאיבוגאין.",
  homeMissionP2: "איננו מרפאה ואיננו מספקים או מארגנים טיפול. עבודתנו נשענת על ארבעה עמודים: בטיחות וסטנדרטים של טיפול במרכזי הריטריט שאליהם ישראלים פונים כיום, מימון ניסוי קליני בשלב 1 ל-PTSD בישראל, קיום מחקר תצפיתי של ראיות מהעולם האמיתי, ובניית מסלול חוקי ומפוקח רפואית לגישה. אנו תורמים לשיח הלאומי בנושא פוסט-טראומה, לרבות באמצעות דיונים בכנסת.",
  homeMissionCta: "קראו עוד על העמותה",

  exploreLabel: "לסיור באתר",
  exploreH2: "מאיפה להתחיל",
  exploreIntro: "תשעה מדורים המכסים את המדע, המצב בישראל, העדויות שפורסמו, תוכנית העבודה שלנו ואיך להשיג אותנו. כל אחד מהם הוא עמוד מלא — לא תקציר שיווקי.",
  expAboutT: "אודות העמותה", expAboutD: "עמותה רשומה בישראל — המשימה, המנדט וארבעת עמודי התווך של עבודתנו.",
  expIboT: "מהו איבוגאין", expIboD: "החומר, מנגנון הפעולה המשוער, המצבים הנחקרים והסיכונים.",
  expIsrT: "המשבר בישראל", expIsrD: "שלושה מיליון אזרחים סימפטומטיים, 40% נשירה מטיפול, וגל פגיעות מוח.",
  expResT: "המחקר שפורסם", expResD: "מחקר Nature Medicine בלוחמים עם פגיעת מוח, והשאלות שנותרו פתוחות.",
  expProjT: "פרויקטים 2026–2027", expProjD: "פרויקט \"מוח מפלדה\", מרשם האיבוגאין, הסברה לשורדים וקרן סיוע מתוכננת.",
  expGovT: "ממשל ורישום", expGovD: "עמותה מס' 580841922, המדיניות שלנו ושלושת המסלולים הרגולטוריים.",
  expTeamT: "הצוות שלנו", expTeamD: "שלושת האנשים המובילים את העמותה, ומה כל אחד מהם מביא.",
  expMedT: "לצפייה ולהאזנה", expMedD: "פאנלים בכינוסים, סרטים תיעודיים, טלוויזיה ישראלית ופודקאסטים.",
  expBlogT: "כתבות ותובנות", expBlogD: "הסברים מעמיקים ומקורות על המדע, ההיסטוריה והטיעון המדיני.",

  featuredLabel: "התחילו כאן",
  featuredH2: "שלוש כתבות ששוות את זמנכם",
  featuredAll: "לכל הכתבות",
  featur1T: "מה תוצאות סטנפורד באמת הראו",
  featur1D: "פרוטוקול מגנזיום–איבוגאין בלוחמי כוחות מיוחדים עם פגיעת מוח טראומטית הביא לירידה ניכרת במדדי PTSD, דיכאון וחרדה. הנה מתווה המחקר, המספרים והמגבלות.",
  featur1M: "מחקר",
  featur2T: "משבר בריאות הנפש בישראל אחרי 7 באוקטובר",
  featur2D: "היקף הפגיעה הנפשית, מדוע פרוטוקולים מקובלים מאבדים ארבעים אחוז מהמטופלים בתוך שנה, והמגפה השקטה של פגיעות מוח מהדף שמתחתיה.",
  featur2M: "ישראל",
  featur3T: "מגבון אל המרפאה המודרנית",
  featur3D: "איך צמח טקסי ממערב אפריקה הפך לטיפול לקטיעת התמכרות, מדוע סווג כחומר אסור בארצות הברית, וכיצד המחקר התחדש עשורים אחר כך.",
  featur3M: "היסטוריה",

  relatedH2: "להמשך קריאה",
  relAboutT: "אודות ישראלים למען איבוגאין", relAboutD: "המשימה, המנדט וארבעת עמודי התווך של עבודתנו.",
  relIboT: "מהו איבוגאין", relIboD: "החומר, מנגנון הפעולה שלו ומה הוא מטפל בו.",
  relIsrT: "המשבר בישראל", relIsrD: "מדוע ישראל מתמודדת עם מצב חירום נפשי חסר תקדים מודרני.",
  relResT: "בסיס המחקר", relResD: "מחקרים שנבדקו בביקורת עמיתים וסדר היום המחקרי שלפנינו.",
  relProjT: "הפרויקטים שלנו", relProjD: "מה אנחנו בונים ב־2026 וב־2027.",
  relGovT: "ממשל ורישום", relGovD: "המצב המשפטי, מספר הרישום והאסטרטגיה הרגולטורית שלנו.",
  relTeamT: "מי אנחנו", relTeamD: "האנשים שמובילים את העמותה.",
  relMedT: "לצפייה ולהאזנה", relMedD: "הרצאות, סרטים תיעודיים, פודקאסטים וסיקור תקשורתי.",
  relBlogT: "כתבות ותובנות", relBlogD: "הסברים מעמיקים על המדע, ההיסטוריה והמדיניות.",
  relConT: "יצירת קשר", relConD: "מטופלים, חוקרים, עיתונאים ומתנדבים.",

  ctaH2: "עזרו לנו להנגיש טיפול באיבוגאין בישראל",
  ctaText: "הוסיפו את שמכם לעצומה הציבורית, או פנו אלינו בנושא שיתוף פעולה מחקרי, שותפות קלינית, התנדבות או פניות תקשורת. אנו משיבים לכל הודעה.",
  ctaBtn1: "חתמו על העצומה",
  ctaBtn2: "צרו קשר",

  footerLinks: "העמותה",
  footerTopics: "נושאים",
  footerResources: "כתבות מרכזיות",
  footerCopy: "© 2026 ישראלים למען איבוגאין. כל הזכויות שמורות.",
});

// ---- Trial announcement (homepage) ---- //
Object.assign(LANG.en, {
  trialLabel: "Planned Phase 1b clinical trial",
  trialH2: "Ibogaine-assisted therapy for PTSD in Israeli hospitals",
  trialP1: "A team of Israeli researchers and clinicians is preparing a Phase 1b trial of ibogaine-assisted therapy for severe, treatment-resistant PTSD. The study is designed to assess safety in 20 adults, women and men, with civilian or military trauma. Each participant will have one ibogaine-assisted session in hospital with continuous cardiac monitoring, psychological preparation and integration, and 12 months of follow-up.",
  trialP2: "The trial is being prepared for submission to the Israeli Ministry of Health and will begin only if approved. It is not yet recruiting participants.",
  trialPartners: "Research partners: Hadassah Medical Center, the Hebrew University of Jerusalem, Sheba Medical Center, Rambam Health Care Campus, the Institute for Psychedelic Research at Tel Aviv University (IPR-TLV), and MAPS Israel, the trial's clinical lead.",
  trialTeam: "Research team: Prof. Bernard Lerer, Prof. Talma Hendler, Dr. Itai Horowitz, Dr. Keren Tzarfaty, Dr. Nimrod Keynan and Dr. Lior Kritzman.",
  trialPhaseLabel: "Phase",
  trialPhaseValue: "1b (safety)",
  trialSitesLabel: "Planned sites",
  trialSitesValue: "Hadassah, Rambam and Sheba",
  trialBudgetLabel: "Estimated budget",
  trialBudgetValue: "$1.1 million",
  trialNote: "Israelis for Ibogaine is an independent nonprofit helping to raise support for the trial.",
  trialCta: "Find out more",
  trialMailNote: "Or write to us at"
});
Object.assign(LANG.he, {
  trialLabel: "ניסוי קליני מתוכנן בשלב 1b",
  trialH2: "טיפול בסיוע איבוגאין בפוסט-טראומה (PTSD) בבתי חולים בישראל",
  trialP1: "צוות של חוקרים וקלינאים ישראלים מכין ניסוי קליני בשלב 1b של טיפול בסיוע איבוגאין בפוסט-טראומה קשה ועמידה לטיפול. המחקר נועד לבחון את בטיחות הטיפול בקרב 20 מבוגרים, נשים וגברים, שחוו טראומה אזרחית או צבאית. כל משתתף ומשתתפת יעברו מפגש אחד בסיוע איבוגאין בבית החולים, בניטור לבבי רציף, לצד הכנה ועיבוד פסיכולוגיים ומעקב של 12 חודשים.",
  trialP2: "הניסוי נמצא בהכנה להגשה למשרד הבריאות, ויתחיל רק אם יאושר. בשלב זה אין גיוס משתתפים.",
  trialPartners: "שותפי המחקר: המרכז הרפואי הדסה, האוניברסיטה העברית בירושלים, המרכז הרפואי שיבא, הקריה הרפואית רמב״ם, המכון לחקר פסיכדליים באוניברסיטת תל אביב (IPR-TLV) ו-MAPS Israel, המובילה הקלינית של הניסוי.",
  trialTeam: "צוות המחקר: פרופ׳ ברנרד לרר, פרופ׳ תלמה הנדלר, ד״ר איתי הורוביץ, ד״ר קרן צרפתי, ד״ר נמרוד קינן וד״ר ליאור קריצמן.",
  trialPhaseLabel: "שלב",
  trialPhaseValue: "1b (בטיחות)",
  trialSitesLabel: "אתרים מתוכננים",
  trialSitesValue: "הדסה, רמב״ם ושיבא",
  trialBudgetLabel: "תקציב משוער",
  trialBudgetValue: "1.1 מיליון דולר",
  trialNote: "ישראלים למען איבוגאין היא עמותה עצמאית המסייעת בגיוס תמיכה לניסוי.",
  trialCta: "לפרטים נוספים",
  trialMailNote: "או כתבו לנו בכתובת"
});

// ---- State ---- //
let currentLang = 'en';

// ---- Render ---- //
function applyLang(lang) {
  const scrollY = window.scrollY;
  const L = LANG[lang];
  document.documentElement.setAttribute('lang', lang);
  document.body.setAttribute('dir', L.dir || 'ltr');
  currentLang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    let text = L[key];
    if (text === undefined) text = LANG.en[key]; // fallback to EN
    
    if (text !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else if (key.endsWith('Html')) {
        el.innerHTML = text;
      } else {
        el.textContent = text;
      }
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    let text = L[key];
    if (text === undefined) text = LANG.en[key]; // fallback to EN
    if (text !== undefined) el.innerHTML = text;
  });

  // Swap blog card hrefs between EN and HE versions
  document.querySelectorAll('[data-href-en][data-href-he]').forEach(el => {
    el.href = lang === 'he' ? el.getAttribute('data-href-he') : el.getAttribute('data-href-en');
  });

  // Show/hide language-specific media content
  document.querySelectorAll('[data-lang-content]').forEach(el => {
    const contentLang = el.getAttribute('data-lang-content');
    if (contentLang === lang) {
      el.style.display = '';
    } else {
      el.style.display = 'none';
    }
  });

  localStorage.setItem('iboLang', lang);
  window.scrollTo({ top: scrollY, behavior: 'instant' });
  if (typeof window.closeMobileMenu === 'function') window.closeMobileMenu();
}

function toggleLang() {
  applyLang(currentLang === 'en' ? 'he' : 'en');
}
// ---- Navbar scroll ---- //
function initNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 50
      ? '0 2px 20px rgba(0,0,0,0.3)'
      : '0 2px 16px rgba(0,0,0,0.2)';
  }, { passive: true });
}

// ---- Smooth active nav ---- //
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!links.length || !sections.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
}

// ---- Counter animation ---- //
function animateCounters() {
  document.querySelectorAll('.stat-num, .crisis-num, .big-num').forEach(el => {
    const raw = el.textContent.trim();
    const match = raw.match(/[\d,\.]+/);
    if (!match) return;
    el.dataset.target = raw;
  });
}

// ---- Scroll reveal ---- //
function initScrollReveal() {
  // Fail safe: if IntersectionObserver or motion preferences rule this out,
  // leave every element fully visible rather than hiding content.
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = document.querySelectorAll(
    '.info-card, .founder-card, .blog-card, .crisis-card, .stat-box, .timeline-item'
  );
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => {
    el.style.opacity  = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    obs.observe(el);
  });
  // Safety net: reveal anything still hidden after 1.2s so no content can be
  // lost to a stalled observer, a headless crawler, or a review tool.
  setTimeout(() => els.forEach(el => {
    if (el.style.opacity === '0') { el.style.opacity = '1'; el.style.transform = 'none'; }
  }), 1200);
}

// ---- Contact form ---- //
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const startedAt = form.querySelector('[name="form_started_at"]');
  const honeypot = form.querySelector('[name="ibo_hp"]');
  const minFillMs = 3000;

  const markStarted = () => {
    if (startedAt) startedAt.value = String(Date.now());
  };
  markStarted();

  const showSuccess = () => {
    const success = document.getElementById('form-success');
    if (!success) return;
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 6000);
  };

  form.addEventListener('submit', e => {
    const filledTooFast = startedAt && (Date.now() - Number(startedAt.value) < minFillMs);
    const honeypotFilled = honeypot && honeypot.value.trim() !== '';
    if (filledTooFast || honeypotFilled) {
      e.preventDefault();
      form.reset();
      markStarted();
      showSuccess();
      return;
    }
    showSuccess();
  });
}

// ---- Click-to-play media facades ---- //
// Video and podcast embeds are not loaded until the visitor asks for them.
// This keeps every page free of third-party player JavaScript on first load.
function initMediaFacades() {
  document.addEventListener('click', e => {
    const el = e.target.closest('.video-facade, .audio-facade');
    if (!el || el.classList.contains('is-playing')) return;
    const yt = el.getAttribute('data-yt');
    const sp = el.getAttribute('data-spotify');
    const frame = document.createElement('iframe');
    frame.setAttribute('title', el.querySelector('.video-facade-title')?.textContent || 'Embedded player');
    frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    frame.setAttribute('allowfullscreen', '');
    frame.setAttribute('loading', 'lazy');
    if (yt) frame.src = 'https://www.youtube.com/embed/' + yt + '?autoplay=1&rel=0';
    else if (sp) { frame.src = sp; frame.style.height = '152px'; }
    else return;
    el.classList.add('is-playing');
    el.innerHTML = '';
    el.appendChild(frame);
  });
}

// ---- Fixed header offsets ---- //
// The disclaimer banner and navbar are both fixed; publish their real
// heights so the first element in normal flow can clear them at any
// viewport width and in either language.
function initHeaderOffsets() {
  const banner = document.querySelector('.disclaimer-banner');
  const nav = document.getElementById('navbar');
  const root = document.documentElement;
  const set = () => {
    root.style.setProperty('--banner-h', (banner ? banner.offsetHeight : 0) + 'px');
    if (nav) root.style.setProperty('--nav-h', nav.offsetHeight + 'px');
  };
  set();
  window.addEventListener('resize', set, { passive: true });
  window.addEventListener('load', set);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(set);
    if (banner) ro.observe(banner);
    if (nav) ro.observe(nav);
  }
}

// ---- Init ---- //
document.addEventListener('DOMContentLoaded', () => {
  // A page written in one language only (e.g. the Hebrew legal pages) locks it.
  const locked = window.__lockLang;
  const stored = locked || localStorage.getItem('iboLang');
  const browserHe = (navigator.languages || [navigator.language || ''])
    .some(l => String(l).toLowerCase().startsWith('he'));
  const saved = stored || (browserHe ? 'he' : 'en');
  applyLang(locked || saved);
  initHeaderOffsets();
  initNavScroll();
  initActiveNav();
  initScrollReveal();
  initContactForm();
  initMediaFacades();
  animateCounters();

  document.querySelector('.lang-btn')?.addEventListener('click', toggleLang);
});
