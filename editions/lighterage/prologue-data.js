/* ============================================================
   UPTIME · editions/lighterage/prologue-data.js
   Lighterage's prologue (Day 106, Monday): the practice's terms (four
   questions, dojo-style, mirroring Charter's remit: you recommend and the
   client decides), the engagement letter's rows (each with one sound wording
   and weak ones), the 16 CFR 314.4(a) comparison card (a comparison only: 16 CFR
   314 applies to financial institutions as 16 CFR 314.2 defines them, by
   activity; the game makes no claim about what applies to the town), and the
   first-30-days plan's items. Everything here is invented (game) except the
   quoted rule on the card, credited in CREDITS.md.
   Timeline: docs/design/edition4-timeline.md (Day 106).
   ============================================================ */
'use strict';

/* ---------- The practice's terms (Day 106 08:45, your desk): four questions, first tries recorded ---------- */
const HV_TERMS = [
  {title: 'The practice’s terms · 1 of 4', ask: 'A client’s administrator asks you to sign the town’s risk acceptance, since you understand the risk best. Who signs it?',
   resp: [{label: 'The town’s named owner signs it, every time: you write it up', good: true},
          {label: 'You sign it in writing, being the security lead the town pays for its judgement', why: 'You advise. The town keeps the accountability, so its named owner signs.'},
          {label: 'The town’s IT coordinator signs: she runs the systems the risk sits in', why: 'Running the systems isn’t owning the risk. The owner the town names signs.'},
          {label: 'Nobody signs: a written note in your own file is enough', why: 'An acceptance nobody signed is nobody’s. The town’s owner signs it.'}]},
  {title: 'The practice’s terms · 2 of 4', ask: 'One client has hours to spare this week; another has run out. Can the second client’s work go on the first client’s hours?',
   resp: [{label: 'No. Going over its own hours needs whoever set that client’s hours to decide it first, in writing', good: true},
          {label: 'Yes: the hours belong to the practice, which can move them between clients', why: 'Each client bought its own hours. Moving one client’s hours to another is borrowing what isn’t yours.'},
          {label: 'Yes, if the first client never finds out about it: its spare hours would only go to waste', why: 'A ledger that hides where the hours went can’t be read by either client. Each client’s hours stay its own.'},
          {label: 'No: its owner’s written approval is enough to go over, whoever set the hours', why: 'Whoever set the hours decides any more. Where a council set them, the owner directs the work within them and can’t approve more.'}]},
  {title: 'The practice’s terms · 3 of 4', ask: 'Who directs your work for a client?',
   resp: [{label: 'The owner the letter names, or whoever it names for her absence', good: true},
          {label: 'Whoever at the client phones first with the most urgent request of their own', why: 'A phone call is a request. The letter names who directs the practice.'},
          {label: 'You do: a fractional CISO sets every client’s priorities and tells its owner', why: 'You advise on priorities. The client’s named owner directs you.'},
          {label: 'The most senior person at the client, though the signed letter names another', why: 'Seniority isn’t the letter. The letter names who directs, and who does in their absence.'}]},
  {title: 'The practice’s terms · 4 of 4', ask: 'A question comes up about one client. Where can its answer come from?',
   resp: [{label: 'Only that client’s own records, in its own store at the practice', good: true},
          {label: 'Any client’s records, provided the answer is right for both', why: 'One client’s records never answer for another. Each answer comes from that client’s own store.'},
          {label: 'Your own memory of similar clients, quicker than the records', why: 'Memory isn’t a record, and another client’s case isn’t this client’s evidence.'},
          {label: 'A shared notes file, kept for every client to save time', why: 'A shared file is a wall with a hole in it. Each client’s records stay in its own store.'}]}];

/* ---------- The engagement letter (Day 106 10:00): rows, each with one sound wording and weak ones ---------- */
// grade: sound, misplaced (the wrong person or body directs or decides), vague (nothing measurable, or a clock its own
// timed party starts), overreaching (the practice takes on the client's accountability, promises an outcome, or lets hours
// or records cross clients). Required rows earn; optional rows earn nothing; any weak row costs (ledger.js, hvLetterGrade).
const HV_LETTER_ROWS = [
  {id: 'D', name: 'Who directs the practice', req: true, topic: 'who directs the practice',
   variants: [
     {label: 'Directs the practice: Rowena Arkwell, administrator, or whom she names in writing to act for her that day', good: true, grade: 'sound', why: 'One named director, and a written rule for her absence.'},
     {label: 'Directs the practice: any councillor, or the administrator, whoever reaches the practice first', grade: 'misplaced', why: 'Seven directors who never agreed is none. The council’s resolution has the administrator direct.'},
     {label: 'Directs the practice: the practice itself, telling Rowena Arkwell its priorities each week', grade: 'misplaced', why: 'The practice advises on priorities. The town directs it.'},
     {label: 'Directs the practice: the town, through whoever it names on the day, the practice told by phone', grade: 'vague', why: 'Named on the day is nobody named in advance. Name the person, and who acts for her.'}]},
  {id: 'B', name: 'The deciding body', req: true, topic: 'which body decides the town’s appetite and the risk above it',
   variants: [
     {label: 'Decides the appetite and any risk above it: the town council. Within it, the administrator', good: true, grade: 'sound', why: 'The council decides its appetite; the administrator decides inside it.'},
     {label: 'Decides the town’s risk appetite: the Compact’s governing body, which covers the county’s shared services', grade: 'misplaced', why: 'Fennerby isn’t a member of the Compact. Its own council decides.'},
     {label: 'Decides the town’s risks: the practice, for the council, which hears about them in the written yearly report', grade: 'overreaching', why: 'The practice decides none of the town’s risks. The council and the administrator do.'},
     {label: 'Decides: Rowena Arkwell alone, on every risk, the council told when it asks', grade: 'misplaced', why: 'Risk above the appetite is the council’s to decide, not the administrator’s alone.'}]},
  {id: 'H', name: 'Hours a week', req: true, topic: 'the hours the town buys each week',
   variants: [
     {label: 'Hours: 8 a week, the council’s cap, any over it by its resolution', good: true, grade: 'sound', why: 'A number, a week, and the rule for going over: the council set the 8, so only the council can approve more.'},
     {label: 'Hours: however many the work needs in a week, invoiced to the council at the end of each month', grade: 'vague', why: 'No number, no limit: the council’s resolution caps it at 8.'},
     {label: 'Hours: 8 a week, and any hours unused are pooled with the practice’s other clients for their own work', grade: 'overreaching', why: 'The town’s hours are the town’s. They don’t pool with another client’s.'},
     {label: 'Hours: 8 a week, going over with the administrator’s written approval first', grade: 'misplaced', why: 'The council’s resolution set the 8, so only the council can approve more. The administrator directs the work within them.'}]},
  {id: 'T1', name: 'Incident response time', req: true, topic: 'how fast the practice responds to a security incident, and from what',
   variants: [
     {label: 'Security incident: a call back within 2 hours of the town’s call to the practice’s incident line, from a caller on its list', good: true, grade: 'sound', why: 'A time, and a trigger the town controls: a call from anyone on its list, not only the administrator.'},
     {label: 'Security incident: a call back within 2 hours of the practice confirming in writing that it is an incident', grade: 'vague', why: 'The practice would start its own clock. A trigger the timed party controls can always start late.'},
     {label: 'Security incident: the practice resolves any incident within 2 hours of it starting, day or night', grade: 'overreaching', why: 'Nobody can promise to resolve an incident in 2 hours. Promise the response, not the outcome.'},
     {label: 'Security incident: the practice responds in its own time, the moment it reasonably can', grade: 'vague', why: 'No time, no trigger: nothing anyone can measure.'}]},
  {id: 'T2', name: 'Other requests', req: true, topic: 'how fast the practice answers other requests, and from what',
   variants: [
     {label: 'Other requests: an answer within 2 working days of the request reaching the practice in writing', good: true, grade: 'sound', why: 'A time, and a trigger on the record: the written request’s arrival.'},
     {label: 'Other requests: answered when the practice next has hours free that week', grade: 'vague', why: 'No time and no trigger. Two working days from the written request.'},
     {label: 'Other requests: from any town employee or councillor, by phone or in writing, answered within 2 working days', grade: 'misplaced', why: 'The letter routes requests through the person who directs the practice, not everyone.'}]},
  {id: 'X', name: 'Out of scope', req: true, topic: 'what the practice does not do',
   variants: [
     {label: 'Not in scope: the town’s IT, legal advice, signing for the town', good: true, grade: 'sound', why: 'What the 8 hours don’t buy, named, so nobody assumes it.'},
     {label: 'Not in scope: nothing at all, the practice covers what the town needs, its IT and its help desk included', grade: 'overreaching', why: 'Eight hours can’t cover the town’s IT, and the town keeps its own decisions.'},
     {label: 'Not in scope: settled case by case by the practice when each request arrives from the town', grade: 'misplaced', why: 'Scope is agreed in the letter the administrator signs, not decided later by the practice.'},
     {label: 'Not in scope: anything the practice thinks unreasonable when asked', grade: 'vague', why: 'Unreasonable to whom? Name what is out.'}]},
  {id: 'C', name: 'Confidentiality', req: true, topic: 'what the practice keeps confidential, and how',
   variants: [
     // Fix pass of slice 2 (M-7): the notice duty, in the letter itself.
     {label: 'Confidentiality: the town’s records reach no other client without its written consent, and if any do, the town is told that day in writing', good: true, grade: 'sound', why: 'A wall, the only way through it (the town’s written consent), and what happens if it ever leaks: the town told that day, in writing.'},
     {label: 'Confidentiality: the practice may use what it learns at the town to help its other clients, the town told afterwards what was shared and with whom', grade: 'overreaching', why: 'The town’s facts are the town’s. Another client’s question is answered from that client’s own records.'},
     {label: 'Confidentiality: the practice will be discreet with what it hears', grade: 'vague', why: 'Discreet isn’t a rule anyone can check. Name the store and the consent.'},
     {label: 'Confidentiality: the practice decides, case by case, what is safe to share with its other clients and their owners', grade: 'misplaced', why: 'What leaves the town is the town’s decision, in writing.'}]},
  {id: 'R', name: 'Reporting', req: false, topic: 'how the practice reports',
   variants: [
     {label: 'Reporting: a short note to the administrator each week', good: true, grade: 'sound', why: 'Regular, written, and through the person who directs the practice.'},
     {label: 'Reporting: straight to the council, in writing, without going through the administrator', grade: 'misplaced', why: 'The administrator directs the practice. Reports to the council go with her.'},
     {label: 'Reporting: informal updates to the town whenever there is news', grade: 'vague', why: 'Whenever is never on a quiet week. Name the rhythm.'}]},
  {id: 'E', name: 'Exit', req: false, topic: 'how the engagement ends',
   variants: [
     {label: 'Exit: 30 days’ notice either way, every practice account disabled and every copy returned on the last day', good: true, grade: 'sound', why: 'Notice, and the accounts and copies closed the day it ends: the lesson Thackmoor left.'},
     {label: 'Exit: the practice keeps its accounts and copies of the town’s records after it leaves, in case', grade: 'overreaching', why: 'An account kept for “in case” is the access Thackmoor left behind.'},
     {label: 'Exit: agreed between the two sides in writing at the time', grade: 'vague', why: 'At the time is too late to agree. Write it now.'}]},
  // Fix pass (m-10): the practice's own access to the town's systems, the Thackmoor lesson turned on the practice. Optional.
  {id: 'A', name: 'The practice’s own access', req: false, topic: 'how the practice reaches the town’s systems',
   variants: [
     {label: 'Access: one account per person at the practice, with MFA, none shared, closed at exit', good: true, grade: 'sound', why: 'One person to each account, protected, never shared, and closed when the work ends: the access the town can see and close.'},
     {label: 'Access: one shared admin login to the town’s systems, kept by the practice for speed in an incident', grade: 'overreaching', why: 'A shared login nobody can trace is the access Thackmoor left behind. One account per person.'},
     {label: 'Access: as the work needs, agreed as it comes', grade: 'vague', why: 'Agreed as it comes is never written down. Say whose accounts they are and how they are protected.'}]}];

/* ---------- The 16 CFR 314.4(a) comparison card [fact], quoted exactly (fetched 2026-12-03; Cornell LII and govinfo agree) ---------- */
// Built for each client from its own words (slice 2 fix pass, m-7: no silent String.replace). Its label makes no claim about
// what applies to the client (M-9): the rule applies to financial institutions as 16 CFR 314.2 defines them, by activity
// (Cornell LII, 16 CFR 314.2(h)(1), fetched 2026-12-04: "engaging in an activity that is financial in nature").
const HV_3144A_LABEL = who => 'A comparison only. 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”). This game makes no claim about what applies to ' + who + '.';
const HV_3144A_CARD = o => '<div class="fm"><p><b>How a US rule for certain financial institutions frames a contracted security lead (comparison only)</b></p>' +
  '<p class="small">' + HV_3144A_LABEL(o.who) + '</p>' +
  '<p>16 CFR 314.4(a): “Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, “Qualified Individual”).”</p>' +
  '<p>“The Qualified Individual may be employed by you, an affiliate, or a service provider.”</p>' +
  '<p>“To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:</p>' +
  '<p>(1) Retain responsibility for compliance with this part;</p>' +
  '<p>(2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and</p>' +
  '<p>(3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part.”</p>' +
  '<p class="small">The shape, for ' + o.a + ' (game): ' + o.the + ' keeps the accountability, names a senior person who directs you, and you run its programme.</p></div>';
const HV_3144A_HTML = HV_3144A_CARD({who: 'Fennerby', a: 'a town', the: 'the town'});

/* ---------- The first-30-days plan (Day 106 15:30): items with their hours (game) ---------- */
// The four full weeks, Days 106 to 133: 32 hours bought. need: the onboarding the letter and the council's Thursday ask for;
// rec: recommended; out: out of the letter's scope (the administrator strikes it at approval).
const HV_PLAN_BUDGET = 32;
const HV_PLAN_ITEMS = [
  {id: 'p1', name: 'The town’s risk-appetite statement, drafted with Rowena for the council', h: 2, need: true},
  {id: 'p2', name: 'The town’s first risk register, an owner and a review date on every line', h: 2, need: true},
  {id: 'p3', name: 'Rowena’s three questions: Thackmoor’s access, the backup claim, who directs in her absence', h: 3, need: true},
  {id: 'p4', name: 'The council’s Thursday session: the papers, then the session', h: 3, need: true},
  {id: 'p5', name: 'A one-page incident plan: contacts, and who may order a server off out of hours', h: 4, rec: true},
  {id: 'p6', name: 'A written note to Rowena each week', h: 2, rec: true},
  {id: 'p7', name: 'Who holds the town’s data: its suppliers, from its own contracts', h: 4, rec: true},
  {id: 'p8', name: 'The town’s IT policy read against what is done', h: 4, rec: true},
  {id: 'p9', name: 'A short session for the town’s staff on payment-detail calls', h: 3, rec: true},
  {id: 'q1', name: 'Patch the town’s servers yourself on Saturdays', h: 6, out: 'running the town’s IT'},
  {id: 'q2', name: 'Run the town’s help desk on Monday mornings', h: 8, out: 'the help desk'},
  {id: 'q3', name: 'Choose and sign for a backup service for the town', h: 3, out: 'signing for the town'}];
