# Topic 01 — The dividing line

**Status:** draft. Write the teaching steps just before the sitting, from the latest review results and learning records.

**Chapter:** [Module 01, `content/01-dividing-line.mdx`](../../content/01-dividing-line.mdx)
**Build:** `labs/01-runtime-lifetime/` in a throwaway worktree, `.claude/worktrees/study-01` (see `study/CLAUDE.md`). The lab's `README.md` has the steps.

## Prereqs

- None. This is the first topic.
- Module 01 read and its self-check answered, score reported in chat.

## Goals

By the end of this sitting, the learner can:

1. Predict, before running, whether each Lab 01 page keeps, loses or restores its runtime, and say which source proves it.
2. Fix the fragment-swap timer leak: each fragment tears down what it started.
3. Explain why that fix matters for micro-frontends: several teams' code shares one long-lived runtime.

## What to teach (concept by concept)

> Draft. Expand. Concepts:
>
> 1. A new document gets a new `Window`: the lab's MPA pages (lab part 1).
> 2. `pushState()` keeps the runtime: the lab's SPA page (lab part 2).
> 3. bfcache restores a runtime; an `unload` listener prevents it (lab part 3).
> 4. A long-lived runtime keeps timers after their HTML is gone (lab part 4).
> 5. Giving each fragment a lifecycle: start in `hydrate()`, stop before the swap (lab part 5).

## What the learner writes

- The fix in `starter/swap/app.js`: the teardown of the old fragment's timers before the swap.

## What you (Claude Code) can scaffold

- Starting the lab server and running its tests, after the learner has predicted the result.
- Nothing in `starter/swap/app.js`.

## Acceptance criteria

- The "Timers running right now" counter stays at 1 after five swaps.
- Lab 01's `exercise` test passes on the learner's starter:
  `VARIANT=starter npx playwright test labs/01-runtime-lifetime --project=chrome`
- The learner answers the three-question check.

## Three-question check

1. **Recall:** *"What are the four parts of a page's runtime, and which interactions destroy it?"*
2. **What-happens-when:** *"A user fills half the checkout form in your SPA, switches apps for the night, and the phone discards the tab. Walk me through what they see in the morning, and why."*
3. **What-if:** *"Two micro-frontends share one page. Team A's widget starts an interval and never stops it. What happens when the shell swaps Team A's widget out, and who pays for it?"*

## Pitfalls

- Reading "no client state" (htmx, Turbo) as "no lifecycle". The runtime is long-lived, so cleanup is still needed.
- Treating the bfcache as the HTTP cache. The HTTP cache keeps responses; the bfcache keeps the whole heap.
- Expecting `pushState()` to fire `popstate`. It doesn't; the router renders itself.

**Next:** Topic 02, the spectrum of variants. It builds on runtime lifetime versus state lifetime.
