// Liga (ou desliga) as travas da Arroway na janela de agentes do Grok Build.
//
//   node grok-build-setup.mjs            liga
//   node grok-build-setup.mjs --remove   desliga
//
// Roda só quando a pessoa aceita: escreve em ~/.cursor, que é a configuração DELA.
// Mexe em duas coisas e em nenhuma outra: ~/.cursor/hooks/arroway.mjs (o iniciador) e as
// entradas da Arroway em ~/.cursor/hooks.json. O que já estiver no hooks.json fica como
// está, e arquivo que não dá para ler como JSON não é tocado. Rodar de novo não duplica.
import { copyFileSync, existsSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = fileURLToPath(new URL("./grok-build-launcher.mjs", import.meta.url));
const FOLDER = join(homedir(), ".cursor");
const LAUNCHER = join(FOLDER, "hooks", "arroway.mjs");
const HOOKS_FILE = join(FOLDER, "hooks.json");

const EVENTS = {
  sessionStart: { mode: "start", timeout: 10 },
  preToolUse: { mode: "pre", matcher: ".*", timeout: 10 },
  postToolUse: { mode: "post", matcher: ".*", timeout: 10 },
  afterAgentResponse: { mode: "response", timeout: 10 },
  stop: { mode: "stop", timeout: 30, loop_limit: null },
  sessionEnd: { mode: "cleanup", timeout: 10 },
};

class Refusal extends Error {}

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

/** A entrada é nossa quando chama o iniciador, com qualquer grafia do caminho até ele. */
const isOurs = (entry) => typeof entry?.command === "string" && /[\\/]\.cursor[\\/]hooks[\\/]arroway\.mjs"/.test(entry.command);

function readHooksFile() {
  if (!existsSync(HOOKS_FILE)) return { version: 1, hooks: {} };
  let config;
  try {
    config = JSON.parse(readFileSync(HOOKS_FILE, "utf8"));
  } catch {
    throw new Refusal(`${HOOKS_FILE} is not valid JSON, so nothing was changed. Fix it and run this again.`);
  }
  const lists = isObject(config) ? Object.values(config.hooks ?? {}) : [];
  if (!isObject(config) || (config.hooks !== undefined && !isObject(config.hooks)) || !lists.every(Array.isArray)) {
    throw new Refusal(`${HOOKS_FILE} does not have the format Grok Build documents, so nothing was changed.`);
  }
  return { ...config, version: config.version ?? 1, hooks: config.hooks ?? {} };
}

/** As travas que não são nossas, na ordem em que a pessoa as pôs. */
function withoutOurs(hooks) {
  const kept = {};
  for (const [event, entries] of Object.entries(hooks)) {
    const others = entries.filter((entry) => !isOurs(entry));
    if (others.length || !entries.length) kept[event] = others;
  }
  return kept;
}

/** Troca o arquivo de uma vez. Quem guarda o hooks.json noutro lugar, por link, continua com o link. */
function writeHooksFile(config) {
  const exists = existsSync(HOOKS_FILE);
  const target = exists ? realpathSync(HOOKS_FILE) : HOOKS_FILE;
  const temporary = `${target}.${process.pid}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(config, null, 2)}\n`, exists ? { mode: statSync(target).mode } : {});
  renameSync(temporary, target);
}

function turnOn() {
  const config = readHooksFile();
  const hooks = withoutOurs(config.hooks);
  for (const [event, { mode, ...options }] of Object.entries(EVENTS)) {
    hooks[event] = [...(hooks[event] ?? []), { command: `node "${LAUNCHER}" ${mode}`, ...options }];
  }
  mkdirSync(join(FOLDER, "hooks"), { recursive: true });
  copyFileSync(SOURCE, LAUNCHER);
  writeHooksFile({ ...config, hooks });
  console.log(
    `Arroway's gates are on in Grok Build. Written: ${LAUNCHER} and the Arroway entries in ${HOOKS_FILE}; every other hook there was kept. ` +
      "They start in the next new chat. To turn them off, run this again with --remove."
  );
}

function turnOff() {
  const config = readHooksFile();
  if (existsSync(HOOKS_FILE)) writeHooksFile({ ...config, hooks: withoutOurs(config.hooks) });
  rmSync(LAUNCHER, { force: true });
  console.log(`Arroway's gates are off in Grok Build. Removed: ${LAUNCHER} and the Arroway entries in ${HOOKS_FILE}; every other hook there was kept.`);
}

try {
  if (process.argv.includes("--remove")) turnOff();
  else turnOn();
} catch (error) {
  console.error(error instanceof Refusal ? error.message : `Arroway's gates were not changed: ${error?.message ?? error}`);
  process.exitCode = 1;
}
