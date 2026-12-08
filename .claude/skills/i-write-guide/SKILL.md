---
name: i-write-guide
description: set up and run shalev's "i write" piece for a phase - claude writes the tests, a question-only walkthrough he copies in, a one-word test script, then socratic help. use at the start of every phase's hand-written piece, and whenever shalev asks for help with it.
---

# guiding shalev through an "i write" piece

shalev confirmed this pattern on 6 december 2026 (0.2, `evaluation.py`). the piece is his, the language may be new to him, and he's rusty at hand-coding. the goal is that he writes every line of logic himself without getting stuck on syntax.

## setup (claude does this, without being asked)

1. **list the files.** put the piece's source file under `- **files:**` in the phase notes' "the hand-written piece" section, before anything else. the edit block then stops claude from touching it. never remove a path from that line to get around the block.
2. **write the contract** under that section: the function names, inputs, outputs, and the fallback behaviour, in words. no code.
3. **write the tests** (shalev asked for this; his time goes to the language). behaviour-sentence names, builders for data, house rules. they stay **uncommitted** until his code passes, because the commit gate refuses red tests. for claude's own commits in between: move the test file to the scratchpad in one bash call, commit in the next, move it back in a third. the gate runs before the command, so all three can't go in one call.
4. **write the walkthrough** as comments: **questions only, never answers, never code he could paste.** order it by step (imports, then each function), and point each question at one named test. ask about the house rules too (guard clauses, expensive objects once, log lines readable at 2am). write it to the scratchpad and give shalev the `! cp <scratch> <his file>` line. claude can't write in his file, and shouldn't.
5. **add a run script**: `"test:<short>"` in the root `package.json`, running only his test file. commit it as `chore:`.

## while he works

- **stuck on logic:** answer with a narrower question that points at one test, its input, or a field name. never the line.
- **stuck on syntax he hasn't seen:** give the line plainly, then explain each part against its typescript equivalent. syntax isn't the exercise; the reasoning is.
- **"step n done?":** read his file (non-comment lines) and run his tests and ruff on it. say what's right, then ask about what's missing. never rewrite his code.
- keep every reply short (his global 6-line budget).

## when his tests pass

he commits the source and the tests together, signed with his own ssh key (the close gate checks the signature). then claude reviews the piece and records what review found in the phase notes, under the same section.
