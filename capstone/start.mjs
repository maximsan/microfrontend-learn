// Starts the whole estate: five services, five processes' worth of ownership,
// one process here for convenience.   node start.mjs
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import * as recommendations from './services/recommendations/server.mjs';
import * as api from './services/api/server.mjs';
import { ORIGIN } from './lib.mjs';
import { isMain } from '../labs/_shared/isMain.mjs';
import { readVariant } from '../labs/_shared/variant.mjs';

// The reference build lives here; your own build lives in starter/. CAPSTONE_DIR
// points at a build anywhere else, relative to the current folder; the HTTP and
// browser tests both start the estate through here, so they follow it too.
// Recommendations and the API are other teams' services and always run as-is.
function buildDir(variant) {
  const custom = process.env.CAPSTONE_DIR;
  if (!custom) return new URL(variant === 'starter' ? './starter/' : './', import.meta.url);
  const dir = resolve(custom);
  if (!existsSync(`${dir}/gateway/server.mjs`)) throw new Error(`CAPSTONE_DIR=${custom}: no gateway/server.mjs in ${dir}`);
  return pathToFileURL(`${dir}/`);
}

export async function startAll({ skip = [], variant = readVariant() } = {}) {
  const dir = buildDir(variant);
  const [gateway, catalog, account] = await Promise.all([
    import(new URL('gateway/server.mjs', dir).href),
    import(new URL('zones/catalog/server.mjs', dir).href),
    import(new URL('zones/account/server.mjs', dir).href),
  ]);
  const all = { gateway, catalog, account, recommendations, api };
  const servers = [];
  for (const [name, mod] of Object.entries(all)) if (!skip.includes(name)) servers.push(await mod.start());
  return {
    close: () => Promise.all(servers.map((s) => new Promise((r) => { s.closeAllConnections?.(); s.close(r); }))),
  };
}

if (isMain(import.meta.url)) {
  const skip = process.argv.filter((a) => a.startsWith('--without=')).flatMap((a) => a.slice(10).split(','));
  const build = process.env.CAPSTONE_DIR ?? readVariant();
  await startAll({ skip });
  console.log(`Acme Shop (${build}) → ${ORIGIN}${skip.length ? `   (not running: ${skip.join(', ')})` : ''}`);
}
