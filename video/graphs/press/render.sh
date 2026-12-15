#!/bin/bash
# Render the two illustrated trials without changing any existing reel presets.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -f "$work/包.wav" "$work/学.wav"; rmdir "$work"' EXIT
for hub in 包 学; do
  node press/score.mjs "$hub" "$work/$hub.wav"
  node render.mjs "$hub" --stage press/index.html --palette paper \
    --out social/graphs/hsk2-tests/5th --crf 16 --audio "$work/$hub.wav" "$@"
done
