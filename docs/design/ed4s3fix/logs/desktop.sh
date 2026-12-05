#!/bin/bash
# Lighterage slice 3 fix pass, stage 5 (2 of 3), the desktop bots (Town Hall; Crossroads manager and DFIR, each to the ending and New Game+;
# Charter, and CHSEND=late and CHSEND=via; Lighterage), then GAMER=1.
cd /home/claude/uptime
L=/home/claude/uptime/docs/design/ed4s3fix/logs/desktop
rm -rf $L; mkdir -p $L; export UPTIME_OUT=/tmp/claude-0/-home-claude/421336b5-c366-50f1-a250-50a96efa96de/scratchpad/out; mkdir -p $UPTIME_OUT
run() { n=$1; shift; s=$(date +%s); "$@" > $L/$n.log 2>&1; echo "$n exit $? $(( $(date +%s)-s ))s" >> $L/summary.txt; }
echo "start $(date -u '+%Y-%m-%d %H:%M:%S UTC')" > $L/summary.txt
run bot-th node tests/bot.js desktop $UPTIME_OUT/bth
run bot-crm env UPTIME_EDITION=crossroads TRACK=manager node tests/bot.js desktop $UPTIME_OUT/bcrm
run bot-crd env UPTIME_EDITION=crossroads TRACK=dfir node tests/bot.js desktop $UPTIME_OUT/bcrd
run bot-ch env UPTIME_EDITION=charter node tests/bot.js desktop $UPTIME_OUT/bch
run bot-ch-late env UPTIME_EDITION=charter CHSEND=late node tests/bot.js desktop $UPTIME_OUT/bchlate
run bot-ch-via env UPTIME_EDITION=charter CHSEND=via node tests/bot.js desktop $UPTIME_OUT/bchvia
run bot-hv env UPTIME_EDITION=lighterage node tests/bot.js desktop $UPTIME_OUT/bhv
run bot-gamer env GAMER=1 node tests/bot.js desktop $UPTIME_OUT/bgamer
echo "DESKTOP DONE $(date -u '+%Y-%m-%d %H:%M:%S UTC')" >> $L/summary.txt
