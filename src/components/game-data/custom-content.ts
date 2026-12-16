import { plantTypesJson } from './plants';
import { zombieTypesJson } from './zombies';

// Plants and zombies merged by scripts/build-custom-content.mjs carry this marker in their type
// entries. They exist only in this site's data, so tools that write files the game reads (saves,
// levels) leave them out.
const CUSTOM_MARKER_PREFIX = 'custom content';

const collectCustomAliases = (objects: Array<{ aliases?: string[] }>) => new Set(
  objects
    .filter((object) => String((object as { '//'?: string })['//'] ?? '').startsWith(CUSTOM_MARKER_PREFIX))
    .flatMap((object) => object.aliases ?? [])
);

export const customPlantCodenames = collectCustomAliases(plantTypesJson.objects);
export const customZombieCodenames = collectCustomAliases(zombieTypesJson.objects);

export const isCustomPlant = (codename: string) => customPlantCodenames.has(codename);
export const isCustomZombie = (codename: string) => customZombieCodenames.has(codename);
