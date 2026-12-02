/* English lessons. Link tokens: {TK 33} — Labour Code article; {K 27} — Constitution article; {K2} — Constitution Section II;
   {PU}, {PD}, {YP 26} — laws. */
QE.en.lessons = [
  {
    id: "l1", title: "Your basic labour rights", short: "Constitution, principles, freedom of labour, non-discrimination",
    theory: [
      "Basic human rights are set out in the Constitution — {K2} “Basic Rights, Freedoms and Duties”. The right to work, safe conditions, fair pay and rest — {K 27}.",
      "Kazakhstan’s labour legislation is based on the Constitution and consists of the Labour Code and other regulations — {TK 2}.",
      "{TK 4} lists the basic principles: freedom of labour, prohibition of discrimination, forced and child labour, the right to safe conditions and to rest. Since 2026 they include respect for and protection of the employee’s honour and dignity.",
      "Freedom of labour ({TK 5}): everyone freely chooses or agrees to work without discrimination or compulsion, and freely chooses a profession.",
      "Discrimination is prohibited ({TK 6}) — by sex, age, nationality, language, religion, disability, social and property status and other grounds. Differences set by law for certain types of work or for special protection of vulnerable groups are not discrimination. A victim may go to court or other bodies.",
      "Forced labour ({TK 7}) is work demanded under threat of punishment that a person did not volunteer for. It is prohibited except under a final court sentence or under a state of emergency or martial law.",
      "Employee rights and duties — {TK 22}; employer rights and duties — {TK 23}. Minimum social standards ({TK 9}): the minimum monthly wage, the length of working time (shift) and basic paid annual leave."
    ],
    questions: [
      { type: "choice", q: "Which section of the 2026 Constitution covers basic rights, freedoms and duties?", options: ["Section I", "Section II (Arts. 12–41)", "Section V"], a: 1, why: "{K2} — “Basic Rights, Freedoms and Duties”." },
      { type: "choice", q: "Which article of the Constitution sets out the right to work and safe working conditions?", options: ["Article 27", "Article 94", "Article 6"], a: 0, why: "{K 27}." },
      { type: "choice", q: "How does Art. 7 of the Labour Code define forced labour?", options: ["Any work over 40 hours", "Work demanded under threat of punishment that a person did not volunteer for", "Work without a bonus"], a: 1, why: "{TK 7}." },
      { type: "choice", q: "When is forced labour allowed?", options: ["By the employer’s order for an urgent job", "Under a final court sentence", "By a team decision"], a: 1, why: "Under a court sentence or a state of emergency or martial law — {TK 7}." },
      { type: "tf", q: "Differences set by law for certain types of work count as discrimination.", a: 1, why: "False. Such differences are not discrimination — {TK 6}." },
      { type: "choice", q: "Where can someone who feels discriminated against at work turn?", options: ["A court or other bodies", "Only the employer", "Nowhere — it’s not a violation"], a: 0, why: "{TK 6}." },
      { type: "choice", q: "Which is a minimum social standard in labour?", options: ["The size of the annual bonus", "The minimum monthly wage", "The dress code"], a: 1, why: "Also working time length and basic annual leave — {TK 9}." },
      { type: "choice", q: "Which labour-law principle was added in 2026?", options: ["Mandatory weekend work", "Respect for and protection of the employee’s honour and dignity", "Abolition of leave"], a: 1, why: "{TK 4}; the right to honour and dignity is also in {TK 22}." },
      { type: "match", q: "Match the pairs", pairs: [["Article 22", "employee rights"], ["Article 23", "employer rights"], ["Article 5", "freedom of labour"]], why: "{TK 22}, {TK 23}, {TK 5}." },
      { type: "tf", q: "An employee may obtain information about their contract and work history from the unified system of employment contracts.", a: 0, why: "True — {TK 22}." }
    ]
  },
  {
    id: "l2", title: "Employment contract and hiring", short: "Form, content, term, probation, documents",
    theory: [
      "Labour relations arise from an employment contract ({TK 21}). The employee personally performs the work; the employer provides the work, conditions and pays wages on time — {TK 24}.",
      "The contract is made in writing, in at least two copies, one for each party; an electronic form with a digital signature is allowed. Work may start only after the contract is concluded — {TK 33}. Hiring is formalised by an employer act based on the contract — {TK 34}.",
      "The employer enters information on hiring, changes and termination into the unified system of employment contracts ({TK 23}). State institutions and the quasi-state sector run HR processes in the digital HR system ({TK 146-3}), whose operator must protect personal data ({TK 146-5}).",
      "Mandatory contract terms ({TK 28}): party details, work function, place of work, contract term, start date, working and rest time, pay terms, rights and duties, procedure for changes and termination, liability, date and number.",
      "Contract term ({TK 30}): indefinite or fixed — at least one year (except specific cases such as temporary replacement or seasonal work). If work continues after the term ends, the contract may become indefinite.",
      "Probation is up to 3 months; up to 6 months for heads, their deputies, chief accountants and branch heads ({TK 36}). If probation is failed, the employer notifies in writing with reasons; if it ends with no notice, it is deemed passed ({TK 37}).",
      "Hiring documents are listed in {TK 32}: ID, education document (if the job requires it), work history document, medical certificate (if required). Other documents may not be demanded unless the law provides otherwise. Pregnancy, children under 3 or disability cannot restrict the right to a contract; on request the employer gives the reason for refusal in writing ({TK 25}).",
      "Contract terms change by a written supplementary agreement; a proposal is considered within 5 working days ({TK 33}). For reorganisation or economic or technological changes the employer gives written notice at least 15 calendar days in advance ({TK 46})."
    ],
    questions: [
      { type: "choice", q: "How is an employment contract concluded?", options: ["Orally", "In writing, in at least two copies (or electronically with a digital signature)", "Only before a notary"], a: 1, why: "{TK 33}." },
      { type: "tf", q: "You may start work before the employment contract is concluded.", a: 1, why: "False. Work starts only after the contract is concluded — {TK 33}." },
      { type: "choice", q: "How is hiring formalised?", options: ["By an employer act based on the contract", "By verbal instruction", "By a security log entry"], a: 0, why: "{TK 34}." },
      { type: "choice", q: "Which is NOT a mandatory term of an employment contract?", options: ["Pay terms", "Working and rest time", "The employee’s marital status"], a: 2, why: "List of mandatory terms — {TK 28}." },
      { type: "choice", q: "The general minimum length of a fixed-term contract is:", options: ["1 month", "6 months", "1 year"], a: 2, why: "At least one year, except specific cases — {TK 30}." },
      { type: "choice", q: "Probation ended and the employer said nothing. What does that mean?", options: ["Probation is deemed passed", "Probation is automatically extended", "The contract ends"], a: 0, why: "{TK 37}." },
      { type: "choice", q: "Maximum probation for a manager (not a head):", options: ["3 months", "6 months", "1 year"], a: 0, why: "{TK 36}." },
      { type: "choice", q: "A pregnant woman was refused a job. What may she demand?", options: ["Nothing", "The reason for refusal in writing", "Compensation for the refusal"], a: 1, why: "{TK 25}." },
      { type: "choice", q: "How much notice must the employer give of changed conditions due to reorganisation?", options: ["3 days", "At least 15 calendar days", "No notice needed"], a: 1, why: "{TK 46}." },
      { type: "choice", q: "Where is the digital HR system used?", options: ["By every sole trader", "In state institutions and the quasi-state sector", "Only in banks"], a: 1, why: "{TK 146-3}." }
    ]
  },
  {
    id: "l3", title: "Working time and overtime", short: "40 hours, schedules, shifts, overtime",
    theory: [
      "Working time includes preparatory and closing work, technological breaks and other periods; it can be normal, reduced or part-time ({TK 67}). Normal working time is up to 40 hours a week ({TK 68}).",
      "Schedule ({TK 71}): as a rule a five-day week with two days off; if not possible, a six-day week. Daily work is up to 8 hours unless the law provides otherwise.",
      "Shift work ({TK 73}): shift schedules are communicated at least 10 calendar days ahead; working two shifts in a row is prohibited (except exceptional cases in {TK 86}).",
      "Flexible time ({TK 74}): fixed core time + flexible time chosen by the employee + an accounting period of up to 6 months.",
      "Overtime ({TK 77}) requires the employee’s written consent, except exceptional cases (accidents, natural disasters, etc.). It is prohibited for pregnant women who provided a certificate, workers under 18 and persons with disabilities.",
      "Limits ({TK 78}): up to 2 hours a day (1 hour for heavy or hazardous work), 12 hours a month, 120 hours a year with cumulative accounting. Pay — at least 1.5 times the rate ({TK 108}).",
      "Work on days off and holidays ({TK 85}) needs the employee’s written consent (or request) and an employer act; without consent only in exceptional cases ({TK 86}). Compensation — another day off or pay of at least 1.5 times ({TK 109}).",
      "The employer must record actual hours worked and separately overtime, night, day-off and holiday hours ({TK 79})."
    ],
    questions: [
      { type: "choice", q: "Normal weekly working time:", options: ["Up to 36 hours", "Up to 40 hours", "Up to 48 hours"], a: 1, why: "{TK 68}." },
      { type: "choice", q: "How long is a working day as a rule?", options: ["Up to 8 hours", "Up to 10 hours", "Up to 12 hours"], a: 0, why: "{TK 71}." },
      { type: "choice", q: "Is the employee’s consent needed for overtime?", options: ["No", "Yes, in writing (except exceptional cases)", "Only verbal"], a: 1, why: "{TK 77}." },
      { type: "choice", q: "Who may not do overtime?", options: ["Pregnant women who provided a certificate", "Workers over 40", "Workers on probation"], a: 0, why: "Also workers under 18 and persons with disabilities — {TK 77}." },
      { type: "choice", q: "Daily overtime limit for ordinary work:", options: ["1 hour", "2 hours", "4 hours"], a: 1, why: "{TK 78}." },
      { type: "tf", q: "On a five-day week, 12 overtime hours a month are allowed.", a: 0, why: "True — {TK 78}." },
      { type: "choice", q: "How is overtime paid?", options: ["Like normal hours", "At least 1.5 times the rate", "Only with time off"], a: 1, why: "{TK 108}." },
      { type: "tf", q: "Two shifts in a row are allowed by agreement.", a: 1, why: "False. Working two shifts in a row is prohibited — {TK 73}." },
      { type: "choice", q: "How is work on a day off compensated?", options: ["Not at all", "Another day off or pay of at least 1.5 times", "Only a certificate of thanks"], a: 1, why: "{TK 85}, {TK 109}." },
      { type: "choice", q: "Maximum accounting period for flexible working time:", options: ["1 week", "6 months", "2 years"], a: 1, why: "{TK 74}." }
    ]
  },
  {
    id: "l4", title: "Leave and rest time", short: "Breaks, days off, 24 days, postponement, recall",
    theory: [
      "Types of rest time ({TK 80}): breaks during the day, daily rest, days off, holidays and leave. The meal and rest break is at least half an hour and is not counted as working time ({TK 81}).",
      "Days off ({TK 84}): two on a five-day week, one on a six-day week. Sunday is the common day off.",
      "Types of leave ({TK 87}): paid annual (basic and additional) and social — unpaid, study, maternity, childcare and others.",
      "Basic paid annual leave is 24 calendar days unless a longer period is set by law or agreement ({TK 88}).",
      "Leave is granted at any time in the working year by agreement; it may be split, but one part must be at least 14 calendar days. Holiday pay is due at least 3 working days before leave starts ({TK 92}). The leave schedule is approved yearly; changes for production needs require at least 2 weeks’ notice ({TK 93}).",
      "Leave is postponed for temporary incapacity or maternity leave ({TK 94}). Recall from leave requires written consent; minors, pregnant women and workers in heavy or hazardous jobs may not be recalled ({TK 95}).",
      "Unpaid leave ({TK 97}) is by agreement; the employer must grant up to 5 calendar days for marriage registration, a child’s birth or the death of close relatives. Unused leave is compensated on termination ({TK 96})."
    ],
    questions: [
      { type: "choice", q: "Length of basic paid annual leave:", options: ["14 calendar days", "24 calendar days", "30 working days"], a: 1, why: "{TK 88}." },
      { type: "choice", q: "If leave is split, one part must be at least:", options: ["7 calendar days", "14 calendar days", "24 calendar days"], a: 1, why: "{TK 92}." },
      { type: "choice", q: "When must holiday pay be paid?", options: ["At least 3 working days before leave", "After returning", "At the end of the year"], a: 0, why: "{TK 92}." },
      { type: "tf", q: "The employer may recall an employee from leave without consent.", a: 1, why: "False. Only with written consent — {TK 95}." },
      { type: "choice", q: "Who may not be recalled from leave?", options: ["Pregnant women", "Managers", "Workers with under a year of service"], a: 0, why: "Also minors and workers in heavy or hazardous jobs — {TK 95}." },
      { type: "choice", q: "An employee falls ill during leave. What happens?", options: ["The leave is lost", "The leave is postponed or extended", "The employee must return to work"], a: 1, why: "{TK 94}." },
      { type: "choice", q: "How many days of unpaid leave must the employer grant for a marriage registration?", options: ["Up to 5 calendar days", "1 day", "None"], a: 0, why: "{TK 97}." },
      { type: "choice", q: "The meal and rest break is:", options: ["At least half an hour, not counted as working time", "15 minutes, counted as working time", "Not provided"], a: 0, why: "{TK 81}." },
      { type: "choice", q: "What happens to unused leave on termination?", options: ["It is lost", "It is compensated", "It moves to the next employer"], a: 1, why: "{TK 96}." },
      { type: "choice", q: "How much notice is needed to change the leave schedule for production needs?", options: ["At least 2 weeks", "1 day", "None"], a: 0, why: "{TK 93}." }
    ]
  },
  {
    id: "l5", title: "Wages: deadlines and guarantees", short: "Minimum wage, deadlines, pay slip, deductions",
    theory: [
      "The state guarantees minimum monthly and hourly pay, higher pay for overtime, holiday and night hours, limits on deductions and payment deadlines ({TK 102}).",
      "Wages depend on qualification, complexity, quantity and quality of work and have no maximum ({TK 103}). For a full work norm, monthly pay cannot be below the minimum wage set each year by the republican budget law ({TK 104}).",
      "The pay system is set by the contract, collective agreement or employer act; basic pay must be at least 75% of wages (excluding one-time incentive payments) ({TK 107}).",
      "Wages are paid at least monthly, no later than the first ten days of the next month. Every month the employer informs the employee in writing or electronically of pay components, deductions and their grounds, pension contributions and the total payable — this is the pay slip. Late payment carries a penalty ({TK 113}).",
      "Deductions ({TK 115}) are made by court order or in cases set by law; others only with the employee’s written consent. In total no more than 50% of monthly wages.",
      "“Grey” (off-the-books) pay is not in the contract or pay slip, is hard to prove in a dispute, and no pension contributions are paid on it. Violating labour law carries liability ({TK 14}).",
      "If pay is late: write to the employer, then go to the conciliation commission or court ({TK 159}, {TK 160}; under the Constitutional Court ruling of 08.06.2026, the general three-year limitation period applies to unpaid wage claims) and the labour inspectorate ({TK 191})."
    ],
    questions: [
      { type: "choice", q: "Who sets the minimum monthly wage each year?", options: ["The employer", "The republican budget law", "The trade union"], a: 1, why: "{TK 104}." },
      { type: "tf", q: "The Labour Code caps the maximum wage.", a: 1, why: "False — {TK 103}." },
      { type: "choice", q: "What share of wages must be basic pay?", options: ["At least 25%", "At least 75%", "100%"], a: 1, why: "Excluding one-time incentive payments — {TK 107}." },
      { type: "choice", q: "Wage payment deadline:", options: ["By the first ten days of the next month", "By the end of the quarter", "Whenever convenient for the employer"], a: 0, why: "{TK 113}." },
      { type: "choice", q: "Which article requires monthly information on pay components and deductions (the pay slip)?", options: ["Art. 113", "Art. 88", "Art. 64"], a: 0, why: "{TK 113}." },
      { type: "choice", q: "Maximum total monthly deductions from wages:", options: ["20%", "50%", "100%"], a: 1, why: "{TK 115}." },
      { type: "tf", q: "An employer may deduct money for a broken mug without consent or a court decision.", a: 1, why: "False. Such deductions need written consent or a legal basis — {TK 115}." },
      { type: "choice", q: "What does an employee risk with “grey” pay?", options: ["Nothing", "It’s hard to prove in a dispute and no pension contributions are paid", "Extra leave"], a: 1, why: "Pay must appear in the contract ({TK 28}) and the pay slip ({TK 113}); violations carry liability ({TK 14})." },
      { type: "choice", q: "Who exercises state control over compliance with labour law?", options: ["State labour inspectors", "Tax consultants", "Banks"], a: 0, why: "{TK 191}." },
      { type: "choice", q: "What accrues for late wages?", options: ["A penalty", "Nothing", "Only an apology"], a: 0, why: "Based on 1.25 times the National Bank base rate per day — {TK 113}." }
    ]
  },
  {
    id: "l6", title: "Remote work and flexible schedules", short: "Remote, flexible and part-time work, return to office",
    theory: [
      "Remote work is set when the contract is concluded or later, by amending the contract by agreement, on the initiative of the employee or the employer ({TK 138}). A remote worker’s contract need not state a place of work ({TK 28}).",
      "In emergencies the employer may temporarily move staff to remote work by an act stating the reason, the list of employees and a term no longer than the emergency ({TK 138}).",
      "The employer provides equipment and digital tools and bears installation and maintenance costs; compensation for personal equipment is agreed with the employee. Working time is recorded, pay is based on the volume of work in the contract, and the contract includes a confidentiality clause ({TK 138}).",
      "Flexible schedule ({TK 74}): fixed core time + flexible time chosen by the employee + an accounting period of up to 6 months. It can also apply to remote workers.",
      "Part-time work ({TK 70}) is set by written agreement and does not reduce leave, length of service or other rights. On written request the employer must grant it to a pregnant woman, a parent of a child under 3, and a person caring for a sick family member.",
      "{TK 138} has no special rule on returning to the office: it is a change of contract terms. It is formalised by a written supplementary agreement ({TK 33}); for reorganisation or economic changes the employer gives at least 15 calendar days’ notice ({TK 46})."
    ],
    questions: [
      { type: "choice", q: "How is remote work set up?", options: ["By verbal instruction", "In the employment contract or by amending it by agreement", "Only by court decision"], a: 1, why: "{TK 138}." },
      { type: "choice", q: "Who provides a remote worker with equipment?", options: ["The employer", "Only the worker", "The state"], a: 0, why: "The employer also bears installation and maintenance costs — {TK 138}." },
      { type: "tf", q: "Compensation for using a personal laptop is agreed with the employee.", a: 0, why: "True — {TK 138}." },
      { type: "choice", q: "For how long can staff be moved to remote work temporarily in an emergency?", options: ["Forever", "No longer than the emergency", "Exactly one year"], a: 1, why: "{TK 138}." },
      { type: "tf", q: "A remote worker’s contract must state a place of work.", a: 1, why: "False. For remote work the place of work may be omitted — {TK 28}." },
      { type: "choice", q: "What does flexible working time consist of?", options: ["Fixed time, flexible time and an accounting period", "Night shifts only", "Free arrival with no hour tracking"], a: 0, why: "{TK 74}." },
      { type: "choice", q: "Does part-time work reduce annual leave?", options: ["Yes, by half", "No", "Yes, by 5 days"], a: 1, why: "{TK 70}." },
      { type: "choice", q: "Who must be granted part-time work on written request?", options: ["A parent of a child under 3", "Any employee with a hobby", "Only managers"], a: 0, why: "Also a pregnant woman and a person caring for a sick family member — {TK 70}." },
      { type: "choice", q: "How is a remote worker’s return to the office formalised?", options: ["By a phone call", "By changing the contract terms in a written agreement", "They can’t be brought back"], a: 1, why: "{TK 33}, {TK 46}." },
      { type: "choice", q: "How much notice of changed conditions must be given for reorganisation?", options: ["At least 15 calendar days", "1 hour", "1 year"], a: 0, why: "{TK 46}." }
    ]
  },
  {
    id: "l7", title: "Discipline and penalties", short: "Work rules, types and procedure of penalties, “fines”",
    theory: [
      "The employer adopts the internal work rules: working and rest hours, discipline measures and other matters ({TK 63}).",
      "Types of penalties ({TK 64}): a remark, a reprimand, a severe reprimand, and termination on certain grounds.",
      "Procedure ({TK 65}): before a penalty the employer requests a written explanation; if none is given within 2 working days, a record is drawn up. One offence — one penalty. The employee is shown the act against signature within 3 working days. No act may be issued during sick leave, leave or a business trip.",
      "Time limits ({TK 66}): no later than 1 month after the offence is discovered and 6 months after it was committed (1 year based on audits). A penalty lasts up to 6 months; the employer may lift it early.",
      "There are no “fines” from wages among disciplinary penalties ({TK 64}); deductions are allowed only in the cases in {TK 115}.",
      "If you disagree with a penalty, go to the conciliation commission or court ({TK 159})."
    ],
    questions: [
      { type: "choice", q: "Who adopts the internal work rules?", options: ["The employer", "The labour inspectorate", "Each employee"], a: 0, why: "{TK 63}." },
      { type: "choice", q: "Which is NOT a disciplinary penalty under Art. 64?", options: ["Remark", "Severe reprimand", "Fine from wages"], a: 2, why: "{TK 64}." },
      { type: "choice", q: "What must the employer do before imposing a penalty?", options: ["Request a written explanation", "Withhold wages", "Notify the police"], a: 0, why: "{TK 65}." },
      { type: "choice", q: "How long does the employee have to give an explanation?", options: ["2 working days", "1 hour", "1 month"], a: 0, why: "Then a record is drawn up — {TK 65}." },
      { type: "tf", q: "One offence can bring both a reprimand and a severe reprimand.", a: 1, why: "False. One offence — one penalty — {TK 65}." },
      { type: "choice", q: "When must the employee be shown the penalty act?", options: ["Within 3 working days", "After a year", "Never"], a: 0, why: "{TK 65}." },
      { type: "choice", q: "A penalty must be imposed no later than how long after discovery of the offence?", options: ["1 month", "1 year", "5 years"], a: 0, why: "{TK 66}." },
      { type: "choice", q: "How long does a disciplinary penalty last?", options: ["Up to 6 months", "Indefinitely", "10 years"], a: 0, why: "The employer may lift it early — {TK 66}." },
      { type: "tf", q: "A penalty may be imposed while the employee is on sick leave.", a: 1, why: "False — {TK 65}." },
      { type: "choice", q: "Where can a penalty be challenged?", options: ["The conciliation commission or court", "Only the head of department", "Nowhere"], a: 0, why: "{TK 159}." }
    ]
  },
  {
    id: "l8", title: "Resignation and termination by agreement", short: "Notice, agreement, pressure, last day",
    theory: [
      "An employee resigning gives written notice at least 1 month in advance (the contract may set longer). Earlier — with the employer’s written consent ({TK 56}).",
      "The notice may be withdrawn during the notice period ({TK 56}).",
      "If the employer breaches the contract and doesn’t fix it within 7 working days of being notified, the employee may resign with 3 working days’ notice ({TK 56}).",
      "Termination by agreement ({TK 50}): either party may propose it; the other replies in writing within 3 working days; the parties agree the date.",
      "A resignation must be voluntary: freedom of labour ({TK 5}) and the ban on compulsion ({TK 7}). If you were pressured, withdraw the notice ({TK 56}) and go to the commission or court ({TK 159}).",
      "Last day: an employer act stating the ground, a copy within 3 working days ({TK 61}); on the day of termination a document confirming work, and on request a certificate within 5 working days ({TK 62}); final pay within 3 working days ({TK 113}); compensation for unused leave ({TK 96})."
    ],
    questions: [
      { type: "choice", q: "How much notice does an employee give when resigning?", options: ["2 weeks", "At least 1 month", "3 days"], a: 1, why: "{TK 56}." },
      { type: "tf", q: "A resignation notice may be withdrawn during the notice period.", a: 0, why: "True — {TK 56}." },
      { type: "choice", q: "Can you leave before the month is up?", options: ["Only with the employer’s written consent", "No, never", "Yes, unconditionally"], a: 0, why: "{TK 56}." },
      { type: "choice", q: "The employer doesn’t pay under the contract and doesn’t fix it within 7 working days of notice. How can you leave?", options: ["With 3 working days’ notice", "Only after 3 months", "Only through court"], a: 0, why: "{TK 56}." },
      { type: "choice", q: "How soon must you reply in writing to a proposal to end the contract by agreement?", options: ["Within 3 working days", "Within a month", "No reply needed"], a: 0, why: "{TK 50}." },
      { type: "choice", q: "A manager threatens you and demands a “voluntary” resignation. What is right?", options: ["You must comply", "Resignation must be voluntary; you can withdraw it and go to the commission or court", "A resignation can’t be withdrawn"], a: 1, why: "{TK 5}, {TK 7}, {TK 56}, {TK 159}." },
      { type: "choice", q: "When does the employee receive a copy of the termination act?", options: ["Within 3 working days", "After a month", "Never"], a: 0, why: "{TK 61}." },
      { type: "choice", q: "When is the document confirming work issued?", options: ["On the day of termination", "After six months", "Only by court order"], a: 0, why: "{TK 62}." },
      { type: "choice", q: "Deadline for final pay on termination:", options: ["Within 3 working days", "By the end of the year", "On colleagues’ next payday"], a: 0, why: "{TK 113}." },
      { type: "tf", q: "Unused leave is compensated on termination.", a: 0, why: "True — {TK 96}." }
    ]
  },
  {
    id: "l9", title: "Dismissal by the employer", short: "Grounds, notice, protection, reinstatement",
    theory: [
      "General grounds for ending a contract — {TK 49} (agreement, end of term, employer’s or employee’s initiative, etc.). At the employer’s initiative — only on the grounds in {TK 52}: liquidation, redundancy, failed probation, absence without good reason for more than 3 hours in one working day, and others.",
      "For liquidation and redundancy the employee gets at least 1 month’s notice, earlier only with written consent; for a drop in production — 15 working days ({TK 53}).",
      "Compensation for job loss ({TK 131}): 1 month’s average pay for liquidation or redundancy, 2 months’ for a drop in production.",
      "Dismissal for misconduct — on specific grounds of {TK 52}, following the procedure and time limits for penalties ({TK 64}, {TK 65}, {TK 66}).",
      "No dismissal during sick leave or leave (except certain cases such as liquidation). Redundancy may not apply to a pregnant woman who provided a certificate, a woman with a child under 3, or a single parent of a child under 14 (a child with a disability under 18) ({TK 54}).",
      "Formalities: an act stating the ground, a copy within 3 working days ({TK 61}); work documents — {TK 62}.",
      "Reinstatement ({TK 161}): the commission’s or court’s decision is enforced immediately; forced absence is paid for up to 6 months. Time limits ({TK 160}): 1 month to the commission from receiving the act; 2 months to court after the commission. For going straight to court, the Constitutional Court in 2026 found the three-month limit unconstitutional — one year applies until the Code is amended."
    ],
    questions: [
      { type: "choice", q: "On what grounds can an employer dismiss an employee?", options: ["Any", "Only on the grounds listed in the Code", "By team decision"], a: 1, why: "{TK 52}." },
      { type: "choice", q: "How much notice of redundancy is required?", options: ["At least 1 month", "3 days", "None"], a: 0, why: "{TK 53}." },
      { type: "choice", q: "Compensation for staff reduction:", options: ["None", "1 month’s average pay", "12 months’ average pay"], a: 1, why: "{TK 131}." },
      { type: "choice", q: "Compensation for a drop in production:", options: ["2 months’ pay", "1 week’s pay", "None"], a: 0, why: "{TK 131}." },
      { type: "tf", q: "An employee may be made redundant while on sick leave.", a: 1, why: "False — {TK 54}." },
      { type: "choice", q: "Who may not be made redundant?", options: ["A woman with a child under 3", "Any employee over 30", "An employee without reprimands"], a: 0, why: "{TK 54}." },
      { type: "choice", q: "What rules apply to dismissal for misconduct?", options: ["The procedure and time limits for disciplinary penalties", "None", "Only a verbal warning"], a: 0, why: "{TK 64}, {TK 65}, {TK 66}." },
      { type: "choice", q: "Time limit to apply to the conciliation commission for reinstatement:", options: ["1 month from receiving the act", "3 years", "1 week"], a: 0, why: "{TK 160}." },
      { type: "choice", q: "For what period is forced absence paid on reinstatement?", options: ["The whole period, but no more than 6 months", "Not paid", "Only 1 day"], a: 0, why: "{TK 161}." },
      { type: "tf", q: "A reinstatement decision must be enforced immediately.", a: 0, why: "True — {TK 161}." }
    ]
  },
  {
    id: "l10", title: "How to protect your rights: where to turn", short: "Evidence, commission, union, inspectorate, court",
    theory: [
      "Collect evidence: contract, acts, pay slips, correspondence. Write to the employer and keep copies: rights and duties of the parties — {TK 22}, {TK 23}.",
      "The conciliation commission ({TK 159}) is a standing body with equal numbers of employer and employee representatives. It hears a dispute within 15 working days of registration; copies of the decision are sent within 3 working days. Time limits — {TK 160}.",
      "A trade union protects its members’ labour rights ({PU}, Law No. 211-V of 27.06.2014). Employee associations exercise public control over compliance with labour law ({TK 155}).",
      "Labour inspectorate ({TK 191}, {TK 192}): inspectors visit employers freely, request documents, issue binding orders and impose penalties ({TK 193}). Inspector decisions can be appealed to a superior inspector or a court ({TK 198}).",
      "Court: if the commission didn’t resolve the dispute, its decision isn’t carried out, or the organisation has no commission ({TK 159}, {TK 160}, {TK 161}).",
      "Personal data is protected by {PD} (No. 94-V of 21.05.2013). The right to respect for honour and dignity at work was added by the 2026 amendments in {TK 4} and {TK 22}.",
      "Free legal aid: legal information is free for everyone; free consultations are available to certain groups (age pensioners, persons with group I and II disabilities, low-income people, large families and others) — {YP 26}."
    ],
    questions: [
      { type: "choice", q: "Where is it best to start protecting your rights?", options: ["Collect documents and write to the employer", "Stop going to work at once", "Post on social media"], a: 0, why: "{TK 22}, {TK 23}." },
      { type: "choice", q: "Who sits on a conciliation commission?", options: ["Equal numbers of employer and employee representatives", "Management only", "Lawyers only"], a: 0, why: "{TK 159}." },
      { type: "choice", q: "How soon does the commission hear a dispute?", options: ["Within 15 working days", "6 months", "1 day"], a: 0, why: "{TK 159}." },
      { type: "choice", q: "Which law governs trade unions?", options: ["Law “On Trade Unions” No. 211-V", "The Tax Code", "The Traffic Law"], a: 0, why: "{PU}." },
      { type: "choice", q: "Who exercises public control over compliance with labour law?", options: ["Employee associations (trade unions)", "Banks", "Advertising agencies"], a: 0, why: "{TK 155}." },
      { type: "tf", q: "A labour inspector may visit an employer freely for an inspection and issue binding orders.", a: 0, why: "True — {TK 193}." },
      { type: "choice", q: "How can a labour inspector’s decision be appealed?", options: ["To a superior inspector or a court", "It can’t", "Only to the union"], a: 0, why: "{TK 198}." },
      { type: "choice", q: "When can you go to court?", options: ["If the commission didn’t resolve it, its decision isn’t carried out or there is no commission", "Only after 5 years of work", "Never"], a: 0, why: "{TK 159}." },
      { type: "choice", q: "Where is the right to respect for honour and dignity at work set out?", options: ["Arts. 4 and 22 of the Labour Code", "Only in work rules", "Nowhere"], a: 0, why: "{TK 4}, {TK 22}." },
      { type: "choice", q: "Who is entitled to free legal information?", options: ["Everyone", "Only lawyers", "Only foreigners"], a: 0, why: "Free consultations are for certain groups of citizens — {YP 26}." }
    ]
  }
];
