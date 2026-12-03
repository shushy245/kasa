# 0003 - the ci provider

- **status:** accepted
- **date:** 2026-12-03 (accepted: 2026-12-03)
- **workplan phase:** 0.1
- **bible sections and screens:** none directly. goals §6 (the decision log and its checks), §9 ($0 setup)
- **interview question it maps to:** how do you keep ci fast, cheap and trustworthy as a codebase grows?

## context

ci is the service that runs lint, types and tests for both languages on every push, plus secret and dependency scanning, both design checks and the sha256 check (workplan 0.1). adr 0001 picked nx, so ci runs only what a change affects. money is $0 (goals §9). the repo lives on github and is public. switching later means rewriting every workflow file and its secrets, so it's a crossroads.

## options

1. **github actions** - the ci built into github, configured by yaml files in `.github/workflows/`.
2. **gitlab ci** - gitlab's ci, run on a mirror of the github repo.
3. **self-hosted** - woodpecker or jenkins, running in kasa's own docker compose on the laptop.

also looked at: circleci (a free monthly credit allowance, a separate account and app) and buildkite (bring your own machines). both sit between options 1 and 3.

## trade-offs

| question | 1. github actions | 2. gitlab ci | 3. self-hosted |
| --- | --- | --- | --- |
| cost at $0 | free, no minute cap, for a public repo on standard runners | free tier of 400 minutes a month (medium confidence) | free; costs laptop time and power |
| runs when the laptop is off | yes | yes | no |
| setup | none beyond the yaml | a mirror, plus a second account and its secrets | a server, its upgrades and its storage |
| nx support | official actions for the "affected" base commit and caching | works, by hand | works, by hand |
| what you learn | the tool most teams use | a second widespread dialect | running ci yourself: runners, isolation, upgrades |
| lock-in | medium: yaml and marketplace actions are github's | medium: yaml is gitlab's | low for woodpecker, whose config is plain |

## scale

kasa's ci will run about 6 apps and 10 packages by m5, with nx skipping what didn't change. github's free plan runs up to 20 jobs at once, with a 6-hour cap per job (medium confidence). the first bottleneck is likely the install step (pnpm and uv), not the tests, until caching is on. this phase records ci duration as its first number.

## challenges

- **a public repo leaks what ci prints.** a secret echoed into a log is public. pull requests from forks get no secrets, which is correct, and `pull_request_target` undoes that if misused.
- **marketplace actions are third-party code** with write access to ci. pinning each by its commit hash stops a hijacked tag from running.
- **ci drifting from local checks.** ci must call the same nx targets the commit hook does, or one passes while the other fails.
- the free terms are a vendor's policy and can change. github changed runner pricing before.

## hardest part

nx "affected" needs the right base commit. on trunk-based pushes to main, that's the last commit whose ci passed, not the previous commit. get it wrong and ci skips a broken package and reports green.

## decision (mine)

go with github actions, it needs to be free or very cheap

## what would change my mind (mine)

if i find circleci better for my needs

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## explain-back

_after acceptance, claude asks 2-3 drill-down questions an interviewer would ask. my answers go here._

1. **q:** your "what would change my mind" says "if i find circleci better for my needs". an interviewer asks: better how? name one or two things you'd measure that would make you switch.
   **a:** cheaper, more reliable, less bugs, less overhead in config
2. **q:** ci runs only what a change affects, by comparing against an earlier commit. on a push straight to main, which commit should it compare against, and why?
   **a:** skipped.
