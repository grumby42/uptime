// Word tells: no tracked word or phrase may predict whether an option is right or wrong.
// A player who learns "options that say close are wrong" (or "options that say verify are right") can beat a list
// without reading it. This test scans every graded list in the sources (static, no browser):
//   - option arrays whose items carry good / meta.good flags (alert responses, verdicts, drill verdicts, reasons and
//     alternatives, boss stages, story choices),
//   - Dojo puzzles ({opts, good: index}), the tiering mini-game ({fix, bad[]}), the assessment owner question
//     ({owner[], ownerGood}) and the tabletop cards ({name, csf, text, good?}).
// Non-graded menus (End shift, Keep exploring, Yes/No ...) are left out, as in work/lentell.js.
// Each list also gets a list type (drill verdicts, drill reasons, alert verdicts/responses, board rounds, boss stages,
// story choices, other), because a tell can hide in one list type while the district totals look balanced.
// For each district and overall, and for each tracked word, it counts the options containing the word among the
// correct options (g of G) and among the wrong ones (b of B). Because there are about twice as many wrong options as
// right ones, raw counts are compared as rates: lean = (b/B) / (g/G + b/B), 0.5 = no tell, 1 = only ever wrong,
// 0 = only ever right. A word that appears in at least MIN_N options of a district (or of the whole game) and leans
// 70% or more either way fails the test, and so does one that does so inside one list type (all districts together).
// Anything outside 35–65% at n >= MIN_N is printed as a warning (not a failure), so the next edit sees a thin margin. Words are matched on the text the player sees, in any sense ("close the
// case" and "close the port" are both "close"), because that is what a player can learn to spot.
// Besides single words it tracks synonym groups (a tell that moves from "preserve" to "keep the logs" is still a tell)
// and the opening of a label (a dismissal verdict at the start: "Ignore", "Let it go", "Skip it", "Benign:" ...).
// Usage: node tests/tells.js            (test; exit 1 on failure; warnings printed)
//        node tests/tells.js --report   (full tables by district and by list type, every word; no failure)
//        node tests/tells.js --hits=close [--d=basement] [--t=drill-verdicts]   (list the options carrying a word)
//        UPTIME_ROOT=/path/to/tree node tests/tells.js     (scan another checkout)
// Crossroads (editions/crossroads) is scanned as its own population (districts cr-prologue, cr-library, cr-school, cr-clinic, cr-dispatch, cr-airport and cr-finale), so the
// Town Hall tables above are unchanged by it. The same 70% rule applies to it, any warning inside 35-65% fails it
// (Crossroads starts clean), and it is held to the band on its own word groups (CROSSROADS_BAND: rota/rest/fatigue,
// retainer/firm, custody/hash, confirmed/likely/unknown, counsel words, hurry words; and, since the slice-1 review, the
// "… decides" words, the absolutes and the "so/because" clause, from n >= 3; since slice 2 (the School District), the
// vendor/contract, notify/notice and student/parent words too; since slice 3 (the Community Clinic), the patient/care,
// privacy-officer, downtime/paper and HHS/OCR words, and the slice-2 groups are held in the Clinic as well; since the
// slice-3 review, the "now/today" and "safe" words in the Clinic, and the lone-feature check below in every district; since slice 4
// (Fire & EMS Dispatch), the floor/supervisor, cards/paper, measured-time and chief words, held in Dispatch and across
// Crossroads, with the slice-2 groups and the now/safe words held in Dispatch too; since slice 5 (the Regional Airport), the
// tenant/lease, duty-manager and mail/header words, held in the Airport and across Crossroads, with the slice-2 groups, the
// now/safe words and the floor/measure words held in the Airport too; since the slice-5 review, every enforced word and group,
// and every lone-feature word, is matched on its inflections in Crossroads: see stemRe() and stem() below; since slice 6 (the
// finale, district cr-finale), every Crossroads group is held in the finale too, and its deciders' names are counted).
// Charter (editions/charter, edition 3) is scanned as a third population (districts ch-prologue and ch-budget), after the
// Town Hall and Crossroads tables, which are unchanged by it. It is held to Crossroads' rules from its first build: the
// stem-matched words at 70% and their 35-65% warning band, every Crossroads group and Charter's own groups (appetite,
// budget/cost, accept/sign, the Board, owner, "you", records) in the band from n >= 3, punctuation, names (every named
// character, and Edda, Marit, Ivor, Celia, Joanna, Beatriz and Noor one by one) and lone features. Since slice 2 (District
// 2, Suppliers: the files suppliers-*.js, district ch-suppliers) the same rules hold there too, with a tier/criticality
// group (G:tier), Ilka (procurement) by name, and the supplier names together (N:suppliers). Since slice 3 (District 3,
// Policy: policy-*.js, district ch-policy) the same rules hold there, with exception/expiry (G:exception) and policy/standard
// (G:policy) groups held in Policy and across Charter, and the Library's Director by name (N:Strand).
// Since slice 4 (District 4, the Board report: report-*.js, district ch-report) the same rules hold there, and the
// report's rows (CH_REP_ROWS: each row's wordings, the lines the scorecard grades) are checked to be in the scan.
const fs = require('fs');
const path = require('path');
let acorn = null;
for (const m of ['acorn', '/opt/node-tools/node_modules/acorn']) { try { acorn = require(m); break; } catch (e) {} }
if (!acorn) { console.error('acorn not found (npm i acorn, or /opt/node-tools/node_modules/acorn)'); process.exit(2); }
const root = process.env.UPTIME_ROOT || path.resolve(__dirname, '..');
const THRESH = 0.70, WARN = 0.65, MIN_N = 5;

// Tracked words. "close" is the surface word a player sees, in any sense (close a ticket, close a port).
// The first group is the "this option is wrong" family; the second the "this option is right" family.
const WORDS = [
  ['close', /\bclos(e|ed|es|ing)\b/i],
  ['dismiss', /\bdismiss(ed|es|ing)?\b/i],
  ['ignore', /\bignor(e|ed|es|ing)\b/i],
  ['benign/harmless', /\b(benign|harmless)\b/i],
  ['false positive', /\bfalse[- ]positive/i],
  ['suppress/mute', /\b(suppress(ed|es|ing)?|mut(e|ed|es|ing))\b/i],
  ['wait', /\bwait(ed|s|ing)?\b/i],
  ['leave', /\bleav(e|es|ing)\b/i],
  ['no action/nothing', /\b(no (further )?action|nothing (to do|more to do))\b/i],
  ['check', /\bcheck(ed|s|ing)?\b/i],
  ['verify', /\bverif(y|ied|ies|ying)\b/i],
  ['confirm', /\bconfirm(ed|s|ing)?\b/i],
  ['evidence', /\bevidence\b/i],
  ['scope', /\bscop(e|ed|es|ing)\b/i],
  ['preserve', /\bpreserv(e|ed|es|ing)\b/i],
  ['hunt', /\bhunt(ed|s|ing)?\b/i],
  ['review', /\breview(ed|s|ing)?\b/i],
  // Older strong tells, enforced since the second word-tell pass.
  ['tonight', /\btonight\b/i],
  ['isolate', /\bisolat(e|ed|es|ing)\b/i],
  ['revoke', /\brevok(e|ed|es|ing)\b/i],
  ['reset', /\breset(s|ting)?\b/i],
  ['already', /\balready\b/i],
  ['just', /\bjust\b/i],
  // Synonym groups.
  ['G:preserve', /(\bpreserv(e|ed|es|ing)\b|\bsecur(e|ed|es|ing)\b|(?<!(golden|clean|known-good|good|signed|same) )\bimag(e|ed|es|ing)\b|\bevidence\b|\b(keep|keeps|kept|keeping|save|saves|saved|saving|copy|copies|copied|copying|hold|holds|retain|retains)\b[^.;:]{0,40}\blogs?\b)/i],
  ['G:find', /\b(find|finds|finding|search(ed|es|ing)?|trac(e|ed|es|ing)|hunt(ed|s|ing)?)\b/i],
  ['G:dismiss-open', /^(Ignore|Leave|Let (it|them|the)\b|Keep (it|them)(:| as it)|Skip it|No change|No need|Not ours|Accept the|Benign|Expected activity|Harmless|Noise|Dismiss|Close(:| it\b)|File it as|False positive|Legitimate|Genuine|Not an attack|Not malicious)/i],
  // Phrases that end the response (enforced since the second pass: a phrase that is never right is a tell too).
  ['G:end-early', /\b(stop there|and stop:|stand down|move on|carry on|call it (done|contained|handled|closed)|treat it as handled|mark(ed)? (it |the alert |the case )?resolved)\b|(^|[,;:.]\s*|\b(so|then|and)\s+)clos(e|ed|es|ing)\b(?!\s+(the (port|ports|rule|account|accounts|session|sessions|gap|door|hole|share)\b|ports?\b|a\b|an\b|its\b|card\b|that\b|this\b|off\b|down\b|in\b|to\b|enough\b))/i],
];
// Extra words measured in --report only (not enforced): candidates for future tracking.
const EXTRA = [
  // OT words (Water Plant review, 1 Nov 2026): reported, not enforced game-wide. The Water Plant itself is held to the
  // warning band on these four groups (WATER_BAND below). G:urgent leaned 72-73% to wrong in Records Hall and the Server
  // Room; rebalanced in maintenance slice 1 and since then held to the band across Town Hall (TH_URGENT below).
  ['G:shutdown', /\b(shut|shuts|shutting|power(ed|s|ing)? (it |them |the [^ ]+ )?(off|down)|power-cycl\w*|unplug\w*|disconnect\w*|turn(ed)? off)\b/i],
  ['operator', /\boperators?\b/i],
  ['compare', /\bcompar(e|ed|es|ing)\b/i],
  ['G:urgent', /\b(now|at once|straight away|immediately|this (afternoon|evening))\b/i],
  ['delete', /\bdelet(e|ed|es|ing)\b/i], ['block', /\bblock(ed|s|ing)?\b/i], ['restart/rerun', /\b(restart|rerun|re-run)/i],
  ['only', /\bonly\b/i], ['every', /\bevery(thing|one)?\b/i], ['now', /\bnow\b/i],
  // Leadership words (Council Chambers, 1 Nov 2026): reported game-wide, and held to the 35-65% band inside Council
  // Chambers (COUNCIL_BAND below), where right answers could otherwise be the ones that sound like good governance.
  ['brief', /\bbrief(s|ed|ing|ings)?\b/i], ['council', /\bcouncil(s|lor|lors)?\b/i], ['stakeholder', /\bstakeholders?\b/i],
  ['transparent', /\b(transparen(t|cy)|open with|open about|being open)\b/i], ['accountable', /\baccountab(le|ility)\b/i],
  ['risk', /\brisks?\b/i], ['owner', /\bown(s|ed|er|ers|ership|ing)?\b/i], ['budget', /\bbudget(s|ed)?\b|\$\d/i],
  ['counsel', /\b(Noor|counsel|legal|attorney|lawyers?)\b/i],
  // The broad investigate family (every enforced investigative word above, plus their synonyms). Reported, not
  // enforced: right answers to an open question naturally include an investigative step; each word in it is enforced.
  // Synonym families for the containment and credential words enforced above, so a move to synonyms stays visible.
  ['G:contain', /\b(isolat(e|ed|es|ing)|contain(ed|s|ing)?|quarantin(e|ed|es|ing)|cut (it|them|the [^ ]+|[A-Z][^ ]*) off|off the network|take [^,;:]{1,30} offline)\b/i],
  ['G:credential', /\b(reset(s|ting)?|revok(e|ed|es|ing)|end (its|their|her|his|all its) sessions|sign(ed)? (it|them|her|him|[a-z.-]+) out|chang(e|ed|ing) (the|her|his|its) password|rotat(e|ed|es|ing))\b/i],
  ['G:investigate', /\b(check(ed|s|ing)?|verif(y|ied|ies|ying)|confirm(ed|s|ing)?|scop(e|ed|es|ing)|hunt(ed|s|ing)?|find|finds|search(ed|es|ing)?|trac(e|ed|es|ing)|review(ed|s|ing)?|audit(ed|s|ing)?|work out|go through|make sure|investigat(e|ed|es|ing))\b/i],
  // Crossroads word groups (7 Nov 2026): reported game-wide, held to the 35-65% band inside Crossroads (CROSSROADS_BAND).
  ['G:rota', /\b(rota|rest(ed|ing)?|fatigue[ds]?|tired|in a row|nights? running|on call)\b/i],
  ['G:retainer', /\b(retainer|firm|firm’s|Tallowmere)\b/i],
  ['G:custody', /\b(custody|hash(es|ed|ing)?|SHA-256|seal(ed|s)?)\b/i],
  ['G:certainty', /\b(confirmed|likely|unknown|certain(ty)?|sure)\b/i],
];

// Crossroads-only groups (review of slice 1, 7 Nov 2026, B5): "… decides" was a right-answer word, the absolutes and the
// causal "so/because" clause wrong-answer words. Kept out of EXTRA so the Town Hall tables (and --report) are unchanged;
// measured and enforced inside Crossroads only.
const CR_EXTRA = [
  ['G:decide', /\bdecid(e|es|ed|ing)\b|\bher call\b|\bhis call\b/i],
  ['G:absolute', /\b(every|everything|all|never|always|nothing|whatever|at all)\b/i],
  ['G:because', /\b(because|so|since)\b/i],
  // Slice 2 (the School District, 9 Nov 2026): third-party, notification and student-data words.
  ['G:vendor', /\b(vendors?|vendor’s|contracts?|contract’s|Lumenlark|Lumenlark’s|clause|suppliers?|terms)\b/i],
  ['G:notify', /\b(notif(y|ies|ied|ying|ication|ications)|notices?|tell(s|ing)? families|told)\b/i],
  ['G:student', /\b(students?|students’|student’s|parents?|famil(y|ies)|children|children’s|pupils?)\b/i],
  // Slice 3 (the Community Clinic, 9 Nov 2026): patient/care, the privacy officer, downtime/paper, HHS/OCR words.
  ['G:patient', /\b(patients?|patients’|patient’s|care|clinicians?)\b/i],
  ['G:privacy', /\b(privacy officer|privacy officer’s|Weller|Weller’s)\b/i],
  ['G:downtime', /\b(downtime|paper|forms?|cart|cart’s)\b/i],
  ['G:hhs', /\b(HHS|HHS’s|OCR|HIPAA)\b/],
  // Slice-3 review (S1): "now/today/tonight/at once" and "safe" marked wrong answers in the Clinic.
  ['G:now', /\b(now|today|tonight|at once)\b/i],
  ['G:safe', /\bsafe(ly|r|st)?\b/i],
  // Slice 4 (Fire & EMS Dispatch, 9 Nov 2026): the floor and its supervisor, the cards, measured times, the chief.
  ['G:floor', /\b(floor|floor’s|supervisor|supervisor’s|Imogen|Imogen’s)\b/i],
  ['G:cards', /\b(cards?|paper|manual)\b/i],
  ['G:measure', /\b(measured|median|seconds|answer-to-dispatch|\d+ s)\b/i],
  ['G:chief', /\b(chief|chief’s|Sayre)\b/i],
  // Slice 5 (the Regional Airport, 9 Nov 2026): tenants and leases, the manager on duty, mail and headers.
  ['G:tenant', /\b(tenants?|tenants’|tenant’s|lease|leases|lease’s)\b/i],
  ['G:duty', /\b(duty manager|on duty|on shift|Callum|Callum’s|Joanna|Joanna’s)\b/i],
  ['G:mail', /\b(e?mails?|email’s|headers?|trace|domain)\b/i],
];

// Charter-only groups (edition 3, slice 1, 14 Nov 2026): the CISO's words. Measured and enforced inside Charter only, so
// the Town Hall and Crossroads tables (and --report) are unchanged.
const CH_EXTRA = [
  ['G:appetite', /\b(appetite|appetite’s|tolerances?)\b/i],
  ['G:budget', /\b(budget|budget’s|fund|funds|funded|funding|cost|costs|costing|spend|spends|spent|money|price|cheaper|saves?|saving)\b|\$\d/i],
  ['G:accept', /\b(accept|accepts|accepted|acceptance|acceptances|sign|signs|signed|signing|signature)\b/i],
  ['G:board', /\b(Board|Board’s|chair|Ivor|Penhallow)\b/],
  ['G:owner', /\b(owner|owners|owner’s|owns|own)\b/i],
  ['G:you', /\b(you|your|yours|CISO|CISO’s)\b/i],
  ['G:record', /\b(records?|log|logs|logged|register|register’s)\b/i],
  // Slice 2 (Suppliers, 14 Nov 2026): tiers and criticality.
  ['G:tier', /\b(tier|tiers|tiered|tiering|critical|criticality)\b/i],
  // Slice 3 (Policy, 14 Nov 2026): exceptions and their dates, and the policy's documents.
  ['G:exception', /\b(exception|exceptions|exception’s|excepted|expiry|expires|expired|renew|renews|renewed|renewal|permanent|permanently)\b/i],
  ['G:policy', /\b(policy|policy’s|policies|standard|standards|standard’s|STD-\d|POL-1|rule|rules|rule’s)\b/i],
  // Slice 4 fix pass (review M-3): a causal or comparative "as" clause marked the weak report wordings. Held to the band in
  // the Board report only (CH_REP_ONLY below), where it was found; reported in every Charter district.
  ['G:as', /\bas\b/i],
];
// Lighterage-only groups (edition 4, slice 1, 3 Dec 2026): the practice's words. Measured and enforced inside Lighterage
// only, so the Town Hall, Crossroads and Charter tables (and --report) are unchanged.
const HV_EXTRA = [
  ['G:hours', /\b(hours?|week|weeks|weekly|ledger|bill|billed|invoice|invoiced)\b/i],
  ['G:client', /\b(client|clients|client’s)\b/i],
  ['G:letter', /\b(letter|letter’s|scope)\b/i],
  ['G:practice', /\b(practice|practice’s)\b/i],
  ['G:writing', /\b(writing|written)\b/i],
  ['G:town', /\b(town|town’s|Fennerby|Fennerby’s)\b/i],
  // Slice 2 (4 Dec 2026): the co-op's words and the walls' word.
  ['G:coop', /\b(co-op|co-op’s|Tarnwick|plant|plant’s|board|board’s)\b/i],
  ['G:consent', /\b(consent|consents|consented|both owners)\b/i],
  // LESSONS 14: a Yes/No opener must not mark the right or the wrong answer.
  ['G:open-yesno', /^(Yes|No)\b/],
  // Slice 2 fix pass (review_lighterage2 M-10): the words the slice is about, which leaned in the co-op's lists while only
  // reported: held to the band in Lighterage.
  ['G:ticket', /\b(ticket|tickets|ticketed|ticket’s)\b/i],
  ['G:both', /\bboth\b/i],
  ['G:only', /\bonly\b/i],
  ['G:operator', /\b(operator|operators|operator’s)\b/i],
  // Slice 3 (4 Dec 2026): the clinics' words and the Compact's (the any-word lean check below reads the rest: direct, tell, early).
  ['G:clinic', /\b(clinic|clinics|clinics’|partner|partners|partners’|patient|patients|patient’s)\b/i],
  ['G:compact', /\b(Compact|Compact’s|member|members|member’s|retainer|retainer’s)\b/i],
  // Slice 3 fix pass (review_lighterage3 M-5): the words that made a wrong option condemn itself, held to the band.
  ['G:unsaid', /\bunsaid\b/i],
  ['G:need-not', /\bneed not\b/i],
  ['G:whatever', /\bwhatever\b/i],
];

// ---- Stems and inflections (review of Crossroads slice 5, 9 Nov 2026, S11) ----
// The "agree" template slipped through because "agree", "agrees" and "agreed" were counted as three words. So for
// Crossroads every enforced word and group is matched on its inflections too: stemRe() rewrites a pattern so that each
// literal word of three letters or more that ends an alternative (before \b, "|", ")" or the end) also matches its -s,
// -es, -ed and -ing forms (agree|agrees|agreed|agreeing; lease|leases|leased|leasing; notify|notifies|notified;
// cut|cuts|cutting), and "Xs?" becomes X with the same endings. Character classes, escapes and quantifiers are left
// alone, and words that already carry their own endings ("check(ed|s|ing)?") are unchanged. Possessives were already
// matched (’ is not a word character). The lone-feature check reads each word through stem(), so "agree", "agrees",
// "agreed" and "agreeing" are one feature. Town Hall keeps its own tables byte-identical: its stem-matched figures are
// printed in --report only, after everything else.
const VOW = 'aeiou';
function inflect(w) {
  if (w.length < 3) return w;
  const lo = w.toLowerCase(), last = lo[lo.length - 1], prev = lo[lo.length - 2];
  if (lo.endsWith('ee')) return w + '(?:s|d|ing)?';
  if (last === 'e') return w.slice(0, -1) + '(?:' + w.slice(-1) + '(?:s|d)?|ing)';
  if (last === 'y' && !VOW.includes(prev)) return w.slice(0, -1) + '(?:' + w.slice(-1) + '|ies|ied|ying)';
  const dbl = !VOW.includes(last) && !'wxy'.includes(last) && VOW.includes(prev) && !VOW.includes(lo[lo.length - 3] || 'a') ? '|' + w.slice(-1) + '(?:ed|ing)' : '';
  return w + '(?:s|es|ed|ing' + dbl + ')?';
}
function stemRe(re) {
  const src = re.source, groups = []; let out = '', i = 0;
  const boundary = j => j >= src.length || src[j] === '|' || src[j] === ')' || (src[j] === '\\' && src[j + 1] === 'b');
  while (i < src.length) {
    const c = src[i];
    if (c === '\\') { out += src.slice(i, i + 2); i += 2; continue; }
    if (c === '[') { let j = i + 1; if (src[j] === '^') j++; if (src[j] === ']') j++; while (j < src.length && src[j] !== ']') { if (src[j] === '\\') j++; j++; } out += src.slice(i, j + 1); i = j + 1; continue; }
    if (c === '{') { const j = src.indexOf('}', i); out += src.slice(i, j + 1); i = j + 1; continue; }
    // A group opened straight after a letter holds a word's own endings ("check(ed|s|ing)"): left as written.
    if (c === '(') groups.push(i > 0 && /[A-Za-z]/.test(src[i - 1]) && src[i - 2] !== '\\');
    if (c === ')') groups.pop();
    if (/[A-Za-z]/.test(c)) {
      let j = i; while (j < src.length && /[A-Za-z]/.test(src[j])) j++;
      const w = src.slice(i, j);
      if (groups.includes(true)) { out += w; i = j; continue; }
      if (src[j] === '?' && w.length >= 4 && w.endsWith('s') && boundary(j + 1)) { out += inflect(w.slice(0, -1)); i = j + 1; continue; }
      out += boundary(j) && (i === 0 || src[i - 1] !== '\\') ? inflect(w) : w; i = j; continue;
    }
    out += c; i++;
  }
  return new RegExp(out, re.flags);
}
// A light stemmer for the lone-feature words: the possessive, then -ies/-ied, -ing, -ed, -s, a doubled final consonant
// and a final e, so each inflection of a word gives the same feature.
function stem(w) {
  let s = w.replace(/’s$/, '');
  if (s.length > 4 && /(ies|ied)$/.test(s)) s = s.slice(0, -3) + 'y';
  else if (s.length > 5 && s.endsWith('ing')) s = s.slice(0, -3);
  else if (s.length > 5 && s.endsWith('eed')) s = s.slice(0, -1);
  else if (s.length > 4 && s.endsWith('ed') && !s.endsWith('eed')) s = s.slice(0, -2);
  else if (s.length > 3 && s.endsWith('s') && !/(ss|us|is)$/.test(s)) s = s.slice(0, -1);
  if (s.length > 3 && /([^aeiouslz])\1$/.test(s)) s = s.slice(0, -1);
  if (s.length > 3 && s.endsWith('e')) s = s.slice(0, -1);
  return s;
}
const stemmed = L => L.map(([n, re]) => [n, stemRe(re)]);

const files = fs.readdirSync(root + '/editions/town-hall').filter(f => f.endsWith('.js')).map(f => 'editions/town-hall/' + f)
  .concat(fs.readdirSync(root + '/engine').filter(f => f.endsWith('.js')).map(f => 'engine/' + f));
const crFiles = fs.existsSync(root + '/editions/crossroads') ? fs.readdirSync(root + '/editions/crossroads').filter(f => f.endsWith('.js')).map(f => 'editions/crossroads/' + f) : [];
const chFiles = fs.existsSync(root + '/editions/charter') ? fs.readdirSync(root + '/editions/charter').filter(f => f.endsWith('.js')).map(f => 'editions/charter/' + f) : [];
const hvFiles = fs.existsSync(root + '/editions/lighterage') ? fs.readdirSync(root + '/editions/lighterage').filter(f => f.endsWith('.js')).map(f => 'editions/lighterage/' + f) : [];
const DISTRICTS = ['frontdesk', 'mailroom', 'clerks', 'market', 'records', 'basement', 'server', 'water', 'council'];
const district = f => { const b = path.basename(f); if (f.startsWith('editions/lighterage/')) return /^town-/.test(b) ? 'hv-town' : /^coop-/.test(b) ? 'hv-coop' : /^clinic-/.test(b) ? 'hv-clinic' : /^compact-/.test(b) ? 'hv-compact' : /^renew-/.test(b) ? 'hv-renew' : 'hv-prologue'; if (f.startsWith('editions/charter/')) return /^budget-/.test(b) ? 'ch-budget' : /^suppliers-/.test(b) ? 'ch-suppliers' : /^policy-/.test(b) ? 'ch-policy' : /^report-/.test(b) ? 'ch-report' : /^finale-/.test(b) ? 'ch-finale' : 'ch-prologue'; if (f.startsWith('editions/crossroads/')) return /^library-/.test(b) ? 'cr-library' : /^school-/.test(b) ? 'cr-school' : /^clinic-/.test(b) ? 'cr-clinic' : /^dispatch-/.test(b) ? 'cr-dispatch' : /^airport-/.test(b) ? 'cr-airport' : /^finale-/.test(b) ? 'cr-finale' : 'cr-prologue'; if (/^(data|story|quiet)\.js$/.test(b) || f.startsWith('engine')) return 'frontdesk'; return b.split('-')[0]; };
function strOf(n) {
  if (!n) return null;
  if (n.type === 'Literal' && typeof n.value === 'string') return n.value;
  if (n.type === 'TemplateLiteral') return n.quasis.map(q => q.value.cooked).join(' ');
  if (n.type === 'BinaryExpression' && n.operator === '+') { const a = strOf(n.left), b = strOf(n.right); return (a === null ? ' ' : a) + (b === null ? ' ' : b); }
  if (n.type === 'ConditionalExpression') { const a = strOf(n.consequent), b = strOf(n.alternate); return a !== null ? a : b; }
  return null;
}
const prop = (o, k) => o.properties && o.properties.find(p => p.key && (p.key.name === k || p.key.value === k));
function goodOf(o) {
  // `ok` too (Charter's intake write-ups used it before the slice-3 review; no Town Hall or Crossroads list has it).
  const g = prop(o, 'good') || prop(o, 'correct') || prop(o, 'ok');
  if (g) return g.value.type === 'Literal' ? g.value.value === true : undefined;
  const m = prop(o, 'meta');
  if (m && m.value.type === 'ObjectExpression') { const mg = prop(m.value, 'good'); if (mg) return mg.value.type === 'Literal' ? mg.value.value === true : undefined; }
  return false;
}
let lists = [];
// List type, from where the list sits: the top-level constant or function around it and the property holding it.
function listType(top, key, kind) {
  if (kind !== 'list') return 'other';
  if (key === 'verdicts') return 'drill-verdicts';
  if (key === 'reasons' || key === 'alts') return 'drill-reasons';
  if (/BOARD_SPECS/.test(top)) return 'board-rounds';
  if (key === 'resp' && /^(s\d|stages|.*[bB]ossStages\(\))$/.test(top)) return 'boss-stages';
  if (key === 'resp') return 'alert-verdicts';
  if (key === '' || key.startsWith('(')) return 'story-choices';
  return 'other';
}
const TYPES = ['drill-verdicts', 'drill-reasons', 'alert-verdicts', 'board-rounds', 'boss-stages', 'story-choices', 'other'];
function scanFiles(files) {
for (const f of files) {
  const src = fs.readFileSync(root + '/' + f, 'utf8');
  const ast = acorn.parse(src, {ecmaVersion: 2022, locations: true, sourceType: 'script', allowReturnOutsideFunction: true});
  let top = '', key = '';
  const push = (n, kind, items) => lists.push({file: f, line: n.loc.start.line, key: kind, type: listType(top, key, kind), top: top, items});
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'ArrayExpression' && n.elements.length >= 2 && n.elements.every(e => e && e.type === 'ObjectExpression' && prop(e, 'label'))) {
      const items = n.elements.map(e => ({label: strOf(prop(e, 'label').value), good: goodOf(e), done: !!prop(e, 'done'), line: e.loc.start.line})).filter(x => !x.done);
      if (items.length >= 2 && items.every(x => x.label !== null && x.good !== undefined) && items.some(x => x.good) && items.some(x => !x.good)) push(n, 'list', items);
    }
    if (n.type === 'ObjectExpression' && prop(n, 'opts') && prop(n, 'good') && prop(n, 'opts').value.type === 'ArrayExpression' && prop(n, 'good').value.type === 'Literal') {
      const g = prop(n, 'good').value.value, el = prop(n, 'opts').value.elements;
      if (typeof g === 'number' && el.every(e => strOf(e) !== null)) push(n, 'dojo', el.map((e, i) => ({label: strOf(e), good: i === g, line: e.loc.start.line})));
    }
    if (n.type === 'ObjectExpression' && prop(n, 'fix') && prop(n, 'bad') && prop(n, 'bad').value.type === 'ArrayExpression') {
      const fx = prop(n, 'fix').value, bad = prop(n, 'bad').value.elements;
      if (strOf(fx) !== null && bad.length && bad.every(b => strOf(b) !== null)) push(n, 'tier', [{label: strOf(fx), good: true, line: fx.loc.start.line}].concat(bad.map(b => ({label: strOf(b), good: false, line: b.loc.start.line}))));
    }
    if (n.type === 'ObjectExpression' && prop(n, 'owner') && prop(n, 'ownerGood') && prop(n, 'owner').value.type === 'ArrayExpression' && prop(n, 'ownerGood').value.type === 'Literal') {
      const g = prop(n, 'ownerGood').value.value, el = prop(n, 'owner').value.elements;
      if (typeof g === 'number' && el.every(e => strOf(e) !== null)) push(n, 'owner', el.map((e, i) => ({label: strOf(e), good: i === g, line: e.loc.start.line})));
    }
    if (n.type === 'ArrayExpression' && n.elements.length >= 4 && n.elements.every(e => e && e.type === 'ObjectExpression' && prop(e, 'text') && prop(e, 'csf') && !prop(e, 'label'))) {
      // Tabletop cards: the player sees the name and the text.
      const items = n.elements.map(e => ({label: strOf(prop(e, 'name').value) + ' — ' + strOf(prop(e, 'text').value), good: goodOf(e), line: e.loc.start.line}));
      if (items.every(x => x.good !== undefined) && items.some(x => x.good) && items.some(x => !x.good)) push(n, 'cards', items);
    }
    const saveTop = top, saveKey = key;
    if (n.type === 'VariableDeclarator' && n.id.name) top = n.id.name;
    if (n.type === 'FunctionDeclaration' && n.id) top = n.id.name + '()';
    for (const k in n) { if (k === 'loc') continue; const v = n[k];
      const kk = key;
      if (n.type === 'Property' && k === 'value') key = n.key.name || n.key.value;
      if (n.type === 'CallExpression' && k === 'arguments') key = '(' + (n.callee.name || (n.callee.property && n.callee.property.name)) + ')';
      if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v);
      key = kk; }
    top = saveTop; key = saveKey;
  })(ast);
}
}
scanFiles(files);
const thLists = lists; lists = [];
scanFiles(crFiles);
const crLists = lists; lists = [];
scanFiles(chFiles);
const chLists = lists; lists = [];
scanFiles(hvFiles);
let hvLists = lists; lists = thLists;
// Lighterage slice 4: the report builder's rows are built from each client's own record (renew-data.js, RN_ROWS), so their
// wordings are not literal in the source. They are read by running the game's own builder for two fixture records per client
// (RN_FIXTURES: as the recommended and the poor paths leave them), each row a list (identical lists counted once); the source
// arrays they come from (RN_TEXT, and the computed `miss` and `hours` rows) are not read a second time, as fragments.
const hvRnSrc = fs.existsSync(root + '/editions/lighterage/renew-data.js') ? fs.readFileSync(root + '/editions/lighterage/renew-data.js', 'utf8') : '';
const hvReportRows = [];
if (hvRnSrc) {
  const vm = require('vm'), c4 = {HV_STORES: {fennerby: {records: {}}, tarnwick: {records: {}}, brindlecote: {records: {}}, compact: {records: {}}}, HV_DRILLS: {fennerby: {}, tarnwick: {}, brindlecote: {}, compact: {}}, esc: s => s};
  vm.createContext(c4);
  try { vm.runInContext(hvRnSrc + '\n;this.__rows = RN_ROWS; this.__fx = RN_FIXTURES;', c4); } catch (e) { c4.__rows = null; }
  const seen = new Set(), srcLine = hvRnSrc.split('\n').findIndex(l => /^function RN_ROWS/.test(l)) + 1;
  if (c4.__rows) for (const fx of ['rec', 'poor']) for (const cl of ['fennerby', 'tarnwick', 'brindlecote', 'compact']) for (const r of c4.__rows(cl, c4.__fx[fx][cl])) {
    const items = r.variants.map(v => ({label: v.label, good: !!v.good})), k = JSON.stringify(items.map(x => x.label));
    if (seen.has(k)) continue; seen.add(k);
    hvReportRows.push({file: 'editions/lighterage/renew-data.js', line: srcLine, key: 'list', type: 'other', top: 'RN_ROWS', row: cl + ':' + r.id + ':' + fx, items: items});
  }
  hvLists = hvLists.filter(L => !(/renew-data\.js$/.test(L.file) && ['RN_TEXT', 'miss', 'hours'].includes(L.top))).concat(hvReportRows);
}
// Non-graded menus: a list is left out when every right option is a bare menu label (End shift, Not yet, Keep exploring
// …, Title screen, Fix it, Done, Yes, No). Since maintenance slice 1 the Town Hall filter matches the whole label, so a
// graded answer that merely starts "No:" or "Yes:" (the insurer drill's verdicts, council-data.js) is read like any
// other; it used to be skipped by the word match. Crossroads keeps the word match (CR_SKIP) for now: read with the
// whole-label filter its tables change (11 more lists) and it fails, so that rescan is a Crossroads content task
// (BACKLOG.md), not this slice's.
const SKIP = /^(End shift|Not yet|Keep exploring( [^:;]*)?|Title screen|Fix it( and test again)?|Done|Yes|No)$/;
const CR_SKIP = /^(End shift|Not yet|Keep exploring|Title screen|Fix it|Done|Yes|No)\b/;
const graded = lists.filter(L => !L.items.filter(x => x.good).every(x => SKIP.test(x.label)));
const opts = graded.flatMap(L => L.items.map(x => Object.assign({file: L.file, d: district(L.file), key: L.key, t: L.type}, x)));
const crGraded = crLists.filter(L => !L.items.filter(x => x.good).every(x => CR_SKIP.test(x.label)));
const crOpts = crGraded.flatMap(L => L.items.map(x => Object.assign({file: L.file, d: district(L.file), key: L.key, t: L.type}, x)));
// Charter uses the whole-label filter (SKIP), as Town Hall does: with the word match a graded answer that opens "No:" (the
// Board's Round 3 since the slice-1 review) dropped its list from the scan.
const chGraded = chLists.filter(L => !L.items.filter(x => x.good).every(x => SKIP.test(x.label)));
const chOpts = chGraded.flatMap(L => L.items.map(x => Object.assign({file: L.file, d: district(L.file), key: L.key, t: L.type}, x)));
// Lighterage (edition 4) uses the whole-label filter too, as Charter does.
const hvGraded = hvLists.filter(L => !L.items.filter(x => x.good).every(x => SKIP.test(x.label)));
const hvOpts = hvGraded.flatMap(L => L.items.map(x => Object.assign({file: L.file, d: district(L.file), key: L.key, t: L.type}, x)));
// --dump=FILE (since Charter slice 4): write every graded list, by population, for tools/lentell.js and tools/tells2.js.
{ const dumpArg = (process.argv.slice(2).find(a => a.startsWith('--dump=')) || '').slice(7); if (dumpArg) { const pack = L => L.map(x => ({file: x.file, d: district(x.file), line: x.line, type: x.type, items: x.items.map(i => ({label: i.label, good: !!i.good}))})); fs.writeFileSync(dumpArg, JSON.stringify({th: pack(graded), cr: pack(crGraded), ch: pack(chGraded), hv: pack(hvGraded)})); } }

function stat(set, re) {
  const G = set.filter(x => x.good), B = set.filter(x => !x.good);
  const g = G.filter(x => re.test(x.label)).length, b = B.filter(x => re.test(x.label)).length;
  const rg = G.length ? g / G.length : 0, rb = B.length ? b / B.length : 0;
  return {g, G: G.length, b, B: B.length, n: g + b, lean: rg + rb ? rb / (rg + rb) : 0.5};
}
const scopes = DISTRICTS.concat(['all']);
const inScope = s => s === 'all' ? opts : TYPES.includes(s) ? opts.filter(x => x.t === s) : opts.filter(x => x.d === s);
const args = process.argv.slice(2);
const argOf = k => (args.find(a => a.startsWith('--' + k + '=')) || '').slice(k.length + 3);
const hitsArg = argOf('hits'), dArg = argOf('d'), tArg = argOf('t');
if (hitsArg) {
  const w = WORDS.concat(EXTRA, CR_EXTRA, CH_EXTRA, HV_EXTRA).find(x => x[0] === hitsArg); if (!w) { console.error('unknown word ' + hitsArg); process.exit(2); }
  const ws = stemRe(w[1]);
  for (const x of opts.concat(crOpts, chOpts, hvOpts)) if ((!dArg || x.d === dArg) && (!tArg || x.t === tArg) && (/^(c[rh]|hv)-/.test(x.d) ? ws : w[1]).test(x.label)) console.log((x.good ? 'GOOD ' : 'bad  ') + x.file.split('/').pop() + ':' + x.line + ' [' + x.t + ']', x.label);
  process.exit(0);
}
const fmt = s => (s.n ? (s.g + '/' + s.G + ' ' + s.b + '/' + s.B + ' ' + (s.lean * 100).toFixed(0) + '%') : '-');
const fails = [], warns = [];
const report = args.includes('--report');
const words = report ? WORDS.concat(EXTRA) : WORDS;
const enforced = name => WORDS.some(w => w[0] === name);
function table(title, cols) {
  if (report) console.log('\n' + title + '\n' + 'word'.padEnd(18) + cols.map(s => s.padEnd(19)).join(''));
  for (const [name, re] of words) {
    const cells = [];
    for (const s of cols) {
      const st = stat(inScope(s), re), big = st.n >= MIN_N;
      const tell = big && (st.lean >= THRESH || st.lean <= 1 - THRESH), warn = big && !tell && (st.lean > WARN || st.lean < 1 - WARN);
      const where = (TYPES.includes(s) ? 'list type ' : '') + s;
      if (tell && enforced(name)) fails.push(name + ' in ' + where + ': ' + fmt(st) + (st.lean >= THRESH ? ' (predicts wrong)' : ' (predicts right)'));
      if (warn && enforced(name)) warns.push(name + ' in ' + where + ': ' + fmt(st));
      cells.push(((tell ? '*' : warn ? '~' : ' ') + fmt(st)).padEnd(19));
    }
    if (report) console.log((enforced(name) ? name : '(' + name + ')').padEnd(18) + cells.join(''));
  }
}
if (report) console.log('cell = in-correct g/G  in-wrong b/B  lean-to-wrong%  (* = tell: n>=' + MIN_N + ' and lean >=' + THRESH * 100 + '% or <=' + Math.round((1 - THRESH) * 100) + '%; ~ = warning: outside ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '%)');
table('By district', scopes);
table('By list type (all districts)', TYPES);
const nG = opts.filter(x => x.good).length;
console.log('Scanned ' + graded.length + ' graded lists, ' + opts.length + ' options (' + nG + ' correct, ' + (opts.length - nG) + ' wrong), ' + WORDS.length + ' tracked words and groups.');
if (report) {
  console.log('Lists by type: ' + TYPES.map(t => t + ' ' + graded.filter(L => L.type === t).length).join(', '));
  if (fails.length) console.log('Tells:\n  ' + fails.join('\n  '));
  if (warns.length) console.log('Warnings:\n  ' + warns.join('\n  '));
}
// The OT groups above are report-only game-wide, but the Water Plant (where they were found) must stay inside the
// 35–65% band on each of them at n >= MIN_N.
const WATER_BAND = ['G:shutdown', 'operator', 'compare', 'G:urgent'];
const waterBand = WATER_BAND.map(n => { const st = stat(inScope('water'), EXTRA.find(w => w[0] === n)[1]); return {n, st, ok: st.n < MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}; });
// Council Chambers is held to the same band on the leadership words, the counsel words (Noor, counsel, legal, attorney,
// lawyer: report-only game-wide) and the hurry words (G:urgent).
const COUNCIL_BAND = ['brief', 'council', 'stakeholder', 'transparent', 'accountable', 'risk', 'owner', 'budget', 'counsel', 'G:urgent'];
const councilBand = COUNCIL_BAND.map(n => { const st = stat(inScope('council'), EXTRA.find(w => w[0] === n)[1]); return {n, st, ok: st.n < MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}; });
// The hurry words (G:urgent), report-only game-wide since the Water Plant review because Records Hall (72%) and the Server
// Room (73%) leaned to wrong, are held to the same band across Town Hall since maintenance slice 1: in every district, in
// every list type and overall, at n >= MIN_N (the wording in Records Hall and the Server Room was rebalanced first).
const TH_URGENT = EXTRA.find(w => w[0] === 'G:urgent')[1];
const thUrgent = scopes.concat(TYPES).map(s => { const st = stat(inScope(s), TH_URGENT); return {n: s, st, ok: st.n < MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}; });
// Headroom on the hurry band (maintenance slice 1 review, N5): name any Town Hall scope within 4 points of the 35–65%
// edges, so a content author sees before the next edit that one more hurry word on that side would fail the suite
// (story-choices sits at 62%: 2/58 right, 8/144 wrong).
const thThin = thUrgent.filter(x => x.ok && x.st.n >= MIN_N && (x.st.lean > WARN - 0.04 || x.st.lean < 1 - WARN + 0.04));
if (thThin.length) console.log('Hurry-word headroom (G:urgent, Town Hall; near the band edge, not a failure):\n  ' + thThin.map(x => x.n + ' ' + fmt(x.st)).join('\n  '));
// ---- Crossroads: its own population, scopes and band ----
const CR_DISTRICTS = ['cr-prologue', 'cr-library', 'cr-school', 'cr-clinic', 'cr-dispatch', 'cr-airport', 'cr-finale'];
const crScope = s => s === 'cr-all' ? crOpts : TYPES.includes(s) ? crOpts.filter(x => x.t === s) : crOpts.filter(x => x.d === s);
const crFails = [], crWarns = [];
const CR_WORDS = stemmed(WORDS), CR_GROUPS = stemmed(EXTRA.concat(CR_EXTRA));
for (const [name, re] of CR_WORDS) for (const s of CR_DISTRICTS.concat(['cr-all'], TYPES)) {
  const st = stat(crScope(s), re); if (st.n < MIN_N) continue;
  const where = (TYPES.includes(s) ? 'crossroads list type ' : '') + s;
  if (st.lean >= THRESH || st.lean <= 1 - THRESH) crFails.push(name + ' in ' + where + ': ' + fmt(st));
  else if (st.lean > WARN || st.lean < 1 - WARN) crWarns.push(name + ' in ' + where + ': ' + fmt(st));
}
const CROSSROADS_BAND = ['G:rota', 'G:retainer', 'G:custody', 'G:certainty', 'counsel', 'G:urgent', 'G:decide', 'G:absolute', 'G:because', 'G:vendor', 'G:notify', 'G:student', 'G:patient', 'G:privacy', 'G:downtime', 'G:hhs', 'G:now', 'G:safe', 'G:floor', 'G:cards', 'G:measure', 'G:chief', 'G:tenant', 'G:duty', 'G:mail'];
// Crossroads' band groups are checked from n >= 3 (review S15: G:rota had fewer than 5 hits, so its band was vacuous).
const CR_BAND_MIN_N = 3;
const crBand = [];
// The slice-2 groups (vendor, notify, student) were introduced for the School District: checked there and across Crossroads
// (cr-all), not inside the prologue or the Library, whose lists were written and reviewed before them.
// The slice-3 groups (patient, privacy officer, downtime, HHS) were introduced for the Clinic: checked there and across
// Crossroads. The slice-2 groups are held in the Clinic too.
// The slice-4 groups (floor, cards, measure, chief) were introduced for Dispatch: checked there and across Crossroads. The
// slice-2 groups and the now/safe words are held in Dispatch too.
// The slice-5 groups (tenant, duty, mail) were introduced for the Airport: checked there and across Crossroads. The slice-2
// groups, the now/safe words and the floor/measure words are held in the Airport too.
const CR_AP_ONLY = ['G:tenant', 'G:duty', 'G:mail'], CR_DP_AP = ['G:floor', 'G:measure'];
const CR_SD_ONLY = ['G:vendor', 'G:notify', 'G:student'], CR_CN_ONLY = ['G:patient', 'G:privacy', 'G:downtime', 'G:hhs'], CR_CN_DP = ['G:now', 'G:safe'], CR_DP_ONLY = ['G:floor', 'G:cards', 'G:measure', 'G:chief'];
// The finale (slice 6) is held to every group: it recalls every district.
const crBandScopes = n => CR_DISTRICTS.concat(['cr-all']).filter(s => s === 'cr-finale' ? true : CR_AP_ONLY.includes(n) ? (s === 'cr-airport' || s === 'cr-all') : CR_DP_AP.includes(n) ? (s === 'cr-dispatch' || s === 'cr-airport' || s === 'cr-all') : CR_DP_ONLY.includes(n) ? (s === 'cr-dispatch' || s === 'cr-all') : CR_CN_DP.includes(n) ? (s === 'cr-clinic' || s === 'cr-dispatch' || s === 'cr-airport' || s === 'cr-all') : CR_CN_ONLY.includes(n) ? (s === 'cr-clinic' || s === 'cr-all') : CR_SD_ONLY.includes(n) ? (s === 'cr-school' || s === 'cr-clinic' || s === 'cr-dispatch' || s === 'cr-airport' || s === 'cr-all') : true);
for (const n of CROSSROADS_BAND) for (const s of crBandScopes(n)) { const st = stat(crScope(s), CR_GROUPS.find(w => w[0] === n)[1]); crBand.push({n: n + '@' + s, st, ok: st.n < CR_BAND_MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}); }
if (report && crOpts.length) {
  console.log('\nCrossroads (' + crGraded.length + ' graded lists, ' + crOpts.length + ' options)\n' + 'word'.padEnd(18) + CR_DISTRICTS.concat(['cr-all']).map(s => s.padEnd(19)).join(''));
  for (const [name, re] of CR_WORDS.concat(CR_GROUPS)) console.log(name.padEnd(18) + CR_DISTRICTS.concat(['cr-all']).map(s => fmt(stat(crScope(s), re)).padEnd(19)).join(''));
  if (crFails.length) console.log('Crossroads tells:\n  ' + crFails.join('\n  '));
  if (crWarns.length) console.log('Crossroads warnings:\n  ' + crWarns.join('\n  '));
}
// ---- Punctuation and names (review of Crossroads slice 2, 9 Nov 2026, B1 and S7) ----
// B1: right answers listed several actions joined by ";" and wrong ones argued one, so "pick the only option with a
// semicolon" beat 24 of 57 School District lists (and the Library had the same lean). Words can't see that, so each
// mark is counted like a word: the share of right options carrying it against the share of wrong ones. Tabletop cards
// are read without the " — " the scanner puts between a card's name and its text. Crossroads is held to the 35–65% band
// from n >= PUNCT_BAND_N and, below that, to chance (the right options carrying the mark may exceed the count chance gives
// by at most one); Town Hall is measured in --report only, after its other tables, which are unchanged.
// It also counts the "lone mark" strategy (pick, or rule out, the only option in a list that carries the mark) against
// chance, both ways.
// S7: options naming a character are held to the same rule in Crossroads (any named character, by district), and the
// School District's four deciders and doers (Kole, Priya, Dr Vale, Marsh) one by one and together; since slice 3, the
// Clinic's deciders and doers (Marisol, Weller, Renata Osei, Kowal; Kit) one by one and together.
const PUNCT = [
  ['P:semicolon', /;/],
  ['P:colon', /:/],
  ['P:dash', /[–—]|\s-\s/],
  ['P:parentheses', /[()]/],
];
const CR_NAMES = [
  ['N:named', /\b(Adaeze|Kole|Priya|Lindgren|Corinne|Vale|Owen|Marsh|Hal Brooks|Brooks|Ilse|Brandt|Nell|Sato|Wim|Haddad|Lorna|Pike|Lucia|Ferrand|Theo|Marchetti|Noor|Castellanos|Mina|Strand|Cyrus|Hallowell|Agnes|Pell|Dot Ferreira|Ferreira|Juno|Barros|Kemal|Osterhout|Merrin|Rae|Okafor|Paz|Delgado|Magda|Petrov|Ruth|Avila|Bea|Lindqvist|Odile|Brennan|Beatriz|Solano|Marisol|Quintero|Tomasz|Weller|Renata|Osei|Kit|Ambrose|Joy|Okonjo|Ines|Vidal|Bettina|Ruiz|Harriet|Kowal|Imogen|Hale|Tamsin|Reyes|Gideon|Sayre|Anselm|Oduya|Celia|Marrow|Lionel|Ashdown|Petra|Vasko|Felix|Orrin|Ezra|Moll|Hollis|Grange|Warren|Teague|Delphine|Okoro|Joanna|Ferreday|Callum|Breck|Odette|Varga|Ansel|Whitcombe|Dario|Fenn|Imre|Castell|Bronwen|Teller|Yusuf|Darrow|Lise|Moreau|Rhoswen|Adair|Yara|Quist|Edda|Thornquist|Ivor|Penhallow|Hugo|Ellerby)\b/],
  ['N:Kole', /\bKole\b/], ['N:Priya', /\bPriya\b/], ['N:Vale', /\bVale\b/], ['N:Marsh', /\bMarsh\b/],
  ['N:sd-deciders', /\b(Kole|Priya|Vale)\b/],
  ['N:Marisol', /\bMarisol\b/], ['N:Weller', /\bWeller\b/], ['N:Osei', /\b(Renata|Osei)\b/], ['N:Kit', /\bKit\b/],
  ['N:cn-deciders', /\b(Marisol|Weller|Renata|Osei|Kowal)\b/],
  ['N:Imogen', /\bImogen\b/], ['N:Celia', /\b(Celia|Marrow)\b/], ['N:Lionel', /\b(Lionel|Ashdown)\b/], ['N:Petra', /\b(Petra|Vasko)\b/], ['N:Felix', /\b(Felix|Orrin)\b/],
  ['N:dp-deciders', /\b(Imogen|Celia|Marrow|Lionel|Ashdown|Petra|Vasko|Sayre|Oduya|Okoro)\b/],
  ['N:Joanna', /\b(Joanna|Ferreday)\b/], ['N:Callum', /\b(Callum|Breck)\b/], ['N:Odette', /\b(Odette|Varga)\b/], ['N:Ansel', /\b(Ansel|Whitcombe)\b/], ['N:Dario', /\b(Dario|Fenn)\b/],
  ['N:ap-deciders', /\b(Joanna|Ferreday|Callum|Breck|Odette|Varga|Ansel|Whitcombe|Dario|Fenn|Imre|Castell|Bronwen|Teller|Adair)\b/],
  // The finale (slice 6): the shared services' owner, and every member's decider as the finale names them.
  ['N:Edda', /\b(Edda|Thornquist)\b/], ['N:fn-deciders', /\b(Edda|Thornquist|Strand|Marisol|Imogen|Callum|Noor|Renata|Ansel|Vale|Owen|Marsh|Penhallow)\b/],
];
const PUNCT_BAND_N = 6;
const markText = x => x.key === 'cards' ? x.label.replace(' — ', ' ') : x.label;
function pstat(set, re) {
  const G = set.filter(x => x.good), B = set.filter(x => !x.good);
  const g = G.filter(x => re.test(markText(x))).length, b = B.filter(x => re.test(markText(x))).length;
  const rg = G.length ? g / G.length : 0, rb = B.length ? b / B.length : 0;
  return {g, G: G.length, b, B: B.length, n: g + b, lean: rg + rb ? rb / (rg + rb) : 0.5, expG: (g + b) * G.length / Math.max(1, G.length + B.length)};
}
const pOk = st => st.n >= PUNCT_BAND_N ? (st.lean >= 1 - WARN && st.lean <= WARN) : st.n < 2 || st.g - st.expG <= 1;
const pFmt = st => st.n ? fmt(st) + (st.n < PUNCT_BAND_N ? ' (chance ' + st.expG.toFixed(1) + ')' : '') : '-';
// The lone-mark strategy over graded single-pick lists (cards are multi-pick, so left out): lists where exactly one option
// carries the mark, how often that option is right, and what chance gives (the share of right options in each such list).
function lone(Ls, re) {
  let n = 0, hit = 0, exp = 0, v = 0;
  for (const L of Ls) {
    if (L.key === 'cards') continue;
    const m = L.items.filter(x => re.test(x.label)); if (m.length !== 1) continue;
    const p = L.items.filter(x => x.good).length / L.items.length;
    n++; exp += p; v += p * (1 - p); if (m[0].good) hit++;
  }
  // Two-sided: a lone mark that is never right is a tell too (it rules an option out).
  return {n, hit, exp, v, ok: Math.abs(hit - exp) <= 2 * Math.sqrt(v) + 1};
}
const loneFmt = s => s.n ? s.hit + '/' + s.n + ' (chance ' + s.exp.toFixed(1) + ')' : '-';
const crListsIn = s => s === 'cr-all' ? crGraded : crGraded.filter(L => district(L.file) === s);
const punctRows = [];
for (const [name, re] of PUNCT) for (const s of CR_DISTRICTS.concat(['cr-all'])) {
  const st = pstat(crScope(s), re), ln = lone(crListsIn(s), re);
  punctRows.push({n: name + '@' + s, st, ln, ok: pOk(st) && ln.ok});
}
const nameRows = [];
const FN_NAMES = ['N:Edda', 'N:fn-deciders'], CN_NAMES = ['N:Marisol', 'N:Weller', 'N:Osei', 'N:Kit', 'N:cn-deciders'], DP_NAMES = ['N:Imogen', 'N:Celia', 'N:Lionel', 'N:Petra', 'N:Felix', 'N:dp-deciders'], AP_NAMES = ['N:Joanna', 'N:Callum', 'N:Odette', 'N:Ansel', 'N:Dario', 'N:ap-deciders'];
for (const [name, re] of CR_NAMES) for (const s of (name === 'N:named' ? CR_DISTRICTS.concat(['cr-all']) : FN_NAMES.includes(name) ? ['cr-finale'] : CN_NAMES.includes(name) ? ['cr-clinic'] : DP_NAMES.includes(name) ? ['cr-dispatch'] : AP_NAMES.includes(name) ? ['cr-airport'] : ['cr-school'])) {
  const st = pstat(crScope(s), re);
  nameRows.push({n: name + '@' + s, st, ok: pOk(st)});
}
// ---- Lone features (review of Crossroads slice 3, 9 Nov 2026, B1) ----
// The slice-3 tells were marks no word list held: the only option naming a weekday, citing an evidence number ("C-03"),
// saying "script" or ending "her call" was right, and the only one saying "now" or "patients" was wrong. So every option
// is broken into features: each lower-cased word, and normalised patterns (a weekday name, a clock time, an ID like C-03,
// CL-FD-02 or R-01, any digit, quoted text, a "n’t" contraction). For each feature, take the graded single-pick lists in
// which exactly one option carries it, and count how often that option is the right one, against chance (the share of
// right options in each such list). A feature is flagged when it is right in 70% or more of n >= 4 such lists, or wrong
// in 90% or more of n >= 6. Because a few hundred features are tested at once, chance alone flags some: with the right
// answers shuffled at random inside each list, the bare thresholds flag about 10 features per district and 28 across
// Crossroads (median of 200 shuffles). So a flagged feature fails only when it is also beyond chance by
// LF_K standard deviations plus LF_C lists (a shuffled answer key then passes about nine times in ten). Enforced for
// Crossroads (each district and cr-all); printed for Town Hall in --report only, after its other tables. The top leans
// are printed either way, so a thin margin is visible before it becomes a failure.
const LF_N = 4, LF_RIGHT = 0.70, LF_WN = 6, LF_WRONG = 0.90, LF_K = 2.5, LF_C = 1;
function lfFeatures(t, st) {
  const s = new Set();
  if (/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/.test(t)) s.add('<weekday>');
  if (/\b\d{1,2}:\d\d\b/.test(t)) s.add('<clock>');
  if (/\b[A-Z]{1,4}-\d+\b/.test(t)) s.add('<id>');
  if (/\d/.test(t)) s.add('<digit>');
  if (/[“”"]/.test(t)) s.add('<quote>');
  if (/n[’']t\b/.test(t)) s.add('<n’t>');
  for (const w of t.toLowerCase().replace(/'/g, '’').match(/[a-zà-ɏ]+(’[a-z]+)?/g) || []) s.add(st ? stem(w) : w);
  return s;
}
function loneFeatures(Ls, st) {
  const T = {};
  for (const L of Ls) {
    if (L.key === 'cards') continue;
    const F = L.items.map(x => lfFeatures(markText(x), st)), cnt = {};
    F.forEach(f => f.forEach(k => { cnt[k] = (cnt[k] || 0) + 1; }));
    const p = L.items.filter(x => x.good).length / L.items.length;
    F.forEach((f, i) => f.forEach(k => {
      if (cnt[k] !== 1) return;
      const r = T[k] || (T[k] = {k, n: 0, hit: 0, exp: 0, v: 0});
      r.n++; r.exp += p; r.v += p * (1 - p); if (L.items[i].good) r.hit++;
    }));
  }
  return Object.values(T).map(r => {
    const rate = r.hit / r.n, m = LF_K * Math.sqrt(r.v) + LF_C;
    const flagR = r.n >= LF_N && rate >= LF_RIGHT, flagW = r.n >= LF_WN && 1 - rate >= LF_WRONG;
    return Object.assign(r, {rate, flag: flagR || flagW, fail: (flagR && r.hit - r.exp > m) || (flagW && r.exp - r.hit > m), z: r.v ? (r.hit - r.exp) / Math.sqrt(r.v) : 0});
  });
}
const lfFmt = r => r.k + ' ' + (r.rate >= 0.5 ? 'right ' : 'wrong ') + (r.rate >= 0.5 ? r.hit : r.n - r.hit) + '/' + r.n + ' (chance ' + (r.rate >= 0.5 ? r.exp : r.n - r.exp).toFixed(1) + ')';
const lfTop = (rows, n) => rows.filter(r => r.n >= LF_N).sort((a, b) => Math.abs(b.z) - Math.abs(a.z)).slice(0, n);
const lfRows = CR_DISTRICTS.concat(['cr-all']).map(s => ({s, rows: loneFeatures(crListsIn(s), true)}));
const lfFails = lfRows.flatMap(x => x.rows.filter(r => r.fail).map(r => x.s + ' ' + lfFmt(r)));
if (report) {
  console.log('\nPunctuation (report only in Town Hall; cell = g/G b/B lean-to-wrong%; lone = lists where only one option has the mark: right/lists)\n' + 'mark'.padEnd(16) + scopes.map(s => s.padEnd(19)).join(''));
  for (const [name, re] of PUNCT) {
    console.log(name.padEnd(16) + scopes.map(s => fmt(pstat(inScope(s), re)).padEnd(19)).join(''));
    console.log('  lone'.padEnd(16) + scopes.map(s => loneFmt(lone(s === 'all' ? graded : graded.filter(L => district(L.file) === s), re)).padEnd(19)).join(''));
  }
  if (crOpts.length) {
    console.log('\nCrossroads punctuation and names (enforced)\n' + 'mark'.padEnd(16) + CR_DISTRICTS.concat(['cr-all']).map(s => s.padEnd(26)).join(''));
    for (const [name, re] of PUNCT) {
      console.log(name.padEnd(16) + CR_DISTRICTS.concat(['cr-all']).map(s => pFmt(pstat(crScope(s), re)).padEnd(26)).join(''));
      console.log('  lone'.padEnd(16) + CR_DISTRICTS.concat(['cr-all']).map(s => loneFmt(lone(crListsIn(s), re)).padEnd(26)).join(''));
    }
    for (const r of nameRows) console.log(r.n.padEnd(26) + pFmt(r.st) + (r.ok ? '' : '  OUT'));
  }
  console.log('\nLone features (report only in Town Hall): the 8 strongest leans per district, n>=' + LF_N + ' lists where only one option has the feature; * = flagged by the 70%/90% rule, ! = also beyond chance (fails in Crossroads)');
  for (const s of scopes) {
    const rows = loneFeatures(s === 'all' ? graded : graded.filter(L => district(L.file) === s));
    console.log(s.padEnd(12) + lfTop(rows, 8).map(r => (r.fail ? '!' : r.flag ? '*' : '') + lfFmt(r)).join(', '));
  }
  if (crOpts.length) {
    console.log('\nCrossroads lone features (enforced)');
    for (const x of lfRows) console.log(x.s.padEnd(12) + lfTop(x.rows, 8).map(r => (r.fail ? '!' : r.flag ? '*' : '') + lfFmt(r)).join(', '));
  }
}
if (report) {
  // Town Hall, stem-matched (S11): report only, after every other table, so the tables above stay byte-identical.
  console.log('\nTown Hall, stem-matched (report only; the same words and groups with their inflections, as Crossroads is held to them)\n' + 'word'.padEnd(18) + scopes.map(s => s.padEnd(19)).join(''));
  for (const [name, re] of stemmed(WORDS.concat(EXTRA))) console.log((enforced(name) ? name : '(' + name + ')').padEnd(18) + scopes.map(s => fmt(stat(inScope(s), re)).padEnd(19)).join(''));
  console.log('\nTown Hall lone features, stem-matched (report only)');
  for (const s of scopes) console.log(s.padEnd(12) + lfTop(loneFeatures(s === 'all' ? graded : graded.filter(L => district(L.file) === s), true), 8).map(r => (r.fail ? '!' : r.flag ? '*' : '') + lfFmt(r)).join(', '));
}
// ---- Charter (edition 3): a third population, held to Crossroads' rules from its first build ----
const CH_DISTRICTS = ['ch-prologue', 'ch-budget', 'ch-suppliers', 'ch-policy', 'ch-report', 'ch-finale'];
const chScope = s => s === 'ch-all' ? chOpts : TYPES.includes(s) ? chOpts.filter(x => x.t === s) : chOpts.filter(x => x.d === s);
const chListsIn = s => s === 'ch-all' ? chGraded : chGraded.filter(L => district(L.file) === s);
const chFails = [], chWarns = [];
for (const [name, re] of CR_WORDS) for (const s of CH_DISTRICTS.concat(['ch-all'], TYPES)) {
  const st = stat(chScope(s), re); if (st.n < MIN_N) continue;
  const where = (TYPES.includes(s) ? 'charter list type ' : '') + s;
  if (st.lean >= THRESH || st.lean <= 1 - THRESH) chFails.push(name + ' in ' + where + ': ' + fmt(st));
  else if (st.lean > WARN || st.lean < 1 - WARN) chWarns.push(name + ' in ' + where + ': ' + fmt(st));
}
const CH_GROUPS = stemmed(EXTRA.concat(CR_EXTRA, CH_EXTRA));
const CHARTER_BAND = CROSSROADS_BAND.concat(CH_EXTRA.map(w => w[0]));
const chBand = [];
// The slice-3 groups (exceptions, policy) were introduced for Policy: checked there, in Budget (since the slice-3 review:
// a player reaches Policy having learned Budget) and across Charter (ch-all), not inside the prologue or Suppliers, whose
// matches are another sense (a contract's "renewal").
const CH_POL_ONLY = ['G:exception', 'G:policy'], CH_REP_ONLY = ['G:as'];
for (const n of CHARTER_BAND) for (const s of CH_DISTRICTS.concat(['ch-all']).filter(s => CH_REP_ONLY.includes(n) ? s === 'ch-report' : !CH_POL_ONLY.includes(n) || s === 'ch-policy' || s === 'ch-budget' || s === 'ch-all')) { const st = stat(chScope(s), CH_GROUPS.find(w => w[0] === n)[1]); chBand.push({n: n + '@' + s, st, ok: st.n < CR_BAND_MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}); }
const CH_NAMES = [
  ['N:named', new RegExp(CR_NAMES[0][1].source.replace('|Hugo|Ellerby)', '|Hugo|Ellerby|Marit|Quellan|Dalia|Ilka|Thrushcombe)'))],
  ['N:Edda', /\b(Edda|Thornquist)\b/], ['N:Marit', /\b(Marit|Quellan)\b/], ['N:Ivor', /\b(Ivor|Penhallow)\b/], ['N:Celia', /\b(Celia|Marrow)\b/],
  ['N:Joanna', /\b(Joanna|Ferreday)\b/], ['N:Beatriz', /\b(Beatriz|Solano)\b/], ['N:Noor', /\b(Noor|Castellanos)\b/],
  ['N:ch-deciders', /\b(Edda|Thornquist|Marit|Quellan|Ivor|Penhallow|Celia|Marrow|Joanna|Ferreday|Noor|Castellanos|Ilka|Thrushcombe)\b/],
  ['N:Ilka', /\b(Ilka|Thrushcombe)\b/], ['N:Strand', /\b(Mina|Strand)\b/], ['N:Ada', /\b(Ada|Pemberton)\b/],
  ['N:suppliers', /\b(Thimbleford|Inkmere|Wellhollow|Tarnfield|Pewterlane|Stillmark|Shelfwright|Wrenfold|Brindlemark)\b/]];
const chPunct = [], chNameRows = [];
// The lone absence (since the Charter slice-3 review): lists of three or more where every option but one carries the mark,
// so the one without it stands out (Round 1's right answer was the only one not opening "X:"). Held to the same chance
// test as the lone mark. Charter only, so the Town Hall and Crossroads tables are unchanged.
function loneAbsent(Ls, re) {
  let n = 0, hit = 0, exp = 0, v = 0;
  for (const L of Ls) {
    if (L.key === 'cards' || L.items.length < 3) continue;
    const m = L.items.filter(x => !re.test(markText(x))); if (m.length !== 1) continue;
    const p = L.items.filter(x => x.good).length / L.items.length;
    n++; exp += p; v += p * (1 - p); if (m[0].good) hit++;
  }
  return {n, hit, exp, v, ok: Math.abs(hit - exp) <= 2 * Math.sqrt(v) + 1};
}
for (const [name, re] of PUNCT) for (const s of CH_DISTRICTS.concat(['ch-all'])) { const st = pstat(chScope(s), re), ln = lone(chListsIn(s), re), la = loneAbsent(chListsIn(s), re); chPunct.push({n: name + '@' + s, st, ln, la, ok: pOk(st) && ln.ok && la.ok}); }
for (const [name, re] of CH_NAMES) for (const s of CH_DISTRICTS.concat(['ch-all'])) { const st = pstat(chScope(s), re); chNameRows.push({n: name + '@' + s, st, ok: pOk(st)}); }
const chLf = CH_DISTRICTS.concat(['ch-all']).map(s => ({s, rows: loneFeatures(chListsIn(s), true)}));
// The Board report's rows (since Charter slice 4): every row's wordings are a scored list, so each must be in the scan.
const chRepSrc = fs.existsSync(root + '/editions/charter/report-data.js') ? fs.readFileSync(root + '/editions/charter/report-data.js', 'utf8') : '';
const chRepRowCount = ((chRepSrc.split('const CH_REP_ROWS')[1] || '').split('\n];')[0].match(/^  \{id: '/gm) || []).length;
const chRepRowLists = chGraded.filter(L => L.top === 'CH_REP_ROWS' && /report-data\.js$/.test(L.file));
const chLfFails = chLf.flatMap(x => x.rows.filter(r => r.fail).map(r => x.s + ' ' + lfFmt(r)));
// Since the slice-4 review (M-1, M-2): the records each wording cites, and the wordings' lengths, must not point to the
// supported one. The rows are read from the source (vm), so the refs count as written: every wording in a row cites as
// many records as the supported one; the editor (chRepSection in report.js) shows no record list per wording; and the
// supported wording is the longest or second-longest in no more rows than chance gives (2 of n options each), and in
// at least a third of the rows it is the shortest or third-longest or lower.
let chRepRefRows = [], chRepRank = {top2: 0, exp: 0, low: 0, n: 0}, chRepEditorRefs = false;
if (chRepSrc) {
  const vm = require('vm'), ctx = {}; vm.createContext(ctx);
  try { vm.runInContext(chRepSrc + '\n;this.__rows = CH_REP_ROWS;', ctx); } catch (e) { ctx.__rows = []; }
  for (const r of ctx.__rows || []) {
    const n = r.variants.map(v => (v.refs || []).length), g = r.variants.findIndex(v => v.good);
    if (n.some(x => x !== n[g])) chRepRefRows.push(r.id + ' ' + n.join('/'));
    const len = r.variants.map(v => v.label.length), rank = len.filter(x => x > len[g]).length + 1;
    chRepRank.n++; chRepRank.exp += 2 / len.length; if (rank <= 2) chRepRank.top2++; if (rank >= 3 || len[g] === Math.min(...len)) chRepRank.low++;
  }
  const rj = fs.existsSync(root + '/editions/charter/report.js') ? fs.readFileSync(root + '/editions/charter/report.js', 'utf8') : '';
  const sec = (rj.split('async function chRepSection')[1] || '').split('\nasync function')[0];
  chRepEditorRefs = /refs/.test(sec);
}
// The finale's facts packets (since Charter slice 5): every row's wordings are a scored list, held to the same rules as
// the report's rows: in the scan, one supported wording each, as many records cited as the supported one, and no length
// tell (the supported wording the longest or second-longest in no more rows than chance, the shortest or third-longest or
// lower in at least a third).
const chFinSrc = fs.existsSync(root + '/editions/charter/finale-data.js') ? fs.readFileSync(root + '/editions/charter/finale-data.js', 'utf8') : '';
// Since the slice-5 review (M-8, S-11): both ends are checked, not one. In the packets, the supported wording is the
// longest in no more rows than chance + 1, and the shortest in no more than chance + 1; in the Disclosure terminals and
// the Board's questions (CH_FIN_DOJO, CH_FIN_BOARD_SPECS, CH_FIN_SENT_QS: the lists every player meets, with the real
// cases), the right answer is the longest in no more lists than chance (rounded up) and the shortest in no more than
// chance + 1. On 1475b00 the packets fail (shortest 9 of 16, chance 4.9) and so do the dojo and standing lists
// (longest 6 of 6, chance 1.75).
let chFinRows = [], chFinRefRows = [], chFinRank = {top2: 0, exp: 0, low: 0, n: 0, lg: 0, sh: 0, expEnd: 0}, chFinEditorRefs = false, chFinQs = {n: 0, lg: 0, sh: 0, exp: 0, sent: 0};
if (chFinSrc) {
  const vm = require('vm'), ctx = {}; vm.createContext(ctx);
  try { vm.runInContext(chFinSrc + '\n;this.__p = CH_FIN_PACKETS; this.__q = CH_FIN_DOJO.map(q => q.opts.map((t, i) => ({label: t, good: i === q.good}))).concat(CH_FIN_BOARD_SPECS().map(b => b.resp), typeof CH_FIN_SENT_QS === "undefined" ? [] : Object.values(CH_FIN_SENT_QS).flatMap(v => Object.values(v).map(b => b.resp))); this.__sent = typeof CH_FIN_SENT_QS === "undefined" ? 0 : Object.values(CH_FIN_SENT_QS).flatMap(v => Object.values(v)).length;', ctx); } catch (e) { ctx.__p = []; ctx.__q = []; }
  chFinRows = (ctx.__p || []).flatMap(P => P.rows);
  for (const r of chFinRows) {
    const n = r.variants.map(v => (v.refs || []).length), g = r.variants.findIndex(v => v.good);
    if (n.some(x => x !== n[g])) chFinRefRows.push(r.id + ' ' + n.join('/'));
    const len = r.variants.map(v => v.label.length), rank = len.filter(x => x > len[g]).length + 1;
    chFinRank.n++; chFinRank.exp += 2 / len.length; if (rank <= 2) chFinRank.top2++; if (rank >= 3 || len[g] === Math.min(...len)) chFinRank.low++;
    chFinRank.expEnd += 1 / len.length; if (rank === 1) chFinRank.lg++; if (len[g] === Math.min(...len)) chFinRank.sh++;
  }
  for (const L of ctx.__q || []) {
    const len = L.map(o => o.label.length), g = L.findIndex(o => o.good), mx = Math.max(...len);
    chFinQs.n++; chFinQs.exp += 1 / len.length; if (len[g] === mx) chFinQs.lg++; if (len[g] === Math.min(...len)) chFinQs.sh++;
  }
  chFinQs.sent = ctx.__sent || 0;
  const dj = fs.existsSync(root + '/editions/charter/disclosure.js') ? fs.readFileSync(root + '/editions/charter/disclosure.js', 'utf8') : '';
  const ed = (dj.split('async function chFinEdit')[1] || '').split('\nfunction ')[0];
  chFinEditorRefs = /refs/.test(ed);
}
const chFinRowLists = chGraded.filter(L => L.top === 'CH_FIN_PACKETS' && /finale-data\.js$/.test(L.file));
if (report && chOpts.length) {
  console.log('\nCharter (' + chGraded.length + ' graded lists, ' + chOpts.length + ' options)\n' + 'word'.padEnd(18) + CH_DISTRICTS.concat(['ch-all']).map(s => s.padEnd(19)).join(''));
  for (const [name, re] of CR_WORDS.concat(CH_GROUPS)) console.log(name.padEnd(18) + CH_DISTRICTS.concat(['ch-all']).map(s => fmt(stat(chScope(s), re)).padEnd(19)).join(''));
  console.log('\nCharter punctuation and names (enforced)');
  for (const r of chPunct.concat(chNameRows)) console.log(r.n.padEnd(26) + pFmt(r.st) + (r.ln ? ' lone ' + loneFmt(r.ln) : '') + (r.la ? ' absent ' + loneFmt(r.la) : '') + (r.ok ? '' : '  OUT'));
  console.log('\nCharter lone features (enforced)');
  for (const x of chLf) console.log(x.s.padEnd(12) + lfTop(x.rows, 8).map(r => (r.fail ? '!' : r.flag ? '*' : '') + lfFmt(r)).join(', '));
  if (chFails.length) console.log('Charter tells:\n  ' + chFails.join('\n  '));
  if (chWarns.length) console.log('Charter warnings:\n  ' + chWarns.join('\n  '));
  const bb = chBand.filter(x => !x.ok); if (bb.length) console.log('Charter band:\n  ' + bb.map(x => x.n + ' ' + fmt(x.st)).join('\n  '));
}
// ---- Lighterage (edition 4): a fourth population, held to Charter's rules from its first build ----
// Its districts are the prologue (data, ledger, prologue-data, story), client 1, Fennerby (town-*.js), and since slice 2
// client 2, the Tarnwick co-op (coop-*.js, with Fennerby's light week of that slice), held to the same rules from its first
// build (its names, its deciders together, its vendor, the product both clients use and its record IDs as lone marks; the
// co-op's letter rows read with Fennerby's in the rank checks; its own groups G:coop and G:consent). Every stem-matched
// word at 70% and the 35-65% band; every Crossroads, Charter and Lighterage group in the band from n >= 3; punctuation
// (the lone mark and the lone absence) and names (every named character, each of Fennerby's people, the deciders together,
// Thackmoor, and the record IDs, so a list cannot be beaten by the option citing a record); lone features; and the length
// tell at both ends: in every scored list the right answer is the longest in no more lists than chance (rounded up) and the
// shortest in no more than chance + 1, per district and overall. The engagement letter's rows (HV_LETTER_ROWS, the lines the
// scorecard grades) are checked to be in the scan, one sound wording each, cite no record (and the editor shows none), and
// the sound wording is the longest or second-longest in no more rows than chance and the shortest-or-third in at least a third.
const HV_DISTRICTS = ['hv-prologue', 'hv-town', 'hv-coop', 'hv-clinic', 'hv-compact', 'hv-renew'];
const hvScope = s => s === 'hv-all' ? hvOpts : TYPES.includes(s) ? hvOpts.filter(x => x.t === s) : hvOpts.filter(x => x.d === s);
const hvListsIn = s => s === 'hv-all' ? hvGraded : hvGraded.filter(L => district(L.file) === s);
const hvFails = [], hvWarns = [];
for (const [name, re] of CR_WORDS) for (const s of HV_DISTRICTS.concat(['hv-all'], TYPES)) {
  const st = stat(hvScope(s), re); if (st.n < MIN_N) continue;
  const where = (TYPES.includes(s) ? 'lighterage list type ' : '') + s;
  if (st.lean >= THRESH || st.lean <= 1 - THRESH) hvFails.push(name + ' in ' + where + ': ' + fmt(st));
  else if (st.lean > WARN || st.lean < 1 - WARN) hvWarns.push(name + ' in ' + where + ': ' + fmt(st));
}
const HV_GROUPS = stemmed(EXTRA.concat(CR_EXTRA, CH_EXTRA, HV_EXTRA));
const HV_BAND = CROSSROADS_BAND.concat(CH_EXTRA.map(w => w[0]), HV_EXTRA.map(w => w[0]));
const hvBand = [];
for (const n of HV_BAND) for (const s of HV_DISTRICTS.concat(['hv-all'])) { const st = stat(hvScope(s), HV_GROUPS.find(w => w[0] === n)[1]); hvBand.push({n: n + '@' + s, st, ok: st.n < CR_BAND_MIN_N || (st.lean >= 1 - WARN && st.lean <= WARN)}); }
const HV_NAMES = [
  ['N:named', /\b(Rowena|Arkwell|Wenna|Pollard|Hugh|Tremlett|Neve|Callard|Morwenna|Bly|Hilde|Brennock|Ivor|Penhallow|Edda|Thornquist)\b/],
  ['N:Rowena', /\b(Rowena|Arkwell)\b/], ['N:Wenna', /\b(Wenna|Pollard)\b/], ['N:Hugh', /\b(Hugh|Tremlett)\b/], ['N:Neve', /\b(Neve|Callard)\b/],
  ['N:Bly', /\b(Morwenna|Bly)\b/], ['N:Brennock', /\b(Hilde|Brennock|mayor)\b/i],
  ['N:hv-deciders', /\b(Rowena|Arkwell|Wenna|Pollard|Hugh|Tremlett|council|Brennock)\b/i],
  ['N:Thackmoor', /\bThackmoor\b/], ['N:Compact', /\bCompact\b/],
  ['N:records', /\b(RES|CON|LTR|ACC|SIG|POL|RLOG|DASH|RPT|LET|REQ1|DLG|ORG|CALL\d)\b/],
  // Slice 2: the co-op's people, its deciders together, its vendor, the product both clients use, and its records.
  ['N:coop-named', /\b(Ottilie|Grisdale|Emrys|Hollin|Rhian|Tavener|Dunstan|Elcombe)\b/], ['N:Ottilie', /\b(Ottilie|Grisdale)\b/], ['N:Emrys', /\b(Emrys|Hollin)\b/],
  ['N:Rhian', /\b(Rhian|Tavener)\b/], ['N:Dunstan', /\b(Dunstan|Elcombe|president)\b/i], ['N:cp-deciders', /\b(Ottilie|Grisdale|Rhian|Tavener|board|Elcombe)\b/i],
  ['N:Rillmark', /\bRillmark\b/], ['N:Quaywick', /\bQuaywick\b/],
  ['N:cp-records', /\b(BRD|DEL|VCT|TKT|VGL|VGA|NET|VBR|VST|CMP|CHGC\d|APD|QRA|LETC|TRM|REQC\d|REQ2|CNS[TF]|CALLC\d|MBR|G-2|TK-\d+|§6)\b/],
  // Slice 3: the clinics' people, their deciders together, the Compact's people, Audra, and the week's records.
  ['N:bc-named', /\b(Delphine|Marchbank|Hesper|Quayle|Ambrose|Kettlewell|Anselm|Cullingford)\b/], ['N:Delphine', /\b(Delphine|Marchbank)\b/], ['N:Hesper', /\b(Hesper|Quayle)\b/],
  ['N:Ambrose', /\b(Ambrose|Kettlewell)\b/], ['N:bc-deciders', /\b(Delphine|Marchbank|Hesper|Quayle|partners|partners’)\b/i],
  ['N:Edda', /\b(Edda|Thornquist)\b/], ['N:Audra', /\b(Audra|Finch)\b/], ['N:Ottilie3', /\bOttilie\b/],
  ['N:px-records', /\b(RESB|PMN|PSP|STF|EHU|EHL|VBB|MIS|APB|LETB|REQH0|M155|LETP|REQP1|CALLA|CRR|EXR|REQC5|NGL|NGR|AUD|SIGH|EML|CHGF|VG-02|locum2|frontdesk|scan-svc)\b/],
  // Slice 4: the Compact's people met this week, and the week's records (each also as the lone mark).
  ['N:rn-compact', /\b(Ivor|Penhallow|Marit|Quellan|Ilka|Thrushcombe|Thimbleford)\b/],
  ['N:rn-records', /\b(TRC162|DEC162|QTE163|TTR164|RES165|CHG187|RDEC212|MIN228|RLOG3|SCH|REQ3|MIN158|MIN186C|EXC214|CHGC5|MIN228C|MIN242|REQC6|HQD162|SCN165|DECS165|MINB158|MINB165|CHGB2|MINB186|REQH1|REX215|RDX219|XFR236|NOTE239|REQP2|M246|DRF|DLV|HRS[FCBP])\b/]];
const hvPunct = [], hvNameRows = [];
for (const [name, re] of PUNCT) for (const s of HV_DISTRICTS.concat(['hv-all'])) { const st = pstat(hvScope(s), re), ln = lone(hvListsIn(s), re), la = loneAbsent(hvListsIn(s), re); hvPunct.push({n: name + '@' + s, st, ln, la, ok: pOk(st) && ln.ok && la.ok}); }
for (const [name, re] of HV_NAMES) for (const s of HV_DISTRICTS.concat(['hv-all'])) { const st = pstat(hvScope(s), re), ln = lone(hvListsIn(s), re); hvNameRows.push({n: name + '@' + s, st, ln, ok: pOk(st) && ln.ok}); }
const hvLf = HV_DISTRICTS.concat(['hv-all']).map(s => ({s, rows: loneFeatures(hvListsIn(s), true)}));
const hvLfFails = hvLf.flatMap(x => x.rows.filter(r => r.fail).map(r => x.s + ' ' + lfFmt(r)));
// The length tell at both ends, in every scored single-answer list of each district (multi-answer alternatives use the share).
// Two-sided: the right answer must not be the longest (or the shortest) more often than chance allows, nor so seldom that
// "rule out the shortest" (or the longest) wins: each count within 2 sd + 1 of chance, and at most chance (+1 for shortest).
function lenEnds(Ls) {
  const o = {n: 0, lg: 0, sh: 0, exp: 0, expSh: 0, v: 0, vSh: 0};
  for (const L of Ls) {
    const len = L.items.map(x => x.label.length), mx = Math.max(...len), mn = Math.min(...len), g = L.items.filter(x => x.good).length, p = g / L.items.length;
    o.n++; o.exp += p; o.v += p * (1 - p); if (L.items.some((x, i) => x.good && len[i] === mx)) o.lg++;
    if (g === 1) { const q = 1 / L.items.length; o.expSh += q; o.vSh += q * (1 - q); if (L.items.some((x, i) => x.good && len[i] === mn)) o.sh++; }
  }
  o.ok = o.lg <= Math.ceil(o.exp) && o.sh <= Math.ceil(o.expSh) + 1 && o.exp - o.lg <= 2 * Math.sqrt(o.v) + 1 && o.expSh - o.sh <= 2 * Math.sqrt(o.vSh) + 1;
  return o;
}
const hvLen = HV_DISTRICTS.concat(['hv-all']).map(s => Object.assign({s}, lenEnds(hvListsIn(s))));
// The letter's rows (HV_LETTER_ROWS): in the scan, one sound wording each, no records cited, the editor showing none, and the rank check.
const hvPrSrc = fs.existsSync(root + '/editions/lighterage/prologue-data.js') ? fs.readFileSync(root + '/editions/lighterage/prologue-data.js', 'utf8') : '';
// Slice 2: the co-op's letter rows (HVC_LETTER_ROWS, coop-data.js), read in a context that stubs the shared tables it extends.
const hvCpSrc = fs.existsSync(root + '/editions/lighterage/coop-data.js') ? fs.readFileSync(root + '/editions/lighterage/coop-data.js', 'utf8') : '';
let hvRows = [], hvRank = {top2: 0, exp: 0, low: 0, n: 0}, hvRowRefs = [], hvEditorRefs = false;
if (hvPrSrc) {
  const vm = require('vm'), ctx = {}; vm.createContext(ctx);
  try { vm.runInContext(hvPrSrc + '\n;this.__rows = HV_LETTER_ROWS;', ctx); } catch (e) { ctx.__rows = []; }
  hvRows = ctx.__rows || [];
  if (hvCpSrc) { const c2 = {HV_STORES: {fennerby: {records: {}}}, HV_DRILLS: {}, HV_REG: {}, HV_CLIENTS: {}, esc: s => s}; vm.createContext(c2); try { vm.runInContext(hvCpSrc + '\n;this.__rows = HVC_LETTER_ROWS;', c2); } catch (e) { c2.__rows = []; } hvRows = hvRows.concat(c2.__rows || []); }
  // Slice 3: the clinics' letter rows (BC_LETTER_ROWS) and the Compact's (PX_LETTER_ROWS), read the same way.
  for (const [f, top] of [['clinic-data.js', 'BC_LETTER_ROWS'], ['compact-data.js', 'PX_LETTER_ROWS']]) {
    const src = fs.existsSync(root + '/editions/lighterage/' + f) ? fs.readFileSync(root + '/editions/lighterage/' + f, 'utf8') : '';
    if (!src) continue;
    const c3 = {HV_STORES: {fennerby: {records: {}}, tarnwick: {records: {}}}, HV_DRILLS: {fennerby: {}, tarnwick: {}}, HV_REG: {}, HV_CLIENTS: {}, esc: s => s}; vm.createContext(c3);
    try { vm.runInContext(src + '\n;this.__rows = ' + top + ';', c3); } catch (e) { c3.__rows = []; } hvRows = hvRows.concat(c3.__rows || []);
  }
  for (const r of hvRows) {
    if (r.variants.some(v => v.refs && v.refs.length)) hvRowRefs.push(r.id);
    const len = r.variants.map(v => v.label.length), g = r.variants.findIndex(v => v.good), rank = len.filter(x => x > len[g]).length + 1;
    hvRank.n++; hvRank.exp += 2 / len.length; if (rank <= 2) hvRank.top2++; if (rank >= 3 || len[g] === Math.min(...len)) hvRank.low++;
  }
  const sj = fs.existsSync(root + '/editions/lighterage/story.js') ? fs.readFileSync(root + '/editions/lighterage/story.js', 'utf8') : '';
  hvEditorRefs = /refs/.test((sj.split('async function hvLetterEdit')[1] || '').split('\nfunction ')[0]);
}
const hvRowLists = hvGraded.filter(L => (L.top === 'HV_LETTER_ROWS' && /prologue-data\.js$/.test(L.file)) || (L.top === 'HVC_LETTER_ROWS' && /coop-data\.js$/.test(L.file)) || (L.top === 'BC_LETTER_ROWS' && /clinic-data\.js$/.test(L.file)) || (L.top === 'PX_LETTER_ROWS' && /compact-data\.js$/.test(L.file)));
// Two-sided rank avoidance (since the Lighterage slice-1 review, M-5): the one-ended checks above cannot see a population
// whose right answers sit at neither extreme, never the longest and never the shortest, which "rule out the longest and the
// shortest" beats. In every single-answer list of three or more options the right answer is at a length extreme (the
// longest or the shortest) with chance 2/n; across a population the count must be at least chance - 2 sd. Enforced for
// Lighterage (each district, overall, and the letter's rows); measured for the earlier editions in --report only, after
// every earlier line, so their tables are unchanged (anything it flags there goes to BACKLOG.md, not into their content).
function rankAvoid(Ls) {
  const o = {n: 0, hit: 0, exp: 0, v: 0};
  for (const L of Ls) {
    const items = L.items || L; if (items.filter(x => x.good).length !== 1 || items.length < 3) continue;
    const len = items.map(x => x.label.length), i = items.findIndex(x => x.good), p = 2 / items.length;
    o.n++; o.exp += p; o.v += p * (1 - p); if (len[i] === Math.max(...len) || len[i] === Math.min(...len)) o.hit++;
  }
  o.sd = Math.sqrt(o.v); o.floor = o.exp - 2 * o.sd; o.ok = !o.n || o.hit >= o.floor;
  return o;
}
const raFmt = (s, o) => s.padEnd(16) + 'lists ' + String(o.n).padStart(3) + '  right at an extreme ' + String(o.hit).padStart(3) + '  chance ' + o.exp.toFixed(1) + ' (sd ' + o.sd.toFixed(1) + ', floor ' + o.floor.toFixed(1) + ')' + (o.ok ? '' : '  AVOIDS BOTH ENDS');
const hvAvoid = HV_DISTRICTS.concat(['hv-all']).map(s => Object.assign({s}, rankAvoid(hvListsIn(s)))).concat([Object.assign({s: 'hv-letter-rows'}, rankAvoid(hvRows.map(r => r.variants.map(v => ({label: v.label, good: !!v.good})))))]);
// ---- Lighterage word leans and lone openers (slice 2 fix pass, review_lighterage2 M-10; enforced for Lighterage only) ----
// (1) Every word EXTRA reports (only, operator, every, now, compare, risk, owner, council ...) is held to the 70% rule at n >= 5
// in Lighterage's districts, overall and its list types, as the tracked words are. (2) Any word at all, stem-matched, that sits
// only, or all but once, in right answers or in wrong ones (n >= 4, lean 70% or more either way) fails when that is beyond
// chance: 2.5 sd of the binomial on the population's share of right options (a few hundred words are tested, so the bare rule
// flags some by chance). (3) The lone opener: in a single-answer list, the right answer may not be the only option opening
// "Yes", "No" or "Nothing"; and across a population the lone opener is no better than chance either way (the lone-mark rule).
// The earlier editions are measured by (2) and (3) in --report only, printed before their rank-avoidance block, so their
// report lines and that block are unchanged; what it flags there goes to BACKLOG.md.
const HV_EXTRA_FAILS = [];
for (const [name, re] of stemmed(EXTRA)) for (const s of HV_DISTRICTS.concat(['hv-all'], TYPES)) {
  const st = stat(hvScope(s), re); if (st.n < MIN_N) continue;
  if (st.lean >= THRESH || st.lean <= 1 - THRESH) HV_EXTRA_FAILS.push(name + ' in ' + (TYPES.includes(s) ? 'lighterage list type ' : '') + s + ': ' + fmt(st));
}
const WL_N = 4, WL_K = 2.5;
function wordLeans(Ls) {
  const opts = Ls.flatMap(L => L.items), G = opts.filter(o => o.good).length, B = opts.length - G, p = G / Math.max(1, G + B), T = {};
  for (const o of opts) for (const w of new Set((o.label.toLowerCase().replace(/'/g, '’').match(/[a-zà-ɏ0-9]+(’[a-z]+)?/g) || []).map(stem))) { const r = T[w] || (T[w] = {w, g: 0, b: 0}); if (o.good) r.g++; else r.b++; }
  return Object.values(T).map(r => { const n = r.g + r.b, rg = G ? r.g / G : 0, rb = B ? r.b / B : 0, lean = rg + rb ? rb / (rg + rb) : 0.5, z = n ? (r.g - n * p) / Math.sqrt(n * p * (1 - p)) : 0;
    return Object.assign(r, {n, lean, z, flag: n >= WL_N && Math.min(r.g, r.b) <= 1 && (lean >= THRESH || lean <= 1 - THRESH), fail: n >= WL_N && Math.min(r.g, r.b) <= 1 && (lean >= THRESH || lean <= 1 - THRESH) && Math.abs(z) >= WL_K}); });
}
const wlFmt = r => r.w + ' ' + r.g + '/' + r.b + ' (' + (r.lean <= 0.5 ? 'right' : 'wrong') + ', z ' + r.z.toFixed(1) + ')';
const OPENERS = [['Yes', /^Yes\b/], ['No', /^No\b/], ['Nothing', /^Nothing\b/]];
function loneOpeners(Ls) {
  const right = [];
  for (const L of Ls) { if (L.key === 'cards' || L.items.filter(x => x.good).length !== 1) continue; for (const [w, re] of OPENERS) { const m = L.items.filter(x => re.test(x.label)); if (m.length === 1 && m[0].good) right.push(w + ': ' + path.basename(L.file) + ':' + L.line + ' ' + m[0].label.slice(0, 50)); } }
  return {right, pop: OPENERS.map(([w, re]) => Object.assign({w}, lone(Ls, re)))};
}
const hvWl = HV_DISTRICTS.concat(['hv-all']).map(s => ({s, rows: wordLeans(hvListsIn(s))}));
const hvWlFails = hvWl.flatMap(x => x.rows.filter(r => r.fail).map(r => x.s + ' ' + wlFmt(r)));
const hvLo = HV_DISTRICTS.concat(['hv-all']).map(s => Object.assign({s}, loneOpeners(hvListsIn(s))));
const hvLoFails = hvLo.flatMap(x => x.right.map(r => x.s + ' the right answer is the lone ' + r).concat(x.pop.filter(p => !p.ok).map(p => x.s + ' lone “' + p.w + '” ' + loneFmt(p))));
// ---- Lighterage slice 3 fix pass (review_lighterage3 M-5): length extremes read per list, not only pooled by district ----
// (1) In every Lighterage single-answer list of three or more options the right answer is never more than 1.5 times the
// longest wrong option, nor less than two thirds of the shortest: an outlier wins on sight however its district pools.
// (2) The triage-week family (hv-triage: the order, the note, Audra's call, Fennerby's week, Edda's reading and its carried
// lines, the three puzzles), whose picks feed the triage, routing, advice and register figures: in each list the right
// answer is within 10% of the list's median length, and the family as a population passes the two-sided length checks
// (the longest and the shortest no more often than chance, the extremes no rarer than chance - 2 sd). Enforced for
// Lighterage only; the earlier editions' outliers are counted in --report only, after their other report-only lines.
function standouts(Ls) {
  const out = [];
  for (const L of Ls) {
    const items = L.items; if (items.filter(x => x.good).length !== 1 || items.length < 3) continue;
    const len = items.map(x => x.label.length), gi = items.findIndex(x => x.good), w = len.filter((_, i) => i !== gi);
    if (len[gi] > 1.5 * Math.max(...w) || len[gi] < Math.min(...w) / 1.5) out.push(path.basename(L.file) + ':' + L.line + ' ' + len[gi] + ' vs ' + w.join('/'));
  }
  return out;
}
const HV_TRIAGE_TOPS = ['PX_TRIAGE', 'PX_NOTE', 'PX_AUDRA', 'PX_FWEEK', 'PX_READING', 'PX_DOJO', 'PX_CARRIED'];
const hvTriage = hvGraded.filter(L => HV_TRIAGE_TOPS.includes(L.top));
const hvMedianFails = hvTriage.filter(L => L.items.filter(x => x.good).length === 1).map(L => {
  const len = L.items.map(x => x.label.length), srt = len.slice().sort((a, b) => a - b), n = srt.length, med = n % 2 ? srt[(n - 1) / 2] : (srt[n / 2 - 1] + srt[n / 2]) / 2, g = len[L.items.findIndex(x => x.good)];
  return {at: path.basename(L.file) + ':' + L.line + ' (' + L.top + ')', g, med, ok: Math.abs(g / med - 1) <= 0.10};
}).filter(x => !x.ok);
const hvStand = standouts(hvGraded), hvTriLen = lenEnds(hvTriage), hvTriAvoid = rankAvoid(hvTriage);
// Lighterage slice 4: the report and renewal family (hv-report: the report's rows for both fixture records, the Compact Board's
// standing rounds, Audra's request and the Reporting & Renewal puzzles), whose picks feed the report, Board, routing and
// kept-at-renewal figures: the triage family's rules, the right answer within 10% of its list's median and the family's
// two-sided length checks.
const HV_REPORT_TOPS = ['RN_ROWS', 'RN_BOARD_XFER', 'RN_BOARD_EX', 'RN_BOARD_KEEP', 'RN_AUDRA', 'RN_DOJO'];
const hvRepFam = hvGraded.filter(L => HV_REPORT_TOPS.includes(L.top));
const hvRepMedianFails = hvRepFam.filter(L => L.items.filter(x => x.good).length === 1).map(L => {
  const len = L.items.map(x => x.label.length), srt = len.slice().sort((a, b) => a - b), n = srt.length, med = n % 2 ? srt[(n - 1) / 2] : (srt[n / 2 - 1] + srt[n / 2]) / 2, g = len[L.items.findIndex(x => x.good)];
  return {at: path.basename(L.file) + ':' + L.line + ' (' + L.top + (L.row ? ' ' + L.row : '') + ')', g, med, ok: Math.abs(g / med - 1) <= 0.10};
}).filter(x => !x.ok);
const hvRepLen = lenEnds(hvRepFam), hvRepAvoid = rankAvoid(hvRepFam);
// ---- Lighterage slice 4 fix pass (review_lighterage4 M-7, Decision 11; enforced for Lighterage only) ----
// (1) Voice phrases: the slice-4 rewording made the practice's own voice a tell ("as the practice reads", "we suggest",
// "Recommendations, ours" each in the right answer only), which the one-word lone-feature rule could not see (n=3, or two words
// counted together). So in the report and renewal family every 2- and 3-word voice frame (a phrase of voice words, the practice, we,
// us, our, ours, I, my, me, suggest, recommend, and function words only) that only one option of a list carries is counted: it fails
// when it is right in 70% or more of n >= 3 such lists, or wrong in 90% or more of n >= 5, beyond chance by 1.5 sd + 0.5.
// (2) Lone first person: in each Lighterage district and overall, the lone first-person mark (we, us, our, ours) is no better
// than chance either way (the lone-mark rule); and in the report and renewal family no list has exactly one option in the
// first person. (3) Decision 11, the multi-answer twin of the slice-3 per-list length rule: in every Lighterage list with two or
// more right options and at least one wrong, the right ones are not all longer than every wrong one.
// The earlier editions are not read by these rules: their report lines and rank-avoidance block are unchanged.
const VOICE = new Set(['practice', 'we', 'us', 'our', 'ours', 'i', 'i’ll', 'i’m', 'i’d', 'my', 'me', 'suggest', 'suggests', 'suggested', 'recommend', 'recommends', 'recommended', 'recommendation', 'recommendations']);
// A voice frame is a phrase made only of voice words and function words ("as the practice", "we suggest", "recommendations ours",
// "for the practice"): the formula a reader learns to spot, not the substance next to it.
const FRAME = new Set(['the', 'a', 'an', 'as', 'of', 'to', 'for', 'by', 'from', 'with', 'in', 'on', 'at', 'into', 'each', 'its', 'it', 'this', 'that', 'is', 'are', 'was', 'be', 'and', 'or', 'not', 'no', 'own', 'all', 'every', 'any', 'so', 'then', 'which', 'who', 'what']);
const PH_N = 3, PH_RIGHT = 0.70, PH_WN = 5, PH_WRONG = 0.90, PH_K = 1.5, PH_C = 0.5;
function voicePhrases(Ls) {
  const T = {};
  for (const L of Ls) {
    if (L.key === 'cards') continue;
    // Phrases are read within a clause (split at : ; , . and dashes), so a row's shared lead never splices onto its substance.
    const F = L.items.map(x => { const s = new Set();
      for (const cl of x.label.toLowerCase().replace(/'/g, '’').split(/[:;,.—–]/)) { const w = (cl.match(/[a-z0-9]+(’[a-z]+)?/g) || []).map(x => x.replace(/’s$/, ''));   // “the practice’s” is “the practice”
        for (let i = 0; i + 1 < w.length; i++) for (const n of [2, 3]) { const g = w.slice(i, i + n); if (g.length === n && g.some(x => VOICE.has(x)) && g.every(x => VOICE.has(x) || FRAME.has(x))) s.add(g.join(' ')); } }
      return s; });
    const cnt = {}; F.forEach(f => f.forEach(k => { cnt[k] = (cnt[k] || 0) + 1; }));
    const p = L.items.filter(x => x.good).length / L.items.length;
    F.forEach((f, i) => f.forEach(k => { if (cnt[k] !== 1) return; const r = T[k] || (T[k] = {k, n: 0, hit: 0, exp: 0, v: 0}); r.n++; r.exp += p; r.v += p * (1 - p); if (L.items[i].good) r.hit++; }));
  }
  return Object.values(T).map(r => { const rate = r.hit / r.n, m = PH_K * Math.sqrt(r.v) + PH_C;
    return Object.assign(r, {rate, fail: (r.n >= PH_N && rate >= PH_RIGHT && r.hit - r.exp > m) || (r.n >= PH_WN && 1 - rate >= PH_WRONG && r.exp - r.hit > m)}); });
}
const FIRST = /\b(we|us|our|ours)\b/i;
const hvPh = voicePhrases(hvRepFam), hvPhFails = hvPh.filter(r => r.fail).map(r => '“' + r.k + '” ' + (r.rate >= 0.5 ? 'right ' + r.hit : 'wrong ' + (r.n - r.hit)) + '/' + r.n + ' (chance ' + (r.rate >= 0.5 ? r.exp : r.n - r.exp).toFixed(1) + ')');
const hvFirst = HV_DISTRICTS.concat(['hv-all']).map(s => Object.assign({s}, lone(hvListsIn(s), FIRST)));
const hvFirstList = hvRepFam.filter(L => L.items.filter(x => FIRST.test(x.label)).length === 1).map(L => path.basename(L.file) + ':' + L.line + (L.row ? ' ' + L.row : ''));
const hvMultiLong = hvGraded.filter(L => { const g = L.items.filter(x => x.good), b = L.items.filter(x => !x.good); return g.length >= 2 && b.length >= 1 && Math.min(...g.map(x => x.label.length)) > Math.max(...b.map(x => x.label.length)); }).map(L => path.basename(L.file) + ':' + L.line + ' rights ' + L.items.filter(x => x.good).map(x => x.label.length).join('/') + ' wrongs ' + L.items.filter(x => !x.good).map(x => x.label.length).join('/'));
if (report && hvOpts.length) {
  console.log('\nLighterage (' + hvGraded.length + ' graded lists, ' + hvOpts.length + ' options)\n' + 'word'.padEnd(18) + HV_DISTRICTS.concat(['hv-all']).map(s => s.padEnd(19)).join(''));
  for (const [name, re] of CR_WORDS.concat(HV_GROUPS)) console.log(name.padEnd(18) + HV_DISTRICTS.concat(['hv-all']).map(s => fmt(stat(hvScope(s), re)).padEnd(19)).join(''));
  console.log('\nLighterage punctuation and names (enforced)');
  for (const r of hvPunct.concat(hvNameRows)) console.log(r.n.padEnd(26) + pFmt(r.st) + (r.ln ? ' lone ' + loneFmt(r.ln) : '') + (r.la ? ' absent ' + loneFmt(r.la) : '') + (r.ok ? '' : '  OUT'));
  console.log('\nLighterage lone features (enforced)');
  for (const x of hvLf) console.log(x.s.padEnd(12) + lfTop(x.rows, 8).map(r => (r.fail ? '!' : r.flag ? '*' : '') + lfFmt(r)).join(', '));
  console.log('\nLighterage length, both ends (enforced)');
  for (const x of hvLen) console.log(x.s.padEnd(12) + 'lists ' + x.n + '  longest-is-right ' + x.lg + ' (chance ' + x.exp.toFixed(1) + ')  shortest-is-right ' + x.sh + ' (chance ' + x.expSh.toFixed(1) + ')' + (x.ok ? '' : '  OUT'));
  if (hvFails.length) console.log('Lighterage tells:\n  ' + hvFails.join('\n  '));
  if (hvWarns.length) console.log('Lighterage warnings:\n  ' + hvWarns.join('\n  '));
  const hb = hvBand.filter(x => !x.ok); if (hb.length) console.log('Lighterage band:\n  ' + hb.map(x => x.n + ' ' + fmt(x.st)).join('\n  '));
  console.log('\nLighterage rank avoidance, both ends (enforced)');
  for (const x of hvAvoid) console.log(raFmt(x.s, x));
  console.log('\nLighterage word leans (enforced since the slice-2 fix pass): EXTRA words at 70%; any word only or nearly only on one side beyond chance');
  if (HV_EXTRA_FAILS.length) console.log('  EXTRA: ' + HV_EXTRA_FAILS.join('; '));
  for (const x of hvWl) console.log(x.s.padEnd(12) + x.rows.filter(r => r.flag).sort((a, b) => Math.abs(b.z) - Math.abs(a.z)).slice(0, 8).map(r => (r.fail ? '!' : '*') + wlFmt(r)).join(', '));
  console.log('\nLighterage lone openers (enforced)');
  for (const x of hvLo) console.log(x.s.padEnd(12) + x.pop.map(p => p.w + ' ' + loneFmt(p)).join(', ') + (x.right.length ? '  RIGHT LONE: ' + x.right.join('; ') : ''));
  console.log('\nLighterage per-list length extremes (enforced since the slice-3 fix pass)');
  console.log('outliers (right > 1.5x the longest wrong, or < 2/3 of the shortest): ' + (hvStand.length ? hvStand.join('; ') : 'none'));
  console.log('hv-report family: ' + hvRepFam.length + ' lists (' + hvReportRows.length + ' report rows); longest ' + hvRepLen.lg + ' (chance ' + hvRepLen.exp.toFixed(1) + '), shortest ' + hvRepLen.sh + ' (chance ' + hvRepLen.expSh.toFixed(1) + '); ' + raFmt('extremes', hvRepAvoid).trim() + '; right within 10% of the median: ' + (hvRepMedianFails.length ? 'NOT ' + hvRepMedianFails.map(x => x.at + ' ' + x.g + ' vs ' + x.med).join('; ') : 'every list'));
  console.log('hv-triage family: ' + hvTriage.length + ' lists; longest ' + hvTriLen.lg + ' (chance ' + hvTriLen.exp.toFixed(1) + '), shortest ' + hvTriLen.sh + ' (chance ' + hvTriLen.expSh.toFixed(1) + '); ' + raFmt('extremes', hvTriAvoid).trim() + '; right within 10% of the median: ' + (hvMedianFails.length ? 'NOT ' + hvMedianFails.map(x => x.at + ' ' + x.g + ' vs ' + x.med).join('; ') : 'every list'));
  console.log('\nLighterage voice and first person (enforced since the slice-4 fix pass)');
  console.log('voice phrases (lone, report family): ' + (hvPhFails.length ? 'FAIL ' + hvPhFails.join('; ') : 'none beyond chance; strongest ' + hvPh.filter(r => r.n >= PH_N).sort((a, b) => (b.hit - b.exp) - (a.hit - a.exp)).slice(0, 4).map(r => '“' + r.k + '” ' + r.hit + '/' + r.n + ' (chance ' + r.exp.toFixed(1) + ')').join(', ')));
  console.log('lone first person: ' + hvFirst.map(x => x.s + ' ' + loneFmt(x) + (x.ok ? '' : ' OUT')).join(', ') + '; report-family lists with one first-person option: ' + (hvFirstList.join('; ') || 'none'));
  console.log('multi-answer lists, every right longer than every wrong: ' + (hvMultiLong.join('; ') || 'none'));
  // The other end, report only (Decision 11 asked for the longer end; these lists predate it, BACKLOG.md).
  console.log('multi-answer lists, every right shorter than every wrong (report only): ' + (hvGraded.filter(L => { const g = L.items.filter(x => x.good), b = L.items.filter(x => !x.good); return g.length >= 2 && b.length >= 1 && Math.max(...g.map(x => x.label.length)) < Math.min(...b.map(x => x.label.length)); }).map(L => path.basename(L.file) + ':' + L.line).join('; ') || 'none'));
}
if (report) {
  // The earlier editions, measured by the same two checks, report only (slice-2 fix pass); printed here so the report's earlier
  // lines and the rank-avoidance block below are unchanged.
  const thIn = s => s === 'all' ? graded : graded.filter(L => district(L.file) === s), crIn = s => s === 'cr-all' ? crGraded : crGraded.filter(L => district(L.file) === s), chIn = s => s === 'ch-all' ? chGraded : chGraded.filter(L => district(L.file) === s);
  console.log('\nWord leans and lone openers, earlier editions (report only, since the Lighterage slice-2 fix pass)');
  for (const [pops, inn] of [[DISTRICTS.concat(['all']), thIn], [CR_DISTRICTS.concat(['cr-all']), crIn], [CH_DISTRICTS.concat(['ch-all']), chIn]]) for (const s of pops) {
    const wl = wordLeans(inn(s)).filter(r => r.fail), lo = loneOpeners(inn(s));
    console.log(s.padEnd(14) + 'words ' + (wl.length ? wl.sort((a, b) => Math.abs(b.z) - Math.abs(a.z)).map(wlFmt).join(', ') : '-') + ' | lone right openers ' + lo.right.length + (lo.pop.some(p => !p.ok) ? ' | lone ' + lo.pop.filter(p => !p.ok).map(p => p.w + ' ' + loneFmt(p)).join(', ') : ''));
  }
  // Slice 3 fix pass (M-5): the per-list outlier rule, measured for the earlier editions, report only (their content unchanged).
  console.log('\nPer-list length outliers, earlier editions (report only, since the Lighterage slice-3 fix pass)');
  for (const [s, Ls] of [['all', graded], ['cr-all', crGraded], ['ch-all', chGraded]]) { const so = standouts(Ls); console.log(s.padEnd(14) + so.length + (so.length ? ': ' + so.join('; ') : '')); }
}
if (report) {
  // The earlier editions' rank avoidance: measured, never enforced (their content is not changed by this check).
  const thIn = s => s === 'all' ? graded : graded.filter(L => district(L.file) === s), crIn = s => s === 'cr-all' ? crGraded : crGraded.filter(L => district(L.file) === s), chIn = s => s === 'ch-all' ? chGraded : chGraded.filter(L => district(L.file) === s);
  console.log('\nRank avoidance, both ends, earlier editions (report only, since the Lighterage slice-1 review)');
  for (const s of DISTRICTS.concat(['all'])) console.log(raFmt(s, rankAvoid(thIn(s))));
  for (const s of CR_DISTRICTS.concat(['cr-all'])) console.log(raFmt(s, rankAvoid(crIn(s))));
  for (const s of CH_DISTRICTS.concat(['ch-all'])) console.log(raFmt(s, rankAvoid(chIn(s))));
  if (chFinRows.length) console.log(raFmt('ch-packet-rows', rankAvoid(chFinRows.map(r => r.variants.map(v => ({label: v.label, good: !!v.good}))))));
}
if (report) process.exit(0);  // --report prints every population's tables and never fails
const checks = [
  ['source scan found graded lists in every district', DISTRICTS.every(d => graded.some(L => district(L.file) === d))],
  ['source scan found graded lists of every list type', TYPES.every(t => graded.some(L => L.type === t))],
  ['Water Plant stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on the OT groups (' + waterBand.map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', waterBand.every(x => x.ok)],
  ['Council Chambers stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on the leadership words (' + councilBand.map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', councilBand.every(x => x.ok)],
  ['Town Hall stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on the hurry words (G:urgent) in every district, every list type and overall, n>=' + MIN_N + ' (' + thUrgent.filter(x => x.st.n >= MIN_N).map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', thUrgent.every(x => x.ok)],
  ['no tracked word or group leans ' + THRESH * 100 + '% or more to right or wrong (n>=' + MIN_N + ') in any district, any list type, or overall', !fails.length],
];
if (crFiles.length) checks.push(
  ['Crossroads: source scan found graded lists in the prologue, the Library, the School District, the Clinic, Dispatch, the Airport and the finale (' + crGraded.length + ' lists, ' + crOpts.length + ' options)', CR_DISTRICTS.every(d => crGraded.some(L => district(L.file) === d))],
  ['Crossroads: no tracked word or group leans ' + THRESH * 100 + '% or more (n>=' + MIN_N + ') in its districts, its list types or overall', !crFails.length],
  ['Crossroads: no tracked word or group outside ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% (no warnings)', !crWarns.length],
  ['Crossroads stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on its own groups, n>=' + CR_BAND_MIN_N + ' (' + crBand.filter(x => x.st.n >= CR_BAND_MIN_N).map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', crBand.every(x => x.ok)],
  ['Crossroads: no punctuation tell (; : dash parentheses) — within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% from n>=' + PUNCT_BAND_N + ', at chance below it, and the lone-mark pick no better than chance (' + punctRows.map(x => x.n + ' ' + pFmt(x.st) + ' lone ' + loneFmt(x.ln)).join(', ') + ')', punctRows.every(x => x.ok)],
  ['Crossroads: no name tell — options naming a character, Kole, Priya, Dr Vale and Marsh in the School District, Marisol, Weller, Renata Osei, Kowal and Kit in the Clinic, Imogen, Celia, Lionel, Petra and Felix in Dispatch, and Joanna, Callum, Odette, Ansel and Dario at the Airport, and Edda and the finale’s deciders, within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% from n>=' + PUNCT_BAND_N + ', at chance below it (' + nameRows.map(x => x.n + ' ' + pFmt(x.st)).join(', ') + ')', nameRows.every(x => x.ok)],
  ['Crossroads: no lone-feature tell — no word or pattern (weekday, clock time, ID, digit, quote, n’t) that only one option of a list carries is right in ' + LF_RIGHT * 100 + '% of n>=' + LF_N + ' lists or wrong in ' + LF_WRONG * 100 + '% of n>=' + LF_WN + ' beyond chance (' + LF_K + ' sd + ' + LF_C + '); strongest leans: ' + lfRows.map(x => x.s + ' ' + lfTop(x.rows, 3).map(lfFmt).join(', ')).join('; '), !lfFails.length]);
if (chFiles.length) checks.push(
  ['Charter: source scan found graded lists in the prologue, Budget, Suppliers, Policy, the Board report and the finale (' + chGraded.length + ' lists, ' + chOpts.length + ' options)', CH_DISTRICTS.every(d => chGraded.some(L => district(L.file) === d))],
  ['Charter: no tracked word or group leans ' + THRESH * 100 + '% or more (n>=' + MIN_N + ', stem-matched) in its districts, its list types or overall, and none outside ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% (no warnings)', !chFails.length && !chWarns.length],
  ['Charter stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on every Crossroads group and its own (appetite, budget, accept/sign, Board, owner, you, records, tier; exceptions and policy in Policy and overall), n>=' + CR_BAND_MIN_N + ' (' + chBand.filter(x => x.st.n >= CR_BAND_MIN_N).map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', chBand.every(x => x.ok)],
  ['Charter: no punctuation tell (; : dash parentheses), the lone-mark and lone-absence picks no better than chance (' + chPunct.map(x => x.n + ' ' + pFmt(x.st) + ' lone ' + loneFmt(x.ln) + ' absent ' + loneFmt(x.la)).join(', ') + ')', chPunct.every(x => x.ok)],
  ['Charter: no name tell — any named character, and Edda, Marit, Ivor, Celia, Joanna, Beatriz, Noor, Ilka, Strand, the deciders together and the suppliers together (' + chNameRows.map(x => x.n + ' ' + pFmt(x.st)).join(', ') + ')', chNameRows.every(x => x.ok)],
  ['Charter: the intake write-ups (CH_POL_INTAKE, the scorecard’s rows) are scanned: ' + chGraded.filter(L => /^policy-data/.test(path.basename(L.file)) && L.items.some(x => /^(Marit’s|Edda’s|The CISO’s|Open:|Expired)/.test(x.label)) && L.items.length === 4 && L.items.some(x => / · |PATCH-01/.test(x.label))).length + ' lists (3 expected)', chGraded.filter(L => /^policy-data/.test(path.basename(L.file)) && L.items.some(x => /^(Marit’s|Edda’s|The CISO’s|Open:|Expired)/.test(x.label)) && L.items.length === 4 && L.items.some(x => / · |PATCH-01/.test(x.label))).length === 3],
  ['Charter: the Board report’s rows (CH_REP_ROWS, the lines the scorecard grades) are scanned: ' + chRepRowLists.length + ' lists, of ' + chRepRowCount + ' rows in the source, each with exactly one supported wording', chRepRowCount > 0 && chRepRowLists.length === chRepRowCount && chRepRowLists.every(L => L.items.filter(x => x.good).length === 1)],
  ['Charter: the Board report’s wordings cite as many records as the supported one, row by row (' + (chRepRefRows.length ? 'unequal: ' + chRepRefRows.join(', ') : chRepRank.n + ' rows equal') + '), and the editor shows no record list per wording', chRepRank.n > 0 && !chRepRefRows.length && !chRepEditorRefs],
  ['Charter: no length tell in the Board report’s rows — the supported wording is the longest or second-longest in ' + chRepRank.top2 + ' of ' + chRepRank.n + ' rows (chance ' + chRepRank.exp.toFixed(1) + '), and the shortest or third-longest or lower in ' + chRepRank.low + ' (at least a third)', chRepRank.n > 0 && chRepRank.top2 <= Math.ceil(chRepRank.exp) && chRepRank.low * 3 >= chRepRank.n],
  ['Charter: the finale’s facts packets (CH_FIN_PACKETS, the rows the scorecard grades) are scanned: ' + chFinRowLists.length + ' lists, of ' + chFinRows.length + ' rows in the source, each with exactly one supported wording', chFinRows.length > 0 && chFinRowLists.length === chFinRows.length && chFinRowLists.every(L => L.items.filter(x => x.good).length === 1)],
  ['Charter: the packets’ wordings cite as many records as the supported one, row by row (' + (chFinRefRows.length ? 'unequal: ' + chFinRefRows.join(', ') : chFinRank.n + ' rows equal') + '), and the packet editor shows no record list per wording', chFinRank.n > 0 && !chFinRefRows.length && !chFinEditorRefs],
  ['Charter: no length tell in the packets’ rows — the supported wording is the longest or second-longest in ' + chFinRank.top2 + ' of ' + chFinRank.n + ' rows (chance ' + chFinRank.exp.toFixed(1) + '), and the shortest or third-longest or lower in ' + chFinRank.low + ' (at least a third)', chFinRank.n > 0 && chFinRank.top2 <= Math.ceil(chFinRank.exp) && chFinRank.low * 3 >= chFinRank.n],
  ['Charter: no length tell at either end of the packets’ rows — the supported wording is the longest in ' + chFinRank.lg + ' and the shortest in ' + chFinRank.sh + ' of ' + chFinRank.n + ' rows (chance ' + chFinRank.expEnd.toFixed(1) + ' each; at most chance + 1)', chFinRank.n > 0 && chFinRank.lg <= Math.ceil(chFinRank.expEnd) + 1 && chFinRank.sh <= Math.ceil(chFinRank.expEnd) + 1],
  ['Charter: no length tell in the Disclosure terminals and the Board’s questions (CH_FIN_DOJO, CH_FIN_BOARD_SPECS, CH_FIN_SENT_QS: ' + chFinQs.n + ' lists, ' + chFinQs.sent + ' on the packets as sent) — the right answer is the longest in ' + chFinQs.lg + ' (at most chance, ' + chFinQs.exp.toFixed(1) + ', rounded up) and the shortest in ' + chFinQs.sh + ' (at most chance + 1)', chFinQs.n >= 6 && chFinQs.sent === 6 && chFinQs.lg <= Math.ceil(chFinQs.exp) && chFinQs.sh <= Math.ceil(chFinQs.exp) + 1],
  ['Charter: no lone-feature tell (the same rule as Crossroads); strongest leans: ' + chLf.map(x => x.s + ' ' + lfTop(x.rows, 3).map(lfFmt).join(', ')).join('; '), !chLfFails.length]);
if (hvFiles.length) checks.push(
  ['Lighterage: source scan found graded lists in the prologue and Fennerby (' + hvGraded.length + ' lists, ' + hvOpts.length + ' options)', HV_DISTRICTS.every(d => hvGraded.some(L => district(L.file) === d))],
  ['Lighterage: no tracked word or group leans ' + THRESH * 100 + '% or more (n>=' + MIN_N + ', stem-matched) in its districts, its list types or overall, and none outside ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% (no warnings)', !hvFails.length && !hvWarns.length],
  ['Lighterage stays within ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '% on every Crossroads and Charter group and its own (hours, client, letter, practice, writing, town), n>=' + CR_BAND_MIN_N + ' (' + hvBand.filter(x => x.st.n >= CR_BAND_MIN_N).map(x => x.n + ' ' + fmt(x.st)).join(', ') + ')', hvBand.every(x => x.ok)],
  ['Lighterage: no punctuation tell (; : dash parentheses), the lone-mark and lone-absence picks no better than chance (' + hvPunct.map(x => x.n + ' ' + pFmt(x.st) + ' lone ' + loneFmt(x.ln) + ' absent ' + loneFmt(x.la)).join(', ') + ')', hvPunct.every(x => x.ok)],
  ['Lighterage: no name or record tell — any named character, Rowena, Wenna, Hugh, Neve, Councillor Bly, the mayor, the deciders together, Thackmoor, the Compact, and the record IDs, each also as the lone mark (' + hvNameRows.map(x => x.n + ' ' + pFmt(x.st) + ' lone ' + loneFmt(x.ln)).join(', ') + ')', hvNameRows.every(x => x.ok)],
  ['Lighterage: no length tell at either end — in each district and overall, the right answer is the longest in no more lists than chance (rounded up) and the shortest in no more than chance + 1, and neither so seldom that ruling it out wins (within 2 sd + 1 of chance) (' + hvLen.map(x => x.s + ' longest ' + x.lg + ' (' + x.exp.toFixed(1) + '), shortest ' + x.sh + ' (' + x.expSh.toFixed(1) + ')').join('; ') + ')', hvLen.every(x => x.ok)],
  ['Lighterage: the engagement letters’ rows (HV_LETTER_ROWS and, since slice 2, the co-op’s HVC_LETTER_ROWS: the lines the scorecards grade) are scanned: ' + hvRowLists.length + ' lists, of ' + hvRows.length + ' rows in the source, each with exactly one sound wording; no wording cites a record and the editor shows none', hvRows.length > 0 && hvRowLists.length === hvRows.length && hvRowLists.every(L => L.items.filter(x => x.good).length === 1) && !hvRowRefs.length && !hvEditorRefs],
  ['Lighterage: no length tell in the letter’s rows — the sound wording is the longest or second-longest in ' + hvRank.top2 + ' of ' + hvRank.n + ' rows (chance ' + hvRank.exp.toFixed(1) + '), and the shortest or third-longest or lower in ' + hvRank.low + ' (at least a third)', hvRank.n > 0 && hvRank.top2 <= Math.ceil(hvRank.exp) && hvRank.low * 3 >= hvRank.n],
  ['Lighterage: no two-sided rank avoidance — in each district, overall and in the letter’s rows, the right answer sits at a length extreme (the longest or the shortest) in at least chance - 2 sd of its single-answer lists (' + hvAvoid.map(x => x.s + ' ' + x.hit + ' of ' + x.n + ' (chance ' + x.exp.toFixed(1) + ', floor ' + x.floor.toFixed(1) + ')').join('; ') + ')', hvAvoid.every(x => x.ok)],
  ['Lighterage: no lone-feature tell (the same rule as Crossroads and Charter); strongest leans: ' + hvLf.map(x => x.s + ' ' + lfTop(x.rows, 3).map(lfFmt).join(', ')).join('; '), !hvLfFails.length],
  ['Lighterage (slice 2 fix pass, M-10): no reported word (only, operator, every, now, compare, risk, owner, council and the rest of EXTRA) leans 70% or more at n>=' + MIN_N + ' in a district, a list type or overall (' + (HV_EXTRA_FAILS.join('; ') || 'none') + ')', !HV_EXTRA_FAILS.length],
  ['Lighterage (slice 2 fix pass, M-10): no word sits only, or all but once, in right answers or in wrong ones beyond chance (n>=' + WL_N + ', lean 70%, ' + WL_K + ' sd) (' + (hvWlFails.join('; ') || 'none') + ')', !hvWlFails.length],
  ['Lighterage (slice 2 fix pass, M-10): no list’s right answer is its only option opening “Yes”, “No” or “Nothing”, and the lone opener is no better than chance either way (' + (hvLoFails.join('; ') || 'none') + ')', !hvLoFails.length],
  ['Lighterage (slice 3 fix pass, M-5): no single list gives its right answer away by length: in every single-answer list of three or more the right answer is at most 1.5 times the longest wrong option and at least two thirds of the shortest (' + (hvStand.join('; ') || 'none') + ')', !hvStand.length],
  ['Lighterage (slice 3 fix pass, M-5): the triage-week family (' + hvTriage.length + ' lists: the order, the note, Audra, Fennerby’s week, Edda’s reading and its carried lines, the three puzzles) passes the length checks as a family: the right answer the longest in ' + hvTriLen.lg + ' (at most ' + Math.ceil(hvTriLen.exp) + '), the shortest in ' + hvTriLen.sh + ' (at most ' + (Math.ceil(hvTriLen.expSh) + 1) + '), at an extreme in ' + hvTriAvoid.hit + ' (floor ' + hvTriAvoid.floor.toFixed(1) + '), and in each list within 10% of its median length (' + (hvMedianFails.map(x => x.at + ' ' + x.g + ' vs ' + x.med).join('; ') || 'every list') + ')', hvTriage.length >= 12 && hvTriLen.ok && hvTriAvoid.ok && !hvMedianFails.length],
  ['Lighterage (slice 4): the report builder’s rows are scanned, built by the game’s own RN_ROWS for each client’s two fixture records (' + hvReportRows.length + ' distinct row lists, each with exactly one sound wording), and the source fragments they come from are not read twice', hvReportRows.length >= 40 && hvReportRows.every(L => L.items.filter(x => x.good).length === 1) && !hvGraded.some(L => /renew-data\.js$/.test(L.file) && ['RN_TEXT', 'miss', 'hours'].includes(L.top))],
  ['Lighterage (slice 4 fix pass, M-7): no voice phrase gives the answer away: no 2- or 3-word phrase holding the practice’s voice (the practice, we, us, our, ours, I, my, me, suggest, recommend) that only one option of a report-family list carries is right in 70% of n>=' + PH_N + ' lists or wrong in 90% of n>=' + PH_WN + ' beyond chance (' + PH_K + ' sd + ' + PH_C + ') (' + (hvPhFails.join('; ') || 'none') + ')', !hvPhFails.length],
  ['Lighterage (slice 4 fix pass, M-7): the lone first-person mark (we, us, our, ours) is no better than chance either way in any district or overall (' + hvFirst.map(x => x.s + ' ' + loneFmt(x)).join(', ') + '), and no report-family list has exactly one option in the first person (' + (hvFirstList.join('; ') || 'none') + ')', hvFirst.every(x => x.ok) && !hvFirstList.length],
  ['Lighterage (slice 4 fix pass, Decision 11): in no list with two or more right options are the right ones all longer than every wrong one (' + (hvMultiLong.join('; ') || 'none') + ')', !hvMultiLong.length],
  ['Lighterage (slice 4): the report and renewal family (' + hvRepFam.length + ' lists: the report’s rows, the Board’s standing rounds, Audra, the three puzzles) passes the length checks as a family: the right answer the longest in ' + hvRepLen.lg + ' (at most ' + Math.ceil(hvRepLen.exp) + '), the shortest in ' + hvRepLen.sh + ' (at most ' + (Math.ceil(hvRepLen.expSh) + 1) + '), at an extreme in ' + hvRepAvoid.hit + ' (floor ' + hvRepAvoid.floor.toFixed(1) + '), and in each list within 10% of its median length (' + (hvRepMedianFails.map(x => x.at + ' ' + x.g + ' vs ' + x.med).join('; ') || 'every list') + ')', hvRepFam.length >= 45 && hvRepLen.ok && hvRepAvoid.ok && !hvRepMedianFails.length]);
if (warns.length) console.log('WARN thin margin (outside ' + Math.round((1 - WARN) * 100) + '–' + WARN * 100 + '%, not a failure):\n  ' + warns.join('\n  '));
for (const [n, ok] of checks) console.log((ok ? 'PASS ' : 'FAIL ') + n);
if (fails.length) console.log('  ' + fails.join('\n  '));
if (crFails.length || crWarns.length) console.log('  Crossroads: ' + crFails.concat(crWarns).join('\n  Crossroads: '));
const crBad = crBand.filter(x => !x.ok); if (crBad.length) console.log('  Crossroads band: ' + crBad.map(x => x.n + ' ' + fmt(x.st)).join(', '));
if (lfFails.length) console.log('  Crossroads lone features: ' + lfFails.join(', '));
if (chFails.length || chWarns.length) console.log('  Charter: ' + chFails.concat(chWarns).join('\n  Charter: '));
const chBad = chBand.filter(x => !x.ok); if (chBad.length) console.log('  Charter band: ' + chBad.map(x => x.n + ' ' + fmt(x.st)).join(', '));
if (chLfFails.length) console.log('  Charter lone features: ' + chLfFails.join(', '));
if (hvFails.length || hvWarns.length) console.log('  Lighterage: ' + hvFails.concat(hvWarns).join('\n  Lighterage: '));
const hvBad = hvBand.filter(x => !x.ok); if (hvBad.length) console.log('  Lighterage band: ' + hvBad.map(x => x.n + ' ' + fmt(x.st)).join(', '));
if (hvLfFails.length) console.log('  Lighterage lone features: ' + hvLfFails.join(', '));
const hvPBad = hvPunct.concat(hvNameRows).filter(x => !x.ok); if (hvPBad.length) console.log('  Lighterage punctuation/names: ' + hvPBad.map(x => x.n + ' ' + pFmt(x.st) + (x.ln ? ' lone ' + loneFmt(x.ln) : '')).join(', '));
const hvLBad = hvLen.filter(x => !x.ok); if (hvLBad.length) console.log('  Lighterage length: ' + hvLBad.map(x => x.s + ' longest ' + x.lg + '/' + x.n + ' (' + x.exp.toFixed(1) + ') shortest ' + x.sh + ' (' + x.expSh.toFixed(1) + ')').join(', '));
const chPBad = chPunct.concat(chNameRows).filter(x => !x.ok); if (chPBad.length) console.log('  Charter punctuation/names: ' + chPBad.map(x => x.n + ' ' + pFmt(x.st) + (x.ln ? ' lone ' + loneFmt(x.ln) : '')).join(', '));
const pBad = punctRows.concat(nameRows).filter(x => !x.ok); if (pBad.length) console.log('  Crossroads punctuation/names: ' + pBad.map(x => x.n + ' ' + pFmt(x.st) + (x.ln ? ' lone ' + loneFmt(x.ln) : '')).join(', '));
process.exit(checks.every(c => c[1]) ? 0 : 1);
