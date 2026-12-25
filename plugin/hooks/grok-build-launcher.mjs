// Iniciador das travas da Arroway no Grok Build.
//
// A janela de agentes do Grok Build lista os ganchos de plugin e não os executa; os do
// ~/.cursor/hooks.json da pessoa ela executa. `grok-build-setup.mjs` copia este arquivo
// para ~/.cursor/hooks/arroway.mjs e aponta o hooks.json para a cópia.
//
// Ele não julga nada: acha a versão mais nova do plugin instalada e entrega o evento ao
// portão dela. Por isso atualizar o plugin basta, sem refazer a cópia. Plugin removido,
// ou qualquer erro: sai calado, e a ferramenta segue.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** Onde o Grok Build guarda plugins: os dele, os locais e os que importa do Claude Code. */
function pluginFolders() {
  const home = homedir();
  const folders = [join(home, ".cursor", "plugins", "local", "arroway")];
  for (const app of [".cursor", ".claude"]) {
    const cache = join(home, app, "plugins", "cache", "arroway", "arroway");
    try {
      for (const name of readdirSync(cache)) folders.push(join(cache, name));
    } catch {
      /* esse app não tem o plugin */
    }
  }
  return folders;
}

function versionOf(folder) {
  try {
    if (!existsSync(join(folder, "hooks", "arroway-gate.mjs"))) return null;
    const { version } = JSON.parse(readFileSync(join(folder, ".cursor-plugin", "plugin.json"), "utf8"));
    return /^(\d+)\.(\d+)\.(\d+)$/.exec(version)?.slice(1).map(Number) ?? null;
  } catch {
    return null;
  }
}

function newestGate() {
  let best = null;
  for (const folder of pluginFolders()) {
    const version = versionOf(folder);
    if (!version) continue;
    const difference = best ? version.map((n, i) => n - best.version[i]).find((n) => n !== 0) ?? 0 : 1;
    if (difference > 0) best = { folder, version };
  }
  return best ? join(best.folder, "hooks", "arroway-gate.mjs") : null;
}

try {
  const gate = newestGate();
  // O portão lê o modo em `process.argv[2]` e o evento na entrada padrão: os dois já são os deste processo.
  if (gate) await import(pathToFileURL(gate).href);
} catch {
  // Silêncio de propósito: o iniciador nunca segura uma ferramenta por erro próprio.
}
