/* Games for the “Tasks” section — English. Level N covers the topic of lesson N. */
QE.en.games = {
  ui: {
    title: "Tasks and games", lead: "Pick a game and a level. Each level covers the topic of one of the 10 lessons. Completing a level for the first time earns 10 coins, plus 5 more with no mistakes.",
    swipe: "Legal or not?", swipe_d: "Swipe right if the situation is legal, left if it breaks the law.",
    memory: "Find the pair", memory_d: "Flip the cards and match “term — definition” pairs.",
    hero: "Help the hero", hero_d: "Characters describe their problem — help them find a solution.",
    order: "Right order", order_d: "Put the steps in the correct sequence.",
    sort: "Sorting", sort_d: "Sort situations into baskets and learn where to turn.",
    cases: "Cases", cases_d: "Real-life situations where you pick the right answer.",
    level: "Level", topic: "Lesson topic", all_games: "All games", back_levels: "To levels", next_level: "Next level", play_again: "Play again",
    level_done: "Level complete!", score: "Correct answers", perfect: "No mistakes — bonus +5",
    legal: "Legal", illegal: "Breaks the law", it_legal: "This is legal", it_illegal: "This breaks the law",
    swipe_hint: "Drag the card or press a button. The ← → arrow keys work too.",
    moves: "Moves", pairs_found: "Pairs found", memory_hint: "Mistakes in this game don’t cost lives.",
    hero_ask: "How can you help?", hero_helper: "Qyran’s tip",
    order_hint: "Tap the steps in order. Tap a step in your sequence to remove it.",
    your_order: "Your sequence", steps_left: "Available steps", check: "Check", reset: "Reset",
    order_ok: "Correct order!", order_bad: "Some steps (marked red) are in the wrong place.",
    sort_hint: "Pick a situation, then a basket. On a computer you can drag and drop.",
    sort_note: "In real life you can turn to several places — the best first step is marked here.",
    bins: { emp: "Settle with the employer", insp: "Labour inspectorate", union: "Trade union", court: "Court" },
    done: "Completed"
  },

  swipe: [
    [
      { t: "A candidate was turned down only because of their nationality.", legal: false, ref: "{TK 6}", why: "Discrimination by nationality is prohibited." },
      { t: "An employee is made to work under threat of a fine without having agreed.", legal: false, ref: "{TK 7}", why: "This is forced labour." },
      { t: "The law sets special requirements for certain types of work.", legal: true, ref: "{TK 6}", why: "Such differences are not discrimination." },
      { t: "A person chose their profession and agreed to the job offered.", legal: true, ref: "{TK 5}", why: "That is freedom of labour." }
    ],
    [
      { t: "An employee started work without a contract: “we’ll sort it out later”.", legal: false, ref: "{TK 33}", why: "Work starts only after the contract is concluded." },
      { t: "A chief accountant was given a 6-month probation.", legal: true, ref: "{TK 36}", why: "Up to 6 months is allowed for chief accountants." },
      { t: "The employer demands a document not on the list and not required by law.", legal: false, ref: "{TK 32}", why: "Documents beyond the list may not be demanded." },
      { t: "To replace a colleague on childcare leave, a worker got a 4-month contract.", legal: true, ref: "{TK 30}", why: "A term under a year is allowed to replace an absent employee." }
    ],
    [
      { t: "An employee was kept for overtime on a normal day without written consent.", legal: false, ref: "{TK 77}", why: "Written consent is needed, except exceptional cases." },
      { t: "Overtime hours were paid at 1.5 times the rate.", legal: true, ref: "{TK 108}", why: "Pay is at least 1.5 times the rate." },
      { t: "At the boss’s request an employee worked two shifts in a row (no accident or emergency).", legal: false, ref: "{TK 73}", why: "Two shifts in a row are prohibited." },
      { t: "A pregnant employee who provided a certificate was given overtime.", legal: false, ref: "{TK 77}", why: "Overtime is prohibited for her." }
    ],
    [
      { t: "By agreement, leave was split into 14 and 10 days.", legal: true, ref: "{TK 92}", why: "One part is at least 14 calendar days." },
      { t: "An employee was recalled from leave without consent.", legal: false, ref: "{TK 95}", why: "Recall only with written consent." },
      { t: "Holiday pay was paid 5 working days before leave.", legal: true, ref: "{TK 92}", why: "At least 3 working days before — requirement met." },
      { t: "An employee was refused 3 days of unpaid leave for a marriage registration.", legal: false, ref: "{TK 97}", why: "Up to 5 calendar days must be granted in this case." }
    ],
    [
      { t: "March wages were paid on 25 April.", legal: false, ref: "{TK 113}", why: "Deadline: the first ten days of the following month." },
      { t: "An employee gets an electronic pay slip every month.", legal: true, ref: "{TK 113}", why: "It may be given in writing or electronically." },
      { t: "60% of wages was deducted without the employee’s consent.", legal: false, ref: "{TK 115}", why: "Deductions need a legal basis; the overall limit is 50%." },
      { t: "An employee’s salary has no maximum.", legal: true, ref: "{TK 103}", why: "There is no maximum wage." }
    ],
    [
      { t: "The employer pays for installing and maintaining a remote worker’s equipment.", legal: true, ref: "{TK 138}", why: "This is the employer’s duty." },
      { t: "During an emergency staff moved to remote work by an act stating the reason, list and term.", legal: true, ref: "{TK 138}", why: "That is the procedure for emergencies." },
      { t: "A mother of a 2-year-old was refused part-time work requested in writing.", legal: false, ref: "{TK 70}", why: "The employer must grant part-time work here." },
      { t: "A part-time employee’s annual leave was cut.", legal: false, ref: "{TK 70}", why: "Part-time work doesn’t reduce leave." }
    ],
    [
      { t: "An employee was fined 5,000 tenge from wages for being late.", legal: false, ref: "{TK 64}", why: "Fines are not a disciplinary penalty." },
      { t: "Before a reprimand the employer asked for a written explanation.", legal: true, ref: "{TK 65}", why: "This step is mandatory." },
      { t: "A reprimand was issued while the employee was on sick leave.", legal: false, ref: "{TK 65}", why: "No penalty act during illness." },
      { t: "The employer lifted a penalty early.", legal: true, ref: "{TK 66}", why: "This is the employer’s right." }
    ],
    [
      { t: "An employee withdrew their resignation a week after giving notice.", legal: true, ref: "{TK 56}", why: "Notice can be withdrawn during the notice period." },
      { t: "An employee left 3 days after giving notice without the employer’s consent (the employer did nothing wrong).", legal: false, ref: "{TK 56}", why: "At least one month’s notice is required." },
      { t: "Final pay was made 2 working days after termination.", legal: true, ref: "{TK 113}", why: "Deadline: within 3 working days." },
      { t: "The document confirming work was issued only a month after termination.", legal: false, ref: "{TK 62}", why: "It is issued on the day of termination." }
    ],
    [
      { t: "An employee was made redundant while on leave.", legal: false, ref: "{TK 54}", why: "No dismissal during leave (except certain cases)." },
      { t: "A month’s notice of redundancy was given and a month’s compensation paid.", legal: true, ref: "{TK 53} {TK 131}", why: "Requirements met." },
      { t: "A woman with a 1-year-old child was made redundant.", legal: false, ref: "{TK 54}", why: "This is a protected category." },
      { t: "A copy of the termination act was handed over after 2 working days.", legal: true, ref: "{TK 61}", why: "Deadline: within 3 working days." }
    ],
    [
      { t: "A labour inspector freely visited an employer for an inspection.", legal: true, ref: "{TK 193}", why: "This is the inspector’s right." },
      { t: "The conciliation commission heard a dispute in 10 working days.", legal: true, ref: "{TK 159}", why: "The deadline is 15 working days." },
      { t: "An employee appealed an inspector’s decision in court.", legal: true, ref: "{TK 198}", why: "Appeal to a superior inspector or a court." },
      { t: "The commission postponed a dispute by 2 months for no reason.", legal: false, ref: "{TK 159}", why: "A dispute is heard within 15 working days." }
    ]
  ],

  pairs: [
    [
      { a: "Freedom of labour", b: "Free choice of work and profession", ref: "{TK 5}" },
      { a: "Forced labour", b: "Work under threat of punishment without consent", ref: "{TK 7}" },
      { a: "Discrimination", b: "Limiting rights by sex, age, nationality, etc.", ref: "{TK 6}" },
      { a: "Minimum standards", b: "Minimum wage, working time, annual leave", ref: "{TK 9}" }
    ],
    [
      { a: "Probation", b: "Up to 3 months (heads — up to 6)", ref: "{TK 36}" },
      { a: "Fixed-term contract", b: "As a rule, at least 1 year", ref: "{TK 30}" },
      { a: "Hiring act", b: "Formalises hiring based on the contract", ref: "{TK 34}" },
      { a: "Supplementary agreement", b: "Written change of contract terms", ref: "{TK 33}" }
    ],
    [
      { a: "Normal hours", b: "Up to 40 hours a week", ref: "{TK 68}" },
      { a: "Overtime", b: "Only with written consent", ref: "{TK 77}" },
      { a: "Flexible time", b: "Accounting period up to 6 months", ref: "{TK 74}" },
      { a: "Shift work", b: "Two shifts in a row are prohibited", ref: "{TK 73}" }
    ],
    [
      { a: "Annual leave", b: "24 calendar days", ref: "{TK 88}" },
      { a: "Recall from leave", b: "Only with written consent", ref: "{TK 95}" },
      { a: "Unpaid leave", b: "Up to 5 days for a wedding or a birth", ref: "{TK 97}" },
      { a: "Leave schedule", b: "Approved every year", ref: "{TK 93}" }
    ],
    [
      { a: "Pay slip", b: "Monthly notice of pay components", ref: "{TK 113}" },
      { a: "Deductions", b: "No more than 50% of monthly wages", ref: "{TK 115}" },
      { a: "Minimum wage", b: "Set by the budget law", ref: "{TK 104}" },
      { a: "Penalty", b: "Accrues for each day of delay", ref: "{TK 113}" }
    ],
    [
      { a: "Remote work", b: "By contract or agreement of the parties", ref: "{TK 138}" },
      { a: "Part-time work", b: "Doesn’t reduce leave or service", ref: "{TK 70}" },
      { a: "Flexible schedule", b: "Fixed + flexible time", ref: "{TK 74}" },
      { a: "Change of conditions", b: "15 calendar days’ notice", ref: "{TK 46}" }
    ],
    [
      { a: "Remark", b: "A type of disciplinary penalty", ref: "{TK 64}" },
      { a: "Explanation", b: "Requested before a penalty", ref: "{TK 65}" },
      { a: "Time limit", b: "No later than 1 month after discovery", ref: "{TK 66}" },
      { a: "Work rules", b: "Adopted by the employer", ref: "{TK 63}" }
    ],
    [
      { a: "Resignation notice", b: "At least 1 month ahead", ref: "{TK 56}" },
      { a: "Agreement of the parties", b: "Reply within 3 working days", ref: "{TK 50}" },
      { a: "Copy of the act", b: "Handed over within 3 working days", ref: "{TK 61}" },
      { a: "Leave compensation", b: "Paid on termination", ref: "{TK 96}" }
    ],
    [
      { a: "Redundancy", b: "1 month’s notice", ref: "{TK 53}" },
      { a: "Compensation", b: "1 month’s average pay", ref: "{TK 131}" },
      { a: "Protected groups", b: "Pregnant women, parents of children under 3, etc.", ref: "{TK 54}" },
      { a: "Reinstatement", b: "Enforced immediately", ref: "{TK 161}" }
    ],
    [
      { a: "Conciliation commission", b: "Equal numbers from both sides", ref: "{TK 159}" },
      { a: "Labour inspector", b: "Issues binding orders", ref: "{TK 193}" },
      { a: "Trade union", b: "Protects members’ labour rights", ref: "{PU}" },
      { a: "Appealing an inspector", b: "To a superior inspector or a court", ref: "{TK 198}" }
    ]
  ],

  hero: [
    { name: "Assel", role: "designer", story: "My dream job ad says “Men under 30 only”. I’m 34. Is that normal?", options: ["Yes, employers may write that", "It’s discrimination by sex and age — you can go to court or other bodies", "Lie about your age"], a: 1, why: "Discrimination by sex and age is prohibited — {TK 6}." },
    { name: "Timur", role: "programmer", story: "I was offered a month of work “without paperwork”, signing the contract later. Should I agree?", options: ["Yes, everyone does it", "No: work starts only after the contract is concluded — ask for it right away", "Fine if they pay cash"], a: 1, why: "{TK 33}; mandatory terms — {TK 28}." },
    { name: "Dinara", role: "doctor", story: "My boss keeps demanding two shifts in a row — “it suits the schedule”. There’s no emergency.", options: ["I have to stay", "Two shifts in a row are prohibited except in exceptional cases; overtime needs written consent", "It’s fine, but unpaid"], a: 1, why: "{TK 73}, {TK 77}, {TK 86}." },
    { name: "Yerbolat", role: "accountant", story: "I fell ill on the first day of my leave. Is my leave gone?", options: ["Yes, it’s lost", "No: the leave is postponed — tell your employer and keep the sick-leave certificate", "You must go back to work"], a: 1, why: "{TK 94}." },
    { name: "Saule", role: "teacher", story: "70% of my salary was deducted without my consent for a broken projector.", options: ["It’s all legal", "Such a deduction without consent or legal basis is unlawful; the overall limit is 50%", "I must pay even more"], a: 1, why: "{TK 115}." },
    { name: "Marat", role: "remote manager", story: "My employer demands I buy a laptop with my own money or I’ll be fired.", options: ["I’ll have to buy it", "The employer provides equipment; personal equipment is compensated by agreement", "Work from a phone for free"], a: 1, why: "{TK 138}." },
    { name: "Gulmira", role: "office manager", story: "I got a reprimand while on sick leave, and nobody even asked for my explanation.", options: ["Nothing can be done", "The procedure was broken: no explanation requested, act issued during illness — appeal to the commission or court", "Quit"], a: 1, why: "{TK 65}, {TK 159}." },
    { name: "Nurlan", role: "marketer", story: "My boss pushes: “Resign voluntarily or it’ll be worse.” I already wrote the notice…", options: ["Nothing can change now", "Resignation must be voluntary; you can withdraw it during the notice period", "Leave today"], a: 1, why: "{TK 5}, {TK 7}, {TK 56}." },
    { name: "Aigul", role: "nurse", story: "I have a 2-year-old child, and I’m being made redundant.", options: ["That’s legal", "It’s prohibited: go to the conciliation commission or court for reinstatement", "Accept the compensation"], a: 1, why: "{TK 54}, {TK 160}, {TK 161}." },
    { name: "Baurzhan", role: "engineer", story: "I haven’t been paid for 2 months, and my employer ignores my written claim.", options: ["Keep waiting", "File a complaint with the labour inspectorate via eOtinish and go to the commission or court", "Stop coming to work without notice"], a: 1, why: "{TK 191}, {TK 159}, {TK 113}." }
  ],

  order: [
    { title: "You were refused a job because of pregnancy", steps: [
      { t: "Keep the correspondence and the job ad", ref: "" },
      { t: "Ask for the reason for refusal in writing", ref: "{TK 25}" },
      { t: "Get free legal information", ref: "{YP 26}" },
      { t: "Go to court for protection from discrimination", ref: "{TK 6}" } ] },
    { title: "How to get hired properly", steps: [
      { t: "Prepare the documents on the list", ref: "{TK 32}" },
      { t: "Check the mandatory contract terms", ref: "{TK 28}" },
      { t: "Sign the contract in two copies", ref: "{TK 33}" },
      { t: "Start work", ref: "{TK 33}" } ] },
    { title: "You’re asked to stay for overtime", steps: [
      { t: "Clarify the reason and amount of work", ref: "" },
      { t: "Give or refuse written consent", ref: "{TK 77}" },
      { t: "Make sure the hours are recorded", ref: "{TK 79}" },
      { t: "Check pay of at least 1.5 times", ref: "{TK 108}" } ] },
    { title: "How to go on annual leave", steps: [
      { t: "Find your dates in the leave schedule", ref: "{TK 93}" },
      { t: "Submit a leave application", ref: "" },
      { t: "Get holiday pay 3 working days before leave", ref: "{TK 92}" },
      { t: "Go on leave", ref: "{TK 88}" } ] },
    { title: "What to do if wages aren’t paid", steps: [
      { t: "Collect pay slips and bank statements", ref: "{TK 113}" },
      { t: "Send the employer a written claim", ref: "" },
      { t: "Complain to the labour inspectorate (eOtinish)", ref: "{TK 191}" },
      { t: "Go to court", ref: "{TK 159} {TK 160}" } ] },
    { title: "Switching to remote work", steps: [
      { t: "Discuss the terms with the employer", ref: "" },
      { t: "Sign a supplementary agreement", ref: "{TK 33}" },
      { t: "Get equipment from the employer", ref: "{TK 138}" },
      { t: "Work with your hours recorded", ref: "{TK 138}" } ] },
    { title: "How a penalty is imposed", steps: [
      { t: "The employer discovers the offence", ref: "" },
      { t: "Requests a written explanation", ref: "{TK 65}" },
      { t: "Issues an act within 1 month of discovery", ref: "{TK 66}" },
      { t: "Shows it against signature within 3 working days", ref: "{TK 65}" } ] },
    { title: "Resigning", steps: [
      { t: "Give written notice 1 month ahead", ref: "{TK 56}" },
      { t: "Work the notice period", ref: "{TK 56}" },
      { t: "On the last day, get the document confirming work", ref: "{TK 62}" },
      { t: "Within 3 working days, get final pay and a copy of the act", ref: "{TK 113} {TK 61}" } ] },
    { title: "Redundancy", steps: [
      { t: "Written notice at least 1 month ahead", ref: "{TK 53}" },
      { t: "The notice period ends", ref: "" },
      { t: "Termination act, copy within 3 working days", ref: "{TK 61}" },
      { t: "Final pay and compensation", ref: "{TK 113} {TK 131}" } ] },
    { title: "You were dismissed unlawfully", steps: [
      { t: "Get a copy of the termination act", ref: "{TK 61}" },
      { t: "Apply to the conciliation commission within 1 month", ref: "{TK 160}" },
      { t: "If unresolved — go to court within 2 months", ref: "{TK 160}" },
      { t: "The reinstatement decision is enforced immediately", ref: "{TK 161}" } ] }
  ],

  sort: [
    [
      { t: "I’m pregnant and was refused a job — I want to know why", bin: "emp", ref: "{TK 25}" },
      { t: "The employer systematically violates labour law", bin: "insp", ref: "{TK 191}" },
      { t: "I was discriminated against when hiring and want to protect my rights", bin: "court", ref: "{TK 6}" },
      { t: "I’m a union member and want my rights represented", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I want to change the terms of my contract", bin: "emp", ref: "{TK 33}" },
      { t: "I’ve been working for two months without a contract", bin: "insp", ref: "{TK 33} {TK 191}" },
      { t: "There’s no commission; I want to challenge dismissal after probation", bin: "court", ref: "{TK 159}" },
      { t: "As a union member I want help checking my contract", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I want to know how my working hours are recorded", bin: "emp", ref: "{TK 79}" },
      { t: "Overtime is always over 12 hours a month and unpaid", bin: "insp", ref: "{TK 78} {TK 191}" },
      { t: "The employer ignored the commission’s decision to pay overtime", bin: "court", ref: "{TK 159}" },
      { t: "I want an employee association to check compliance with working hours", bin: "union", ref: "{TK 155}" }
    ],
    [
      { t: "I want to split my leave into two parts", bin: "emp", ref: "{TK 92}" },
      { t: "I haven’t been given leave two years in a row", bin: "insp", ref: "{TK 94} {TK 191}" },
      { t: "The employer ignores the commission’s decision on leave compensation", bin: "court", ref: "{TK 159}" },
      { t: "I’m a union member and need support in a leave dispute", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I don’t understand the pay components on my pay slip", bin: "emp", ref: "{TK 113}" },
      { t: "Wages have been late for three months", bin: "insp", ref: "{TK 191}" },
      { t: "I want to recover unpaid wages from last year", bin: "court", ref: "{TK 159} {TK 160}" },
      { t: "We want higher wages for everyone through a collective agreement", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I want to work remotely two days a week", bin: "emp", ref: "{TK 138}" },
      { t: "The employer refused me — a mother of a 2-year-old — mandatory part-time work", bin: "insp", ref: "{TK 70} {TK 191}" },
      { t: "The commission’s decision to compensate equipment costs isn’t carried out", bin: "court", ref: "{TK 159}" },
      { t: "I’m a union member and need protection during a mass return to the office", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I’m asking for my penalty to be lifted early", bin: "emp", ref: "{TK 66}" },
      { t: "The whole department has “fines” deducted for lateness", bin: "insp", ref: "{TK 64} {TK 191}" },
      { t: "There’s no commission; I want to challenge a reprimand given without an explanation", bin: "court", ref: "{TK 65} {TK 159}" },
      { t: "I’m a union member and need help challenging a penalty", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I want to leave sooner than in a month", bin: "emp", ref: "{TK 56}" },
      { t: "After I left I didn’t get my final pay or documents", bin: "insp", ref: "{TK 113} {TK 191}" },
      { t: "The commission refused; I want reinstatement — I resigned under pressure", bin: "court", ref: "{TK 160}" },
      { t: "I’m a union member and need support negotiating termination by agreement", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I want to confirm the amount of redundancy compensation", bin: "emp", ref: "{TK 131}" },
      { t: "The employer didn’t hand over a copy of the termination act", bin: "insp", ref: "{TK 61} {TK 191}" },
      { t: "I was dismissed on sick leave and the commission refused — I want reinstatement", bin: "court", ref: "{TK 54} {TK 160}" },
      { t: "Mass redundancy, I’m a union member — I need protection", bin: "union", ref: "{PU}" }
    ],
    [
      { t: "I need a certificate of my service and pay", bin: "emp", ref: "{TK 62}" },
      { t: "Compliance with the law at the company needs checking", bin: "insp", ref: "{TK 192}" },
      { t: "An inspector’s decision violates my rights", bin: "court", ref: "{TK 198}" },
      { t: "Public control over labour rights is needed", bin: "union", ref: "{TK 155}" }
    ]
  ]
};
