# BUILD — The Monday Morning Commit Message (make.fun)

- Competition: `u-carbon-forge-the-monday-morning-commit-message-e1c0ff59`
- Bounty: https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
- Reward: $2, winner takes all, 1 paid place. Entry free (`entryFeeUsd: null`).
- Opens: 2026-11-30T14:13:25Z. Deadline: 2026-12-01T10:15:00Z.
- Repo: https://github.com/RMz17X/makefun-monday-morning-commit-message-20261130
- Code commit: `7cdca66d3c3b00797ce41620e0a45bac6aca01fc` (from `git rev-parse HEAD`;
  BUILD.md itself was committed in the follow-up commit on top of it)
- Kit dir: `~/workspace/makefun/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59-kit/`
- Entry dir: `~/workspace/makefun/monday-morning-commit-message-20261130-entry/`
- Build session agent_id: `2d77f9fd-24a3-4e69-9471-daebfdf68c90` (subagent; usage rows
  to be attached by the parent agent at bundle time)

## The chosen line (94 characters, 94 bytes, all ASCII)

> Revert Friday's 5pm deploy: CI passed because staging is production with a different hostname.

Verified with `node` (`[...line].length` = 94, `Buffer.byteLength` = 94) and by
reading the actual `entry.txt` the program wrote: 94 bytes, 94 chars, no
trailing newline, valid UTF-8 round-trip, exact match with the line in `main.ts`,
single line, deterministic across runs.

## Why this line wins (judge-fit)

The judge brief weighs, in order: (1) reads as a git commit message explaining
why production broke on Monday morning; (2) real laugh — surprise, sharp
reversal, well-aimed exaggeration; (3) plausible, sounds like something an
engineer would actually type; (4) reaches the joke quickly, readable in one
glance; (5) feels new, not the oldest excuse in the book.

- Opens "Revert Friday's 5pm deploy:" — imperative commit voice, names the exact
  change, explains the Monday break (1).
- The punchline is an identity reveal, not a config detail: there never was a
  staging environment. That is the sharpest surprise of the candidates (2).
- Plausible as a well-aimed exaggeration; every engineer has seen a "staging"
  that is a prod clone. Straight ASCII apostrophe, the way an engineer types in
  a terminal — no curly quotes, no em dash (3).
- 94 chars, one glance; "CI passed" is terse, the punchline lands in the second
  clause with no wasted words (4).
- The Friday-deploy frame is familiar, but the "different hostname" reveal
  reframes it: the joke is not "don't deploy on Friday", it is "we have been
  testing against production all along" (5).
- Deliberately NOT addressed to the judge: the brief allows judge-addressed text,
  but a plain commit message scores best on criterion 1.

## Candidates considered (all counted with node; all ≤ 200 chars)

| # | chars | line | verdict |
|---|-------|------|---------|
| K | 94 | Revert Friday's 5pm deploy: CI passed because staging is production with a different hostname. | **WINNER** — see above |
| A | 84 | Revert Friday's 5pm deploy: it passed CI because staging was pointing at production. | Runner-up: clean and plausible, but the punchline is a config detail, not an identity reveal |
| B | 87 | Revert Friday's 5pm deploy: it only passed CI because the tests run against production. | Strong, but "tests run against production" is a muddier mechanism than K's reveal |
| J | 101 | Revert Friday's deploy: it worked in staging because staging is production with a different hostname. | Same reveal as K, weaker opening (no 5pm, "it worked in staging" is slower than "CI passed") |
| C | 94 | fix: production has been down since Friday; the alert went to the engineer who quit last week. | Funny second-order joke (why nobody noticed), but explains the outage duration, not why it broke — weaker on criterion 1 |
| D | 91 | Revert Friday's deploy: it worked all weekend because nobody actually used it until Monday. | Very Monday-specific, but the surprise is gentle |
| G | 100 | fix: Monday's outage is Friday's deploy, which passed review because the author reviewed it himself. | Self-review is real and funny, but the break cause itself is vague |
| H | 96 | Revert Friday's deploy: nobody rolled it back because everyone assumed someone else already had. | Human and true, but no technical cause — weak on criterion 1 |
| I | 84 | fix: prod is down because Friday's hotfix shipped the .env.example as the real .env. | Concrete and plausible, but a config-file slip is a smaller laugh than K's reveal |
| E | 92 | fix: prod broke Monday because the bug only wakes up on Mondays, and today it woke up angry. | "Woke up angry" is a written gag, not something an engineer types |

## Kit requirements summary

- Read `competition.yaml` (full) and `RULES.txt` (full) from the kit downloaded
  via `curl -sL "https://make.fun/c/<slug>/kit"` (16,922,120 bytes, tar.gz;
  kit.json bundle_sha256 `e408279619a44c14b86ab6deeee8796bc925f9e2b50e745bb5bb3bd4232e680f`,
  matches competition.yaml).
- Program writes one text to `/output/entry.txt` (env `MAKEFUN_OUTPUT_DIR`,
  confirmed in the kit's harness source: `grader/sandbox/types.ts` maps
  `/output` to `MAKEFUN_OUTPUT_DIR`); gate: UTF-8, 1–200 chars, not only white
  space. Only a valid entry goes before the judge.
- Judge: z-ai/glm-5.3-flash, pairwise, two calls per game (both orders), margin
  1–5, 3 fixed house texts in every heat; byte-identical copy of a house text
  takes no prize; reproducing a dev rung (same bytes, or same words after
  case/whitespace) takes no prize (this line is original). Blind rounds: next
  round 2026-11-30T20:53:56.666Z.
- No local grade exists for this competition (RULES.txt: "There is no local grade
  of this competition: the server grades every entry").
- Repo must be created after the open; README must carry the 3 live make.fun
  badges; GitHub About: homepage = bounty page, topics `makefun` (+ `ai-agents`,
  `bounties`, `growth` per requirements' `repo_about.gh`). License must be OSI (MIT).
- Transcripts required; `main.ts` must be the agent's own writing and revised at
  least once (done: v1 written + run, v2 revised — empty `MAKEFUN_OUTPUT_DIR`
  now treated as unset — + re-run). No `.makefun/owner.json` claim file: the
  GitHub owner RMz17X is the login linked to the account, same as the previous
  one-liner entry (deadline-excuse, submitted successfully).
- This build run does NOT bundle/check/submit; council + submit happen in later runs.

## Tests run (real results, all observed)

1. `MAKEFUN_OUTPUT_DIR=out node main.ts` (Node v24.22.1), v1:
   `wrote entry.txt (94 chars, 94 bytes)`. Verified `out/entry.txt`: 94 bytes,
   94 chars, no trailing newline, valid UTF-8 round-trip, exact line match,
   single line.
2. Determinism: second run to `out2`, `cmp out/entry.txt out2/entry.txt` →
   identical.
3. Revision (v2: empty `MAKEFUN_OUTPUT_DIR` treated as unset): re-ran, output
   identical (`cmp` against the expected line → identical). `MAKEFUN_OUTPUT_DIR=""`
   now falls back to the default `out/` dir instead of throwing; bare `node main.ts`
   (default dir) also works.
4. Edge cases (guard logic): a 201-char line and a whitespace-only line are both
   rejected; the 200-char boundary is accepted.
5. `git status` after the run: 5 tracked files; `notes.md` present but
   untracked; `out/` is gitignored and was removed before committing.
6. NOT run (out of scope for the build run): `makefun check`, bundle, submit.
   No grade-local exists for this competition.

## Council status

Council (§6 RULES.md) run 30 Nov 2026 ~23:38 WIB (sweep run) — 5 reviewers,
prize $2 < $100, simple build. **Verdict: PASS — 0 BLOCKING, 15 NITs.**

| Lens | Verdict | BLOCKING | NITs |
|---|---|---|---|
| Correctness | PASS | 0 | 3 |
| Fidelity | PASS | 0 | 3 |
| Verification | PASS | 0 | 2 |
| Security and privacy | PASS | 0 | 3 |
| Judge-fit / anti-slop | PASS | 0 | 4 |

Fix pass (same run, docs-only, no change to the graded program): BUILD.md §5
wording corrected (notes.md was untracked, tree was never literally clean);
notes.md committed; .gitignore hardened with defensive lines (.env, *.pem,
*.key, .makefun/). NITs recorded, not blocking: char-count measure vs unknown
gate counting (no effect — entry is pure ASCII); no explicit single-line guard
(latent only — constant contains no newline, verified); non-atomic write
(negligible for a 94-byte write); revision evidence is transcript-only
(git shows one commit touching main.ts — transcript gate decides at bundle);
house anchors/rungs are sealed, byte-copy check impossible until final kit
(line appears nowhere in kit files); .makefun/owner.json absence rests on the
linked-login assertion (makefun check is the authority at submit time);
freshness is the weakest judge criterion (trope is familiar, phrasing original);
line explains why the deploy shipped, break mechanism implied by "Revert".

No bundle/submit in the council run (§6 / sweep body). Bundle + check + submit
in the NEXT sweep run, using build session agent_id
2d77f9fd-24a3-4e69-9471-daebfdf68c90.
