#!/bin/bash
# Lighterage slice 3 fix pass, stage 5 (3 of 3), the phone bots, last and alone (no other bot running; no cap under 45 minutes).
cd /home/claude/uptime
L=/home/claude/uptime/docs/design/ed4s3fix/logs/phone
rm -rf $L; mkdir -p $L; export UPTIME_OUT=/tmp/claude-0/-home-claude/421336b5-c366-50f1-a250-50a96efa96de/scratchpad/out; mkdir -p $UPTIME_OUT
echo "start $(date -u '+%Y-%m-%d %H:%M:%S UTC')" > $L/summary.txt
echo "other bots before phone: $(pgrep -f 'node tests/bot' | wc -l)" >> $L/summary.txt
run() { n=$1; shift; s=$(date +%s); "$@" > $L/$n.log 2>&1; echo "$n exit $? $(( $(date +%s)-s ))s" >> $L/summary.txt; }
run phone-th node tests/bot.js phone $UPTIME_OUT/pth
run phone-crm env UPTIME_EDITION=crossroads TRACK=manager node tests/bot.js phone $UPTIME_OUT/pcrm
run phone-crd env UPTIME_EDITION=crossroads TRACK=dfir node tests/bot.js phone $UPTIME_OUT/pcrd
run phone-ch env UPTIME_EDITION=charter node tests/bot.js phone $UPTIME_OUT/pch
run phone-hv env UPTIME_EDITION=lighterage node tests/bot.js phone $UPTIME_OUT/phv
echo "PHONE DONE $(date -u '+%Y-%m-%d %H:%M:%S UTC')" >> $L/summary.txt
