// Merges the custom worlds, plants and zombies from scripts/custom-content/definitions.mjs into the
// raw game data under src/components/game-data/raw. Idempotent: previously merged custom entries are
// removed and re-added, official entries are never modified, and a codename that collides with an
// official entry aborts the run. Pass --check to verify the files are up to date without writing.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MARKER, plants, worlds, zombies } from './custom-content/definitions.mjs';

const checkOnly = process.argv.includes('--check');
const rawPath = (relative) => fileURLToPath(new URL(`../src/components/game-data/raw/${relative}`, import.meta.url));
const clone = (value) => JSON.parse(JSON.stringify(value));
const fail = (message) => { throw new Error(message); };

const FILES = {
  plantTypes: 'Objects/PlantTypes.json',
  plantProps: 'Objects/PlantProps.json',
  plantAlmanac: 'Objects/PlantAlmanac.json',
  plantFeatures: 'Features/PlantFeatures.json',
  zombieTypes: 'Objects/ZombieTypes.json',
  zombieProps: 'Objects/ZombieProps.json',
  zombieAlmanac: 'Objects/ZombieAlmanac.json',
  zombieFeatures: 'Features/ZombieFeatures.json',
  worldmaps: 'Features/WorldmapFeatures.json',
};

// Re-serialization must reproduce each file byte for byte, otherwise the diff would touch every line.
const loadFile = (relative) => {
  const path = rawPath(relative);
  const text = readFileSync(path, 'utf8');
  const data = JSON.parse(text);
  const unit = /\n\t/.test(text) ? '\t' : '  ';
  const trailingNewline = text.endsWith('\n');
  const fixups = [...new Set(text.match(/-?\d(?:\.\d+)?e-\d+/g) ?? [])]
    .map((original) => [String(Number(original)), original]);
  const file = { path, relative, data, unit, trailingNewline, fixups, original: text };
  if (serialize(file) !== text) fail(`${relative}: cannot reproduce the original formatting`);
  return file;
};
const serialize = ({ data, unit, trailingNewline, fixups }) => {
  let text = JSON.stringify(data, null, unit);
  for (const [repr, original] of fixups) text = text.split(repr).join(original);
  return trailingNewline ? `${text}\n` : text;
};

const files = Object.fromEntries(Object.entries(FILES).map(([key, relative]) => [key, loadFile(relative)]));
const customAliases = new Set([...plants, ...zombies].map((entry) => entry.codename));
const isMine = (object) => object['//'] === MARKER;
const aliasesOf = (object) => object.aliases ?? [];

const dropMine = (file) => {
  file.data.objects = file.data.objects.filter((object) => !isMine(object));
};
const assertNoCollision = (file, codenames) => {
  for (const object of file.data.objects) {
    const clash = aliasesOf(object).find((alias) => codenames.has(alias));
    if (clash) fail(`${file.relative}: "${clash}" already exists as an official entry`);
  }
};
const removeCodenames = (list, codenames) => list.filter((value) => !codenames.has(value));
const parseRtid = (value) => /^RTID\((.+)@.+\)$/u.exec(value ?? '')?.[1];
const indexAliases = (file) => new Map(file.data.objects.flatMap((object) => aliasesOf(object).map((alias) => [alias, object])));

for (const key of ['plantTypes', 'plantProps', 'plantAlmanac', 'zombieTypes', 'zombieProps', 'zombieAlmanac']) {
  dropMine(files[key]);
  assertNoCollision(files[key], customAliases);
}
const plantCodenames = new Set(plants.map((plant) => plant.codename));
const zombieCodenames = new Set(zombies.map((zombie) => zombie.codename));
const worldCodenames = new Set(worlds.map((world) => world.codename));
// Entries may use a custom world or an existing official one (e.g. iceage).
const knownWorlds = new Set([...worlds.map((world) => world.codename), ...files.worldmaps.data.WORLDMAPS.map((world) => world.CODENAME)]);

// Drop earlier custom feature entries (they have no marker, so match by codename).
const plantFeatures = files.plantFeatures.data;
const zombieFeatures = files.zombieFeatures.data;
plantFeatures.PLANTS = plantFeatures.PLANTS.filter((feature) => !plantCodenames.has(feature.CODENAME));
zombieFeatures.ZOMBIES = zombieFeatures.ZOMBIES.filter((feature) => !zombieCodenames.has(feature.CODENAME));
for (const list of ['SEEDCHOOSERDEFAULTORDER', 'SANDBOX']) plantFeatures[list] = removeCodenames(plantFeatures[list], plantCodenames);
zombieFeatures.ALMANAC = removeCodenames(zombieFeatures.ALMANAC, zombieCodenames);
files.worldmaps.data.WORLDMAPS = files.worldmaps.data.WORLDMAPS.filter((world) => !worldCodenames.has(world.CODENAME));

for (const entry of [...plants, ...zombies]) {
  if (!knownWorlds.has(entry.world)) fail(`${entry.codename}: unknown world "${entry.world}"`);
}

const plantFeatureMap = new Map(plantFeatures.PLANTS.map((feature) => [feature.CODENAME, feature]));
const zombieFeatureMap = new Map(zombieFeatures.ZOMBIES.map((feature) => [feature.CODENAME, feature]));
const plantPropsIndex = indexAliases(files.plantProps);
const plantAlmanacIndex = indexAliases(files.plantAlmanac);
const zombiePropsIndex = indexAliases(files.zombieProps);
const zombieAlmanacIndex = indexAliases(files.zombieAlmanac);

const resolveBase = ({ kind, base }) => {
  const features = kind === 'plant' ? plantFeatureMap : zombieFeatureMap;
  const propsIndex = kind === 'plant' ? plantPropsIndex : zombiePropsIndex;
  const almanacIndex = kind === 'plant' ? plantAlmanacIndex : zombieAlmanacIndex;
  const feature = features.get(base) ?? fail(`base ${kind} "${base}" has no feature entry`);
  const props = propsIndex.get(parseRtid(feature.PROPS) ?? base) ?? fail(`base ${kind} "${base}" has no props`);
  const almanac = almanacIndex.get(parseRtid(feature.ALMANAC) ?? base) ?? fail(`base ${kind} "${base}" has no almanac`);
  return { feature, props, almanac };
};

const nextPlantId = Math.max(...plantFeatures.PLANTS.map((feature) => feature.ID)) + 1;

plants.forEach((plant, index) => {
  const { feature, props, almanac } = resolveBase({ kind: 'plant', base: plant.base });
  const objdata = clone(props.objdata);
  Object.assign(objdata, plant.props);
  if (plant.toughnessMult) objdata.Toughness = Math.round(objdata.Toughness * plant.toughnessMult);
  const almanacData = clone(almanac.objdata);
  almanacData.Introduction = plant.intro;
  almanacData.Chat = plant.chat;
  almanacData.BriefIntroduction = plant.brief;
  if (plant.special) almanacData.Special = plant.special;

  files.plantTypes.data.objects.push({
    '//': MARKER,
    objclass: 'PlantType',
    aliases: [plant.codename],
    objdata: { PlantBasedOn: plant.base, Properties: `RTID(${plant.codename}@PlantProps)` },
  });
  files.plantProps.data.objects.push({ '//': MARKER, objclass: 'PlantProperties', aliases: [plant.codename], objdata });
  files.plantAlmanac.data.objects.push({ '//': MARKER, objclass: 'PlantAlmanacProperties', aliases: [plant.codename], objdata: almanacData });
  plantFeatures.PLANTS.push({
    ID: nextPlantId + index,
    _CARDSPRITENAME: plant.codename,
    CODENAME: plant.codename,
    OBTAINWORLD: plant.world,
    BOOST: feature.BOOST,
    ALMANAC: `RTID(${plant.codename}@PlantAlmanac)`,
    PROPS: `RTID(${plant.codename}@PlantProps)`,
    NAME: plant.name,
    TAGS: clone(feature.TAGS ?? ['plant']),
    ZENGARDEN: clone(feature.ZENGARDEN),
    RES: clone(feature.RES),
  });
  plantFeatures.SEEDCHOOSERDEFAULTORDER.push(plant.codename);
  plantFeatures.SANDBOX.push(plant.codename);
});

zombies.forEach((zombie) => {
  const { feature, props, almanac } = resolveBase({ kind: 'zombie', base: zombie.base });
  const objdata = clone(props.objdata);
  Object.assign(objdata, zombie.props);
  const almanacData = clone(almanac.objdata);
  almanacData.Introduction = zombie.intro;
  almanacData.Chat = zombie.chat;
  if (zombie.special) almanacData.Special = zombie.special;

  files.zombieTypes.data.objects.push({
    '//': MARKER,
    objclass: 'ZombieType',
    aliases: [zombie.codename],
    objdata: { Properties: `RTID(${zombie.codename}@ZombieProps)`, ZombieBasedOn: zombie.base },
  });
  files.zombieProps.data.objects.push({ '//': MARKER, objclass: 'ZombieProperties', aliases: [zombie.codename], objdata });
  files.zombieAlmanac.data.objects.push({ '//': MARKER, objclass: 'ZombieAlmanacProperties', aliases: [zombie.codename], objdata: almanacData });
  zombieFeatures.ZOMBIES.push({
    _CARDSPRITENAME: zombie.sprite,
    CODENAME: zombie.codename,
    OBTAINWORLD: zombie.world,
    ALMANAC: `RTID(${zombie.codename}@ZombieAlmanac)`,
    PROPS: `RTID(${zombie.codename}@ZombieProps)`,
    RES: feature.RES,
    NAME: zombie.name,
  });
  zombieFeatures.ALMANAC.push(zombie.codename);
});

// Existing worlds list their plants too: drop earlier custom plants there, then add the current ones.
for (const world of files.worldmaps.data.WORLDMAPS) {
  if (Array.isArray(world.PLANTS)) world.PLANTS = removeCodenames(world.PLANTS, plantCodenames);
}
for (const plant of plants) {
  const world = files.worldmaps.data.WORLDMAPS.find((entry) => entry.CODENAME === plant.world);
  if (world && Array.isArray(world.PLANTS) && !world.PLANTS.includes(plant.codename)) world.PLANTS.push(plant.codename);
}

for (const world of worlds) {
  files.worldmaps.data.WORLDMAPS.push({
    DIFFICULTY: 3,
    CODENAME: world.codename,
    RESNAME: world.resname,
    EPIC_TARGET: 'epic',
    PLANTS: plants.filter((plant) => plant.world === world.codename).map((plant) => plant.codename),
    STARTINGLEVELS: [],
    LEVELS: [],
  });
}

let stale = 0;
for (const file of Object.values(files)) {
  const next = serialize(file);
  if (next === file.original) continue;
  stale += 1;
  if (checkOnly) console.log(`out of date: ${file.relative}`);
  else {
    writeFileSync(file.path, next);
    console.log(`updated ${file.relative}`);
  }
}
if (checkOnly) {
  if (stale) { console.error('Custom content is out of date. Run: node scripts/build-custom-content.mjs'); process.exit(1); }
  console.log('Custom content is up to date.');
} else if (!stale) {
  console.log('Already up to date.');
} else {
  console.log(`Merged ${plants.length} plants, ${zombies.length} zombies and ${worlds.length} worlds.`);
}
