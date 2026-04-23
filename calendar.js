import { DEFAULT_CONFIG, TIMELINE_EVENTS, createInitialState } from "./game.js?v=english-20260423-1916";

const STORAGE_KEY = "qing_campaign_time_v1";

const timelineCurrentEl = document.getElementById("timelineCurrent");
const timelineMetaEl = document.getElementById("timelineMeta");
const timelineListEl = document.getElementById("timelineList");
const regionNameMap = new Map(createInitialState(1).regions.map((region) => [region.id, region.name]));

function readCurrentTime() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { year: DEFAULT_CONFIG.startYear, month: DEFAULT_CONFIG.startMonth };
    }
    const data = JSON.parse(raw);
    if (!data || typeof data.year !== "number" || typeof data.month !== "number") {
      return { year: DEFAULT_CONFIG.startYear, month: DEFAULT_CONFIG.startMonth };
    }
    return { year: data.year, month: data.month };
  } catch {
    return { year: DEFAULT_CONFIG.startYear, month: DEFAULT_CONFIG.startMonth };
  }
}

function eventOrderValue(year, month) {
  return year * 12 + month;
}

function eventCategory(event) {
  const text = `${event.id} ${event.title} ${event.body}`;
  if (/(War|Incident|Uprising|Movement|Crisis|Expedition)/.test(text)) return "Conflict";
  if (/(Treaty|Protocol|Indemnity|Foreign|Japan)/.test(text)) return "Foreign Pressure";
  if (/(Reform|Self-Strengthening|Army|Academy|Shipyard|Constitution)/.test(text)) return "Reform";
  return "Politics";
}

function phaseKeyByYear(year) {
  if (year <= 1894) return "self_strengthening";
  if (year <= 1911) return "late_qing_crisis";
  return "early_republic";
}

function phaseLabel(phaseKey) {
  if (phaseKey === "self_strengthening") return "Phase I: Self-Strengthening and Coastal Modernization (1881-1894)";
  if (phaseKey === "late_qing_crisis") return "Phase II: Defeat, Reform, and Revolution (1895-1911)";
  return "Phase III: Republic, Restoration, and the Beiyang Fracture (1912-1916)";
}

function eventRange(events) {
  if (events.length === 0) {
    return `${DEFAULT_CONFIG.startYear} - ${DEFAULT_CONFIG.startYear}`;
  }

  const sorted = [...events].sort((a, b) => eventOrderValue(a.year, a.month) - eventOrderValue(b.year, b.month));
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  return `${first.year}/${first.month} - ${last.year}/${last.month}`;
}

function renderTimeline() {
  const current = readCurrentTime();
  timelineCurrentEl.textContent = `Current position: ${current.year}`;
  if (timelineMetaEl) {
    timelineMetaEl.textContent = `Total events: ${TIMELINE_EVENTS.length}, Coverage: ${eventRange(TIMELINE_EVENTS)}`;
  }

  const eventItems = TIMELINE_EVENTS.map((event) => ({
    type: "event",
    year: event.year,
    month: event.month,
    title: event.title,
    body: event.body,
    category: eventCategory(event),
    phaseKey: phaseKeyByYear(event.year),
    regionName: event.regionId ? regionNameMap.get(event.regionId) || "National" : "National",
  }));

  const points = [
    ...eventItems,
    {
      type: "current",
      year: current.year,
      month: current.month,
      title: "Current Campaign Progress",
      body: "This marks your current save position on the historical timeline.",
      phaseKey: phaseKeyByYear(current.year),
    },
  ].sort((a, b) => eventOrderValue(a.year, a.month) - eventOrderValue(b.year, b.month));

  timelineListEl.innerHTML = "";
  let renderedPhaseKey = "";
  points.forEach((point) => {
    if (point.phaseKey !== renderedPhaseKey) {
      const phaseLi = document.createElement("li");
      phaseLi.className = "timeline-phase";
      phaseLi.textContent = phaseLabel(point.phaseKey);
      timelineListEl.appendChild(phaseLi);
      renderedPhaseKey = point.phaseKey;
    }

    const li = document.createElement("li");
    const pointValue = eventOrderValue(point.year, point.month);
    const currentValue = eventOrderValue(current.year, current.month);

    if (point.type === "current") {
      li.className = "timeline-item current";
    } else if (pointValue <= currentValue) {
      li.className = "timeline-item past";
    } else {
      li.className = "timeline-item upcoming";
    }

    const badges =
      point.type === "event"
        ? `<div class="timeline-badges"><span class="timeline-badge">${point.category}</span><span class="timeline-region">${point.regionName}</span></div>`
        : "";

    li.innerHTML = `
      <div class="timeline-date">${point.year}/${point.month}</div>
      <div class="timeline-card">
        <strong>${point.title}</strong>
        ${badges}
        <div class="sub">${point.body}</div>
      </div>
    `;
    timelineListEl.appendChild(li);
  });
}

renderTimeline();
