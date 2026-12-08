# Practice: build Acme Shop yourself

Build the capstone shop from [Module 17](../content/17-capstone.mdx) on your own. You write the gateway, both zones and the shared shell. The recommendations service and the API belong to other teams: they run from `capstone/` unchanged.

Your code lives in `practice/acme-shop/`. That folder is its own git repo, and the book's repo ignores it: commit your milestones there, and nothing is pushed with the book. From the repo root:

```sh
npm run practice:init                                # copy the capstone's starter to practice/acme-shop/, once
npm run practice                                     # your shop at http://localhost:5200
npm run test:practice                                # the capstone's HTTP acceptance tests, against your build
npm run test:practice -- --test-name-pattern=M3      # one milestone
npm run test:practice:browser                        # the capstone's browser tests, against your build
```

| File | You build | Milestones |
| --- | --- | --- |
| `gateway/server.mjs` | the single origin: zone proxy, BFF, `/events`, trace ids | M1, M2, M4, M6, M7 |
| `zones/catalog/server.mjs` | streamed server rendering with a fragment budget | M1, M3, M4, M5 |
| `zones/account/server.mjs`, `zones/account/public/app.js` | the account SPA | M1, M2 |
| `shell/header.mjs`, `shell/client.js`, `shell/tokens.css` | the shared shell | M2, M6, M7 |

Every file starts by answering `501`, so every test starts red. Work through the milestones in order; each one turns its group of tests green. Keep the ports and paths in `capstone/lib.mjs`. The reference build is in [`capstone/`](../capstone/): open it only when you are stuck.

The shop uses the capstone's ports, so run one of them at a time. To start over, delete `practice/acme-shop/` and run `npm run practice:init` again.
