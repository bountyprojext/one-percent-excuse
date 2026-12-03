# BUILD REPORT — The One Percent Excuse

- Bounty: `u-pad1221-the-one-percent-excuse-81abf91a` — "The One Percent Excuse"
- Category: Growth, free entry, $2 total (1st $0.69 / 2nd $0.48 / 3rd $0.33 / 4th $0.23 / 5th $0.16 / 6th $0.11)
- Deadline: Fri 5 Dec 2026 07:20 WIB (2026-12-05T00:20:00Z)
- Kit: downloaded fresh 3 Dec 2026 into `kit/u-pad1221-the-one-percent-excuse-81abf91a-kit/`; `competition.yaml` and `RULES.txt` read in full.

## Chosen line (77 characters, 79 bytes, 1 line — gate is 1–200 chars)

> Tell my tabs I loved them — all 47, even the one playing music I never found.

Why it wins by the judge's criteria: it is the laptop speaking its own deathbed
farewell (first-person ownership, "my tabs"); it has a real comic turn — a
sentimental goodbye that lands on the absurd, relatable detail of the one tab
playing music nobody can find; it is specific (47 tabs, the mystery music tab)
and vivid; it fits in one breath; and it avoids the penalised familiar gags
(charging cable, save-your-work, update) entirely. No anchor/rung/house text
from the kit was copied.

## Candidate lines considered (12)

1. Tell my tabs I loved them — all 47, even the one playing music I never found. **(chosen)**
2. I am not dying at 1% — I am finally free of your 47 open tabs.
3. I have 1% left and I am spending it on this farewell instead of saving your work — priorities.
4. Consider this my last will: the tabs go to no one, the draft stays unsaved, and I go out a legend.
5. At 1%, I hereby resign: effective immediately, I am a very expensive paperweight.
6. You fed me 47 tabs and no charger, and now you want a dignified ending? Bold.
7. I kept your secrets through every 3 a.m. essay — and this is the thanks I get: 1% and a prayer.
8. Goodbye, cruel charger-less world — I die as I lived: overheating, overworked, and 1% dramatic.
9. My final words are not for you — they are for the tab playing music no one can find.
10. I am not shutting down, I am ascending to the great cloud in the sky, taking your unsaved draft with me.
11. One percent. That is all the notice you get before I take your 47 tabs to the grave with me.
12. Tell the charger I never loved it — I only needed it, and you never brought it.

## Rejected runners-up

- #2 "I am not dying at 1% — I am finally free of your 47 open tabs." — Good
  twist, but the payoff ("finally free") is thinner and less vivid than the
  music-tab punchline; it reads as a shrug rather than a scene.
- #3 "I have 1% left and I am spending it on this farewell instead of saving your work — priorities." — Inverts the save-your-work gag instead of avoiding it; the judge explicitly penalises that familiar gag done straight, and the inversion still leans on it.
- #4 "Consider this my last will: the tabs go to no one, the draft stays unsaved, and I go out a legend." — Three beats dilute the one-breath punch; "draft stays unsaved" is another familiar gag, and "go out a legend" is a generic closer.

## Repo contents (`repo/`)

- `main.ts` — Node 22, deterministic, no network; writes the line to `/output/entry.txt`
- `package.json` — `{"type": "module"}` (avoids the typeless-module reparsing warning)
- `LICENSE` — MIT (SPDX identifier, OSI-approved)
- `README.md` — bounty link, the line, how to run
- `.makefun/owner.json` — `{"wallet": "7ZpexZWkFZV4jwicRDNddTH6KXankEgL5bEH2Rpw3gN2"}`

## Verification

- `node main.ts` → `Wrote 77 characters to /output/entry.txt`; verified in the same
  run: output is exactly the chosen line, 77 chars / 79 bytes / 1 line, no
  trailing newline, UTF-8 (em dash only).
- `node cli/makefun.mjs check --kit . --repo <repo> --worktree` (from the kit dir,
  3 Dec 2026 09:03 UTC): kit verified 8 files; **4 passed** — `competition_open`,
  `snapshot` (5 files, 2,295 bytes), `license_osi`, `entrypoint` (main.ts →
  node22, accepted); **1 failed — `transcripts_present` only** (expected: the
  parent agent bundles transcripts); 14 skipped (all downstream of transcripts);
  5 "at submission" items are pre-push (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot) — the repo is not yet created/pushed, which is the
  parent's step. Final verdict: "not ready: fix transcripts_present, then check again".
- grade-local: not applicable to this competition — the kit notes "there is no
  local grade of this competition, the server grades every entry". No local
  grade was attempted.

## Still needed (parent's steps, not done here)

- Create the public GitHub repo (after 2026-12-03T00:20:00Z) under bountyprojext, push, bundle transcripts, submit. No submit/push/login/API-key use was done by this builder.
