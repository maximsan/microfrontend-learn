# Where State Lives

*Web architecture from documents to micro-frontends, with every claim sourced.*

A field guide for senior engineers. It has 18 modules in four parts, from what actually separates a SPA from an MPA, through rendering modes, routing, micro-frontend composition, streaming, federation, transports, auth and delivery, to decision trees, migration paths and a capstone. Every module has a recap and a self-check, and most have a hands-on lab.

## Read it

```sh
npm install
npm run build        # → dist/index.html, a single self-contained page
open dist/index.html
```

`npm run watch` rebuilds on every change. The page works offline except for web fonts, adapts from phones to wide screens, and prints cleanly.

## Do the labs

| | |
| --- | --- |
| [`labs/`](labs/) | Six labs that reproduce a chapter's traps on your machine and fix them, most with tests |
| [`capstone/`](capstone/) | *Acme Shop*: five services behind one origin, with 22 acceptance tests you can also run against your own rebuild |

Every lab and the capstone start red: their tests fail on the starter and pass once the exercise is done. See [labs/README.md](labs/README.md#running-the-tests).

## Repository layout

```
book.config.mjs        title, tagline, "sources verified" date
content/               one .mdx file per chapter; file order = chapter order
  00-how-to-use.mdx …  modules (numbered automatically from file order)
  app-a-glossary.mdx … appendices (lettered automatically)
  _hero.mdx            the introduction on the title screen
src/
  components/          the MDX components, one CamelCase file per component family,
                       grouped in inline/ callouts/ diagrams/ reference/ markdown/ xref/
  layout/              the page shell: Page, TopBar, Sidebar, Hero, Chapter, ModuleBrief, Pager
  lib/                 code that is not a component: chapter registry, highlighter, helpers
  styles/book.css      all styles, light and dark
  client/              the only JavaScript the reader runs (no React in the browser):
                       theme.js before the page is painted, book.js after
  mdx/                 the rehype plugin that colours status table cells
scripts/               build, check, test-labs, practice-init, and devices.html (the width preview)
docs/rewrite-checklist.md  which chapters are rewritten for plain reading, and what each rewrite covers
labs/  capstone/       hands-on material
practice/              build Acme Shop yourself, tested by the capstone's tests (your code: practice/acme-shop/, not in git)
study/                 the study plan: topic briefs, review prompt, tutor rules (personal files: study/local/, not in git)
docs/GLOSSARY.md       the words used in study/ and practice/
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` | Writes `dist/index.html`, the whole book as one page |
| `npm run build:hosted` | Also writes `dist/hosted.html`, the same page without its outer wrapper, used only to republish the hosted copy |
| `npm run watch` | Rebuilds on change |
| `npm run preview:devices` | Builds, then opens `scripts/devices.html`: the book at phone, tablet and desktop widths side by side |
| `npm run check` | Build, then fail on broken in-page links, duplicate ids, or a module without recap or self-check |
| `npm run setup:labs` | Install each lab's own dependencies for this machine (the test scripts do it for you) |
| `npm run test:labs` | Every lab's and the capstone's Node tests, against the references |
| `npm run test:browser` | Every lab's and the capstone's Playwright tests in Chrome, against the references |
| `npm run test:browser:starter` | The same tests against the starters: the exercises should all fail |
| `npm run practice:init` | Copies the capstone's starter to `practice/acme-shop/`, as its own git repo |
| `npm run practice` | Starts that build on http://localhost:5200 |
| `npm run test:practice` | The capstone's HTTP acceptance tests against that build |
| `npm run test:practice:browser` | The capstone's browser tests against that build |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the authoring components, the evidence rule, and the git conventions: trunk-based development (short-lived branches off `main`) and Conventional Commits.

## Published copy

A private hosted copy lives at <https://claude.ai/artifact/VsdCpeBVajAtxf2fzov46S>. **This repository is the source of truth**; the hosted page is only ever republished from `dist/hosted.html`, built from a release tag.
