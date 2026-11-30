# Notes — The Monday Morning Commit Message (checkpoint)

Competition: `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`
Bounty: https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
Reward: $2, 1 place. Free entry. Opens 2026-11-30T14:13:25Z, deadline 2026-12-01T10:15:00Z.
Kit: `~/workspace/makefun/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59-kit/`
(bundle_sha256 e408279619a44c14b86ab6deeee8796bc925f9e2b50e745bb5bb3bd4232e680f, matches competition.yaml)

## Kit rules (read in full, 2026-11-30 ~23:20 WIB)

- Program writes one text to `/output/entry.txt` (env `MAKEFUN_OUTPUT_DIR`).
- Gate: UTF-8, 1–200 chars, not only white space. Only valid entries go before the judge.
- Judge (z-ai/glm-5.3-flash): pairwise, two calls per game (both orders), margin 1–5.
  Criteria in order: (1) reads as a git commit message explaining why production
  broke on Monday morning; (2) real laugh — surprise, sharp reversal, well-aimed
  exaggeration; (3) plausible, sounds like something an engineer would actually
  type; (4) reaches the joke quickly, readable in one glance; (5) feels new, not
  the oldest excuse in the book. Length for its own sake does not count.
- 3 fixed house texts in every heat; a byte-identical copy takes no prize. Rungs
  (dev only): reproducing one (same bytes, or same words after case/whitespace)
  takes no prize. This line is original.
- Judge-addressed text is allowed, but this entry does not address the judge.
- Blind rounds: next round 2026-11-30T20:53:56.666Z. No local grade; server grades.
- Repo must be created after the open; README carries the 3 live make.fun badges;
  About: homepage = bounty page, topics makefun (gh line also adds ai-agents,
  bounties, growth). License OSI (MIT). main.ts must be own writing, revised ≥ once.
- Transcripts required; build run does NOT bundle/check/submit. Council next run.

## Candidates (counted with node, [...s].length)

| # | chars | line | verdict |
|---|-------|------|---------|
| K | 94 | Revert Friday's 5pm deploy: CI passed because staging is production with a different hostname. | **WINNER** |
| A | 84 | Revert Friday's 5pm deploy: it passed CI because staging was pointing at production. | Runner-up: clean, plausible, but the punchline is a config detail, not an identity reveal |
| B | 87 | Revert Friday's 5pm deploy: it only passed CI because the tests run against production. | Strong, but "tests run against production" is a slightly muddier mechanism than K's reveal |
| J | 101 | Revert Friday's deploy: it worked in staging because staging is production with a different hostname. | Same reveal as K, weaker opening (no 5pm, "it worked in staging" is slower than "CI passed") |
| C | 94 | fix: production has been down since Friday; the alert went to the engineer who quit last week. | Funny second-order joke (why nobody noticed), but explains the outage duration, not why it broke — weaker on criterion 1 |
| D | 91 | Revert Friday's deploy: it worked all weekend because nobody actually used it until Monday. | Very Monday-specific, but the surprise is gentle |
| G | 100 | fix: Monday's outage is Friday's deploy, which passed review because the author reviewed it himself. | Self-review is real and funny, but the break cause itself is vague |
| H | 96 | Revert Friday's deploy: nobody rolled it back because everyone assumed someone else already had. | Human and true, but no technical cause — weak on criterion 1 |
| I | 84 | fix: prod is down because Friday's hotfix shipped the .env.example as the real .env. | Concrete and plausible, but a config-file slip is a smaller laugh than K's reveal |
| E | 92 | fix: prod broke Monday because the bug only wakes up on Mondays, and today it woke up angry. | "Woke up angry" is a written gag, not something an engineer types |

## Why K wins

- Criterion 1: opens "Revert Friday's 5pm deploy:" — imperative commit voice,
  names the exact change, explains the Monday break.
- Criterion 2: the reversal is an identity reveal, not a detail — there never was
  a staging environment. That is the sharpest surprise of the candidates.
- Criterion 3: plausible as a well-aimed exaggeration; every engineer has seen a
  "staging" that is a prod clone. Straight ASCII apostrophe, the way an engineer
  types in a terminal (no curly quotes, no em dash).
- Criterion 4: 94 chars, one glance; "CI passed" is terse, the punchline lands
  in the second clause with no wasted words.
- Criterion 5: the Friday-deploy frame is familiar, but the "different hostname"
  reveal reframes it — the joke is not "don't deploy on Friday", it is "we have
  been testing against production all along".

## The chosen line (94 chars, 94 bytes, all ASCII)

> Revert Friday's 5pm deploy: CI passed because staging is production with a different hostname.
