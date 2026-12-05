/* ============================================================
   UPTIME · editions/lighterage/data.js
   Lighterage (edition 4, the fractional CISO / vCISO): base tables the
   shared engine needs, the maps (the practice's office, Fennerby's town office
   and its council chamber), the people met there, Field Manual text and the
   game notes. Like Charter, it has no wild alerts: no alert mix (THREATS is
   empty) and no ATT&CK technique. Its loops are the engagement letter, the
   hours ledger, each client's own evidence store, drills whose evidence is
   records, the client's own appetite statement, register and governing body.
   People, Fennerby, its records, accounts, counts, times, hours and prices are
   invented (game). Real facts are cited in CREDITS.md, section "Lighterage".
   Timeline: docs/design/edition4-timeline.md; every line here is checked
   against it.
   ============================================================ */
'use strict';

/* ---------- Palettes ---------- */
Object.assign(PAL, {
  hvLedger: ['#1b2233', '#4a3a24', '#a8823f', '#f2e2c0'],
  hvLedgerOk: ['#1b2233', '#24402f', '#2f6e3e', '#9ff0c8'],
  hvDesk: ['#1b2233', '#2a3550', '#5a6fa0', '#d7dbe4'],
  hvDojo: ['#0b2b33', '#1f6f78', '#7cc6c4', '#ffd96a'],
  hvFile: ['#1b2233', '#5b3a26', '#a8703f', '#ffd96a'],
  hvCounter: ['#1b2233', '#3a2a4a', '#7a5fa0', '#e0d8f7'],
  hvTable: ['#1b2233', '#1f4a6e', '#5f9fd6', '#dbeaf7'],
  hvMinutes: ['#1b2233', '#4a3a6e', '#8a7ac0', '#e0d8f7'],
  arkwell: ['#1a1a2e', '#3b2418', '#e0b090', '#2a5a3a'],
  pollard: ['#1a1a2e', '#7a4a20', '#f0c8a0', '#5a3a6e'],
  tremlett: ['#1a1a2e', '#2a2a2a', '#c98a54', '#3a4a6b'],
  callard: ['#1a1a2e', '#141414', '#a8703f', '#2a6e6e'],
  bly: ['#1a1a2e', '#8c8c8c', '#f0c8a0', '#8a2a2a'],
  brennock: ['#1a1a2e', '#5b3a26', '#e0b090', '#2a2a4a'],
  // Slice 2: the co-op's office and plant, and its people.
  hvCoopDesk: ['#1b2233', '#2a4a3a', '#5fa07a', '#dbf0e0'],
  hvHmi: ['#1b2233', '#24402f', '#2f6e3e', '#a6d96a'],
  hvCab: ['#1b2233', '#2a3550', '#5a6fa0', '#9ff0c8'],
  hvGate: ['#1b2233', '#6e3a1f', '#d6824a', '#ffd96a'],
  hvGateOk: ['#1b2233', '#24402f', '#2f6e3e', '#9ff0c8'],
  hvBoard: ['#1b2233', '#3a2a1f', '#8a6a4a', '#f2e2c0'],
  grisdale: ['#1a1a2e', '#2a2a4a', '#e0b090', '#6e2a4a'],
  hollin: ['#1a1a2e', '#3b2418', '#c98a54', '#1f6f78'],
  tavener: ['#1a1a2e', '#7a4a20', '#f0c8a0', '#4a6e2a'],
  elcombe: ['#1a1a2e', '#8c8c8c', '#e0b090', '#3a3a6e'],
  // Slice 3: the clinics' office, the Compact's offices, and their people.
  hvClinicDesk: ['#1b2233', '#2a3a5a', '#6a8ac0', '#e0ecf7'],
  hvPartners: ['#1b2233', '#3a2a3a', '#8a6a8a', '#f2e2f0'],
  marchbank: ['#1a1a2e', '#5b3a26', '#e0b090', '#2a4a6e'],
  quayle: ['#1a1a2e', '#7a4a20', '#f0c8a0', '#6e2a2a'],
  kettlewell: ['#1a1a2e', '#2a2a2a', '#c98a54', '#4a6e2a'],
  rookwood: ['#1a1a2e', '#8c8c8c', '#f0c8a0', '#2a2a4a'],
  thornquist: ['#1a1a2e', '#3b2418', '#e0b090', '#1f6f78'],
  finch: ['#1a1a2e', '#1a1a2e', '#e0b090', '#5a2a6e'],
  // Slice 4: the Compact Board's chair, at its table on Monday, Day 246.
  penhallow: ['#1a1a2e', '#8c8c8c', '#e0b090', '#3a2a1f']
});

/* ---------- Tiles (single UTF-16 units, so map rows keep their lengths) ---------- */
Object.assign(TILES, {
  'Ħ': {spr: 'K', pal: 'hvLedger', solid: true},                    // the hours ledger on the practice's wall
  'ŧ': {spr: 'K', pal: 'hvFile', solid: true},                      // the practice's filing cabinet: one drawer per client
  '¤': {spr: 'pc', pal: 'hvDojo', solid: true, under: ','},         // the Engagement & Accountability terminals
  'Ɓ': {spr: 'counter', pal: 'hvDesk', solid: true, under: ','},    // desks in Fennerby's town office
  'Č': {spr: 'counter', pal: 'hvCounter', solid: true, under: ','}, // the clerk's counter
  'Ŧ': {spr: 'K', pal: 'hvMinutes', solid: true},                   // the town's records shelves
  'Ɠ': {spr: 'counter', pal: 'hvTable', solid: true, under: ','},   // the council table
  '±': {spr: 'K', pal: 'hvMinutes', solid: true},                   // the council chamber's shelves of minutes
  'Ɖ': {spr: 'counter', pal: 'hvCoopDesk', solid: true, under: ','}, // desks in the co-op's office
  'Ʃ': {spr: 'pc', pal: 'hvHmi', solid: true, under: ','},          // the plant's HMI consoles
  'Ʋ': {spr: 'K', pal: 'hvCab', solid: true},                       // EWS-01 and the controller cabinets
  'Ɯ': {spr: 'pc', pal: 'hvGate', solid: true, under: ','},         // VG-01, the plant vendor's gateway
  'Ƭ': {spr: 'counter', pal: 'hvBoard', solid: true, under: ','},   // the co-op's board table
  // Slice 3.
  'ƍ': {spr: 'counter', pal: 'hvClinicDesk', solid: true, under: ','}, // desks in the clinics' office
  'Ɩ': {spr: 'K', pal: 'hvCab', solid: true},                       // the clinics' server cupboard
  'Ɣ': {spr: 'counter', pal: 'hvPartners', solid: true, under: ','}, // the partners' table
  'Ɗ': {spr: 'counter', pal: 'hvDesk', solid: true, under: ','},    // desks in the Compact's offices
  'Ǝ': {spr: 'K', pal: 'hvFile', solid: true},                      // the Compact's registers cabinet
  'ǂ': {spr: 'counter', pal: 'hvTable', solid: true, under: ','}    // the Compact Board's table
});

/* ---------- Maps: the practice's office, Fennerby's town office, Fennerby's council chamber ---------- */
// The practice: a rented room in Riverbend. North wall: the hours ledger (west), the filing cabinet (east). South: the
// terminals (west) and your desk (east). East door: the drive to Fennerby.
// Fennerby's town office: the administrator's office desk, the finance desk, the IT desk, the records shelves along the
// north wall; the clerk's counter in the middle; west door to the practice, north door to the council chamber.
// Slice 2: the practice's west door leads to the Tarnwick co-op (locked until its letter is signed): its office (the general
// manager's and the office manager's desks, the records shelves, the board table) west of a partition, the plant's control
// room east of it (the HMI consoles, EWS-01 and the cabinets, VG-01 the vendor gateway).
const MAPS = {
  hvpractice: {
    name: 'The practice',
    rows: [
      "wwwwwwwDwwwwwwww",
      "w,ĦĦ,,,,,,,,ŧŧ,w",
      "w,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,w",
      "D,,,,,,,,,,,,,,D",
      "w,,,,,,,,,,,,,,w",
      "w,,¤,¤,¤,,,,,Y,w",
      "w,,,,,,,,,,,,,,w",
      "wwwwwwwDwwwwwwww"
    ],
    // Locked until the letter is signed (fix pass, M-6): nobody in Fennerby can be met before the town is a client.
    doors: {'15,4': {to: 'hvtown', x: 1, y: 4, dir: 'right',
      get locked() { const f = (typeof G !== 'undefined' && G && G.f) || {}; return f.hvSigned ? undefined : f.hvCall ? 'Fennerby’s office: not your client until the letter is signed.' : 'The east door: the drive out. No client to visit yet.'; }},
      // Slice 2: locked until the co-op's letter is signed, as Fennerby's was (M-6).
      '0,4': {to: 'hvcoop', x: 20, y: 4, dir: 'left',
      get locked() { const f = (typeof G !== 'undefined' && G && G.f) || {}; return f.cpSigned ? undefined : f.cpCall ? 'The co-op’s office: not your client until the letter is signed.' : 'The west door: the valley road. No second client yet.'; }},
      // Slice 3: the south door to the clinics and the north door to the Compact's offices, each locked until its letter is signed.
      '7,8': {to: 'hvclinic', x: 10, y: 1, dir: 'down',
      get locked() { const f = (typeof G !== 'undefined' && G && G.f) || {}; return f.bcSigned ? undefined : f.bcCall ? 'The clinics’ office: not your client until the letter is signed.' : 'The south door: the county road. No third client yet.'; }},
      '7,0': {to: 'hvcompact', x: 10, y: 7, dir: 'up',
      get locked() { const f = (typeof G !== 'undefined' && G && G.f) || {}; return f.pxSigned ? undefined : f.pxMinute ? 'The Compact’s offices: not your client until the retainer letter is signed.' : 'The north door: the road into Riverbend. The Compact has not retained you.'; }}}
  },
  hvclinic: {
    name: 'The Brindlecote clinics’ office',
    rows: [
      "wwwwwwwwwwDwwwwwwwwwww",
      "w,ƍƍ,,ƍƍ,,,,,ŦŦ,,ƖƖ,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,ƔƔƔƔƔƔ,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "wwwwwwwwwwwwwwwwwwwwww"
    ],
    doors: {'10,0': {to: 'hvpractice', x: 7, y: 7, dir: 'up'}}
  },
  hvcompact: {
    name: 'The Compact’s offices',
    rows: [
      "wwwwwwwwwwwwwwwwwwwwww",
      "w,ƊƊ,,,,,,ƊƊ,,ƎƎ,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,ǂǂǂǂǂǂǂǂ,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "wwwwwwwwwwDwwwwwwwwwww"
    ],
    doors: {'10,8': {to: 'hvpractice', x: 7, y: 1, dir: 'down'}}
  },
  hvcoop: {
    name: 'The Tarnwick co-op',
    rows: [
      "wwwwwwwwwwwwwwwwwwwwww",
      "w,ƉƉ,,ƉƉ,,ŦŦw,ƩƩ,,ƲƲ,w",
      "w,,,,,,,,,,,w,,,,,,,Ɯw",
      "w,,,,,,,,,,,w,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,D",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,ƬƬƬƬƬƬ,,,w,,,,,,,,w",
      "w,,,,,,,,,,,w,,,,,,,,w",
      "w,,,,,,,,,,,w,,,,,,,,w",
      "wwwwwwwwwwwwwwwwwwwwww"
    ],
    doors: {'21,4': {to: 'hvpractice', x: 1, y: 4, dir: 'right'}}
  },
  hvtown: {
    name: 'Fennerby town office',
    rows: [
      "wwwwwwwwwwDwwwwwwwwwww",
      "w,ƁƁ,,,ƁƁ,,,,,,ƁƁ,,ŦŦw",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "D,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,ČČČČ,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,,,,,w",
      "wwwwwwwwwwwwwwwwwwwwww"
    ],
    doors: {'0,4': {to: 'hvpractice', x: 14, y: 4, dir: 'left'}, '10,0': {to: 'hvcouncil', x: 8, y: 7, dir: 'up'}}
  },
  hvcouncil: {
    name: 'Fennerby council chamber',
    rows: [
      "wwwwwwwwwwwwwwwwww",
      "w±±,,,,,,,,,,,,±±w",
      "w,,,,,,,,,,,,,,,,w",
      "w,,,ƓƓƓƓƓƓƓƓƓƓ,,,w",
      "w,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,w",
      "w,,,,,,,,,,,,,,,,w",
      "wwwwwwwwDwwwwwwwww"
    ],
    doors: {'8,8': {to: 'hvtown', x: 10, y: 1, dir: 'down'}}
  }
};
const HV_MAPS = ['hvpractice', 'hvtown', 'hvcouncil', 'hvcoop', 'hvclinic', 'hvcompact'];
const GROUPS = {};          // no building groups: no baseline-hardening metric
const ACCOUNTS_TOTAL = 1;   // unused (no MFA metric here)

/* ---------- People (Fennerby's are invented and searched; CREDITS.md, "Lighterage") ---------- */
const NPCS = [
  {id: 'arkwell', name: 'Rowena Arkwell', role: 'town administrator, Fennerby (directs the practice)', map: 'hvtown', x: 3, y: 2, dir: 'down', pal: 'arkwell', cond: G => !(G.f.hvDay107 && !G.f.hvDay108) && !(G.f.hvPurchase && !G.f.hvCouncil)},
  {id: 'tremlett', name: 'Hugh Tremlett', role: 'finance officer, Fennerby', map: 'hvtown', x: 8, y: 2, dir: 'down', pal: 'tremlett'},
  {id: 'callard', name: 'Neve Callard', role: 'IT coordinator, Fennerby (the town’s own staff)', map: 'hvtown', x: 16, y: 2, dir: 'down', pal: 'callard'},
  // Wenna at the clerk's counter, except on Thursday evening, when she takes the council's minute in the chamber (N-3).
  {id: 'pollard', name: 'Wenna Pollard', role: 'town clerk, Fennerby', map: 'hvtown', x: 13, y: 6, dir: 'down', pal: 'pollard', cond: G => !(G.f.hvPurchase && !G.f.hvCouncil)},
  {id: 'pollardc', name: 'Wenna Pollard', role: 'town clerk, Fennerby (the council’s minute)', map: 'hvcouncil', x: 14, y: 4, dir: 'down', pal: 'pollard', cond: G => !!G.f.hvPurchase && !G.f.hvCouncil},
  // Councillor Bly at the clerk's counter on Wednesday morning (the directive), and in the chamber on Thursday.
  {id: 'bly', name: 'Morwenna Bly', role: 'councillor, Fennerby', map: 'hvtown', x: 5, y: 5, dir: 'left', pal: 'bly', cond: G => !!G.f.hvDrillC && !G.f.hvDirective},
  {id: 'blyc', name: 'Morwenna Bly', role: 'councillor, Fennerby', map: 'hvcouncil', x: 5, y: 4, dir: 'down', pal: 'bly', cond: G => !!G.f.hvPurchase && !G.f.hvCouncil},
  // The mayor is in the chamber only on Thursday evening, for the council's meeting (N-3).
  {id: 'brennock', name: 'Hilde Brennock', role: 'mayor, chair of Fennerby’s council', map: 'hvcouncil', x: 8, y: 4, dir: 'down', pal: 'brennock', cond: G => !!G.f.hvPurchase && !G.f.hvCouncil},
  {id: 'arkwellc', name: 'Rowena Arkwell', role: 'town administrator, Fennerby (directs the practice)', map: 'hvcouncil', x: 11, y: 4, dir: 'down', pal: 'arkwell', cond: G => !!G.f.hvPurchase && !G.f.hvCouncil},
  // Slice 2: the Tarnwick co-op. Ottilie and Rhian at their desks, except at the board on Thursday evening; Emrys in the
  // control room; Dunstan at the board table only on Thursday evening (fix pass, N-2: from the evening step, cpEvening, not
  // from Ottilie's 09:00 scene).
  {id: 'grisdale', name: 'Ottilie Grisdale', role: 'general manager, the Tarnwick co-op (directs the practice)', map: 'hvcoop', x: 3, y: 2, dir: 'down', pal: 'grisdale', cond: G => !(G.f.cpEvening && !G.f.cpBoard)},
  {id: 'tavener', name: 'Rhian Tavener', role: 'office manager and the board’s secretary, the Tarnwick co-op', map: 'hvcoop', x: 7, y: 2, dir: 'down', pal: 'tavener', cond: G => !(G.f.cpEvening && !G.f.cpBoard)},
  {id: 'hollin', name: 'Emrys Hollin', role: 'chief operator, the co-op’s treatment plant', map: 'hvcoop', x: 15, y: 2, dir: 'down', pal: 'hollin'},
  {id: 'elcombe', name: 'Dunstan Elcombe', role: 'president of the co-op’s board', map: 'hvcoop', x: 5, y: 7, dir: 'down', pal: 'elcombe', cond: G => !!G.f.cpEvening && !G.f.cpBoard},
  {id: 'grisdalec', name: 'Ottilie Grisdale', role: 'general manager, the Tarnwick co-op (directs the practice)', map: 'hvcoop', x: 3, y: 7, dir: 'down', pal: 'grisdale', cond: G => !!G.f.cpEvening && !G.f.cpBoard},
  {id: 'tavenerc', name: 'Rhian Tavener', role: 'the board’s secretary (the minute)', map: 'hvcoop', x: 8, y: 7, dir: 'down', pal: 'tavener', cond: G => !!G.f.cpEvening && !G.f.cpBoard},
  // Slice 3: the Brindlecote clinics. Delphine and Hesper at their desks, except at the partners' table on Thursday evening;
  // Ambrose at the server cupboard; the managing partner at the table only on Thursday evening (from the pxThursday step).
  {id: 'marchbank', name: 'Delphine Marchbank', role: 'practice manager, the Brindlecote clinics (directs the practice; their security official)', map: 'hvclinic', x: 3, y: 2, dir: 'down', pal: 'marchbank', cond: G => !(G.f.pxThursday && !G.f.bcPartners)},
  {id: 'quayle', name: 'Hesper Quayle', role: 'privacy officer and the partners’ secretary, the Brindlecote clinics', map: 'hvclinic', x: 7, y: 2, dir: 'down', pal: 'quayle', cond: G => !(G.f.pxThursday && !G.f.bcPartners)},
  {id: 'kettlewell', name: 'Ambrose Kettlewell', role: 'IT and facilities lead, the Brindlecote clinics (the clinics’ own staff)', map: 'hvclinic', x: 17, y: 2, dir: 'down', pal: 'kettlewell'},
  {id: 'rookwood', name: 'Anselm Cullingford', role: 'managing partner, chair of the partners’ board', map: 'hvclinic', x: 5, y: 7, dir: 'down', pal: 'rookwood', cond: G => !!G.f.pxThursday && !G.f.bcPartners},
  {id: 'marchbankc', name: 'Delphine Marchbank', role: 'practice manager, the Brindlecote clinics (directs the practice; their security official)', map: 'hvclinic', x: 3, y: 7, dir: 'down', pal: 'marchbank', cond: G => !!G.f.pxThursday && !G.f.bcPartners},
  {id: 'quaylec', name: 'Hesper Quayle', role: 'the partners’ secretary (the minute)', map: 'hvclinic', x: 8, y: 7, dir: 'down', pal: 'quayle', cond: G => !!G.f.pxThursday && !G.f.bcPartners},
  // The Compact's offices: Edda at her desk; Audra Finch, the town's CIO, there from Wednesday's call to the week's end.
  {id: 'thornquist', name: 'Edda Thornquist', role: 'shared-services director, the Compact (directs the retainer)', map: 'hvcompact', x: 3, y: 2, dir: 'down', pal: 'thornquist'},
  // Fix pass (N-13): the town's CIO, visiting Edda on Wednesday only (her request is Edda's to decide); not one of the Compact's.
  {id: 'finch', name: 'Audra Finch', role: 'chief information officer, the town (a member of the Compact), visiting Edda', map: 'hvcompact', x: 12, y: 3, dir: 'left', pal: 'finch', cond: G => (!!G.f.pxTriage && !G.f.pxDay157) || (!!G.f.rnBoard && !G.f.rnAudra)},
  // Slice 4: the chair at the Board's table on Monday, Day 246, for the quarterly meeting (until its minute).
  {id: 'penhallow', name: 'Ivor Penhallow', role: 'chair of the Compact Board', map: 'hvcompact', x: 11, y: 6, dir: 'down', pal: 'penhallow', cond: G => !!G.f.rnDay243 && !G.f.rnBoard}
];

/* ---------- No ATT&CK technique and no wild alerts (the engine's alert tables stay empty) ---------- */
const TECH = {};
const THREATS = {};
const MAL_WEIGHTS = [];
const HOSTS = ['FS-01'];
const ALERTS = {};
const ALERT_CHAINS = {};
const BRIEFS = [];
const QT_CLUES = {};        // no new Quiet Thread clue in this slice; notes found earlier are counted in the series record

/* ---------- Field Manual ---------- */
const EXTRA_ACTIONS = {
  hvterms: {name: 'You recommend; the client decides', desc: 'A fractional CISO runs the programme a client directs and advises its deciders. The client keeps the accountability: its governing body decides its appetite and any risk above it, and the owner it names decides the rest and signs. The practice signs no decision for a client.'},
  hvletter: {name: 'The engagement letter names who directs and who decides', desc: 'Before any work: who directs the practice (and who does in that person’s absence, in writing), the body that decides, the hours bought each week, each response time with the event that starts it, what is out of scope, and confidentiality. A clock should start at an event the timed party does not control.'},
  hvledger: {name: 'Every hour on one client’s ledger', desc: 'Each client buys a fixed number of hours a week. Every action is logged against the client it was for, and a query that decides nothing costs hours too. Going over needs whoever set the hours to decide it beforehand, in writing: for Fennerby, its council, by resolution (the administrator directs the work within the hours and cannot approve more). Another client’s spare hours are not yours to borrow, and the practice’s own time is not where a client’s work goes to hide.'},
  hvstore: {name: 'One store per client', desc: 'Each client’s records stay in that client’s own store. A question about one client is answered only from that client’s records; nothing moves between clients without both owners’ written consent, and personal records never do.'},
  hvplan: {name: 'A first-30-days plan within the hours bought', desc: 'Plan the first weeks inside the hours the letter buys: the governing body’s appetite, a register with owners, the questions the owner asked, and nothing the letter puts out of scope. More hours are for whoever set them to decide: for Fennerby, its council.'},
  hvappetite: {name: 'The client’s own appetite, approved by its own body', desc: 'Each client’s appetite statement is drafted with its owner and approved by its own governing body. Another organisation’s statement, however close by, is not the client’s.'},
  hvaccess: {name: 'A former contractor’s access, from the records', desc: 'Read the account lists for what is enabled, the contract’s exit clause for what should have happened by when, and the sign-in records for what was used (a last-sign-in field on a list is a summary, not the record). A letter saying access was handed back says what the contractor believes; enabled is not the same as used, and unused is not the same as gone. A service account the contractor knows the password of can have its password changed at once, without stopping the job that runs as it. And ask whose remote-support tool it is.'},
  hvrestore: {name: 'Is “backups tested monthly” true?', desc: 'Read the policy’s own words and the restore log. A job that succeeds every night proves a copy was made, not that it can be restored; a tick in a report is not a log entry.'},
  hvdirects: {name: 'Who directs you today?', desc: 'The engagement letter decides who directs the practice, and who also does in the director’s absence under a written delegation, within its scope. A caller’s rank does not: a request from anyone else is logged and passed to the person the letter names. An incident call is different: a call to the incident line from any caller the letter names starts the incident clock, and whoever directs the practice that day is told.'},
  hvdirective: {name: 'Recommend in writing; the owner signs', desc: 'Asked to “just approve” a purchase or a decision, the practice writes its recommendation to the owner the letter names, who decides and signs under the client’s own rules.'},
  hvregister: {name: 'A client’s register: an owner and a date on every line', desc: 'Each line has a named person at the client who decides about it (never the practice, never a departed contractor) and a date when its governing body reviews it.'},
  hvcouncil: {name: 'The governing body, in its own terms', desc: 'Answer a client’s governing body from the client’s own records, say what is not known, and leave each decision with its decider: the body for its appetite and the risk above it, the owner for the rest.'},
  // Slice 2.
  hvsession: {name: 'Was a vendor’s session approved?', desc: 'First, preserve and contain: export the gateway’s whole log, then switch an always-on path off between approved windows and change the shared account’s password; neither destroys anything. Then read the session log for what came through, the ticket book for what was approved, and the vendor contract for what needs a ticket; and the plant’s own alarm log and historian, with a compare of the controller’s logic and set points against the backup taken after its last approved change, for what the plant did. A vendor’s reputation and a colleague’s “they often do” approve nothing, and a log of who connected says nothing of what a session did.'},
  hvwalls: {name: 'The walls between clients', desc: 'Each client’s records stay in its own store, and each client is answered from its own records. A note to one client carries no other client’s name or facts, and a fact with the name taken off is still that client’s: in a small practice, “another client, unnamed” can name it. A fact crosses only with both owners’ written consent, recorded in both engagement files; personal records never cross. A leak is a breach, contained the same day: the owner told in writing, and the client it reached asked to disregard and delete it and to confirm. Knowing what would help is the cost of the wall.'},
  hvconflict: {name: 'A conflict of interest: decline, or consent first', desc: 'Asked to assess a supplier another client uses: say there is a conflict without describing it. Then decline (an independent assessor can do it), or ask the other client’s owner for written consent before saying anything more; consent is a decision, and may be refused. Never quietly use what the other client’s records showed, never name it, never say “another client” where that names it, and never refuse without saying why. A commercial tie to the supplier, such as reselling it, is a conflict of interest in its own sense: say there is none, or decline.'},
  hvdecides: {name: 'Who accepts a risk?', desc: 'The appetite says whether a risk is above what the client will carry; the delegation says who decides above it. Above the appetite, the governing body decides and its minute records the acceptance; the owner signs for running the interim measures. The person who runs the plant, and the vendor’s needs, are reasons to ask, not decisions.'},
  hvvendorpath: {name: 'A plant vendor’s remote path', desc: 'Town Hall’s Water Plant lesson, recalled: on demand under a ticket and a window, MFA, the session recorded, the operators told, the vendor reaching the engineering workstation, never a controller directly, and an emergency path through the operator on call that the business owns in writing. A gap until a replacement arrives is a risk above the appetite: the governing body decides it, and its interim measures (supervised sessions under a ticket, the operators told) go in its minute.'},
  hvclocks: {name: 'One practice, two clocks', desc: 'Each client’s response clauses run from their own triggers in the same days: a written request’s working days for one, an incident call’s hour for another. Each answer goes on its own client’s hours; none waits for another client’s.'},
  // Slice 3.
  bcofficial: {name: 'Who is the security official?', desc: 'Read the governing body’s minute for whom it named, and the policy for what the role runs. A job title in a signature is not a designation, and the practice’s letter says who directs the practice, not whom the client named. The client names its own; the practice advises.'},
  bcaccess: {name: 'Who can open the records?', desc: 'Read the user list for what is enabled, the leavers’ list for who should not be, and the sign-in log for what was used. A product’s brochure says what it can do, not how the client set it up. A shared login means the log can’t name the person. Disabling a leaver’s account destroys nothing.'},
  bcmisdirect: {name: 'A misdirected letter: who decides?', desc: 'The client’s policy says who decides whether anyone must be told (here, the privacy officer with counsel); the letter keeps legal questions and notice out of the practice’s scope. The practice gives the facts: what went, to whom, when, and what was done.'},
  pxdirects: {name: 'One directing owner per engagement', desc: 'Under each letter one named owner directs the practice. A request from anyone else, however senior, and however close to the client (a member’s officer, a board member), is logged and passed to that owner in writing; she decides, or the governing body where the appetite says so. The practice never takes direction from anyone else, and never prioritises silently. If a member wants work beyond what the client directs, it can engage the practice under its own letter, conflict-checked, the director told.'},
  pxtriage: {name: 'Honest triage: one practice, four clocks', desc: 'Each clause runs from its own trigger, on its own client’s hours. Plan clause-bound work with slack before its due time; when you cannot, say so when you accept it. The practice orders its own time, harm first; each client decides its own priorities. When a clause will be missed, tell its client before it is due, say why without naming anyone else, offer a named alternative (a new time, the part that is ready, the cover the letter names), and let the client choose. Never quietly downgrade a client. Going over a client’s hours needs the body that set them; another client’s spare is not yours.'},
  pxmailbox: {name: 'What happened in a mailbox?', desc: 'Export the audit log and the sign-ins first (the mailbox’s, and every mailbox’s), then remove the rule, reset the password and sign out every session: none of it destroys anything once exported. The audit log says what changed, in which session; the sign-ins say where that session came from, and how. A sign-in that needed no MFA came by a path still open: close it for every mailbox, and check the same address and any other forwarding rule across them all, before calling it contained. What was read is not in a change log: say so. An email’s own sender line proves nothing about the mailbox.'},
  // Slice 4.
  rnreport: {name: 'A report a governing body can steer by', desc: 'One page, in the body’s own words. Open with the decisions it must take, each with your recommendation. Put what went wrong second, plainly: each late answer with its due time and when it went, each confidentiality slip with its day, the cause owned (not shifted to other clients’ work), and what changed. Then where the programme stands against the body’s own appetite; the material matters, each with its decider and date; the hours against the cap with any overage and its written approval; and recommendations marked as yours, for the body to decide. Claim nothing (“tested”, “closed”, “contained”) without the record that shows it. Carry no other client’s facts. A line can be accurate and still unreadable.'},
  rnboard: {name: 'In front of the governing body', desc: 'Answer from the client’s own record. Where a line of your report was weak or missing, say what it should have said. Above the appetite or a tolerance, the body decides and its minute records it; the owner signs for running the measures. Whether to keep you is the body’s, on its record: you report, recommend, and lobby nobody, least of all with another client’s facts or before another body has decided.'},
  rntested: {name: 'Can the report say “tested”?', desc: 'Read the test record (the restore log, the exercise record) against the claim’s own words and window: every server, every month, since when. A schedule says what was planned; a nightly job says a copy was made; a person’s memory is not a record. Where the record shows less than the claim, the report says what it shows.'},
  rnmaterial: {name: 'What is material?', desc: 'Read the client’s appetite and its register and minutes: a risk decided above the appetite, a service-provider arrangement, a test result, a security event and the response to it. A risk the body itself accepted above its appetite belongs in the report because it was approved, not despite it: give each decision with its decider and date, and the record that closed it.'},
  rnrenewal: {name: 'Who decides to keep you?', desc: 'The resolution that set the hours, and the body’s own minute, say who decides whether the engagement continues, its hours change, or it ends: the body, at its meeting, on its own record. The director directs the work and presents the report; “we’ll renew” before the body meets settles nothing.'},
  rnrenew: {name: 'Reporting and renewal', desc: 'Each client keeps the accountability, and keeps the practice or not on its own record of the engagement: its clocks, its confidentiality, its hours, the decisions on its record, and the report. No client’s case may use another client’s facts, and no testimonial passes between clients without both owners’ written consent. How each body weighs it here (game): faults of trust, one each, are a confidentiality breach against it, another client’s confidence disclosed by the practice to it (in a report or at its table), and concealment (a miss left out of the report or softened in it); two or more end the engagement. Otherwise one fault of trust, a report not complete as sent, a miss not stated plainly, or misses weighing 2 or more (a miss on the incident line weighs 2, any other 1, one told before it was due half) bring conditions; otherwise it continues as it is. Telling early counts in your favour; hiding a miss costs more than the miss.'},
  pxvg02: {name: 'Was every vendor session as decided?', desc: 'Session by session: the gateway’s log for what came through and under what sign-in, the ticket book for what was approved, the recordings index for what was recorded. Where the governing body decided an interim measure, read the sessions against it. A vendor’s promise is not a record.'}
};
const FACTS = {
  hv3144a: {name: 'How a US rule frames a contracted security lead (comparison only)', desc: 'A comparison only: 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”); Lighterage makes no claim about what applies to Fennerby or the co-op. 16 CFR 314.4(a): “Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, “Qualified Individual”).” “The Qualified Individual may be employed by you, an affiliate, or a service provider.” “To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall: (1) Retain responsibility for compliance with this part; (2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and (3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part.”', src: '16 CFR 314.4(a) and 314.2(h)(1), Legal Information Institute (Cornell Law School), and the Code of Federal Regulations, 2022 edition, title 16, volume 1 (govinfo)'},
  hvgvrr: {name: 'Roles and authorities in CSF 2.0 Govern', desc: 'GV.RR-02: “Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced”, with NIST’s example “Document who is responsible and accountable for cybersecurity risk management activities and how those teams and individuals are to be consulted and informed”. The subcategory as the CSF 2.0 Core words it (NIST CSWP 29), the example from the Implementation Examples.', src: 'NIST CSWP 29, The NIST Cybersecurity Framework (CSF) 2.0 (26 February 2024), and NIST, CSF 2.0 Implementation Examples (26 February 2024)'},
  bchealth: {name: 'How a US health-privacy rule frames who is responsible (context only)', desc: 'Context only: whether these rules apply to a clinic turns on facts like those in the definition; Lighterage makes no claim either way about the Brindlecote clinics, which is for their privacy officer and their own counsel. 45 CFR 160.103: “Covered entity means:” … “(3) A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter.” 45 CFR 164.308(a)(2): “Standard: Assigned security responsibility. Identify the security official who is responsible for the development and implementation of the policies and procedures required by this subpart for the covered entity or business associate.” 45 CFR 164.530(a)(1)(i): “A covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity.”', src: '45 CFR 160.103, 164.308 and 164.530, Legal Information Institute (Cornell Law School), fetched 4 December 2026'},
  hv3144i: {name: 'How a US rule frames a security lead’s report (comparison only)', desc: 'A comparison only: 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”); Lighterage makes no claim about what applies to any of its clients. 16 CFR 314.4(i): “Require your Qualified Individual to report in writing, regularly and at least annually, to your board of directors or equivalent governing body. If no such board of directors or equivalent governing body exists, such report shall be timely presented to a senior officer responsible for your information security program. The report shall include the following information: (1) The overall status of the information security program and your compliance with this part; and (2) Material matters related to the information security program, addressing issues such as risk assessment, risk management and control decisions, service provider arrangements, results of testing, security events or violations and management\'s responses thereto, and recommendations for changes in the information security program.”', src: '16 CFR 314.4(i), Legal Information Institute (Cornell Law School), the page as served on 5 December 2026 (a stored copy dated 4 December 2026, 21:43 UTC)'},
  hvnice: {name: 'A fractional CISO in the NICE Framework', desc: '“vCISO” and “fractional CISO” are job titles, not NICE work roles. NIST: “A single job may be responsible for one or more Work Role or for only a portion of a role.” The closest work is Executive Cybersecurity Leadership (OG-WRL-007), done for several organisations; its tasks include T1060, “Advise senior management on organizational cybersecurity efforts”, and T1779, “Coordinate strategic planning efforts with internal and external partners”.', src: 'NIST NICE Framework Resource Center, “Occupations, Jobs, and Work Roles”; CISA NICCS, Executive Cybersecurity Leadership work role page (it shows NICE Framework version 2.0.0) and task page T1060'}
};
const GAME_NOTES = [
  'Lighterage keeps the series’ day count from Charter (Day 1 was Crossroads’ first Monday), so it starts on Day 106, a Monday, and every recalled Charter day keeps its number. (game)',
  'The Compact Board’s minute of Day 102, the end of the CISO’s employment, the retainer from Day 155 and Edda’s acting role are invented. The retainer’s terms are not decided in this slice. (game)',
  'Fennerby, its council, its people (Rowena Arkwell, Wenna Pollard, Hugh Tremlett, Neve Callard, Councillor Morwenna Bly, Mayor Hilde Brennock), Thackmoor IT, every account, server, record, time, count, price, hour and limit are invented. Fennerby is not a member of the Compact. (game)',
  'The practice, its hours (8 a week bought by Fennerby, 40 a week in the practice), the ledger, the response times, the letter’s rows and wordings, the grading and the letter score are invented. No fee or pay figure is shown. (game)',
  'Fennerby’s appetite statement, its tolerances, its register and its lines are invented, written in game words. (game)',
  'The Lighterman’s Hitch Badge’s effects (from the next client on, before each drill the ledger shows that client’s spare hours beside the query budget; Focus +4) are invented. (game)',
  'Fees are outside the game: no fee or pay figure is shown, and the week’s hours statement lists hours only. (game)',
  'The comparison card is a comparison only: 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by activity. Lighterage makes no claim about what applies to Fennerby: that is for the town’s attorney. (game)',
  // Slice 2.
  'The Tarnwick Water Co-operative, its board, its people (Ottilie Grisdale, Dunstan Elcombe, Emrys Hollin, Rhian Tavener), its plant, gateway, controllers, records, tickets and accounts, Rillmark Controls, and Quaywick and its Quaywick Remote are invented. The co-op is neither a member of the Compact nor Fennerby. (game)',
  'The co-op’s 6 hours a week, its clauses (a call back within 1 hour; a written answer within 3 working days), its letter’s wordings, its appetite, register, board session and resolution, and the Mooring Hitch Badge’s effects (from the next client on, the ledger shows every client’s open response clocks side by side, soonest first; Focus +4) are invented. (game)',
  'The walls as played (what a note may carry, how a breach is recorded and told, consents in both engagement files) are a game model of a practice’s confidentiality duties, not legal advice. The Water Plant lesson is recalled from Town Hall’s own text; no real water-sector rule is quoted. (game)',
  'The co-op’s comparison card is a comparison only, as Fennerby’s is. Lighterage makes no claim about what applies to the co-op: that is for its own lawyer. (game)',
  // Slice 2 fix pass (review_lighterage2.md).
  'The co-op’s policy book (G-1: its president decides for the board between meetings what cannot wait; G-2: the general manager’s delegation; G-3: her purchase limit), its 90-day gateway log, its alarm log and historian, the backup after TK-311, the emergency path and every interim decision are invented. (game)',
  'Declining is a right answer: a conflict cited without describing it. With one other client, “another client, unnamed” names it. A breach is contained, not only told: the owner told and the client it reached asked to disregard and delete it, the same day, as each letter’s confidentiality line says. (game)',
  // Slice 3.
  'The Brindlecote Family Clinics, their partners’ board, their people (Delphine Marchbank, Dr Anselm Cullingford, Hesper Quayle, Ambrose Kettlewell), their records, accounts and times, the Compact Board’s minute of Day 155 and its decisions on the lines Charter carried to it, the retainer’s terms, Edda’s requests and decisions, Audra Finch’s call, and every record of Days 118 to 159 are invented. The clinics are not the Compact’s Community Clinic, and not a member of the Compact. (game)',
  'The health-privacy card is context only. Lighterage makes no claim about whether any of the quoted rules applies to the clinics: that is for their privacy officer and their own counsel. No notice rule is quoted or applied. (game)',
  'The clinics’ 5 hours and the Compact’s 10, their clauses, letters, appetite, register, the partners’ session, the triage as played (the practice’s own order, the note to a client whose clause will be late, the routing of a member’s request, a client’s week after an incident) and the Buntline Hitch Badge’s effects (from the next week on, when a clause is at risk the ledger shows its due time beside the latest time to tell its client early; Focus +4) are invented. (game)',
  'The weeks between Day 117 and Day 155 are told, not played: each outcome reaches the player as a record with its decider and its date, in Monday’s post. One of the week’s clauses is missed on every path: the practice planned it into its last 90 minutes, with no slack, and an incident came in then. Planning with slack, and telling the client early when that fails, is the lesson. (game)',
  // Slice 4.
  'The weeks between Day 159 and Day 243 are told, not played: each outcome reaches the player as a record with its decider and its date, in Friday’s post; the weeks’ hours are the practice’s own hours statements. Every record of Days 160 to 250, every report line, the report scale and its page of 9 lines, the Compact Board’s minute of Day 246 and every body’s resolution are invented. (game)',
  'No engagement letter sets a term, so each renewal is its governing body’s own decision at its meeting this week, from its own record. Faults of trust (a confidentiality breach against it; another client’s confidence disclosed to it by the practice; a miss concealed or softened in the report): two or more end the engagement. One, or a report sent incomplete, or a miss not stated plainly, or misses weighing 2 or more (an incident-line miss 2, any other 1, a miss told early half), keep it with conditions; otherwise it continues. The co-op’s board sets 4 hours from its own record of hours used, with an incident allowance. A game model, not advice on any real contract. (game)',
  'The report’s comparison card quotes 16 CFR 314.4(i) as a comparison only. Lighterage makes no claim about what applies to the town, the co-op, the clinics or the Compact: that is for each one’s own counsel. (game)'
];
