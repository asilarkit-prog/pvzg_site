// Cheat menu for the save editor. Unlocking it costs coins taken from the loaded save, and the
// cheats cap currencies below that price so the menu can never pay for itself.
export const CHEAT_MENU_PRICE = 1_000_000;
export const MAX_CURRENCY = 999_999;
export const CURRENCY_FIELDS = ['coin', 'gem', 'sprout', 'worldkey'];

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isBalance = value => Number.isSafeInteger(value) && value >= 0;

export const coinBalance = save => (isBalance(save?.coin) ? save.coin : 0);
export const canAffordCheatMenu = save => coinBalance(save) >= CHEAT_MENU_PRICE;

// Takes the price out of the save's coins. Nothing changes when the save cannot pay.
export function buyCheatMenu(save) {
    if (!canAffordCheatMenu(save)) return { ok: false, shortfall: CHEAT_MENU_PRICE - coinBalance(save) };
    save.coin -= CHEAT_MENU_PRICE;
    return { ok: true, coin: save.coin };
}

// Each cheat changes the save in place and returns how many values it changed.
export function topUpCurrency(save) {
    let changed = 0;
    for (const field of CURRENCY_FIELDS) {
        if (!isBalance(save[field]) || save[field] < MAX_CURRENCY) {
            save[field] = MAX_CURRENCY;
            changed += 1;
        }
    }
    return changed;
}

const newPlantEntry = () => ({ progress: 2, tutorialLevel: 0, costume: -1, costumes: [], boost: 0, medal: false });

export function ownAllPlants(save, { plantCodenames }) {
    if (!isRecord(save.plantProps)) save.plantProps = {};
    let changed = 0;
    for (const codename of plantCodenames) {
        const entry = save.plantProps[codename];
        if (!isRecord(entry)) {
            save.plantProps[codename] = newPlantEntry();
            changed += 1;
        } else if (entry.progress !== 2) {
            entry.progress = 2;
            changed += 1;
        }
    }
    return changed;
}

// World 0 is the world chooser, so unlocking starts at 1. Non-numeric keys such as currentWM are skipped.
export function unlockAllWorlds(save, { worldCount }) {
    if (!isRecord(save.worldProps)) save.worldProps = {};
    let changed = 0;
    const ids = new Set(Object.keys(save.worldProps).filter(id => /^\d+$/.test(id) && Number(id) > 0));
    for (let id = 1; id < worldCount; id += 1) ids.add(String(id));
    for (const id of ids) {
        const world = save.worldProps[id];
        if (!isRecord(world)) {
            save.worldProps[id] = { unlocked: true, wmx: 0 };
            changed += 1;
        } else if (world.unlocked !== true) {
            world.unlocked = true;
            changed += 1;
        }
    }
    return changed;
}

export function obtainAllUpgrades(save) {
    let changed = 0;
    if (!isRecord(save.player_upgrades)) return changed;
    for (const upgrade of Object.values(save.player_upgrades)) {
        if (!isRecord(upgrade)) continue;
        if (upgrade.progress !== 2) {
            upgrade.progress = 2;
            changed += 1;
        }
        if (upgrade.enabled === undefined) upgrade.enabled = true;
    }
    return changed;
}

export function enableAllFeatures(save) {
    let changed = 0;
    for (const field of ['features', 'tutorial']) {
        if (!isRecord(save[field])) continue;
        for (const key of Object.keys(save[field])) {
            if (save[field][key] !== true) {
                save[field][key] = true;
                changed += 1;
            }
        }
    }
    return changed;
}

export const cheatDefinitions = [
    { id: 'currency', run: topUpCurrency },
    { id: 'plants', run: ownAllPlants },
    { id: 'worlds', run: unlockAllWorlds },
    { id: 'upgrades', run: obtainAllUpgrades },
    { id: 'features', run: enableAllFeatures },
];

export function runCheat(id, save, context = {}) {
    const cheat = cheatDefinitions.find(definition => definition.id === id);
    if (!cheat) throw new Error(`Unknown cheat: ${id}`);
    return cheat.run(save, context);
}
