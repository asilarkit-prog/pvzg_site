import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSave } from './save-state.mjs';
import {
    CHEAT_MENU_PRICE, MAX_CURRENCY, canAffordCheatMenu, buyCheatMenu, topUpCurrency, ownAllPlants,
    unlockAllWorlds, obtainAllUpgrades, enableAllFeatures, runCheat, cheatDefinitions,
} from './cheat-menu.mjs';

const save = () => ({ name: 'Test', version: '0.16.44', coin: 0, gem: 0, sprout: 0, worldkey: 0, plantProps: {}, worldProps: {}, levelProps: {} });

test('the menu costs one million coins and cannot be bought with less', () => {
    assert.equal(CHEAT_MENU_PRICE, 1_000_000);
    for (const coin of [0, 1520, CHEAT_MENU_PRICE - 1]) {
        const data = { ...save(), coin };
        assert.equal(canAffordCheatMenu(data), false);
        assert.deepEqual(buyCheatMenu(data), { ok: false, shortfall: CHEAT_MENU_PRICE - coin });
        assert.equal(data.coin, coin);
    }
});

test('buying takes exactly the price from the save', () => {
    const data = { ...save(), coin: CHEAT_MENU_PRICE + 250 };
    assert.deepEqual(buyCheatMenu(data), { ok: true, coin: 250 });
    assert.equal(data.coin, 250);
    const exact = { ...save(), coin: CHEAT_MENU_PRICE };
    assert.equal(buyCheatMenu(exact).ok, true);
    assert.equal(exact.coin, 0);
});

test('missing or malformed coin counts as zero', () => {
    for (const coin of [undefined, null, -5, 1.5, '2000000', Number.MAX_SAFE_INTEGER + 1]) {
        const data = { ...save(), coin };
        assert.equal(canAffordCheatMenu(data), false);
        assert.equal(buyCheatMenu(data).ok, false);
    }
});

test('currency top-ups stay below the price so the menu cannot pay for itself', () => {
    assert.ok(MAX_CURRENCY < CHEAT_MENU_PRICE);
    const data = save();
    assert.equal(topUpCurrency(data), 4);
    assert.deepEqual([data.coin, data.gem, data.sprout, data.worldkey], Array(4).fill(MAX_CURRENCY));
    assert.equal(canAffordCheatMenu(data), false);
    assert.deepEqual(validateSave(data), []);
});

test('currency top-ups never lower a balance and skip values already at the cap', () => {
    const data = { ...save(), coin: 5_000_000, gem: MAX_CURRENCY, sprout: 10 };
    delete data.worldkey;
    assert.equal(topUpCurrency(data), 2);
    assert.equal(data.coin, 5_000_000);
    assert.equal(data.sprout, MAX_CURRENCY);
    assert.equal(data.worldkey, MAX_CURRENCY);
    assert.equal(topUpCurrency(data), 0);
});

test('owning all plants adds missing entries, raises progress and keeps other fields', () => {
    const data = save();
    data.plantProps.peashooter = { progress: 0, tutorialLevel: 1, costume: 3, costumes: [3], boost: 2, medal: true };
    data.plantProps.sunflower = { progress: 2, tutorialLevel: 0, costume: -1, costumes: [], boost: 0, medal: false };
    assert.equal(ownAllPlants(data, { plantCodenames: ['peashooter', 'sunflower', 'wallnut'] }), 2);
    assert.deepEqual(data.plantProps.peashooter, { progress: 2, tutorialLevel: 1, costume: 3, costumes: [3], boost: 2, medal: true });
    assert.deepEqual(data.plantProps.wallnut, { progress: 2, tutorialLevel: 0, costume: -1, costumes: [], boost: 0, medal: false });
    assert.equal(ownAllPlants(data, { plantCodenames: ['peashooter', 'sunflower', 'wallnut'] }), 0);
    assert.deepEqual(validateSave(data), []);
});

test('unlocking worlds covers every world after the chooser and keeps world data', () => {
    const data = save();
    data.worldProps = { 0: { unlocked: false }, 1: { unlocked: true, wmx: -4 }, 2: { unlocked: false, wmx: 7, endlessProps: { level: 3 } }, currentWM: 0, worldChooserPos: 1 };
    assert.equal(unlockAllWorlds(data, { worldCount: 5 }), 3);
    assert.equal(data.worldProps[0].unlocked, false);
    assert.deepEqual(data.worldProps[2], { unlocked: true, wmx: 7, endlessProps: { level: 3 } });
    assert.deepEqual(data.worldProps[4], { unlocked: true, wmx: 0 });
    assert.equal(data.worldProps.currentWM, 0);
    assert.equal(unlockAllWorlds(data, { worldCount: 5 }), 0);
    assert.deepEqual(validateSave(data), []);
});

test('obtaining upgrades sets every upgrade to obtained without touching enabled flags', () => {
    const data = save();
    data.player_upgrades = { a: { progress: 0, enabled: false }, b: { progress: 1 }, c: { progress: 2, enabled: true } };
    assert.equal(obtainAllUpgrades(data), 2);
    assert.deepEqual(data.player_upgrades, { a: { progress: 2, enabled: false }, b: { progress: 2, enabled: true }, c: { progress: 2, enabled: true } });
    assert.deepEqual(validateSave(data), []);
    assert.equal(obtainAllUpgrades(save()), 0);
});

test('enabling features turns on existing feature and tutorial flags only', () => {
    const data = save();
    data.features = { feature_store: false, feature_almanac: true };
    data.tutorial = { store_open: false };
    assert.equal(enableAllFeatures(data), 2);
    assert.deepEqual(data.features, { feature_store: true, feature_almanac: true });
    assert.deepEqual(data.tutorial, { store_open: true });
    assert.equal(Object.keys(data).includes('features'), true);
    assert.equal(enableAllFeatures(save()), 0);
    assert.deepEqual(validateSave(data), []);
});

test('runCheat dispatches by id and rejects unknown ids', () => {
    const data = save();
    assert.equal(runCheat('currency', data), 4);
    assert.equal(runCheat('worlds', data, { worldCount: 3 }), 2);
    assert.throws(() => runCheat('nope', data), /Unknown cheat/);
    assert.deepEqual(cheatDefinitions.map(({ id }) => id), ['currency', 'plants', 'worlds', 'upgrades', 'features']);
});
