import test from "node:test";
import assert from "node:assert/strict";
import { HISTORICAL_EVENTS, createInitialState, endDay, getAvailableMoveTargets, performAction } from "./game.js";

const TEST_CONFIG = {
  startYear: 1881,
  startMonth: 1,
  totalMonths: 36,
  dailyActionPoints: 6,
  dailyMarchPoints: 3,
  randomEventChance: 0.35,
};

test("recruit consumes AP/resources and increases garrison", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const before = state.regions.find((r) => r.id === "guangzhou");

  const result = performAction(state, { type: "recruit", regionId: "guangzhou" });
  const after = result.state.regions.find((r) => r.id === "guangzhou");

  assert.equal(result.error, "");
  assert.equal(result.state.actionPoints, 4);
  assert.equal(result.state.resources.silver, 985);
  assert.equal(result.state.resources.population, 518);
  assert.equal(after.garrison, before.garrison + 2);
});

test("recruit costs extra silver when region has armory", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const region = state.regions.find((r) => r.id === "guangzhou");
  region.facilities.push({ type: "armory", level: 2 });

  const result = performAction(state, { type: "recruit", regionId: "guangzhou" });
  assert.equal(result.error, "");
  assert.equal(result.state.resources.silver, 977);
});

test("patrol consumes 1 arms", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const result = performAction(state, { type: "patrol", regionId: "guangzhou" });
  assert.equal(result.error, "");
  assert.equal(result.state.resources.arms, 94);
  assert.equal(result.state.resources.steel, 79);
});

test("crackdown increases morale and reduces silver", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const result = performAction(state, { type: "crackdown", regionId: "guangzhou" });
  assert.equal(result.error, "");
  assert.equal(result.state.resources.morale, 76);
  assert.equal(result.state.resources.silver, 988);
});

test("research spends silver and increases weapon tech", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const result = performAction(state, { type: "research" });
  assert.equal(result.error, "");
  assert.equal(result.state.resources.silver, 978);
  assert.equal(result.state.resources.weaponTech, 1);
});

test("negotiate changes silver within expected range", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const beforeSilver = state.resources.silver;
  const beforeDiplomacy = state.resources.diplomacy;
  const result = performAction(state, { type: "negotiate" });
  const delta = result.state.resources.silver - beforeSilver;

  assert.equal(result.error, "");
  assert.equal(result.state.actionPoints, 4);
  assert.ok(delta >= -8 && delta <= 26);
  assert.ok(result.state.resources.diplomacy < beforeDiplomacy);
});

test("move requires adjacency and spends AP/march once", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const ok = performAction(state, {
    type: "move",
    regionId: "guangzhou",
    targetRegionId: "humen",
    amount: 2,
  });

  assert.equal(ok.error, "");
  assert.equal(ok.state.actionPoints, 5);
  assert.equal(ok.state.marchPoints, 2);

  const fail = performAction(state, {
    type: "move",
    regionId: "guangzhou",
    targetRegionId: "nanjing",
    amount: 2,
  });
  assert.match(fail.error, /Invalid transfer target/);
});

test("build facility respects max 4 facilities", () => {
  let state = createInitialState(7, TEST_CONFIG);
  const regionId = "guangzhou";

  state = performAction(state, { type: "buildFacility", regionId, facilityType: "battery" }).state;
  state.actionPoints = 6;
  state.cooldowns = {};
  state = performAction(state, { type: "buildFacility", regionId, facilityType: "dock" }).state;
  state.actionPoints = 6;
  state.cooldowns = {};
  state = performAction(state, { type: "buildFacility", regionId, facilityType: "granary" }).state;
  state.actionPoints = 6;
  state.cooldowns = {};
  state = performAction(state, { type: "buildFacility", regionId, facilityType: "academy" }).state;
  state.actionPoints = 6;
  state.cooldowns = {};

  const fifth = performAction(state, { type: "buildFacility", regionId, facilityType: "battery" });
  assert.match(fifth.error, /already exists/);

  const region = fifth.state.regions.find((r) => r.id === regionId);
  assert.equal(region.facilities.length, 4);
});

test("facility and region upgrade raise levels", () => {
  let state = createInitialState(7, TEST_CONFIG);

  state = performAction(state, { type: "buildFacility", regionId: "humen", facilityType: "battery" }).state;
  state.actionPoints = 6;
  state.resources.silver += 100;
  state.resources.arms += 100;

  const upgradedFacility = performAction(state, {
    type: "upgradeFacility",
    regionId: "humen",
    facilityType: "battery",
  });

  const humenAfterFacility = upgradedFacility.state.regions.find((r) => r.id === "humen");
  assert.equal(humenAfterFacility.facilities.find((f) => f.type === "battery")?.level, 2);

  upgradedFacility.state.actionPoints = 6;
  upgradedFacility.state.resources.silver += 100;
  upgradedFacility.state.resources.grain += 100;
  upgradedFacility.state.resources.arms += 100;

  const upgradedRegion = performAction(upgradedFacility.state, {
    type: "upgradeRegion",
    regionId: "humen",
  });

  const humenAfterRegion = upgradedRegion.state.regions.find((r) => r.id === "humen");
  assert.equal(humenAfterRegion.level, 2);
});

test("end day advances one year and resets AP/march", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state = performAction(state, { type: "patrol", regionId: "guangzhou" }).state;
  assert.equal(state.actionPoints, 5);

  const next = endDay(state);
  assert.equal(next.month, 1);
  assert.equal(next.year, 1882);
  assert.equal(next.actionPoints, 6);
  assert.equal(next.marchPoints, 3);
});

test("action cooldown ticks down after ending day", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state = performAction(state, { type: "research" }).state;
  assert.equal(state.cooldowns.research, 3);

  state = endDay(state);
  assert.equal(state.cooldowns.research, 2);
});

test("construction cooldown is independent by region and facility", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.resources.silver += 200;
  state.resources.arms += 200;
  state.resources.grain += 100;

  const first = performAction(state, {
    type: "buildFacility",
    regionId: "guangzhou",
    facilityType: "battery",
  });
  assert.equal(first.error, "");

  let next = first.state;
  next.actionPoints = 6;

  const otherFacilitySameRegion = performAction(next, {
    type: "buildFacility",
    regionId: "guangzhou",
    facilityType: "dock",
  });
  assert.equal(otherFacilitySameRegion.error, "");

  next = otherFacilitySameRegion.state;
  next.actionPoints = 6;

  const sameFacilityOtherRegion = performAction(next, {
    type: "buildFacility",
    regionId: "humen",
    facilityType: "battery",
  });
  assert.equal(sameFacilityOtherRegion.error, "");
});

test("random event can be forced and appears in state", () => {
  const forceEventConfig = { ...TEST_CONFIG, randomEventChance: 1 };
  const state = createInitialState(3, forceEventConfig);
  const next = endDay(state);
  assert.ok(next.lastEvent);
  assert.ok(next.lastEvent.title.length > 0);
});

test("year step keeps month at january and increments year", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.year = 1881;
  state.month = 12;

  const next = endDay(state);
  assert.equal(next.year, 1882);
  assert.equal(next.month, 1);
  assert.equal(next.logs.some((line) => line.includes("Annual settlement complete")), true);
});

test("can win after final year if ports and morale are healthy", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.currentTurn = TEST_CONFIG.totalMonths;
  state.resources.morale = 80;
  state.regions.forEach((region) => {
    region.lost = false;
    region.threat = 0;
  });

  const next = endDay(state);
  assert.equal(next.status, "won");
});

test("move targets reflect adjacency", () => {
  const state = createInitialState(7, TEST_CONFIG);
  assert.deepEqual(getAvailableMoveTargets(state, "nanjing"), ["shanghai", "jingshi"]);
});

test("national resource zone cannot perform regional actions", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const result = performAction(state, { type: "recruit", regionId: "national" });
  assert.match(result.error, /resource management only/);
});

test("national resource zone only allows resource facilities and max 20 buildings", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.resources.silver += 2000;
  state.resources.grain += 1000;
  state.resources.arms += 1000;
  state.resources.steel += 1000;

  const failType = performAction(state, {
    type: "buildFacility",
    regionId: "national",
    facilityType: "battery",
  });
  assert.match(failType.error, /only build resource facilities/);

  state = performAction(state, {
    type: "buildFacility",
    regionId: "national",
    facilityType: "ironmine",
  }).state;

  for (let i = 0; i < 19; i += 1) {
    state.actionPoints = 6;
    state.cooldowns = {};
    state.resources.silver += 100;
    state = performAction(state, {
      type: "buildFacility",
      regionId: "national",
      facilityType: i % 2 === 0 ? "granary" : "ironmine",
    }).state;
  }

  const region = state.regions.find((r) => r.id === "national");
  assert.equal(region.facilities.length, 20);

  state.actionPoints = 6;
  state.cooldowns = {};
  const overflow = performAction(state, {
    type: "buildFacility",
    regionId: "national",
    facilityType: "granary",
  });
  assert.match(overflow.error, /max 20 facilities/);
});

test("inland region cannot build chamber", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const result = performAction(state, {
    type: "buildFacility",
    regionId: "jingshi",
    facilityType: "chamber",
  });
  assert.match(result.error, /Only Shanghai/);
});

test("repair facility clears damaged state", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state = performAction(state, { type: "buildFacility", regionId: "guangzhou", facilityType: "battery" }).state;
  state.actionPoints = 6;
  state.resources.silver += 100;
  state.resources.steel += 100;

  const region = state.regions.find((r) => r.id === "guangzhou");
  region.facilities[0].damaged = true;

  const result = performAction(state, {
    type: "repairFacility",
    regionId: "guangzhou",
    facilityType: "battery",
  });

  assert.equal(result.error, "");
  const after = result.state.regions.find((r) => r.id === "guangzhou");
  assert.equal(after.facilities[0].damaged, false);
});

test("region with threat 100 is marked lost", () => {
  const state = createInitialState(7, TEST_CONFIG);
  const region = state.regions.find((r) => r.id === "guangzhou");
  region.threat = 120;
  region.garrison = 0;
  region.fort = 0;
  const next = endDay(state);
  const after = next.regions.find((r) => r.id === "guangzhou");
  assert.equal(after.lost, true);
});

test("early conflict schedules battle and resolves after delay", () => {
  const config = {
    ...TEST_CONFIG,
    randomEventChance: 0,
    earlyConflictChance: 1,
    earlyConflictMaxTurn: 1,
    battleDelayMin: 2,
    battleDelayMax: 2,
  };

  let state = createInitialState(7, config);
  state = endDay(state);
  assert.equal(state.pendingBattles.length, 1);

  state = endDay(state);
  assert.equal(state.pendingBattles.length, 0);
  assert.equal(state.logs.some((line) => line.toLowerCase().includes("crisis")), true);
});

test("historical timeline is focused on 1881 to 1916", () => {
  const ids = new Set(HISTORICAL_EVENTS.map((event) => event.id));
  assert.equal(HISTORICAL_EVENTS.length, 31);
  assert.equal(ids.has("tianjin_convention_1885"), true);
  assert.equal(ids.has("sino_japanese_war_1894"), true);
  assert.equal(ids.has("boxer_uprising_1900"), true);
  assert.equal(ids.has("xinhai_revolution_1911"), true);
  assert.equal(ids.has("provisional_republic_1912"), true);
  assert.equal(ids.has("twenty_one_demands_1915"), true);
  assert.equal(ids.has("yuan_death_1916"), true);
});

test("every historical event has a designed gameplay effect", () => {
  HISTORICAL_EVENTS.forEach((event) => {
    const effects = event.effects;
    const hasResources =
      effects.resources &&
      Object.values(effects.resources).some((value) => typeof value === "number" && value !== 0);
    const hasThreats =
      effects.threats &&
      Object.values(effects.threats).some((value) => typeof value === "number" && value !== 0);
    const hasGarrisons =
      effects.garrisons &&
      Object.values(effects.garrisons).some((value) => typeof value === "number" && value !== 0);
    const hasAllThreat = typeof effects.allThreat === "number" && effects.allThreat !== 0;
    const hasCoastalThreat = typeof effects.coastalThreat === "number" && effects.coastalThreat !== 0;

    assert.equal(
      Boolean(hasResources || hasThreats || hasGarrisons || hasAllThreat || hasCoastalThreat),
      true,
      `Historical event ${event.id} should change the situation in gameplay.`,
    );
  });
});

test("historical events in the same year trigger together", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.year = 1915;
  state.month = 1;
  state.currentTurn = 34;

  const next = endDay(state);
  assert.equal(next.logs.some((line) => line.includes("Japan Issues the Twenty-One Demands")), true);
  assert.equal(next.logs.some((line) => line.includes("National Protection War Begins")), true);
  assert.equal(next.lastEvent?.id, "national_protection_war_1915");
  assert.equal(next.lastEvent?.regionId, "national");
});

test("timeline export stays entirely within the 1881-1916 campaign window", () => {
  assert.ok(HISTORICAL_EVENTS.every((event) => event.year >= 1881));
  assert.ok(HISTORICAL_EVENTS.every((event) => event.year <= 1916));
});

test("end day stores triggered historical events for event briefings", () => {
  let state = createInitialState(7, TEST_CONFIG);
  state.year = 1915;
  state.month = 1;
  state.currentTurn = 34;

  const next = endDay(state);
  const ids = new Set(next.recentHistoricalEvents.map((event) => event.id));
  assert.equal(ids.has("twenty_one_demands_1915"), true);
  assert.equal(ids.has("national_protection_war_1915"), true);
  assert.ok(next.recentHistoricalEvents.every((event) => typeof event.introSummary === "string" && event.introSummary.length > 20));
});
