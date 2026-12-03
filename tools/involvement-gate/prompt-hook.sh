#!/bin/sh
# the involvement gate's prompt hook (UserPromptSubmit). it runs on every prompt shalev types, so only a prompt
# naming story-done reaches the gate: if the gate can't start (no uv, a broken import), that prompt is blocked
# and every other prompt still gets through. the python gate decides whether it really is a /story-done call.
input=$(cat)
case "$input" in
  *story-done*) ;;
  *) exit 0 ;;
esac
printf '%s' "$input" \
  | uv run --quiet --frozen --project "$CLAUDE_PROJECT_DIR/tools/involvement-gate" python -m involvement_gate.close_gate \
  || exit 2
