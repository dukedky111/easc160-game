import {
  COUNCIL_CHARACTERS,
  FACILITY_META,
  FACILITY_TYPES,
  RESOURCE_FACILITY_TYPES,
  getChapterForYear,
  createInitialState,
  endDay,
  getActionCooldown,
  getAvailableMoveTargets,
  performAction,
} from "./game.js?v=english-20260423-1916";

const SVG_NS = "http://www.w3.org/2000/svg";

const monthDayEl = document.getElementById("monthDay");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");
const errorEl = document.getElementById("error");
const regionsEl = document.getElementById("regions");
const logsEl = document.getElementById("logs");
const regionDialogTitleEl = document.getElementById("regionDialogTitle");
const regionDialogSummaryEl = document.getElementById("regionDialogSummary");
const regionDialogFacilitiesEl = document.getElementById("regionDialogFacilities");
const eventTitleEl = document.getElementById("eventTitle");
const eventBodyEl = document.getElementById("eventBody");
const actionFeedbackEl = document.getElementById("actionFeedback");
const councilRosterEl = document.getElementById("councilRoster");
const rosterCharacterIds = new Set([
  "prince_gong",
  "prince_qing",
  "zhang_zhidong",
  "li_hongzhang",
  "sheng_xuanhuai",
  "liang_qichao",
  "yuan_shikai",
  "sun_yatsen",
  "cai_e",
  "zhang_jian",
]);

const silverEl = document.getElementById("silver");
const grainEl = document.getElementById("grain");
const populationEl = document.getElementById("population");
const steelEl = document.getElementById("steel");
const armsEl = document.getElementById("arms");
const moraleEl = document.getElementById("morale");
const diplomacyEl = document.getElementById("diplomacy");
const weaponTechEl = document.getElementById("weaponTech");
const totalGarrisonEl = document.getElementById("totalGarrison");
const apEl = document.getElementById("ap");
const marchEl = document.getElementById("march");

const regionSelectEl = document.getElementById("regionSelect");
const targetSelectEl = document.getElementById("targetSelect");
const moveAmountEl = document.getElementById("moveAmount");
const facilityTypeSelectEl = document.getElementById("facilityTypeSelect");
const mapBaseImageEl = document.getElementById("mapBaseImage");
const qingMapEl = document.getElementById("qingMap");
const mapWrapEl = document.getElementById("mapWrap");
const mapRegionOpsEl = document.getElementById("mapRegionOps");

const mapFxEl = document.getElementById("mapFx");
const eventAlertLayerEl = document.getElementById("eventAlertLayer");
const provinceLayerEl = document.getElementById("provinceLayer");
const mapRegionEls = document.querySelectorAll("[data-region-map]");

const endDayBtn = document.getElementById("endDayBtn");
const restartBtn = document.getElementById("restartBtn");
const chapterOverlayEl = document.getElementById("chapterOverlay");
const chapterBannerEl = document.getElementById("chapterBanner");
const chapterBannerEyebrowEl = document.getElementById("chapterBannerEyebrow");
const chapterBannerTitleEl = document.getElementById("chapterBannerTitle");
const chapterBannerSubtitleEl = document.getElementById("chapterBannerSubtitle");
const storyDialogEl = document.getElementById("storyDialog");
const storyDialogEyebrowEl = document.getElementById("storyDialogEyebrow");
const storyDialogTitleEl = document.getElementById("storyDialogTitle");
const storyDialogStageEl = document.getElementById("storyDialogStage");
const storyDialogSpeakerEl = document.getElementById("storyDialogSpeaker");
const storyDialogBodyEl = document.getElementById("storyDialogBody");
const storyDialogTaskListEl = document.getElementById("storyDialogTaskList");
const storyDialogImpactEl = document.getElementById("storyDialogImpact");
const storyDialogObjectiveEl = document.getElementById("storyDialogObjective");
const storyDialogNextBtn = document.getElementById("storyDialogNextBtn");
const storyDialogCloseBtn = document.getElementById("storyDialogCloseBtn");
const actionButtons = document.querySelectorAll("button[data-action]");
const actionButtonBaseText = {};
const REGION_REQUIRED_ACTIONS = new Set([
  "recruit",
  "patrol",
  "crackdown",
  "move",
  "upgradeRegion",
]);

let state = createInitialState(7);
let pendingEffect = null;
let dialogMode = "report";
let dialogRegionId = "";
let latestReports = [];
let dismissedAlertEventId = "";
let regionBaseCenters = {};
let shownChapterIds = new Set();
let shownHistoricalBriefIds = new Set();
let activeChapter = null;
let activeStoryLineIndex = 0;
let activeOverlayMode = "";
let activeHistoricalQueue = [];
let activeHistoricalIndex = 0;
let activeHistoricalLineIndex = 0;
let bannerTimerId = 0;
const REGION_POSITIONS = {};
const CAMPAIGN_TIME_STORAGE_KEY = "qing_campaign_time_v1";

const FACILITY_ICONS = {
  battery: "Battery",
  dock: "Yard",
  granary: "Grain",
  academy: "Academy",
  chamber: "Guild",
  armory: "Armory",
  ironmine: "Foundry",
};

const PROVINCE_MARKERS = [
  { id: "xinjiang", name: "Xinjiang", x: 196, y: 312 },
  { id: "waimenggu", name: "Outer Mongolia", x: 404, y: 233 },
  { id: "heilongjiang", name: "Heilongjiang", x: 663, y: 102 },
  { id: "jilin", name: "Jilin", x: 761, y: 166 },
  { id: "fengtian", name: "Fengtian", x: 686, y: 279 },
  { id: "zhili", name: "Zhili", x: 604, y: 298 },
  { id: "shandong", name: "Shandong", x: 628, y: 383 },
  { id: "shanxi", name: "Shanxi", x: 553, y: 385 },
  { id: "henan", name: "Henan", x: 577, y: 435 },
  { id: "jiangsu", name: "Jiangsu", x: 680, y: 433 },
  { id: "anhui", name: "Anhui", x: 637, y: 455 },
  { id: "zhejiang", name: "Zhejiang", x: 699, y: 502 },
  { id: "fujian", name: "Fujian", x: 674, y: 549 },
  { id: "jiangxi", name: "Jiangxi", x: 632, y: 532 },
  { id: "hubei", name: "Hubei", x: 574, y: 481 },
  { id: "hunan", name: "Hunan", x: 566, y: 539 },
  { id: "guangdong", name: "Guangdong", x: 601, y: 610 },
  { id: "guangxi", name: "Guangxi", x: 526, y: 611 },
  { id: "guizhou", name: "Guizhou", x: 488, y: 557 },
  { id: "yunnan", name: "Yunnan", x: 383, y: 603 },
  { id: "sichuan", name: "Sichuan", x: 450, y: 494 },
  { id: "shaanxi", name: "Shaanxi", x: 506, y: 436 },
  { id: "gansu", name: "Gansu", x: 453, y: 407 },
  { id: "qinghai", name: "Qinghai", x: 330, y: 420 },
  { id: "xizang", name: "Tibet", x: 220, y: 481 },
  { id: "taiwan", name: "Taiwan", x: 730, y: 591 },
];

const DEFAULT_REGION_POSITIONS = {
  jingshi: { x: 613, y: 322 },
  national: { x: 492, y: 337 },
  guangzhou: { x: 608, y: 626 },
  humen: { x: 707, y: 545 }, // fuzhou in your provided coordinates
  xiamen: { x: 683, y: 581 },
  ningbo: { x: 732, y: 498 },
  shanghai: { x: 709, y: 463 },
  nanjing: { x: 637, y: 359 },
};

function actionLabel(status) {
  if (status === "won") return "Development Goal Achieved";
  if (status === "lost") return "Campaign Breakdown";
  return "Active";
}

function getSelectedRegion() {
  return state.regions.find((region) => region.id === regionSelectEl.value) || null;
}

function getRegionById(regionId) {
  return state.regions.find((region) => region.id === regionId) || null;
}

function renderResources() {
  const totalGarrison = state.regions.reduce((sum, region) => sum + region.garrison, 0);
  silverEl.textContent = String(state.resources.silver);
  grainEl.textContent = String(state.resources.grain);
  populationEl.textContent = String(state.resources.population);
  steelEl.textContent = String(state.resources.steel);
  armsEl.textContent = String(state.resources.arms);
  moraleEl.textContent = String(state.resources.morale);
  diplomacyEl.textContent = String(state.resources.diplomacy);
  weaponTechEl.textContent = String(state.resources.weaponTech);
  totalGarrisonEl.textContent = String(totalGarrison);
  apEl.textContent = String(state.actionPoints);
  marchEl.textContent = String(state.marchPoints);
}

function renderMeta() {
  monthDayEl.textContent = `Year: ${state.year}`;
  statusEl.textContent = actionLabel(state.status);
  resultEl.textContent = state.resultReason;

  const ended = state.status !== "running";
  endDayBtn.disabled = ended;
  renderActionButtons(ended);
}

function renderCouncilRoster() {
  if (!councilRosterEl) return;
  councilRosterEl.innerHTML = "";
  COUNCIL_CHARACTERS.filter((character) => rosterCharacterIds.has(character.id)).forEach((character) => {
    const article = document.createElement("article");
    article.className = "council-card";

    const title = document.createElement("h3");
    title.textContent = character.name;

    const faction = document.createElement("p");
    faction.className = "council-card-faction";
    faction.textContent = character.faction;

    const body = document.createElement("p");
    body.className = "council-card-body";
    body.textContent = character.description;

    article.append(title, faction, body);
    councilRosterEl.appendChild(article);
  });
}

function isStoryOverlayOpen() {
  return Boolean(chapterOverlayEl && !chapterOverlayEl.classList.contains("hidden"));
}

function renderActionButtons(ended) {
  const selectedRegion = getSelectedRegion();
  const resourceHubSelected = Boolean(selectedRegion?.resourceHub);
  actionButtons.forEach((button) => {
    const actionType = button.dataset.action;
    const baseText = actionButtonBaseText[actionType] || button.textContent;
    const cooldownDays = getActionCooldown(state, {
      type: actionType,
      regionId: regionSelectEl.value,
      facilityType: facilityTypeSelectEl.value,
    });

    button.textContent = cooldownDays > 0 ? `${baseText} [Cooldown ${cooldownDays} yr]` : baseText;
    button.disabled =
      ended || cooldownDays > 0 || (resourceHubSelected && REGION_REQUIRED_ACTIONS.has(actionType));
  });
}

function syncRegionOptions() {
  const currentValue = regionSelectEl.value;
  regionSelectEl.innerHTML = "";

  state.regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region.id;
    option.textContent = `${region.name}${region.lost ? " (Lost)" : ""}`;
    regionSelectEl.appendChild(option);
  });

  if (state.regions.some((region) => region.id === currentValue)) {
    regionSelectEl.value = currentValue;
  }
}

function syncTargetOptions() {
  const targets = getAvailableMoveTargets(state, regionSelectEl.value);
  const oldValue = targetSelectEl.value;
  targetSelectEl.innerHTML = "";

  targets.forEach((targetId) => {
    const region = state.regions.find((item) => item.id === targetId);
    if (!region) return;
    const option = document.createElement("option");
    option.value = targetId;
    option.textContent = region.name;
    targetSelectEl.appendChild(option);
  });

  if (targets.includes(oldValue)) {
    targetSelectEl.value = oldValue;
  }
}

function syncFacilityOptions() {
  const selectedRegion = getSelectedRegion();
  const availableTypes = selectedRegion?.resourceHub ? RESOURCE_FACILITY_TYPES : FACILITY_TYPES;
  const oldValue = facilityTypeSelectEl.value;
  facilityTypeSelectEl.innerHTML = "";

  availableTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = FACILITY_META[type].name;
    facilityTypeSelectEl.appendChild(option);
  });

  if (availableTypes.includes(oldValue)) {
    facilityTypeSelectEl.value = oldValue;
  }
}

function renderRegionsTable() {
  regionsEl.innerHTML = "";

  state.regions.forEach((region) => {
    const row = document.createElement("tr");
    if (region.id === regionSelectEl.value) {
      row.className = "selected";
    }

    row.innerHTML = region.resourceHub
      ? `
      <td>${region.name}</td>
      <td>National Reserve</td>
      <td>-</td>
      <td>-</td>
      <td>${region.facilities.length}/20</td>
      <td>-</td>
    `
      : `
      <td>${region.name}</td>
      <td>${region.lost ? "Lost" : "Active"}</td>
      <td>${region.level}</td>
      <td>${region.garrison}</td>
      <td>${region.facilities.length}/4</td>
      <td>${region.threat}</td>
    `;

    row.addEventListener("click", () => {
      regionSelectEl.value = region.id;
      if (dialogMode === "region") {
        dialogRegionId = region.id;
      }
      syncTargetOptions();
      renderMap();
      renderRegionsTable();
      renderSelectedRegion();
    });

    regionsEl.appendChild(row);
  });
}

function renderMap() {
  mapRegionEls.forEach((el) => {
    const regionId = el.dataset.regionMap;
    const region = state.regions.find((item) => item.id === regionId);
    if (!region) return;

    el.classList.remove("medium-threat", "high-threat", "lost", "selected");

    if (region.lost) {
      el.classList.add("lost");
    } else if (region.threat >= 68) {
      el.classList.add("high-threat");
    } else if (region.threat >= 40) {
      el.classList.add("medium-threat");
    }

    if (dialogMode === "region" && region.id === dialogRegionId) {
      el.classList.add("selected");
    }
  });

  renderEventAlert();
  renderMapRegionOps();

}

function shouldShowRandomAlert(event) {
  return Boolean(event && event.regionId);
}

function renderEventAlert() {
  if (!eventAlertLayerEl) return;
  eventAlertLayerEl.innerHTML = "";
  const alertRegions = new Set();

  if (shouldShowRandomAlert(state.lastEvent) && dismissedAlertEventId !== state.lastEvent.id) {
    alertRegions.add(state.lastEvent.regionId);
  }

  state.pendingBattles.forEach((battle) => {
    if (battle.regionId) {
      alertRegions.add(battle.regionId);
    }
  });

  alertRegions.forEach((regionId) => {
    const regionPos = REGION_POSITIONS[regionId];
    if (!regionPos) return;
    const alertX = regionPos.x + 22;
    const alertY = regionPos.y - 20;

    const group = document.createElementNS(SVG_NS, "g");
    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("class", "event-alert-dot");
    dot.setAttribute("cx", String(alertX));
    dot.setAttribute("cy", String(alertY));
    dot.setAttribute("r", "8");

    const text = document.createElementNS(SVG_NS, "text");
    text.setAttribute("class", "event-alert-text");
    text.setAttribute("x", String(alertX));
    text.setAttribute("y", String(alertY));
    text.textContent = "!";

    group.appendChild(dot);
    group.appendChild(text);
    eventAlertLayerEl.appendChild(group);
  });
}

function renderProvinceLayer() {
  provinceLayerEl.innerHTML = "";

  PROVINCE_MARKERS.forEach((province) => {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("class", "province-marker");

    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("cx", String(province.x));
    dot.setAttribute("cy", String(province.y));
    dot.setAttribute("r", "3.2");

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("x", String(province.x + 7));
    label.setAttribute("y", String(province.y + 3));
    label.textContent = province.name;

    group.appendChild(dot);
    group.appendChild(label);
    provinceLayerEl.appendChild(group);
  });
}

function initRegionPositions() {
  mapRegionEls.forEach((el) => {
    const regionId = el.dataset.regionMap;
    const path = el.querySelector("path");
    if (!regionId || !path) return;
    const box = path.getBBox();
    const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    regionBaseCenters[regionId] = center;
    REGION_POSITIONS[regionId] = DEFAULT_REGION_POSITIONS[regionId]
      ? { ...DEFAULT_REGION_POSITIONS[regionId] }
      : { ...center };
  });
}

function applyRegionTransforms() {
  mapRegionEls.forEach((el) => {
    const regionId = el.dataset.regionMap;
    const base = regionBaseCenters[regionId];
    const target = REGION_POSITIONS[regionId];
    if (!base || !target) return;
    const dx = target.x - base.x;
    const dy = target.y - base.y;
    el.setAttribute("transform", `translate(${dx} ${dy})`);
  });
}

window.addEventListener("resize", () => {
  renderMapRegionOps();
});

function renderReportDialog() {
  regionDialogTitleEl.textContent = "Campaign Report";
  regionDialogSummaryEl.textContent = "Construction, upgrades, conflicts, and battles will be reported here after each year ends.";
  regionDialogFacilitiesEl.innerHTML = "";

  const reports = latestReports.length > 0 ? latestReports : state.logs.slice(-6).reverse();
  reports.forEach((line) => {
    const li = document.createElement("li");
    li.className = "facility-item";
    li.textContent = line;
    regionDialogFacilitiesEl.appendChild(li);
  });
}

function hideStoryOverlay() {
  if (bannerTimerId) {
    window.clearTimeout(bannerTimerId);
    bannerTimerId = 0;
  }
  activeChapter = null;
  activeStoryLineIndex = 0;
  activeOverlayMode = "";
  activeHistoricalQueue = [];
  activeHistoricalIndex = 0;
  chapterOverlayEl?.classList.add("hidden");
  chapterOverlayEl?.setAttribute("aria-hidden", "true");
  chapterBannerEl?.classList.add("hidden");
  storyDialogEl?.classList.add("hidden");
}

function setStoryTasks(items) {
  if (!storyDialogTaskListEl) return;
  storyDialogTaskListEl.innerHTML = "";
  if (!items || items.length === 0) {
    storyDialogTaskListEl.classList.add("hidden");
    return;
  }

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    storyDialogTaskListEl.appendChild(li);
  });
  storyDialogTaskListEl.classList.remove("hidden");
}

function setStoryImpact(text) {
  if (!storyDialogImpactEl) return;
  if (!text) {
    storyDialogImpactEl.textContent = "";
    storyDialogImpactEl.classList.add("hidden");
    return;
  }
  storyDialogImpactEl.textContent = text;
  storyDialogImpactEl.classList.remove("hidden");
}

function formatDelta(value) {
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return "0";
}

function summarizeHistoricalImpact(event) {
  if (!event?.effects) return "";
  const parts = [];
  const resourceLabels = {
    silver: "Silver",
    grain: "Grain",
    population: "Population",
    steel: "Steel",
    arms: "Arms",
    morale: "Morale",
    diplomacy: "Diplomatic Pressure",
    weaponTech: "Weapons Modernization",
  };

  if (event.effects.resources) {
    Object.entries(event.effects.resources).forEach(([key, value]) => {
      if (typeof value === "number" && value !== 0) {
        parts.push(`${resourceLabels[key] || key} ${formatDelta(value)}`);
      }
    });
  }

  if (typeof event.effects.coastalThreat === "number" && event.effects.coastalThreat !== 0) {
    parts.push(`Coastal Threat ${formatDelta(event.effects.coastalThreat)}`);
  }

  if (typeof event.effects.allThreat === "number" && event.effects.allThreat !== 0) {
    parts.push(`Nationwide Threat ${formatDelta(event.effects.allThreat)}`);
  }

  if (event.effects.threats) {
    Object.entries(event.effects.threats).forEach(([regionId, value]) => {
      if (typeof value !== "number" || value === 0) return;
      const regionName = getRegionById(regionId)?.name || regionId;
      parts.push(`${regionName} Threat ${formatDelta(value)}`);
    });
  }

  if (event.effects.garrisons) {
    Object.entries(event.effects.garrisons).forEach(([regionId, value]) => {
      if (typeof value !== "number" || value === 0) return;
      const regionName = getRegionById(regionId)?.name || regionId;
      parts.push(`${regionName} Garrison ${formatDelta(value)}`);
    });
  }

  return parts.length > 0 ? `Gameplay impact: ${parts.join(", ")}.` : "";
}

function fallbackHistoricalTasks(event) {
  const tasks = [];
  if (event.regionId) {
    const regionName = getRegionById(event.regionId)?.name || "the affected region";
    tasks.push(`Stabilize ${regionName} before the next year ends.`);
  }

  if (event.effects?.resources?.silver < 0) {
    tasks.push("Protect the treasury and offset the fiscal shock.");
  }
  if (event.effects?.resources?.morale < 0) {
    tasks.push("Recover morale through visible state action.");
  }
  if (event.effects?.resources?.weaponTech > 0) {
    tasks.push("Convert new institutions into lasting military capacity.");
  }
  if (
    event.effects?.threats ||
    typeof event.effects?.allThreat === "number" ||
    typeof event.effects?.coastalThreat === "number"
  ) {
    tasks.push("Lower regional threat quickly before the strain compounds.");
  }

  return Array.from(new Set(tasks)).slice(0, 3);
}

function renderStoryLine() {
  if (activeOverlayMode === "chapter") {
    if (!activeChapter) return;
    const line = activeChapter.lines[activeStoryLineIndex];
    if (!line) {
      hideStoryOverlay();
      return;
    }

    storyDialogEyebrowEl.textContent = activeChapter.dialogEyebrow;
    storyDialogTitleEl.textContent = activeChapter.dialogTitle;
    storyDialogStageEl.textContent = activeChapter.stageLabel;
    storyDialogSpeakerEl.textContent = line.role ? `${line.speaker} · ${line.role}` : line.speaker;
    storyDialogBodyEl.textContent = line.text;
    setStoryTasks([]);
    setStoryImpact("");
    storyDialogObjectiveEl.textContent = `Strategic focus: ${activeChapter.objective}`;
    storyDialogNextBtn.textContent =
      activeStoryLineIndex >= activeChapter.lines.length - 1 ? "Enter Campaign" : "Next";
    return;
  }

  if (activeOverlayMode === "event") {
    const event = activeHistoricalQueue[activeHistoricalIndex];
    if (!event) {
      hideStoryOverlay();
      syncChapterSequence();
      return;
    }

    const regionName = event.regionId
      ? getRegionById(event.regionId)?.name || "National"
      : "National";
    const dialogue = event.dialogue?.length
      ? event.dialogue
      : [{ speaker: "Historical Summary", role: "", text: event.introSummary || event.body }];
    const line = dialogue[Math.min(activeHistoricalLineIndex, dialogue.length - 1)];
    storyDialogEyebrowEl.textContent = "Historical Dispatch";
    storyDialogTitleEl.textContent = event.title;
    storyDialogStageEl.textContent = `${event.year}/${event.month} · ${regionName}`;
    storyDialogSpeakerEl.textContent = line.role ? `${line.speaker} · ${line.role}` : line.speaker;
    storyDialogBodyEl.textContent = line.text;
    setStoryTasks(event.taskBriefs?.length ? event.taskBriefs : fallbackHistoricalTasks(event));
    setStoryImpact(summarizeHistoricalImpact(event));
    storyDialogObjectiveEl.textContent = "Immediate priorities for this phase of the campaign.";
    if (activeHistoricalLineIndex < dialogue.length - 1) {
      storyDialogNextBtn.textContent = "Next Voice";
    } else {
      storyDialogNextBtn.textContent =
        activeHistoricalIndex >= activeHistoricalQueue.length - 1 ? "Return to Campaign" : "Next Event";
    }
  }
}

function showStoryDialog() {
  if (!chapterOverlayEl || !storyDialogEl || !chapterBannerEl) return;
  if (activeOverlayMode === "chapter" && !activeChapter) return;
  if (activeOverlayMode === "event" && !activeHistoricalQueue[activeHistoricalIndex]) return;
  chapterOverlayEl.classList.remove("hidden");
  chapterOverlayEl.setAttribute("aria-hidden", "false");
  chapterBannerEl.classList.add("hidden");
  storyDialogEl.classList.remove("hidden");
  renderStoryLine();
}

function showChapterSequence(chapter) {
  if (!chapterOverlayEl || !chapterBannerEl || !storyDialogEl) return;
  if (bannerTimerId) {
    window.clearTimeout(bannerTimerId);
  }

  activeChapter = chapter;
  activeStoryLineIndex = 0;
  activeOverlayMode = "chapter";
  shownChapterIds.add(chapter.id);

  chapterBannerEyebrowEl.textContent = chapter.bannerEyebrow;
  chapterBannerTitleEl.textContent = chapter.bannerTitle;
  chapterBannerSubtitleEl.textContent = chapter.bannerSubtitle;

  storyDialogEl.classList.add("hidden");
  chapterOverlayEl.classList.remove("hidden");
  chapterOverlayEl.setAttribute("aria-hidden", "false");
  chapterBannerEl.classList.remove("hidden");

  bannerTimerId = window.setTimeout(() => {
    showStoryDialog();
  }, 1900);
}

function showHistoricalEventSequence(events) {
  if (!events || events.length === 0 || !chapterOverlayEl || !chapterBannerEl || !storyDialogEl) return;
  if (bannerTimerId) {
    window.clearTimeout(bannerTimerId);
  }

  activeOverlayMode = "event";
  activeHistoricalQueue = events;
  activeHistoricalIndex = 0;
  activeHistoricalLineIndex = 0;
  showHistoricalEventBanner();
}

function showHistoricalEventBanner() {
  if (!chapterOverlayEl || !chapterBannerEl || !storyDialogEl) return;
  const event = activeHistoricalQueue[activeHistoricalIndex];
  if (!event) return;
  activeHistoricalLineIndex = 0;
  const regionName = event.regionId
    ? getRegionById(event.regionId)?.name || "National"
    : "National";
  chapterBannerEyebrowEl.textContent = "Historical Dispatch";
  chapterBannerTitleEl.textContent = event.title;
  chapterBannerSubtitleEl.textContent = `${event.year}/${event.month} · ${regionName}`;

  storyDialogEl.classList.add("hidden");
  chapterOverlayEl.classList.remove("hidden");
  chapterOverlayEl.setAttribute("aria-hidden", "false");
  chapterBannerEl.classList.remove("hidden");

  bannerTimerId = window.setTimeout(() => {
    showStoryDialog();
  }, 1700);
}

function syncChapterSequence(force = false) {
  const chapter = getChapterForYear(state.year);
  if (!chapter) return;
  if (!force && shownChapterIds.has(chapter.id)) return;
  showChapterSequence(chapter);
}

function syncHistoricalEventSequence(force = false) {
  const pending = (state.recentHistoricalEvents || []).filter(
    (event) => force || !shownHistoricalBriefIds.has(event.id),
  );
  if (pending.length === 0) return false;
  pending.forEach((event) => shownHistoricalBriefIds.add(event.id));
  showHistoricalEventSequence(pending);
  return true;
}

function regionBattleItems(region) {
  const items = [];
  const thisTurnBattleLogs = latestReports.filter(
    (line) => line.includes(region.name) && (line.includes("Crisis") || line.includes("Disruption")),
  );

  thisTurnBattleLogs.forEach((line) => {
    const clean = line.replace(/^\d+\/\d+:\s*/, "");
    items.push(`This turn: ${clean}`);
  });

  if (
    state.lastEvent &&
    state.lastEvent.regionId === region.id &&
    (state.lastEvent.title.includes("Crisis") || state.lastEvent.title.includes("Disruption"))
  ) {
    items.push(`This turn: ${state.lastEvent.title}`);
  }

  state.pendingBattles
    .filter((battle) => battle.regionId === region.id)
    .sort((a, b) => a.turnsRemaining - b.turnsRemaining)
    .forEach((battle) => {
      items.push(`Upcoming: ${battle.title} (${battle.turnsRemaining} year(s) later)`);
    });

  return Array.from(new Set(items));
}

function buildRegionOpsInner(selected, variant = "dialog") {
  const moveTargets = getAvailableMoveTargets(state, selected.id)
    .map((targetId) => {
      const target = getRegionById(targetId);
      return target ? `<option value="${target.id}">${target.name}</option>` : "";
    })
    .join("");

  const facilityTypes = (selected.resourceHub ? RESOURCE_FACILITY_TYPES : FACILITY_TYPES)
    .map((type) => `<option value="${type}">${FACILITY_META[type].name}</option>`)
    .join("");

  const rootClass = variant === "map" ? "region-ops compact" : "region-ops";
  const title = variant === "map" ? `${selected.name} Actions` : "Regional Actions";

  return `
    <div class="${rootClass}" data-region-op-root data-region-id="${selected.id}">
      <strong>${title}</strong>
      <div class="region-ops-row">
        ${selected.resourceHub ? "" : `<button type="button" data-region-op="recruit">Recruit</button>`}
        ${selected.resourceHub ? "" : `<button type="button" data-region-op="patrol">Patrol</button>`}
        ${selected.resourceHub ? "" : `<button type="button" data-region-op="crackdown">Crackdown</button>`}
        ${selected.resourceHub ? "" : `<button type="button" data-region-op="upgradeRegion">Upgrade Region</button>`}
      </div>
      ${
        selected.resourceHub
          ? ""
          : `
      <div class="region-ops-row">
        <select data-region-op-target>${moveTargets || `<option value="">No valid transfer target</option>`}</select>
        <input data-region-op-amount type="number" min="1" max="6" value="2" />
        <button type="button" data-region-op="move">Transfer</button>
      </div>`
      }
      <div class="region-ops-row">
        <select data-region-op-facility>${facilityTypes}</select>
        <button type="button" data-region-op="buildFacility">Build</button>
        <button type="button" data-region-op="upgradeFacility">Upgrade Facility</button>
        <button type="button" data-region-op="repairFacility">Repair Facility</button>
      </div>
    </div>
  `;
}

function createRegionOpsItem(selected) {
  const li = document.createElement("li");
  li.className = "facility-item";
  li.innerHTML = buildRegionOpsInner(selected);

  return li;
}

function renderMapRegionOps() {
  if (!mapRegionOpsEl || !mapWrapEl) return;
  const selected = dialogMode === "region" ? getRegionById(dialogRegionId) || getSelectedRegion() : null;
  if (!selected) {
    mapRegionOpsEl.classList.add("hidden");
    mapRegionOpsEl.innerHTML = "";
    return;
  }

  mapRegionOpsEl.innerHTML = buildRegionOpsInner(selected, "map");

  const mapWidth = qingMapEl?.viewBox?.baseVal?.width || 910;
  const mapHeight = qingMapEl?.viewBox?.baseVal?.height || 675;
  if (mapWrapEl.clientWidth <= 0 || mapWrapEl.clientHeight <= 0) {
    mapRegionOpsEl.classList.add("hidden");
    return;
  }
  const pos = REGION_POSITIONS[selected.id];
  if (!pos) {
    mapRegionOpsEl.classList.add("hidden");
    return;
  }

  const scaleX = mapWrapEl.clientWidth / mapWidth;
  const scaleY = mapWrapEl.clientHeight / mapHeight;
  const anchorX = pos.x * scaleX;
  const anchorY = pos.y * scaleY;

  const panelWidth = 230;
  const panelHeight = 170;
  const margin = 10;
  let left = anchorX + 30;
  let top = anchorY - 16;

  if (left + panelWidth > mapWrapEl.clientWidth - margin) {
    left = anchorX - panelWidth - 30;
  }
  if (left < margin) left = margin;
  if (top + panelHeight > mapWrapEl.clientHeight - margin) {
    top = mapWrapEl.clientHeight - panelHeight - margin;
  }
  if (top < margin) top = margin;

  mapRegionOpsEl.style.left = `${Math.round(left)}px`;
  mapRegionOpsEl.style.top = `${Math.round(top)}px`;
  mapRegionOpsEl.classList.remove("hidden");
}

function renderSelectedRegion() {
  if (dialogMode === "report") {
    renderReportDialog();
    return;
  }

  const selected = getRegionById(dialogRegionId) || getSelectedRegion();
  if (!selected) {
    regionDialogTitleEl.textContent = "Regional Information";
    regionDialogSummaryEl.textContent = "Click a region on the map to view details.";
    regionDialogFacilitiesEl.innerHTML = "";
    return;
  }

  if (selected.resourceHub) {
    regionDialogTitleEl.textContent = `${selected.name}`;
    regionDialogSummaryEl.textContent = `National reserve overview: Grain ${state.resources.grain}, Steel ${state.resources.steel}, Population ${state.resources.population}, Facilities ${selected.facilities.length}/20`;
    regionDialogFacilitiesEl.innerHTML = "";
    if (selected.facilities.length === 0) {
      const li = document.createElement("li");
      li.className = "facility-item";
      li.textContent = "Buildable national facilities: Granary / Iron Foundry (cap: 20).";
      regionDialogFacilitiesEl.appendChild(li);
    } else {
      selected.facilities.forEach((facility) => {
        const li = document.createElement("li");
        li.className = `facility-item ${facility.type}`;
        li.dataset.facilityType = facility.type;
        if (facility.damaged) li.classList.add("damaged");
        li.innerHTML = `
          <div>
            <strong>[${FACILITY_ICONS[facility.type]}] ${FACILITY_META[facility.type].name}</strong>
            <div class="sub">${facility.damaged ? "Status: Damaged" : "Status: Intact"}</div>
          </div>
          <div class="facility-actions">
            <span class="level-badge">Lv.${facility.level}</span>
            <button type="button" data-facility-action="upgrade" data-facility-type="${facility.type}">Upgrade</button>
            ${
              facility.damaged
                ? `<button type="button" data-facility-action="repair" data-facility-type="${facility.type}">Repair</button>`
                : ""
            }
          </div>
        `;
        regionDialogFacilitiesEl.appendChild(li);
      });
    }

    const events = regionBattleItems(selected);
    const eventLi = document.createElement("li");
    eventLi.className = "facility-item";
    eventLi.textContent = events.length > 0 ? `Campaign report: ${events.join("; ")}` : "Campaign report: no major conflict this turn; no upcoming battle warnings.";
    regionDialogFacilitiesEl.appendChild(eventLi);
    regionDialogFacilitiesEl.appendChild(createRegionOpsItem(selected));
    return;
  }

  regionDialogTitleEl.textContent = `${selected.name} Region`;
  const damagedCount = selected.facilities.filter((facility) => facility.damaged).length;
  regionDialogSummaryEl.textContent = `Status ${selected.lost ? "Lost" : "Active"}, Level ${selected.level}, Garrison ${selected.garrison}, Threat ${selected.threat}, Facilities ${selected.facilities.length}/4, Damaged ${damagedCount}`;

  regionDialogFacilitiesEl.innerHTML = "";
  if (selected.facilities.length === 0) {
    const li = document.createElement("li");
    li.className = "facility-item";
    li.textContent = "No facilities yet. This region can build up to 4.";
    regionDialogFacilitiesEl.appendChild(li);
  }
  if (selected.facilities.length > 0) {
    selected.facilities.forEach((facility) => {
      const li = document.createElement("li");
      li.className = `facility-item ${facility.type}`;
      li.dataset.facilityType = facility.type;
      if (facility.damaged) li.classList.add("damaged");

      li.innerHTML = `
        <div>
          <strong>[${FACILITY_ICONS[facility.type]}] ${FACILITY_META[facility.type].name}</strong>
          <div class="sub">${FACILITY_META[facility.type].description}</div>
          <div class="sub">${facility.damaged ? "Status: Damaged" : "Status: Intact"}</div>
        </div>
        <div class="facility-actions">
          <span class="level-badge">Lv.${facility.level}</span>
          <button type="button" data-facility-action="upgrade" data-facility-type="${facility.type}">Upgrade</button>
          ${
            facility.damaged
              ? `<button type="button" data-facility-action="repair" data-facility-type="${facility.type}">Repair</button>`
              : ""
          }
        </div>
      `;

      regionDialogFacilitiesEl.appendChild(li);
    });
  }

  const events = regionBattleItems(selected);
  const eventLi = document.createElement("li");
  eventLi.className = "facility-item";
  eventLi.textContent = events.length > 0 ? `Campaign report: ${events.join("; ")}` : "Campaign report: no major conflict this turn; no upcoming battle warnings.";
  regionDialogFacilitiesEl.appendChild(eventLi);
  regionDialogFacilitiesEl.appendChild(createRegionOpsItem(selected));
}

function renderEventPanel() {
  if (!state.lastEvent) {
    eventTitleEl.textContent = "No Event This Year";
    eventBodyEl.textContent = `Ending the year may trigger random or historical events. Pending battles: ${state.pendingBattles.length}.`;
    return;
  }

  const regionName = state.lastEvent.regionId
    ? state.regions.find((item) => item.id === state.lastEvent.regionId)?.name || "Coastal Region"
    : "National";

  eventTitleEl.textContent = state.lastEvent.title;
  eventBodyEl.textContent = `${state.lastEvent.body} (Affected area: ${regionName}, Pending battles: ${state.pendingBattles.length})`;
}

function renderLogs() {
  logsEl.innerHTML = "";
  const recent = state.logs.slice(-10).reverse();

  recent.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    logsEl.appendChild(li);
  });
}

function regionCenter(regionId) {
  const regionEl = document.querySelector(`[data-region-map="${regionId}"] path`);
  if (!regionEl) return null;
  const box = regionEl.getBBox();
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

function triggerMoveAnimation(fromRegionId, toRegionId) {
  const from = regionCenter(fromRegionId);
  const to = regionCenter(toRegionId);
  if (!from || !to) return;

  const line = document.createElementNS(SVG_NS, "line");
  line.setAttribute("x1", String(from.x));
  line.setAttribute("y1", String(from.y));
  line.setAttribute("x2", String(to.x));
  line.setAttribute("y2", String(to.y));
  line.setAttribute("class", "move-line");

  const dot = document.createElementNS(SVG_NS, "circle");
  dot.setAttribute("class", "move-dot");
  dot.setAttribute("r", "5");
  dot.setAttribute("cx", String(from.x));
  dot.setAttribute("cy", String(from.y));

  mapFxEl.appendChild(line);
  mapFxEl.appendChild(dot);

  const duration = 900;
  const start = performance.now();

  function animate(now) {
    const progress = Math.min((now - start) / duration, 1);
    const x = from.x + (to.x - from.x) * progress;
    const y = from.y + (to.y - from.y) * progress;
    dot.setAttribute("cx", String(x));
    dot.setAttribute("cy", String(y));

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    line.remove();
    dot.remove();
  }

  requestAnimationFrame(animate);
}

function pulseRegion(regionId, className) {
  const regionEl = document.querySelector(`[data-region-map="${regionId}"]`);
  if (!regionEl) return;

  regionEl.classList.remove("flash-build", "flash-upgrade", "flash-region");
  regionEl.classList.add(className);
  window.setTimeout(() => {
    regionEl.classList.remove(className);
  }, 1100);
}

function pulseFacilityList(facilityType, className) {
  const li = regionDialogFacilitiesEl.querySelector(`[data-facility-type="${facilityType}"]`);
  if (!li) return;
  li.classList.add(className);
  window.setTimeout(() => {
    li.classList.remove(className);
  }, 1000);
}

function applyEffect(effect) {
  if (!effect) return;

  if (effect.kind === "move") {
    triggerMoveAnimation(effect.fromRegionId, effect.toRegionId);
    return;
  }

  if (effect.kind === "buildFacility") {
    pulseRegion(effect.regionId, "flash-build");
    pulseFacilityList(effect.facilityType, "built");
    return;
  }

  if (effect.kind === "upgradeFacility") {
    pulseRegion(effect.regionId, "flash-upgrade");
    pulseFacilityList(effect.facilityType, "upgraded");
    return;
  }

  if (effect.kind === "repairFacility") {
    pulseRegion(effect.regionId, "flash-upgrade");
    pulseFacilityList(effect.facilityType, "upgraded");
    return;
  }

  if (effect.kind === "upgradeRegion") {
    pulseRegion(effect.regionId, "flash-region");
  }
}

function render() {
  renderMeta();
  renderResources();
  syncRegionOptions();
  syncTargetOptions();
  syncFacilityOptions();
  renderMap();
  renderRegionsTable();
  renderSelectedRegion();
  renderEventPanel();
  renderLogs();
  persistCampaignTime();

  if (pendingEffect) {
    applyEffect(pendingEffect);
    pendingEffect = null;
  }
}

function persistCampaignTime() {
  try {
    localStorage.setItem(
      CAMPAIGN_TIME_STORAGE_KEY,
      JSON.stringify({
        year: state.year,
        month: state.month,
      }),
    );
  } catch {
    // Ignore storage failures in restricted environments.
  }
}

const ACTION_NAMES = {
  recruit: "Recruit Garrison",
  patrol: "Port Patrolion",
  crackdown: "Crackdown Campaign",
  negotiate: "Merchant Negotiation",
  research: "Military Modernization",
  logistics: "Supply Transport",
  move: "Transfer Troops",
  upgradeRegion: "Upgrade Region",
  buildFacility: "Build Facility",
  upgradeFacility: "Upgrade Facility",
  repairFacility: "Repair Facility",
};

function captureSnapshot(currentState, payload) {
  const region = currentState.regions.find((item) => item.id === payload.regionId);
  const target = currentState.regions.find((item) => item.id === payload.targetRegionId);
  return {
    resources: { ...currentState.resources },
    actionPoints: currentState.actionPoints,
    marchPoints: currentState.marchPoints,
    region: region ? { id: region.id, garrison: region.garrison, threat: region.threat } : null,
    target: target ? { id: target.id, garrison: target.garrison, threat: target.threat } : null,
  };
}

function formatSignedDelta(value) {
  if (value > 0) return `+${value}`;
  if (value < 0) return String(value);
  return "0";
}

function setActionFeedback(text, status = "ok") {
  if (!actionFeedbackEl) return;
  actionFeedbackEl.textContent = text;
  actionFeedbackEl.classList.remove("ok", "fail");
  actionFeedbackEl.classList.add(status);
}

function flashActionButton(button, status) {
  if (!button) return;
  button.classList.remove("action-btn-pulse", "action-btn-success", "action-btn-fail");
  // Force reflow so repeated clicks retrigger animation.
  button.offsetWidth;
  button.classList.add("action-btn-pulse");
  button.classList.add(status === "fail" ? "action-btn-fail" : "action-btn-success");

  window.setTimeout(() => {
    button.classList.remove("action-btn-pulse", "action-btn-success", "action-btn-fail");
  }, 260);
}

function buildFeedbackText(before, after, payload) {
  const parts = [];
  const addPart = (label, delta) => {
    if (delta !== 0) {
      parts.push(`${label}${formatSignedDelta(delta)}`);
    }
  };

  addPart("Silver ", after.resources.silver - before.resources.silver);
  addPart("Grain ", after.resources.grain - before.resources.grain);
  addPart("Population ", after.resources.population - before.resources.population);
  addPart("Steel ", after.resources.steel - before.resources.steel);
  addPart("Arms ", after.resources.arms - before.resources.arms);
  addPart("Morale ", after.resources.morale - before.resources.morale);
  addPart("Tech ", after.resources.weaponTech - before.resources.weaponTech);
  addPart("AP", after.actionPoints - before.actionPoints);
  addPart("March ", after.marchPoints - before.marchPoints);

  if (before.region) {
    const afterRegion = after.regions.find((item) => item.id === before.region.id);
    if (afterRegion) {
      addPart("Garrison ", afterRegion.garrison - before.region.garrison);
      addPart("Threat ", afterRegion.threat - before.region.threat);
    }
  }

  if (payload.type === "move" && before.target) {
    const afterTarget = after.regions.find((item) => item.id === before.target.id);
    if (afterTarget) {
      addPart("Target garrison ", afterTarget.garrison - before.target.garrison);
    }
  }

  if (parts.length === 0) {
    return `${ACTION_NAMES[payload.type] || payload.type} completed.`;
  }
  return `${ACTION_NAMES[payload.type] || payload.type} completed: ${parts.join(", ")}`;
}

function runAction(type, buttonEl = null, overrides = {}) {
  if (isStoryOverlayOpen()) {
    setActionFeedback("Finish the current chapter briefing first.", "fail");
    flashActionButton(buttonEl, "fail");
    return;
  }
  const beforeLogCount = state.logs.length;
  const payload = {
    type,
    regionId: regionSelectEl.value,
    targetRegionId: targetSelectEl.value,
    amount: Number(moveAmountEl.value),
    facilityType: facilityTypeSelectEl.value,
    ...overrides,
  };

  const before = captureSnapshot(state, payload);
  const result = performAction(state, payload);
  state = result.state;
  latestReports = state.logs.slice(beforeLogCount).reverse();
  pendingEffect = result.effect || null;
  errorEl.textContent = result.error || "";
  if (result.error) {
    setActionFeedback(`${ACTION_NAMES[type] || type} failed: ${result.error}`, "fail");
    flashActionButton(buttonEl, "fail");
  } else {
    setActionFeedback(buildFeedbackText(before, state, payload), "ok");
    flashActionButton(buttonEl, "ok");
  }
  render();
}

function runActionFromRegionOps(target, buttonEl = null) {
  const regionOp = target.dataset.regionOp;
  if (!regionOp) return false;
  const root = target.closest("[data-region-op-root]");
  if (!(root instanceof HTMLElement)) return false;
  const regionId = root.dataset.regionId || regionSelectEl.value;
  const facilitySelect = root.querySelector("[data-region-op-facility]");
  const targetSelect = root.querySelector("[data-region-op-target]");
  const amountInput = root.querySelector("[data-region-op-amount]");
  const facilityType =
    facilitySelect instanceof HTMLSelectElement ? facilitySelect.value : facilityTypeSelectEl.value;
  const targetRegionId = targetSelect instanceof HTMLSelectElement ? targetSelect.value : targetSelectEl.value;
  const amount = amountInput instanceof HTMLInputElement ? Number(amountInput.value) : Number(moveAmountEl.value);

  runAction(regionOp, buttonEl, { regionId, facilityType, targetRegionId, amount });
  return true;
}

regionSelectEl.addEventListener("change", () => {
  if (dialogMode === "region") {
    dialogRegionId = regionSelectEl.value;
  }
  syncTargetOptions();
  syncFacilityOptions();
  renderMeta();
  renderMap();
  renderRegionsTable();
  renderSelectedRegion();
});

facilityTypeSelectEl.addEventListener("change", () => {
  renderMeta();
});

mapRegionEls.forEach((el) => {
  el.addEventListener("click", () => {
    const clickedRegionId = el.dataset.regionMap;
    if (
      state.lastEvent &&
      state.lastEvent.regionId === clickedRegionId &&
      shouldShowRandomAlert(state.lastEvent)
    ) {
      dismissedAlertEventId = state.lastEvent.id;
    }
    if (dialogMode === "region" && dialogRegionId === clickedRegionId) {
      dialogMode = "report";
      dialogRegionId = "";
    } else {
      dialogMode = "region";
      dialogRegionId = clickedRegionId;
    }
    regionSelectEl.value = clickedRegionId;
    syncTargetOptions();
    syncFacilityOptions();
    renderMeta();
    renderMap();
    renderRegionsTable();
    renderSelectedRegion();
  });
});

regionDialogFacilitiesEl.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  if (runActionFromRegionOps(target)) return;

  const action = target.dataset.facilityAction;
  const facilityType = target.dataset.facilityType;
  if (!action || !facilityType) return;

  if (action === "upgrade") {
    runAction("upgradeFacility", null, { regionId: regionSelectEl.value, facilityType });
    return;
  }

  if (action === "repair") {
    runAction("repairFacility", null, { regionId: regionSelectEl.value, facilityType });
  }
});

if (mapRegionOpsEl) {
  mapRegionOpsEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    runActionFromRegionOps(target, target.closest("button"));
  });
}

actionButtons.forEach((button) => {
  const actionType = button.dataset.action;
  if (actionType) {
    actionButtonBaseText[actionType] = button.textContent;
  }
  button.addEventListener("click", () => {
    runAction(button.dataset.action, button);
  });
});

endDayBtn.addEventListener("click", () => {
  if (isStoryOverlayOpen()) {
    setActionFeedback("Finish the current chapter briefing first.", "fail");
    return;
  }
  const beforeLogCount = state.logs.length;
  state = endDay(state);
  latestReports = state.logs.slice(beforeLogCount).reverse();
  dialogMode = "report";
  dialogRegionId = "";
  errorEl.textContent = "";
  pendingEffect = null;
  setActionFeedback("Year ended. Advancing to the next year.", "ok");
  render();
  if (!syncHistoricalEventSequence()) {
    syncChapterSequence();
  }
});

restartBtn.addEventListener("click", () => {
  state = createInitialState(7);
  latestReports = [];
  dialogMode = "report";
  dialogRegionId = "";
  errorEl.textContent = "";
  pendingEffect = null;
  shownChapterIds = new Set();
  shownHistoricalBriefIds = new Set();
  mapFxEl.innerHTML = "";
  setActionFeedback("Campaign reset.", "ok");
  render();
  syncChapterSequence(true);
});

storyDialogNextBtn?.addEventListener("click", () => {
  if (activeOverlayMode === "chapter") {
    if (!activeChapter) return;
    activeStoryLineIndex += 1;
    if (activeStoryLineIndex >= activeChapter.lines.length) {
      hideStoryOverlay();
      return;
    }
    renderStoryLine();
    return;
  }

  if (activeOverlayMode === "event") {
    const event = activeHistoricalQueue[activeHistoricalIndex];
    const dialogueLength = event?.dialogue?.length || 1;
    if (activeHistoricalLineIndex < dialogueLength - 1) {
      activeHistoricalLineIndex += 1;
      renderStoryLine();
      return;
    }
    activeHistoricalIndex += 1;
    if (activeHistoricalIndex >= activeHistoricalQueue.length) {
      hideStoryOverlay();
      syncChapterSequence();
      return;
    }
    showHistoricalEventBanner();
  }
});

storyDialogCloseBtn?.addEventListener("click", () => {
  hideStoryOverlay();
  syncChapterSequence();
});

if (mapBaseImageEl) {
  mapBaseImageEl.addEventListener("error", () => {
    if (!mapBaseImageEl.dataset.fallbackTried) {
      mapBaseImageEl.dataset.fallbackTried = "true";
      mapBaseImageEl.src = "./qing-map-1820-clean.svg?v=english-20260422-3";
      return;
    }
    errorEl.textContent =
      "Map image not found: please place qing-map-1820-clean.svg in the project root.";
  });
}

initRegionPositions();
applyRegionTransforms();
renderCouncilRoster();
render();
renderProvinceLayer();
syncChapterSequence(true);
