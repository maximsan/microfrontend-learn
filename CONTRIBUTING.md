# Contributing

## The evidence rule

Any claim a reasonable engineer might dispute links to a **primary source**: a spec, an RFC, official documentation, or the maintainers' own words. Quote verbatim, cite inline, and add the source to Appendix B (`content/app-b-library.mdx`). If you cannot confirm something to that standard, say so in the text and list it in Appendix C (`content/app-c-caveats.mdx`).

## Writing a chapter

A chapter is one `.mdx` file in `content/`. Its position in the file order decides its number, so moving a chapter only means renaming the file.

```mdx
---
id: "streaming"                       # stable slug; used in links and cross-references
part: "Part II · The machinery"       # sidebar group (consecutive chapters with the same part are grouped)
section: "The machinery"              # shown after the number: "Module 09 · The machinery"
title: "Fragment streaming and hydration"
nav: "Fragment streaming"             # optional shorter sidebar label
standfirst: "One sentence under the title."
prereqs: ["rendering-modes"]          # chapter ids, shown in the module brief
lab: "labs/09-streaming/"             # optional
objectives:
  - "Three things the reader can do afterwards"
appendix: true                        # appendices only
---
```

Every module ends with a `<Recap>` and a `<Check>`; `npm run check` enforces it.

## Components

All of these are available in every `.mdx` file without importing.

| Component | Use it for |
| --- | --- |
| `<Insight title="…">` | The author's analysis, a point worth remembering |
| `<Trap title="…">` | A mistake that is easy to make, and the fix |
| `<Source>` + `<Quote>` + `<Cite>` | A verbatim quote from a primary source, ending with its link |
| `<Moved title="…">` | Something that changed recently; older material gets it wrong |
| `<Callout kind tag>` | The frame the four above are built on; use it only for a one-off label |
| `<Recap>` | End-of-module bullet list |
| `<Check>` + `<Question>`, `<Option correct>`, `<Why>` | The end-of-module test: multiple-choice questions shown one at a time. Every option has a `<Why>`, shown after answering. Write each `<Option>` on one line. How to write the questions: `.claude/rules/writing.md` |
| `<Answers>` | Collapsed answers under a numbered list in `<Check>`; only in chapters not yet converted to `<Question>` |
| `<Mod to="id" />` | Cross-reference: renders a linked "Module 07" / "Appendix C". `num` for just the number, `title` to add the title. An unknown id fails the build |
| `<Mods to={["a","b"]} />` | A comma-separated list of linked module numbers |
| `<Ok>`, `<No>`, `<Warn>` | Colour a whole table cell: `| <Ok>Yes</Ok> |` |
| `<Sub>` | Muted second line inside a table cell |
| `<ServerSide>`, `<ClientSide>` | Text coloured as the server or client end of the spectrum |
| `<Light>` | Regular-weight text inside a bold decision-tree outcome |
| `<Chip kind="yes\|no\|star" inline>` | A small label chip, as in decision trees |
| `<Expiry>` | "Re-check in N months" pill (Appendix C) |
| `<VerifiedDate />` | The "sources verified" date from `book.config.mjs` |
| `<Lede small>`, `<Colophon>` | Hero paragraphs; a muted closing line |
| `<Rev kind="oneway\|costly\|cheap" />` | Reversibility marker |
| `<Badge kind="live\|dead\|spec">`, `<Src>` | Reference-library entries |
| `<Flow>`, `<Box kind="good\|hot" title>`, `<Arrow sym>`, `<FlowCaption>` | Request flows. More than three boxes stack vertically |
| `<Wire>`, `<Step t="…" server rev="cheap">` | Step-by-step sequences |
| `<Tree q>`, `<Branch chip label q>`, `<Leaf chip label side why>` | Decision trees |
| `<Spectrum>`, `<Point pos side>` | The server-to-client axis |
| `<Timeline>`, `<Era yr dir title>` | History |
| `<Acronyms>`, `<Acro term>`, `<Glossary>`, `<Term name>`, `<RefGroup title>` | Back matter |
| `<Table>` | A hand-written JSX table, needed only when rows have `<th>` headers |

### Writing a component

- **Names are CamelCase**, and so is the file: `Callout` lives in `src/components/callouts/Callout.jsx`. Modules in `src/` that are not components use lowerCamelCase: `src/lib/groupConsecutive.js`. Command-line scripts in `scripts/` keep kebab-case names like the npm commands that run them (`install-labs.mjs`).
- **One component family per file.** Parts that only make sense together share their parent's file (`Flow`, `Box`, `Arrow`, `FlowCaption` in `Flow.jsx`); anything reusable on its own gets its own file.
- **No repeated code.** When two components render the same markup, extract it (`LabelledBox`, `DefinitionRow`); when they share data, import it from one place (`lib/statusClass.js`). A component that is only one element with a fixed class is `classed('span', 'src')`. Styles live in `book.css`, not in `style` props, unless the value is data (a spectrum dot's position). Helpers that are not components go in `src/lib/`.
- **Register it by name** in `src/components/index.js`, and add it to the table above. Shared building blocks such as `LabelledBox` are not registered, so chapters cannot use them directly.

Code blocks take their frame from the fence's info string:

````mdx
```js file="apps/cart/webpack.config.js" label="Remote — exposes" warn={[18]}
…
```
````

`warn` highlights the lines that are the trap. Comments are dimmed automatically.

Tables are plain Markdown. On phones, tables with three or more columns turn into one labelled card per row, so write header cells that make sense as labels.

## Labs

A lab lives in `labs/NN-name/`, with the number matching its chapter at the time it was written. It has a `README.md` (goal, run, observe, break, fix, tests, check your understanding), a `starter/`, and a `solution/` that contains **only the files that change**. `starter/` and `solution/` hold two versions of each changed file on purpose: that is the exercise, not duplication.

Every exercise needs a test that **fails on the starter and passes on the solution**:

- Prefer a Node test (`test/*.test.mjs`, `node --test`) when the behaviour is visible over HTTP or in build output.
- Otherwise add a Playwright test (`test/*.spec.mjs`), which drives a real browser. Name its groups `observe` (platform behaviour, green on both variants) and `exercise` (red until solved).
- Tests call `readVariant()` from `labs/_shared/variant.mjs`, which reads `VARIANT` (`starter` | `solution`, default `solution`), and start the lab's servers themselves through the exported `start({ variant })`.

Prefer Node built-ins; add a dependency only when the lab is *about* it.

## Git conventions

**Branches: [trunk-based development](https://trunkbaseddevelopment.com/).** `main` is the only long-lived branch.

- Cut a short-lived branch from `main`, named `<type>/<topic>` with a type from the table below (`feat/router-lab`, `fix/ch09-sample`).
- Keep it small. Merge it back into `main` through a GitHub pull request as soon as it passes the merge gate below. GitHub allows only a merge commit, so the individual commits survive, and it deletes the branch after the merge.
- A release is a tag `vX.Y.Z` on `main`. It ships from a `chore/release-X.Y.Z` branch whose one commit, `chore(release): X.Y.Z`, bumps the version in `package.json` and `package-lock.json` and adds the `CHANGELOG.md` entry. After that branch is merged, the maintainer tags the merge commit; nobody tags without the maintainer's approval.

**Commits: [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).** One logical change per commit.

```
type(scope): imperative summary, lower case, no full stop

Body: why the change was needed and anything a reviewer would not see
from the diff. Wrap at 72 characters.
```

| Type | For |
| --- | --- |
| `feat` | New capability: a component, a lab, a chapter section that did not exist |
| `fix` | Something was wrong: a broken sample, a false claim, a bad cross-reference |
| `docs` | Content additions and edits that are not corrections |
| `refactor` | Restructuring without changing what the reader gets |
| `style` | Visual or CSS-only changes |
| `test`, `build`, `chore` | Tests, tooling, housekeeping |
| `prototype` | A throwaway study branch for a lab sitting (`study/CLAUDE.md`). Never merged or pushed |

The scope names the area touched: `chNN` for a chapter, `appendix-c` or `glossary` for an appendix, `part-N` for a part's opener, otherwise the folder or topic, such as `labs`, `capstone`, `components` or `tools`.

**Before merging into `main`:**

1. Run `npm run check` and, if you touched labs or the capstone, `npm run test:labs`, `npm run test:browser` (all green) and `npm run test:browser:starter` (every `exercise` test red; see Labs).
2. Get two independent reviews of `git diff main...<branch>`, by people or agents who do not see each other's findings. The branch author reconciles them, fixes what is real in new commits on the same branch, and records what was rejected and why in the pull request description.
3. Merge only with the maintainer's explicit approval.
