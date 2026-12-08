# Briefs

Each `topic-NN-*.md` file is the brief for one topic. `/study NN` reads it at the start of a sitting, and Claude follows it as a tutor would. Terms are defined in [the glossary](../../docs/GLOSSARY.md).

## Status

Work through the topics in the **Order** column. A topic's number is its name: it matches the book module it covers in `content/`. Build paths are relative to the repo root.

| Order | Topic | Title | Build | Detail |
|------:|------:|-------|-------|--------|
| 1 | 01 | The dividing line | `labs/01-runtime-lifetime/` | draft |
| 2 | 02 | The spectrum of variants | none | no brief yet |
| 3 | 03 | How we got here | none | no brief yet |
| 4 | 04 | Rendering modes | none | no brief yet |
| 5 | 05 | Choosing an architecture | none | no brief yet |
| 6 | 06 | Location, history, URL | `labs/06-router/` | no brief yet |
| 7 | 07 | Micro-frontends | none | no brief yet |
| 8 | 08 | Sharing a surface: styles and state | none | no brief yet |
| 9 | 09 | Fragment streaming and hydration | `labs/09-streaming/` | no brief yet |
| 10 | 10 | Bundlers and Module Federation | `labs/10-federation/` | no brief yet |
| 11 | 11 | APIs and transports | `labs/11-connection-budget/` | no brief yet |
| 12 | 12 | Auth architecture | `labs/13-bff-session/` | no brief yet |
| 13 | 13 | Sessions, CSRF and authorization | `labs/13-bff-session/` | no brief yet |
| 14 | 14 | Monorepo and delivery | none | no brief yet |
| 15 | 15 | Putting it together | none | no brief yet |
| 16 | 16 | Migration paths | `labs/13-bff-session/` | no brief yet |
| 17 | 17 | Capstone: Acme Shop | `practice/acme-shop/` | no brief yet |

The order follows the book, because each module builds on the ones before it.

Fill in a draft brief's teaching steps as its topic comes up, from the latest review results and learning records. That way the brief reflects what the learner really knows, not what was assumed.

## How to use

Type `/study 01` in Claude Code to start topic 01, or `/study` to pick the next topic. The steps of a sitting are in [`study/CLAUDE.md`](../CLAUDE.md).
