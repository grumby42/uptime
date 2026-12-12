#!/bin/bash
# Lighterage slice 4 fix pass, stage 5 (1 of 3), every suite, then lentell/tells2 and the tells report against the baseline (ed4s4fix/base).
cd /home/claude/uptime
L=/home/claude/uptime/docs/design/ed4s4fix/logs/suites
rm -rf $L; mkdir -p $L; export UPTIME_OUT=/tmp/claude-0/-home-claude/421336b5-c366-50f1-a250-50a96efa96de/scratchpad/out; mkdir -p $UPTIME_OUT
run() { n=$1; shift; s=$(date +%s); "$@" > $L/$n.log 2>&1; echo "$n exit $? $(( $(date +%s)-s ))s" >> $L/summary.txt; }
echo "start $(date -u '+%Y-%m-%d %H:%M:%S UTC')" > $L/summary.txt
for t in frontdesk mailroom clerks market records basement server water council quiet crossroads charter lighterage layout modalfit highlight doors sprites settings tells; do run $t node tests/$t.js; done
run highlight-charter env UPTIME_EDITION=charter node tests/highlight.js
run doors-crossroads env UPTIME_EDITION=crossroads node tests/doors.js
run doors-charter env UPTIME_EDITION=charter node tests/doors.js
run highlight-hv env UPTIME_EDITION=lighterage node tests/highlight.js
run doors-hv env UPTIME_EDITION=lighterage node tests/doors.js
node tests/tells.js --report > $L/tells_report.txt 2>&1
run lentell node tools/lentell.js
run tells2 node tools/tells2.js
B=/home/claude/uptime/docs/design/ed4s4fix/base
{ cmp <(head -585 $L/tells_report.txt) <(head -585 $B/tells_report.txt) && echo "tells report lines 1-585 (Town Hall, Crossroads, Charter): byte-identical to the baseline"
  cmp <(sed -n '/^Rank avoidance, both ends, earlier editions/,$p' $L/tells_report.txt) <(sed -n '/^Rank avoidance, both ends, earlier editions/,$p' $B/tells_report.txt) && echo "tells report, earlier editions' rank-avoidance block: byte-identical to the baseline"
  cmp <(head -22 $L/lentell.log) <(head -22 $B/lentell.txt) && echo "lentell lines 1-22 (the earlier editions): byte-identical to the baseline"
  cmp <(head -23 $L/tells2.log) <(head -23 $B/tells2.txt) && echo "tells2 lines 1-23 (the earlier editions): byte-identical to the baseline"; } >> $L/summary.txt 2>&1
echo "SUITES DONE $(date -u '+%Y-%m-%d %H:%M:%S UTC')" >> $L/summary.txt
