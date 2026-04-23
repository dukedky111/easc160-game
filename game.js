const CAMPAIGN_START_YEAR = 1881;
const CAMPAIGN_END_YEAR = 1916;
const TIMELINE_START_YEAR = 1881;

export const COUNCIL_CHARACTERS = [
  {
    id: "prince_gong",
    name: "Prince Gong (Yixin)",
    faction: "Court Order and Late Qing Statecraft",
    description: "A senior Qing prince associated with diplomacy, court order, and the early late-Qing struggle to preserve dynastic authority under foreign pressure.",
  },
  {
    id: "prince_qing",
    name: "Prince Qing (Yikuang)",
    faction: "Late Qing Court Conservatism",
    description: "A leading late Qing court statesman tied to dynastic preservation, cautious reform, and the politics of survival after imperial crisis.",
  },
  {
    id: "zhang_zhidong",
    name: "Zhang Zhidong",
    faction: "Institutional Reform and Self-Strengthening",
    description: "A prominent reform-minded official associated with military industry, educational reform, and the search for selective modernization.",
  },
  {
    id: "li_hongzhang",
    name: "Li Hongzhang",
    faction: "Military and Maritime Defense",
    description: "A major late Qing statesman identified with coastal defense, naval modernization, diplomacy, and the political limits of Self-Strengthening.",
  },
  {
    id: "sheng_xuanhuai",
    name: "Sheng Xuanhuai",
    faction: "Merchant-State Finance and Industry",
    description: "A powerful merchant-official who linked shipping, telegraphs, railways, finance, and industrial policy to state survival.",
  },
  {
    id: "liang_qichao",
    name: "Liang Qichao",
    faction: "Constitutional Reform and Public Politics",
    description: "A reformist thinker who argued that institutions, citizenship, and political renewal were essential to China's survival in the modern world.",
  },
  {
    id: "yuan_shikai",
    name: "Yuan Shikai",
    faction: "Military Centralization and State Order",
    description: "A New Army builder and strongman whose pursuit of central authority shaped the transition from late Qing crisis to early Republican fragmentation.",
  },
  {
    id: "sun_yatsen",
    name: "Sun Yat-sen",
    faction: "Republican Revolution and National Reconstruction",
    description: "The leading revolutionary figure associated with republican legitimacy, political mobilization, and the effort to rebuild China after the fall of the Qing.",
  },
  {
    id: "cai_e",
    name: "Cai E",
    faction: "Military Resistance to Monarchical Restoration",
    description: "A Republican military leader remembered for opposing Yuan Shikai's imperial ambitions and linking armed resistance to the defense of the republic.",
  },
  {
    id: "zhang_jian",
    name: "Zhang Jian",
    faction: "Local Gentry, Industry, and Social Stability",
    description: "A businessman and gentry reformer associated with local industry, civic modernization, education, and the social foundations of state strength.",
  },
  {
    id: "chiang_kaishek",
    name: "Chiang Kai-shek",
    faction: "Nationalist State Consolidation",
    description: "The Nationalist leader most closely associated with military unification, central discipline, and the hard politics of rebuilding state authority.",
  },
  {
    id: "zhang_xueliang",
    name: "Zhang Xueliang",
    faction: "Patriotic Military Resistance",
    description: "The Young Marshal, whose 1930s role highlighted the tension between internal conflict and the demand for united resistance against Japan.",
  },
  {
    id: "hu_shi",
    name: "Hu Shi",
    faction: "Liberal Reform and Public Critique",
    description: "A major intellectual voice of the Republican era associated with incremental reform, public debate, and the remaking of political culture.",
  },
  {
    id: "tv_soong",
    name: "T. V. Soong",
    faction: "Fiscal Reconstruction and State Finance",
    description: "A Nationalist-era financial statesman tied to fiscal coordination, international negotiation, and the economic burdens of national survival.",
  },
];

const COUNCIL_BY_ID = Object.fromEntries(COUNCIL_CHARACTERS.map((character) => [character.id, character]));

function councilLine(characterId, text) {
  const character = COUNCIL_BY_ID[characterId];
  return {
    speaker: character?.name || characterId,
    role: character?.faction || "",
    text,
  };
}

function narratorLine(text) {
  return {
    speaker: "Narrator",
    role: "Scene Setting",
    text,
  };
}

function getHistoricalCastForEvent(event) {
  if (event.year <= 1894) {
    return {
      order: "prince_gong",
      reform: "zhang_zhidong",
      military: "li_hongzhang",
      society: "sheng_xuanhuai",
    };
  }
  if (event.year <= 1911) {
    return {
      order: "prince_qing",
      reform: "liang_qichao",
      military: "yuan_shikai",
      society: "sheng_xuanhuai",
    };
  }
  if (event.year <= 1916) {
    return {
      order: "yuan_shikai",
      reform: "sun_yatsen",
      military: "cai_e",
      society: "zhang_jian",
    };
  }
  if (event.year <= 1928) {
    return {
      order: "yuan_shikai",
      reform: "liang_qichao",
      military: "chiang_kaishek",
      society: "zhang_jian",
    };
  }
  return {
    order: "chiang_kaishek",
    reform: "hu_shi",
    military: "zhang_xueliang",
    society: "tv_soong",
  };
}

function buildHistoricalDialogue(event) {
  const cast = getHistoricalCastForEvent(event);
  const title = `${event.title} ${event.body || ""}`.toLowerCase();
  const silverDelta = event.effects?.resources?.silver || 0;
  const moraleDelta = event.effects?.resources?.morale || 0;
  const diplomacyDelta = event.effects?.resources?.diplomacy || 0;
  const isMilitary = /war|battle|invades|incident|fleet|uprising|expands|expedition|protection war/.test(title);
  const isReform = /reform|constitutional|constitution|new policies|assemblies|examination|reorganization|province/.test(title);
  const isMassPolitics = /movement|petition|revolution|abdicates|republic|founded|purge/.test(title);
  const isFiscalPressure = /treaty|protocol|demands|nationalization|returns/.test(title) || silverDelta < 0 || diplomacyDelta > 0;

  if (isMilitary) {
    return [
      narratorLine(
        `${event.title} lands as more than a dispatch. It changes the emotional weather of the state, turning fear into urgency and urgency into argument.`,
      ),
      councilLine(
        cast.military,
        `${event.title} proves that ports, arsenals, and transport routes are now contested ground. If the coast weakens, the capital will feel the pressure next.`,
      ),
      councilLine(
        cast.reform,
        "You always speak as though more guns alone will rescue us. If the same weaknesses return in every campaign, then the problem is not one battle but the unfinished structure of the state itself.",
      ),
      councilLine(
        cast.society,
        "Both of you are counting ships and systems while markets seize and grain routes fail. A defended port means little if commerce and local order collapse behind it.",
      ),
      councilLine(
        cast.order,
        "Enough. Respond firmly, but preserve authority while doing so. A state that survives battle but loses command of its own officials and subjects is still in danger.",
      ),
    ];
  }

  if (isReform) {
    return [
      narratorLine(
        `${event.title} does not arrive in calm conditions. Reform enters as emergency, forcing old institutions to move faster than their habits can bear.`,
      ),
      councilLine(
        cast.reform,
        `${event.title} shows that the old administrative order can no longer carry the weight of new dangers. Training, schools, and institutional redesign can no longer remain half-measures.`,
      ),
      councilLine(
        cast.order,
        "And you speak as though institutions can be ripped open without consequence. Reform may be necessary, but a court that moves too quickly can destroy the loyalties it still depends on.",
      ),
      councilLine(
        cast.society,
        "Both of you ignore the same fact: every reform changes taxes, careers, local expectations, and daily survival. Stability must be financed and socially absorbed, not merely announced.",
      ),
      councilLine(
        cast.military,
        "Argue over tempo if you wish. The enemy will settle the argument for us if reform never reaches drill fields, arsenals, and transport networks.",
      ),
    ];
  }

  if (isMassPolitics) {
    return [
      narratorLine(
        `${event.title} pushes politics out of memorials and ministries and into streets, guild halls, classrooms, and newspaper pages.`,
      ),
      councilLine(
        cast.society,
        `${event.title} has moved politics into the streets, guild halls, and provinces. Public feeling now matters because unrest can sever the ties between state revenue and local cooperation.`,
      ),
      councilLine(
        cast.reform,
        "Do not dismiss this as noise. Mass politics are not a passing distraction; they reveal that legitimacy now depends on whether institutions can answer new social and national claims.",
      ),
      councilLine(
        cast.order,
        "And do not mistake shouting for legitimacy. Once public mobilization outruns the state, even orderly government becomes difficult to restore.",
      ),
      councilLine(
        cast.military,
        "While you dispute the language of legitimacy, remember that unrest reaching barracks, ports, or rail lines becomes a strategic problem overnight.",
      ),
    ];
  }

  if (isFiscalPressure) {
    return [
      narratorLine(
        `${event.title} is felt first on paper, then in silver, then in the confidence of everyone who must live inside the settlement that follows.`,
      ),
      councilLine(
        cast.order,
        `${event.title} confirms that foreign pressure is never only diplomatic. It also touches indemnities, treaty obligations, court prestige, and the visible limits of sovereignty.`,
      ),
      councilLine(
        cast.society,
        "Prestige does not pay indemnities. When silver drains and uncertainty rises, the burden falls on markets, transport, and local extraction. Fiscal weakness quickly becomes political weakness.",
      ),
      councilLine(
        cast.reform,
        "Exactly. If external pressure keeps exposing the same weaknesses, then the problem is structural. Administrative adaptation is no longer optional; it is the price of survival.",
      ),
      councilLine(
        cast.military,
        "And if the treasury is emptied by diplomacy, the battlefield will collect the balance in blood and territory. That is how paper settlements become military disasters.",
      ),
    ];
  }

  const lastLine =
    moraleDelta < 0
      ? "Whatever we decide now, morale and legitimacy must be repaired as carefully as arsenals and treasuries."
      : "The lesson is clear: no single victory secures the state unless order, revenue, and public confidence hold together.";

  return [
    narratorLine(
      `${event.title} enters the record quietly, but the state cannot afford to treat it as minor. In this campaign, even secondary shocks accumulate into structural danger.`,
    ),
    councilLine(
      cast.order,
      `${event.title} is another reminder that the state is judged not only by decree, but by whether it can still keep order under pressure.`,
    ),
    councilLine(
      cast.military,
      "You call this a local problem, but the frontier between domestic rule and foreign crisis has grown thin. Local shocks now become national emergencies.",
    ),
    councilLine(
      cast.reform,
      "And if each crisis teaches the same lesson, then delay itself has become a political choice with consequences of its own.",
    ),
    councilLine(cast.society, `You may all be correct, and still the treasury, grain routes, and households will bear the cost first. ${lastLine}`),
  ];
}

export const DEFAULT_CONFIG = {
  startYear: CAMPAIGN_START_YEAR,
  startMonth: 1,
  totalMonths: CAMPAIGN_END_YEAR - CAMPAIGN_START_YEAR + 1,
  dailyActionPoints: 6,
  dailyMarchPoints: 3,
  randomEventChance: 0.18,
  earlyConflictChance: 0.22,
  earlyConflictMaxTurn: 8,
  battleDelayMin: 1,
  battleDelayMax: 2,
};
const NATIONAL_FIXED_SILVER_INCOME = 12;

export const CAMPAIGN_CHAPTERS = [
  {
    id: "chapter-1",
    startYear: 1881,
    endYear: 1894,
    bannerEyebrow: "Chapter I",
    bannerTitle: "Self-Strengthening and Coastal Modernization",
    bannerSubtitle: "The Qing court experiments with arsenals, shipyards, and new institutions while foreign pressure builds along the coast.",
    dialogEyebrow: "Opening Brief",
    dialogTitle: "From Self-Strengthening to War Scare",
    stageLabel: "Phase I: Self-Strengthening and Coastal Modernization (1881-1894)",
    objective: "Protect the coast, expand arsenals and schools, and keep the court solvent while foreign pressure rises.",
    lines: [
      narratorLine(
        "Morning mist hangs over Beijing. Memorials from the coast speak of shipyards, arsenals, and foreign pressure. On the map the empire still looks whole. In the dispatches, it already sounds strained.",
      ),
      councilLine(
        "prince_gong",
        "It is 1881. The empire still stands, but treaty pressure and frontier concessions have made one fact unavoidable: order now depends on whether the court can reform without losing itself.",
      ),
      councilLine(
        "zhang_zhidong",
        "Selective reform is no longer a slogan. Shipyards, arsenals, schools, and administrative revision must become a working system, or foreign pressure will expose every weakness one by one.",
      ),
      councilLine(
        "li_hongzhang",
        "The coast is our testing ground. If ports, batteries, and supply routes fail, Beijing will discover too late that imperial prestige cannot substitute for readiness.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And if taxes, grain movement, and merchant confidence break under the strain, reform will be blamed as ruin rather than rescue. You must keep both order and livelihood intact.",
      ),
    ],
  },
  {
    id: "chapter-2",
    startYear: 1895,
    endYear: 1911,
    bannerEyebrow: "Chapter II",
    bannerTitle: "Defeat, Reform, and Revolution",
    bannerSubtitle: "Military defeat, late Qing reform, and escalating political crisis destabilize the dynasty from the coast to the capital.",
    dialogEyebrow: "New Stage",
    dialogTitle: "From Shimonoseki to the Xinhai Revolution",
    stageLabel: "Phase II: Defeat, Reform, and Revolution (1895-1911)",
    objective: "Survive military humiliation, fund reform, and prevent the crisis of the dynasty from turning into total collapse.",
    lines: [
      narratorLine(
        "After defeat, the language of politics changes. Humiliation enters court debate, port rumor, and provincial expectation at the same time. Reform is no longer optional, yet every reform sharpens the crisis it tries to solve.",
      ),
      councilLine(
        "li_hongzhang",
        "Defeat in war has changed the argument completely. We are no longer debating whether danger is real; we are measuring how much of the state can still be rebuilt before the next blow lands.",
      ),
      councilLine(
        "liang_qichao",
        "Military humiliation forces reform forward, but reform itself now multiplies pressure. New schools, new armies, and constitutional promises raise expectations faster than the court can satisfy them.",
      ),
      councilLine(
        "prince_qing",
        "Indemnities, foreign troops, and revolutionary talk all weaken confidence in the dynasty. Preserve authority where you can, or every concession will look like surrender.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "The ports, the capital, and the provinces are all tied together now. If confidence collapses in one sphere, silver, grain, and political obedience will fail in the others.",
      ),
    ],
  },
  {
    id: "chapter-3",
    startYear: 1912,
    endYear: 1916,
    bannerEyebrow: "Chapter III",
    bannerTitle: "Republic, Restoration, and the Beiyang Fracture",
    bannerSubtitle: "The Qing falls, but the republic remains unstable as constitutional conflict, militarization, and Yuan Shikai's imperial gamble tear at the new order.",
    dialogEyebrow: "Third Stage",
    dialogTitle: "From Nanjing to the Death of Yuan Shikai",
    stageLabel: "Phase III: Republic, Restoration, and the Beiyang Fracture (1912-1916)",
    objective: "Hold the republic together through constitutional conflict, financial strain, and military fragmentation before the Beiyang order hardens into a wider crisis.",
    lines: [
      narratorLine(
        "The dragon throne is gone, but no settled republic rises cleanly in its place. In Nanjing, Beijing, and the provinces, power is renegotiated every month. Elections promise legitimacy, armies demand obedience, and the language of citizenship arrives before the machinery that could sustain it.",
      ),
      councilLine(
        "yuan_shikai",
        "The dynasty has fallen, but republics are not sustained by slogans. If command dissolves into faction and province, the country will discover that revolution has removed the throne without yet replacing government.",
      ),
      councilLine(
        "sun_yatsen",
        "Order without constitutional restraint is only another name for coercion. The republic was not proclaimed so that one military center could inherit the habits of empire.",
      ),
      councilLine(
        "zhang_jian",
        "Meanwhile ports, factories, and county granaries must still function. If party conflict and military rivalry sever local confidence, the republic will starve long before it stabilizes.",
      ),
      councilLine(
        "cai_e",
        "And if the center crowns itself again in all but name, resistance will return with rifles, not petitions. Reach 1916 with legitimacy, supply, and command intact, or this republic will splinter before it has learned to stand.",
      ),
    ],
  },
];

export function getChapterForYear(year) {
  return CAMPAIGN_CHAPTERS.find((chapter) => year >= chapter.startYear && year <= chapter.endYear) || CAMPAIGN_CHAPTERS[CAMPAIGN_CHAPTERS.length - 1];
}

export const ACTION_COOLDOWNS = {
  recruit: 1,
  patrol: 1,
  crackdown: 2,
  negotiate: 2,
  research: 3,
  logistics: 1,
  move: 1,
  upgradeRegion: 3,
  buildFacility: 2,
  upgradeFacility: 2,
  repairFacility: 1,
};

const REGIONS = [
  { id: "jingshi", name: "Beijing", tax: 12, keyPort: false, adjacent: ["nanjing"] },
  {
    id: "national",
    name: "National Reserve Bureau",
    tax: 0,
    keyPort: false,
    adjacent: [],
    resourceHub: true,
    resourceYield: { grain: 18, steel: 8 },
  },
  { id: "guangzhou", name: "Guangzhou", tax: 9, keyPort: true, adjacent: ["humen", "xiamen"] },
  { id: "humen", name: "Fuzhou", tax: 8, keyPort: true, adjacent: ["guangzhou", "xiamen", "ningbo"] },
  { id: "xiamen", name: "Xiamen", tax: 7, keyPort: false, adjacent: ["guangzhou", "humen", "ningbo"] },
  { id: "ningbo", name: "Ningbo", tax: 6, keyPort: false, adjacent: ["humen", "xiamen", "shanghai"] },
  { id: "shanghai", name: "Shanghai", tax: 10, keyPort: true, adjacent: ["ningbo", "nanjing"] },
  { id: "nanjing", name: "Tianjin", tax: 11, keyPort: true, adjacent: ["shanghai", "jingshi"] },
];

export const FACILITY_TYPES = ["battery", "dock", "granary", "academy", "chamber", "armory", "ironmine"];
export const RESOURCE_FACILITY_TYPES = ["granary", "ironmine"];
const CHAMBER_ALLOWED_REGION_IDS = new Set(["shanghai", "xiamen", "humen", "guangzhou", "ningbo"]);

export const FACILITY_META = {
  battery: {
    name: "Coastal Battery",
    description: "Reduces threat and strengthens local defense",
    baseCost: { ap: 2, silver: 18, arms: 10, steel: 8 },
    levelCost: { silver: 14, arms: 8, steel: 6 },
  },
  dock: {
    name: "Shipyard",
    description: "Improves coastal logistics and naval supply",
    baseCost: { ap: 2, silver: 16, grain: 4, steel: 4 },
    levelCost: { silver: 12, grain: 4, steel: 3 },
  },
  granary: {
    name: "Granary",
    description: "Expands food stores and offsets shortages",
    baseCost: { ap: 2, silver: 14, grain: 2, steel: 3 },
    levelCost: { silver: 12, grain: 2, steel: 2 },
  },
  academy: {
    name: "Military Academy",
    description: "Improves military study and technology gains",
    baseCost: { ap: 2, silver: 20, arms: 6, steel: 6 },
    levelCost: { silver: 16, arms: 6, steel: 5 },
  },
  chamber: {
    name: "Merchant Guild",
    description: "Increases commerce and regional tax income",
    baseCost: { ap: 2, silver: 18, grain: 4, steel: 3 },
    levelCost: { silver: 14, grain: 4, steel: 2 },
  },
  armory: {
    name: "Armory",
    description: "Increases arms output; expansion costs more silver",
    baseCost: { ap: 2, silver: 22, arms: 4, steel: 7 },
    levelCost: { silver: 16, arms: 6, steel: 6 },
  },
  ironmine: {
    name: "Iron Foundry",
    description: "Increases iron and steel production",
    baseCost: { ap: 2, silver: 14, grain: 2 },
    levelCost: { silver: 10, grain: 2 },
  },
};

const EVENT_POOL = [
  {
    id: "merchant_tax",
    title: "Commercial Tax Recovery",
    body: "Coastal trade routes briefly recover, increasing tax revenue.",
    apply: (state) => {
      state.resources.silver += 22;
      state.resources.morale = clamp(state.resources.morale - 1, 0, 100);
    },
  },
  {
    id: "storm_damage",
    title: "Coastal Storm Surge",
    body: "Coastal works are damaged and local threat rises.",
    apply: (state, random) => {
      const region = pickControlledRegion(state, random);
      if (!region) return;
      region.threat = clamp(region.threat + 14, 0, 120);
      region.fort = Math.max(0, region.fort - 1);
      state.eventRegionId = region.id;
    },
  },
  {
    id: "local_support",
    title: "Gentry Fundraising",
    body: "Local elites support military supplies, improving public support and grain.",
    apply: (state) => {
      state.resources.grain += 14;
      state.resources.population += 2;
      state.resources.morale = clamp(state.resources.morale + 4, 0, 100);
    },
  },
  {
    id: "intel_leak",
    title: "Intelligence Leak",
    body: "Diplomacy suffers and pressure along the coast increases.",
    apply: (state) => {
      state.resources.diplomacy = clamp(state.resources.diplomacy + 8, 0, 100);
      state.regions.forEach((region) => {
        if (!region.lost) {
          region.threat = clamp(region.threat + 5, 0, 120);
        }
      });
    },
  },
];

const ALL_HISTORICAL_EVENTS = [
  historicalEvent({
    id: "silver_outflow_1837",
    year: 1837,
    month: 7,
    title: "Opium Imports and Silver Outflow Intensify",
    body: "Silver outflow worsens monetary imbalance, pressuring both finance and livelihood.",
    regionId: "guangzhou",
    effects: { resources: { silver: -35, morale: -2, diplomacy: 4 }, threats: { guangzhou: 4 } },
  }),
  historicalEvent({
    id: "lin_zexu_appointed",
    year: 1838,
    month: 12,
    title: "Lin Zexu Appointed Imperial Commissioner for Anti-Opium Enforcement in Guangdong",
    body: "The court attempts to solve a global trade problem through coercive administration.",
    regionId: "guangzhou",
    effects: { resources: { morale: 4, diplomacy: 5, silver: -10 }, threats: { guangzhou: -6 } },
  }),
  historicalEvent({
    id: "humen_destruction",
    year: 1839,
    month: 6,
    title: "Destruction of Opium at Humen",
    body: "Anti-opium legitimacy rises, but Britain gains a pretext for mobilization.",
    regionId: "guangzhou",
    effects: { resources: { morale: 6, diplomacy: 12, silver: -16 }, threats: { guangzhou: 4 } },
  }),
  historicalEvent({
    id: "war_outbreak",
    year: 1840,
    month: 6,
    title: "First Opium War Breaks Out",
    body: "The Qing traditional coastal defense system fails against industrial naval power.",
    regionId: "shanghai",
    effects: {
      resources: { population: -3, diplomacy: 10, arms: -8 },
      threats: { guangzhou: 12, xiamen: 10, ningbo: 10, shanghai: 12, nanjing: 8 },
    },
  }),
  historicalEvent({
    id: "chuanbi_battle",
    year: 1841,
    month: 1,
    title: "Convention of Chuenpi and Pearl River Fighting",
    body: "Local military action diverges from court diplomacy, pressuring Pearl River defenses.",
    regionId: "guangzhou",
    effects: { resources: { arms: -8, population: -2 }, threats: { guangzhou: 10, humen: 6, xiamen: 5 }, garrisons: { guangzhou: -1 } },
  }),
  historicalEvent({
    id: "treaty_of_nanjing",
    year: 1842,
    month: 8,
    title: "Treaty of Nanjing",
    body: "The unequal treaty system begins with cession, indemnity, and treaty ports.",
    regionId: "nanjing",
    effects: { resources: { silver: -45, morale: -4, diplomacy: 8, weaponTech: 1 }, threats: { shanghai: 6, nanjing: 6 } },
  }),
  historicalEvent({
    id: "treaty_of_humen",
    year: 1843,
    month: 10,
    title: "Treaty of the Bogue",
    body: "Extraterritoriality and unilateral most-favored-nation treatment become institutionalized.",
    regionId: "guangzhou",
    effects: { resources: { silver: -18, diplomacy: 7, morale: -2 }, coastalThreat: 3 },
  }),
  historicalEvent({
    id: "treaty_of_wangxia",
    year: 1844,
    month: 7,
    title: "Treaty of Wanghia",
    body: "The United States enters the treaty system, diversifying Qing diplomatic counterparts.",
    regionId: "xiamen",
    effects: { resources: { silver: 12, diplomacy: 5 }, threats: { xiamen: 4, shanghai: 3 } },
  }),
  historicalEvent({
    id: "treaty_of_whampoa",
    year: 1844,
    month: 10,
    title: "Treaty of Whampoa",
    body: "France gains missionary and commercial privileges, embedding religion in local governance.",
    regionId: "guangzhou",
    effects: { resources: { diplomacy: 5, morale: -2 }, threats: { guangzhou: 3, humen: 3 } },
  }),
  historicalEvent({
    id: "taiping_uprising_start",
    year: 1851,
    month: 1,
    title: "Jintian Uprising",
    body: "The Taiping War begins, draining finance, population, and local control.",
    regionId: "nanjing",
    effects: { resources: { silver: -35, morale: -6, population: -4 }, threats: { nanjing: 10, shanghai: 6, jingshi: 5 } },
  }),
  historicalEvent({
    id: "taiping_capture_nanjing",
    year: 1853,
    month: 3,
    title: "Taiping Forces Capture Nanjing and Establish Tianjing",
    body: "The Jiangnan fiscal core is hit, weakening the Qing revenue base.",
    regionId: "nanjing",
    effects: { resources: { silver: -55, morale: -10, population: -8 }, threats: { nanjing: 20, shanghai: 12, jingshi: 10 } },
  }),
  historicalEvent({
    id: "second_opium_war",
    year: 1856,
    month: 10,
    title: "Second Opium War Breaks Out",
    body: "The treaty system expands further and Qing diplomatic sovereignty erodes.",
    regionId: "guangzhou",
    effects: { resources: { arms: -14, diplomacy: 10, morale: -5 }, coastalThreat: 8 },
  }),
  historicalEvent({
    id: "treaty_of_tianjin_1858",
    year: 1858,
    month: 6,
    title: "Treaties of Tianjin",
    body: "Foreign envoys enter the capital and more ports open, forcing diplomatic restructuring.",
    regionId: "nanjing",
    effects: { resources: { silver: -70, diplomacy: 8, morale: -4, weaponTech: 1 }, threats: { nanjing: 6, jingshi: 6 } },
  }),
  historicalEvent({
    id: "beijing_convention_1860",
    year: 1860,
    month: 10,
    title: "Anglo-French Entry into Beijing and the Convention of Peking",
    body: "The myth of capital security collapses and central authority is badly damaged.",
    regionId: "jingshi",
    effects: { resources: { silver: -80, morale: -7, diplomacy: 9 }, threats: { jingshi: 18, nanjing: 8 } },
  }),
  historicalEvent({
    id: "zongli_yamen_1861",
    year: 1861,
    month: 1,
    title: "Zongli Yamen Established",
    body: "The Qing court begins building modern diplomatic institutions.",
    regionId: "jingshi",
    effects: { resources: { silver: -12, diplomacy: -8, weaponTech: 1 }, threats: { jingshi: -4 } },
  }),
  historicalEvent({
    id: "self_strengthening_start",
    year: 1861,
    month: 7,
    title: "Self-Strengthening Movement Begins",
    body: "“Chinese learning as essence, Western learning for application” guides technical reform and military industry.",
    regionId: "national",
    effects: { resources: { silver: -30, steel: 20, arms: 10, weaponTech: 2, morale: 2 } },
  }),
  historicalEvent({
    id: "tongwen_guan_1862",
    year: 1862,
    month: 8,
    title: "Tongwen Guan Established in the Capital",
    body: "Translation, diplomacy, and language training become institutionalized.",
    regionId: "jingshi",
    effects: { resources: { silver: -12, weaponTech: 1, diplomacy: -3, morale: 1 } },
  }),
  historicalEvent({
    id: "taiping_end",
    year: 1864,
    month: 7,
    title: "Tianjing Falls; Taiping Heavenly Kingdom Defeated",
    body: "The civil war ends, but social and demographic losses remain severe.",
    regionId: "nanjing",
    effects: { resources: { morale: 6, population: -6, silver: -20 }, threats: { nanjing: -18, shanghai: -8, jingshi: -6 } },
  }),
  historicalEvent({
    id: "jiangnan_arsenal_1865",
    year: 1865,
    month: 9,
    title: "Jiangnan Arsenal Founded",
    body: "A major milestone in the modern military-industrial system.",
    regionId: "shanghai",
    effects: { resources: { silver: -35, steel: 12, arms: 18, weaponTech: 2 }, threats: { shanghai: -5 } },
  }),
  historicalEvent({
    id: "cmsn_1872",
    year: 1872,
    month: 12,
    title: "China Merchants Steam Navigation Company Founded",
    body: "A model of state-supervised merchant enterprise, linking state and commercial capital.",
    regionId: "shanghai",
    effects: { resources: { silver: 30, steel: 5, morale: 2 }, threats: { shanghai: -4, ningbo: -2 } },
  }),
  historicalEvent({
    id: "taiwan_incident_1874",
    year: 1874,
    month: 5,
    title: "Japanese Expedition to Taiwan",
    body: "Japan probes Qing frontier claims, raising alarms for southeastern coastal defense.",
    regionId: "ningbo",
    effects: { resources: { silver: -18, diplomacy: 6, arms: -4 }, threats: { ningbo: 8, shanghai: 6, humen: 6 } },
  }),
  historicalEvent({
    id: "xinjiang_campaign_1875",
    year: 1875,
    month: 5,
    title: "Zuo Zongtang Prepares the Recovery of Xinjiang",
    body: "Frontier governance becomes tied to fiscal and military mobilization.",
    regionId: "national",
    effects: { resources: { silver: -45, grain: -18, arms: -8, morale: 3, diplomacy: -2 } },
  }),
  historicalEvent({
    id: "chefoo_convention_1876",
    year: 1876,
    month: 9,
    title: "Chefoo Convention",
    body: "After the Margary affair, British privileges expand and inland trade pressure rises.",
    regionId: "shanghai",
    effects: { resources: { silver: -22, diplomacy: 6, morale: -2 }, threats: { shanghai: 4, nanjing: 3 } },
  }),
  historicalEvent({
    id: "xinjiang_recovered_1877",
    year: 1877,
    month: 12,
    title: "Xinjiang Largely Recovered",
    body: "The Qing court restores a measure of frontier integration.",
    regionId: "national",
    effects: { resources: { silver: -24, morale: 7, diplomacy: -4, population: 2 } },
  }),
  historicalEvent({
    id: "ili_treaty_1881",
    year: 1881,
    month: 2,
    title: "Treaty of Saint Petersburg / Ili Treaty",
    body: "The Qing recover some frontier rights through diplomacy, but pay indemnities.",
    regionId: "national",
    dialogue: [
      narratorLine(
        "The settlement over Ili is read in Beijing as relief, compromise, and warning all at once. Territory is partially recovered, but only through a diplomacy that exposes how constrained the empire has become.",
      ),
      councilLine(
        "prince_gong",
        "We have regained something, but not on our own terms. That is the reality of late Qing diplomacy: recovery purchased under pressure is still a reminder of weakness.",
      ),
      councilLine(
        "zhang_zhidong",
        "Then diplomacy has done its part. Now the state must do its own. A court that bargains abroad without strengthening itself at home will face the same humiliation again.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And indemnities are not abstract footnotes. They drain silver from every plan we claim to value, from arsenals to transport to local relief.",
      ),
      councilLine(
        "prince_gong",
        "Then let this settlement be read correctly: not as vindication, but as borrowed time.",
      ),
    ],
    effects: { resources: { silver: -35, diplomacy: -6, morale: 2 } },
  }),
  historicalEvent({
    id: "sino_french_war_1884",
    year: 1884,
    month: 8,
    title: "Sino-French War Breaks Out",
    body: "Fujian coastal defense and the Vietnam tributary order come under pressure.",
    regionId: "humen",
    dialogue: [
      narratorLine(
        "War in the south forces the court to confront an old illusion: tributary prestige cannot stop steam, shellfire, or a navy that knows exactly where to strike.",
      ),
      councilLine(
        "li_hongzhang",
        "The coast is being tested where it is weakest: speed, coordination, and sustained naval readiness. Sentiment will not hold Fuzhou if command and matériel fail.",
      ),
      councilLine(
        "zhang_zhidong",
        "Then the lesson is the same one reformers keep repeating: arsenals and schools must belong to a system. A state cannot improvise modern war every time danger appears.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And every week of fighting will also be counted in disrupted shipping, tighter silver, and shaken confidence in the port cities. Defeat on the water spreads inward through commerce.",
      ),
      councilLine(
        "prince_gong",
        "Then answer the war without theatrical panic. If the court appears blind and clumsy, our enemies will learn as much from our confusion as from our losses.",
      ),
    ],
    effects: { resources: { arms: -18, population: -3, diplomacy: 6 }, threats: { humen: 14, xiamen: 10, guangzhou: 8 } },
  }),
  historicalEvent({
    id: "tianjin_convention_1885",
    year: 1885,
    month: 4,
    title: "Sino-French New Treaty",
    body: "The Vietnam tributary relationship collapses, damaging the traditional tribute order.",
    regionId: "humen",
    effects: { resources: { diplomacy: 5, morale: -2, silver: -12 }, threats: { humen: -6, xiamen: -3 } },
  }),
  historicalEvent({
    id: "taiwan_province_1885",
    year: 1885,
    month: 10,
    title: "Taiwan Established as a Province",
    body: "Southeastern coastal defense becomes more institutionalized.",
    regionId: "humen",
    dialogue: [
      narratorLine(
        "Administrative reform now follows war. Taiwan is no longer treated as a distant island margin, but as a strategic hinge in the southeastern defense line.",
      ),
      councilLine(
        "li_hongzhang",
        "That is as it should be. Coasts are governed badly when they are imagined as edges. They are in fact the places where foreign power first tests our seriousness.",
      ),
      councilLine(
        "zhang_zhidong",
        "And provincial status matters because administration matters. Defense is not only cannon fire. It is institutions capable of holding and supplying territory under pressure.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "Then fund it accordingly. A province announced but not supported becomes another promise that local society must somehow carry alone.",
      ),
    ],
    effects: { resources: { silver: -24, arms: 6, morale: 2 }, threats: { humen: -6, xiamen: -4, ningbo: -3 } },
  }),
  historicalEvent({
    id: "beiyang_fleet_1888",
    year: 1888,
    month: 12,
    title: "Beiyang Fleet Formally Established",
    body: "Self-strengthening military achievements peak, but institutional and training problems remain.",
    regionId: "nanjing",
    dialogue: [
      narratorLine(
        "For a moment, the empire can point to steel hulls and modern guns and tell itself that the sea may yet be mastered. But institutions remain harder to forge than ships.",
      ),
      councilLine(
        "li_hongzhang",
        "A fleet is not a parade. It is maintenance, drill, logistics, command discipline, and a treasury willing to sustain all four after the applause ends.",
      ),
      councilLine(
        "zhang_zhidong",
        "Which is why military achievement cannot remain isolated from wider reform. Schools, industry, administration, and transport all flow into the fate of a navy.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And if support falters, these ships will become the most expensive symbols of our half-finished resolve.",
      ),
      councilLine(
        "prince_gong",
        "Then let them be more than symbols. The empire has too few successes left to waste one through complacency.",
      ),
    ],
    effects: { resources: { silver: -45, arms: 22, steel: 12, weaponTech: 2, morale: 4 }, coastalThreat: -5 },
  }),
  historicalEvent({
    id: "sino_japanese_war_1894",
    year: 1894,
    month: 7,
    title: "First Sino-Japanese War Breaks Out",
    body: "The Self-Strengthening system is tested by modern war.",
    regionId: "jingshi",
    dialogue: [
      narratorLine(
        "The war begins before the court has finished persuading itself that preparation was enough. Every reform of the previous decades is now dragged before the tribunal of battle.",
      ),
      councilLine(
        "li_hongzhang",
        "Now we discover whether self-strengthening meant a system or only a collection of expensive fragments. War is ruthless in the questions it asks.",
      ),
      councilLine(
        "zhang_zhidong",
        "And it is ruthless because it asks them all at once. Industry, training, command, transport, administration: if one fails, the whole structure trembles.",
      ),
      councilLine(
        "prince_gong",
        "Then hold the center together while the test unfolds. Defeat on the frontier is grave; panic in the court would make it fatal.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "The ports already feel the strain. Prices rise faster than orders arrive. If this war lengthens, society will understand its meaning long before the court admits it.",
      ),
    ],
    effects: { resources: { arms: -22, population: -8, morale: -10, diplomacy: 10 }, threats: { jingshi: 14, nanjing: 14, shanghai: 12, ningbo: 10 } },
  }),
  historicalEvent({
    id: "yellow_sea_battle_1894",
    year: 1894,
    month: 9,
    title: "Battle of the Yellow Sea",
    body: "Naval modernization gains and institutional flaws are both exposed.",
    regionId: "nanjing",
    effects: { resources: { arms: -28, steel: -12, morale: -6 }, threats: { nanjing: 10, shanghai: 8, ningbo: 6 } },
  }),
  historicalEvent({
    id: "treaty_shimonoseki_1895",
    year: 1895,
    month: 4,
    title: "Treaty of Shimonoseki Signed",
    body: "Huge indemnities, Taiwan cession, and investment concessions deepen the national crisis.",
    regionId: "shanghai",
    dialogue: [
      narratorLine(
        "The treaty is signed. The war is over. The humiliation is not. Defeat now sits inside law, taxation, and memory.",
      ),
      councilLine(
        "prince_qing",
        "This treaty is a humiliation written into law. Its indemnities, cessions, and concessions will be read across the empire as proof that the old order can no longer defend itself by prestige alone.",
      ),
      councilLine(
        "li_hongzhang",
        "Prestige did not lose this war. Incompletion did. We sent half-modern systems against a fully modern enemy and are now acting shocked at the result.",
      ),
      councilLine(
        "prince_qing",
        "Be careful, Li Hongzhang. To name institutional failure so plainly is to invite men to conclude that the dynasty itself has failed.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "They will conclude it anyway once the indemnities arrive. Taxes, silver shortages, shaken confidence from the ports to the market towns: the people will live inside this treaty long after the negotiators leave the room.",
      ),
      councilLine(
        "liang_qichao",
        "Then stop fearing the conclusion and learn from it. If defeat cannot force structural change, nothing short of collapse will.",
      ),
    ],
    effects: { resources: { silver: -120, morale: -10, diplomacy: 12, weaponTech: 1 }, threats: { shanghai: 8, ningbo: 8 } },
  }),
  historicalEvent({
    id: "gongche_shangshu_1895",
    year: 1895,
    month: 5,
    title: "Gongche Shangshu Petition",
    body: "Elite political participation changes and reformist opinion forms.",
    regionId: "jingshi",
    effects: { resources: { morale: 4, weaponTech: 1, diplomacy: 2 }, threats: { jingshi: 3 } },
  }),
  historicalEvent({
    id: "hundred_days_reform_start",
    year: 1898,
    month: 6,
    title: "Hundred Days Reform Begins",
    body: "Institutional reform attempts to reshape education, administration, and the military.",
    regionId: "jingshi",
    dialogue: [
      narratorLine(
        "The court begins to move at a pace that shocks even those who once begged it to move at all. In Beijing, reform now feels less like policy than like acceleration.",
      ),
      councilLine(
        "liang_qichao",
        "If defeat taught us anything, it is that delay is fatal. Education, administration, military organization, and political form must all be reconsidered together.",
      ),
      councilLine(
        "prince_qing",
        "Together? Or recklessly? A dynasty may die from paralysis, but it may also die from severing the loyalties that still hold it upright.",
      ),
      councilLine(
        "zhang_zhidong",
        "There is danger in haste, yes. But there is greater danger in pretending that a weakened empire can survive by preserving every old arrangement intact.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And while you argue speed and caution, remember this: every decree becomes real only when it reaches treasuries, schools, workshops, and local society without tearing them apart.",
      ),
    ],
    effects: { resources: { silver: -45, weaponTech: 3, steel: 12, morale: 5 }, threats: { jingshi: -4 } },
  }),
  historicalEvent({
    id: "hundred_days_reform_end",
    year: 1898,
    month: 9,
    title: "Wuxu Coup",
    body: "Reformers fail and conservative politics return.",
    regionId: "jingshi",
    effects: { resources: { morale: -8, diplomacy: 4 }, threats: { jingshi: 10 } },
  }),
  historicalEvent({
    id: "boxer_expansion_1899",
    year: 1899,
    month: 10,
    title: "Boxer Movement Expands",
    body: "Anti-Christian and anti-foreign sentiment overlaps with local governance crisis.",
    regionId: "jingshi",
    effects: { resources: { morale: -4, diplomacy: 7 }, threats: { jingshi: 10, nanjing: 6, shanghai: 5 } },
  }),
  historicalEvent({
    id: "boxer_uprising_1900",
    year: 1900,
    month: 6,
    title: "Eight-Nation Alliance Invades China",
    body: "Foreign military intervention peaks and the capital is again endangered.",
    regionId: "jingshi",
    introSummary:
      "Historians treat the Boxer crisis as a collision between local anti-foreign militancy, elite court indecision, and imperial intervention. The result was not restored sovereignty, but a direct foreign march on Beijing and a deeper collapse of Qing authority.",
    dialogue: [
      narratorLine(
        "Beijing no longer feels distant from danger. Rumor outruns orders, foreign armies converge, and the court discovers that hesitation has become its own form of disaster.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "What begins as anti-foreign fury is now tearing through commerce, grain circulation, and urban confidence. Local society is paying for both imperial intrusion and the chaos of the response.",
      ),
      councilLine(
        "prince_qing",
        "The court cannot confuse righteous anger with governable policy. If authority merges itself with uncontrolled violence, it invites foreign punishment without securing domestic order.",
      ),
      councilLine(
        "li_hongzhang",
        "And once the powers coordinate militarily, hesitation becomes fatal. We are no longer facing agitation alone; we are facing a coalition that can march directly on the capital.",
      ),
      councilLine(
        "zhang_zhidong",
        "Then the court's dilemma is already obsolete. The real question after this disaster will not be whether reform is desirable, but whether reform can proceed fast enough to stop humiliation from becoming structural.",
      ),
      councilLine(
        "prince_qing",
        "Easy for reformers to say after catastrophe. It is the court that must survive long enough to carry out the measures you demand.",
      ),
    ],
    taskBriefs: [
      "Keep the Capital from tipping into military collapse.",
      "Preserve silver and morale for the post-crisis settlement.",
      "Reduce northern threat before it cascades into wider losses.",
    ],
    effects: { resources: { silver: -70, population: -5, morale: -9, diplomacy: 12 }, threats: { jingshi: 20, nanjing: 12 } },
  }),
  historicalEvent({
    id: "boxer_protocol_1901",
    year: 1901,
    month: 9,
    title: "Boxer Protocol",
    body: "Massive indemnities and foreign garrisons severely restrict fiscal sovereignty.",
    regionId: "jingshi",
    introSummary:
      "The Boxer Protocol is widely understood as a decisive post-1900 settlement: indemnities, punishments, and the right of foreign troops to guard the route from Beijing to the sea formalized Qing weakness inside its own political core.",
    dialogue: [
      narratorLine(
        "The settlement arrives as a discipline imposed from outside. The route to the capital is watched, the treasury is burdened, and the state's humiliation is made administrative.",
      ),
      councilLine(
        "prince_qing",
        "This is not only a diplomatic settlement. It is a verdict on the court's weakness, written in indemnities and guarded roads.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "Then understand what indemnity means. It means future budgets consumed in advance. It means local extraction. It means ordinary people paying for imperial failure for years to come.",
      ),
      councilLine(
        "zhang_zhidong",
        "Which is why reconstruction cannot be symbolic. The state must now turn humiliation into administrative capacity, or it will remain weak in exactly the same places.",
      ),
      councilLine(
        "yuan_shikai",
        "And capacity must include disciplined force. No settlement is secure if the state cannot command trained men more reliably than rumor commands a crowd.",
      ),
    ],
    taskBriefs: [
      "Absorb the indemnity shock without breaking the treasury.",
      "Stabilize the Capital after the diplomatic humiliation.",
      "Use reforms to rebuild capacity before the next crisis arrives.",
    ],
    effects: { resources: { silver: -180, diplomacy: 14, morale: -7, weaponTech: 1 }, threats: { jingshi: 6 } },
  }),
  historicalEvent({
    id: "late_qing_reform_1901",
    year: 1901,
    month: 12,
    title: "Late Qing New Policies Begin",
    body: "The Qing court is forced into institutional reform.",
    regionId: "national",
    introSummary:
      "Scholarship on the New Policies emphasizes how the Qing court, shocked by 1900–01, turned toward administrative, military, and educational reform. These reforms were ambitious, but they were expensive and politically disruptive precisely because they tried to modernize a weakened dynasty from above.",
    dialogue: [
      narratorLine(
        "Reform returns after the occupation not as confidence, but as emergency. Schools, armies, and administrative systems are rebuilt under the shadow of a weakened dynasty.",
      ),
      councilLine(
        "zhang_zhidong",
        "The old strategy of scattered repair is over. Schools, administration, military organization, and provincial governance must now be rebuilt together, or reform will remain theatre instead of statecraft.",
      ),
      councilLine(
        "prince_qing",
        "Reconstruction may be necessary, but a dynasty that reforms too abruptly can loosen the very loyalties on which it still depends. Alter institutions, yes, but do not dissolve command while doing it.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And every new institution has to be funded, explained, and absorbed by local society. If reform arrives only as cost and confusion, it will deepen the crisis it claims to solve.",
      ),
      councilLine(
        "zhang_zhidong",
        "That is precisely why reform must be real. A half-reformed dynasty pays the cost of change and still keeps the weakness of the old order.",
      ),
    ],
    taskBriefs: [
      "Invest in arms, steel, and weapon modernization while support still exists.",
      "Treat reform as state reconstruction, not merely court display.",
      "Keep nationwide threat under control while reform raises expectations.",
    ],
    effects: { resources: { silver: -35, weaponTech: 2, arms: 8, morale: 3 }, allThreat: -2 },
  }),
  historicalEvent({
    id: "court_returns_beijing_1902",
    year: 1902,
    month: 1,
    title: "Court Returns to Beijing",
    body: "The Qing court reoccupies the capital and tries to restore administrative normalcy after the Boxer crisis.",
    regionId: "jingshi",
    introSummary:
      "The court's return to Beijing in 1902 mattered symbolically: central government had to appear restored even though the post-Boxer order remained constrained by foreign pressure and indemnity obligations.",
    taskBriefs: [
      "Rebuild confidence in the Capital.",
      "Convert symbolic restoration into practical state capacity.",
      "Lower Beijing threat while silver remains under strain.",
    ],
    effects: { resources: { silver: -24, morale: 4, diplomacy: -2 }, threats: { jingshi: -8, nanjing: -3 } },
  }),
  historicalEvent({
    id: "new_army_reorganization_1903",
    year: 1903,
    month: 8,
    title: "New Army Reorganization Accelerates",
    body: "Military restructuring deepens as the court seeks disciplined modern forces after the Boxer shock.",
    regionId: "national",
    introSummary:
      "Late Qing reform literature repeatedly highlights the New Army as one of the court's most consequential post-1900 projects. It improved military capability, but it also created new politically conscious armed forces whose loyalties would matter later.",
    taskBriefs: [
      "Use military reform to raise combat power, not just expenditures.",
      "Support reorganization with steel and arms production.",
      "Prevent reform gains from being wasted by fiscal exhaustion.",
    ],
    effects: { resources: { silver: -30, steel: 8, arms: 12, weaponTech: 1, morale: 1 }, allThreat: -1 },
  }),
  historicalEvent({
    id: "abolish_exam_1905",
    year: 1905,
    month: 9,
    title: "Imperial Examination System Abolished",
    body: "Bureaucratic recruitment is transformed and modern education expands.",
    regionId: "national",
    introSummary:
      "The abolition of the civil service examination in 1905 marked a structural break with the old elite order. It opened the way for modern schooling and new expertise, but it also severed a centuries-old channel of legitimacy for local educated society.",
    dialogue: [
      narratorLine(
        "An institution older than memory is cut away. Across the empire, scholars, families, and local elites feel the ground move beneath their expectations.",
      ),
      councilLine(
        "zhang_zhidong",
        "The old examination system could not train the kind of expertise the age now demands. If China is to survive, education must be remade at its roots.",
      ),
      councilLine(
        "prince_qing",
        "Perhaps. But when you remove a centuries-old ladder, do not be surprised when those who lived by it feel betrayed rather than enlightened.",
      ),
      councilLine(
        "liang_qichao",
        "That is precisely why reform must be political as well as educational. New knowledge without new institutions only multiplies frustration.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And frustration is never purely intellectual. It becomes local grievance, competition for office, and suspicion toward every new institution that asks to be funded.",
      ),
    ],
    taskBriefs: [
      "Turn educational transition into long-term modernization gains.",
      "Offset the legitimacy shock among traditional elites.",
      "Keep nationwide morale from falling during institutional change.",
    ],
    effects: { resources: { silver: -20, population: 4, morale: 3, weaponTech: 1 } },
  }),
  historicalEvent({
    id: "tongmenghui_1905",
    year: 1905,
    month: 8,
    title: "Tongmenghui Founded",
    body: "Anti-Qing revolutionary organization becomes national and programmatic.",
    regionId: "national",
    introSummary:
      "The Tongmenghui gave anti-Qing politics a more coherent national organization. In historiography it often marks the point where dynastic opposition became programmatic revolutionary politics rather than scattered secret-society activism.",
    dialogue: [
      narratorLine(
        "Opposition begins to organize itself with a clearer language, a broader network, and a sharper imagination of what should replace the dynasty.",
      ),
      councilLine(
        "prince_qing",
        "Discontent used to scatter itself in rumor and secret association. Now it acquires doctrine, names, and national ambition. That is a different kind of danger.",
      ),
      councilLine(
        "liang_qichao",
        "It is danger, yes, but also diagnosis. When reform is too narrow and legitimacy too weak, revolutionary organization becomes attractive precisely because the existing state cannot answer the age.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And once politics organizes itself nationally, local society is no longer merely governed. It becomes terrain to be persuaded, taxed, mobilized, and divided.",
      ),
      councilLine(
        "prince_qing",
        "Then restore confidence before organized hope for another regime spreads faster than loyalty to this one.",
      ),
    ],
    taskBriefs: [
      "Watch nationwide threat, not only coastal pressure.",
      "Balance reform with political control.",
      "Prevent morale loss from turning into regime-wide drift.",
    ],
    effects: { resources: { morale: -3, diplomacy: 2 }, allThreat: 4 },
  }),
  historicalEvent({
    id: "constitutional_preparation_1906",
    year: 1906,
    month: 9,
    title: "Court Announces Constitutional Preparation",
    body: "The Qing court promises constitutional reform and reorganizes central institutions.",
    regionId: "jingshi",
    introSummary:
      "After the Russo-Japanese War, constitutionalism gained prestige among Qing elites. The court's 1906 commitment to constitutional preparation was intended to strengthen monarchy through reform, yet many observers saw its timetable as too slow and too controlled from above.",
    dialogue: [
      narratorLine(
        "The language of constitutionalism enters the court with the force of both promise and suspicion. Reform now has a timetable, which means it also has an audience waiting to judge whether the promise is real.",
      ),
      councilLine(
        "liang_qichao",
        "A constitutional promise matters because it admits openly that arbitrary command can no longer secure modern authority.",
      ),
      councilLine(
        "prince_qing",
        "Or it matters because it reassures the empire that the throne can guide change without yielding the center. Constitution is not abdication.",
      ),
      councilLine(
        "zhang_zhidong",
        "Then do not let it become theatre. If institutions remain untouched while language grows grander, constitutionalism will educate disappointment faster than it restores loyalty.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "And disappointment is expensive. It reduces trust while leaving all the ordinary burdens of reform in place.",
      ),
    ],
    taskBriefs: [
      "Use constitutional promises to reduce pressure at the center.",
      "Fund reform without triggering fiscal backlash.",
      "Keep Beijing stable while expectations rise nationwide.",
    ],
    effects: { resources: { silver: -28, morale: 2, weaponTech: 1, diplomacy: -2 }, threats: { jingshi: -2 }, allThreat: -1 },
  }),
  historicalEvent({
    id: "constitutional_outline_1908",
    year: 1908,
    month: 8,
    title: "Outline of the Imperial Constitution",
    body: "Preparatory constitutionalism is institutionalized, but power remains highly centralized.",
    regionId: "jingshi",
    introSummary:
      "The 1908 constitutional outline formalized a path toward monarchy under law, but scholarship often emphasizes the contradiction at its core: reform language expanded while real decision-making remained tightly concentrated.",
    taskBriefs: [
      "Translate constitutional form into actual administrative credibility.",
      "Contain central threat while promises still outpace implementation.",
      "Keep reform momentum alive without losing control of the court.",
    ],
    effects: { resources: { silver: -18, morale: 3, weaponTech: 1 }, threats: { jingshi: -3 } },
  }),
  historicalEvent({
    id: "provincial_assemblies_1909",
    year: 1909,
    month: 10,
    title: "Provincial Assemblies Convened",
    body: "Provincial assembly politics creates a new arena for gentry criticism and political participation.",
    regionId: "national",
    introSummary:
      "The provincial assemblies opened a broader public sphere for elite politics. Historians often see them as crucial training grounds for later constitutional opposition and as platforms from which provincial interests challenged Beijing's fiscal decisions.",
    dialogue: [
      narratorLine(
        "At last, political discussion begins to move outward from the palace and inward from the provinces at the same time. Representation arrives, but not obedience with it.",
      ),
      councilLine(
        "prince_qing",
        "Assemblies may widen participation, but they also widen criticism. A center already under strain should be careful what habits of opposition it legitimizes.",
      ),
      councilLine(
        "liang_qichao",
        "Better criticism inside institutions than resentment outside them. Political life cannot mature if the state fears every forum in which opinion becomes visible.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "Visible opinion quickly becomes visible fiscal resistance. Provincial men who now speak in assemblies will also speak against taxes, loans, and extraction.",
      ),
      councilLine(
        "prince_qing",
        "Which is precisely why participation without discipline may prove more dangerous than silence.",
      ),
    ],
    taskBriefs: [
      "Manage provincial opinion before it hardens into resistance.",
      "Keep silver and legitimacy aligned during political opening.",
      "Watch for pressure migrating from the provinces toward the center.",
    ],
    effects: { resources: { silver: -10, morale: 3 }, allThreat: 2 },
  }),
  historicalEvent({
    id: "railway_nationalization_1911",
    year: 1911,
    month: 5,
    title: "Railway Nationalization Crisis",
    body: "Fiscal centralization triggers resistance from local gentry and merchants.",
    regionId: "national",
    introSummary:
      "The railway nationalization crisis became explosive because it tied together foreign loans, state centralization, and provincial investment. In the literature it is one of the clearest examples of reform politics backfiring into revolutionary mobilization.",
    taskBriefs: [
      "Protect silver reserves while avoiding a legitimacy collapse.",
      "Contain nationwide pressure before it spills into revolt.",
      "Prepare the center for a chain reaction rather than an isolated protest.",
    ],
    effects: { resources: { silver: 45, morale: -8 }, allThreat: 5 },
  }),
  historicalEvent({
    id: "railway_protection_movement_1911",
    year: 1911,
    month: 9,
    title: "Railway Protection Movement Escalates",
    body: "Provincial protest turns into a broader political crisis, especially in Sichuan and the middle Yangzi corridor.",
    regionId: "national",
    introSummary:
      "What began as a movement against railway nationalization widened into a major anti-Beijing political campaign. Scholars regularly treat it as one of the direct preludes to the 1911 Revolution because it drew provincial elites, merchants, and activists into open confrontation with the court.",
    dialogue: [
      narratorLine(
        "What began as a dispute over railway ownership widens into a struggle over who may command resources, debt, and legitimacy in a state already stretched thin.",
      ),
      councilLine(
        "sheng_xuanhuai",
        "Railways are not only tracks and shares. They are capital, provincial trust, and local expectations. Disturb them carelessly and politics catches fire through commerce.",
      ),
      councilLine(
        "prince_qing",
        "Yet the center cannot survive if every province treats strategic resources as private patrimony. Revenue and control must still flow upward.",
      ),
      councilLine(
        "liang_qichao",
        "Not if upward flow is purchased by destroying confidence below. The state is discovering too late that modern finance without political legitimacy becomes provocation.",
      ),
      councilLine(
        "yuan_shikai",
        "And once provocation reaches organized force, the issue ceases to be fiscal. It becomes a question of whether the center can still impose obedience.",
      ),
    ],
    taskBriefs: [
      "Reduce nationwide threat before mutiny and secession spread.",
      "Restore trust between the center and provincial society.",
      "Preserve manpower for the crisis that is about to follow.",
    ],
    effects: { resources: { silver: -20, morale: -6, population: -2 }, allThreat: 7, threats: { jingshi: 4, nanjing: 5, shanghai: 4 } },
  }),
  historicalEvent({
    id: "xinhai_revolution_1911",
    year: 1911,
    month: 10,
    title: "Wuchang Uprising",
    body: "The Qing local control system collapses as revolution spreads.",
    regionId: "jingshi",
    introSummary:
      "The 1911 Revolution was triggered by military mutiny and accelerated by a wider crisis of legitimacy. Once provincial declarations multiplied, the survival of the dynasty depended less on suppressing one city than on whether the center could still command the allegiance of the empire.",
    dialogue: [
      narratorLine(
        "A mutiny breaks. Then declarations follow. Then provinces drift. The court realizes too late that a state can continue outwardly long after belief in it has begun to drain away.",
      ),
      councilLine(
        "prince_qing",
        "This is no longer a local mutiny. Once provinces begin to declare away from the center, the issue is no longer rebellion in one city but whether the empire still exists as a political fact.",
      ),
      councilLine(
        "liang_qichao",
        "Years of reform changed institutions without settling legitimacy. The state transformed just enough to expose its weakness, but not enough to command broad confidence when crisis finally came.",
      ),
      councilLine(
        "yuan_shikai",
        "If the chain of command fractures, every battery and garrison becomes uncertain. Military strength cannot save a regime that no longer knows who will obey.",
      ),
      councilLine(
        "prince_qing",
        "So you would have us yield to the provinces because obedience is no longer immediate?",
      ),
      councilLine(
        "yuan_shikai",
        "I would have you understand reality before reality finishes instructing us by force.",
      ),
    ],
    taskBriefs: [
      "Prevent the Capital from becoming the next collapsing node.",
      "Keep morale above panic level while the dynasty unravels.",
      "Preserve the state's core capacity even if dynastic control weakens.",
    ],
    effects: { resources: { morale: -12, population: -6 }, allThreat: 10, threats: { jingshi: 12 } },
  }),
  historicalEvent({
    id: "provisional_republic_1912",
    year: 1912,
    month: 1,
    title: "Provisional Republic Formed at Nanjing",
    body: "Republican institutions claim national legitimacy even before the imperial abdication settlement is complete.",
    regionId: "nanjing",
    introSummary:
      "The provisional republic at Nanjing represented a transfer of political imagination as much as power. Historians emphasize that the old empire and the new republic briefly coexisted in negotiation, making state continuity uncertain but not yet impossible.",
    dialogue: [
      narratorLine(
        "Before the imperial settlement is even complete, another legitimacy begins to speak in the name of the nation. The old and the new now coexist in a dangerous interval of uncertainty.",
      ),
      councilLine(
        "liang_qichao",
        "A republic formed before full transfer is politically risky, but also revealing. It shows how far imagination has already moved beyond dynastic form.",
      ),
      councilLine(
        "yuan_shikai",
        "Imagination does not govern. Institutions, troops, and administrative continuity govern. If transition outruns command, the republic will inherit chaos instead of authority.",
      ),
      councilLine(
        "zhang_jian",
        "And yet continuity without renewed legitimacy will not hold either. Local society will not carry endless uncertainty merely because officials call it prudence.",
      ),
      councilLine(
        "liang_qichao",
        "Then the new order must be built fast enough to be believed, but carefully enough to avoid dissolving what still works.",
      ),
    ],
    taskBriefs: [
      "Hold together administration during the transfer of legitimacy.",
      "Stabilize Tianjin and the Capital while authority is renegotiated.",
      "Protect silver and morale during institutional transition.",
    ],
    effects: { resources: { silver: -20, morale: 4, diplomacy: -3 }, allThreat: -3, threats: { nanjing: -6, jingshi: -4 } },
  }),
  historicalEvent({
    id: "abdication_1912",
    year: 1912,
    month: 2,
    title: "Qing Emperor Abdicates",
    body: "The imperial system ends and political legitimacy is reorganized.",
    regionId: "jingshi",
    introSummary:
      "The abdication of the Qing emperor ended the dynasty but did not solve China's central problem: how to build durable national authority out of military bargaining, provincial interests, and foreign pressure.",
    dialogue: [
      narratorLine(
        "The dynasty ends not in simple destruction, but in formal transfer. The throne falls, and with it a political world older than anyone in the room.",
      ),
      councilLine(
        "yuan_shikai",
        "The symbol has been surrendered. The harder question remains: who now commands the machine of government, and who obeys it?",
      ),
      councilLine(
        "liang_qichao",
        "The abdication is an ending, but also an opening. China is no longer bound to dynastic legitimacy alone; that is dangerous, but it is also necessary.",
      ),
      councilLine(
        "zhang_jian",
        "Necessary, yes, but not self-executing. Counties still need order, taxes still need collection, grain still needs movement. A republic that cannot do these things will soon sound as hollow as the dynasty it replaced.",
      ),
    ],
    taskBriefs: [
      "Preserve the center's administrative continuity after abdication.",
      "Stop threat from surging during the symbolic end of the dynasty.",
      "Treat this as a state transition, not an automatic stabilization.",
    ],
    effects: { resources: { morale: -4, diplomacy: 5 }, threats: { jingshi: 6 } },
  }),
  historicalEvent({
    id: "second_revolution_1913",
    year: 1913,
    month: 7,
    title: "Second Revolution Fails",
    body: "Armed opposition to Yuan Shikai is crushed, weakening constitutional politics and strengthening militarized rule.",
    regionId: "nanjing",
    introSummary:
      "The failed Second Revolution is often read as the moment constitutional hopes gave way to a harsher logic of military politics. Instead of settling republican institutions, the crisis deepened dependence on force and accelerated fragmentation.",
    dialogue: [
      narratorLine(
        "The republic's internal conflicts are no longer disguised by constitutional language. Armed opposition fails, but failure does not restore trust; it deepens the habit of solving politics through force.",
      ),
      councilLine(
        "yuan_shikai",
        "A state cannot survive if every faction reaches for rebellion when it dislikes an outcome. Authority must be feared at least enough to remain intact.",
      ),
      councilLine(
        "liang_qichao",
        "And authority that relies only on fear destroys the constitutional promise that made the republic worth building at all.",
      ),
      councilLine(
        "zhang_jian",
        "Meanwhile local society learns the same grim lesson: power changes hands, but ordinary burdens remain. Taxes, insecurity, and unstable administration survive every slogan.",
      ),
      councilLine(
        "yuan_shikai",
        "Then perhaps slogans should finally yield to command.",
      ),
    ],
    taskBriefs: [
      "Prevent factional conflict from draining the national center.",
      "Hold Tianjin and Shanghai against renewed disorder.",
      "Recover morale before militarized politics becomes the norm.",
    ],
    effects: { resources: { silver: -18, morale: -6, population: -2 }, allThreat: 6, threats: { nanjing: 8, shanghai: 6, jingshi: 4 } },
  }),
  historicalEvent({
    id: "twenty_one_demands_1915",
    year: 1915,
    month: 1,
    title: "Japan Issues the Twenty-One Demands",
    body: "Japanese privileges expand in China, deepening nationalism and diplomatic crisis.",
    regionId: "shanghai",
    introSummary:
      "The Twenty-One Demands expanded Japanese privilege at a moment when the European powers were distracted by World War I. Historians usually treat the episode as a major humiliation that intensified Chinese nationalism and exposed how weak republican diplomacy still was.",
    dialogue: [
      narratorLine(
        "Diplomatic pressure returns in a harsher form. The language is legal, but the meaning is coercion. A weak republic is being asked to formalize its own inferiority.",
      ),
      councilLine(
        "yuan_shikai",
        "A state that cannot resist militarily is forced to negotiate under threat. That is the naked arithmetic behind every demand now arriving from Tokyo.",
      ),
      councilLine(
        "liang_qichao",
        "And yet capitulation under the name of realism will poison legitimacy at home. A government cannot ask a people to call humiliation prudence forever.",
      ),
      councilLine(
        "zhang_jian",
        "Nor can the economy absorb endless diplomatic surrender without consequence. Each concession rearranges local power, foreign access, and public anger.",
      ),
      councilLine(
        "yuan_shikai",
        "Then we are trapped between two weaknesses: insufficient force abroad and insufficient credibility at home.",
      ),
    ],
    taskBriefs: [
      "Prevent eastern ports from absorbing the full diplomatic shock.",
      "Contain anti-foreign anger without losing public support.",
      "Preserve silver and leverage while pressure spikes.",
    ],
    effects: { resources: { diplomacy: 16, morale: -6, silver: -30 }, threats: { shanghai: 10, nanjing: 8, ningbo: 8 } },
  }),
  historicalEvent({
    id: "national_protection_war_1915",
    year: 1915,
    month: 12,
    title: "National Protection War Begins",
    body: "Resistance to Yuan Shikai's imperial restoration turns the constitutional crisis into open armed struggle.",
    regionId: "national",
    introSummary:
      "The National Protection War showed that attempts to restore monarchy would provoke immediate armed resistance. The conflict blocked imperial restoration, but it also drove politics further into military regionalism.",
    taskBriefs: [
      "Keep national cohesion from collapsing into permanent fragmentation.",
      "Use force selectively; widespread conflict will deepen warlordism.",
      "Maintain enough morale to survive the constitutional breakdown.",
    ],
    effects: { resources: { silver: -22, arms: -10, morale: 2 }, allThreat: 5 },
  }),
  historicalEvent({
    id: "yuan_death_1916",
    year: 1916,
    month: 6,
    title: "Yuan Shikai Dies; Beiyang Clique Fractures",
    body: "Central authority fragments and warlord politics takes shape.",
    regionId: "jingshi",
    introSummary:
      "Yuan Shikai's death removed the last plausible broker of central authority in early republican China. The result was not democratic consolidation, but a multiplication of military cliques and unstable bargains.",
    dialogue: [
      narratorLine(
        "The strongest broker of the early republic is gone, and with him goes the illusion that one commanding figure might still hold the state together by force of will.",
      ),
      councilLine(
        "liang_qichao",
        "This is the tragedy of militarized authority: when it collapses, it leaves few institutions behind strong enough to inherit legitimacy.",
      ),
      councilLine(
        "zhang_jian",
        "And every fracture in the center becomes a burden in the provinces. Trade, taxation, education, and local order all become hostage to unstable bargains among armed men.",
      ),
      councilLine(
        "chiang_kaishek",
        "Then the lesson is plain. If unity ever returns, it must return with stronger discipline than this republic has yet managed to impose.",
      ),
    ],
    taskBriefs: [
      "Treat fragmentation as a national systems problem, not a single coup.",
      "Hold the Capital's authority together even as regional power centers multiply.",
      "Preserve treasury reserves for a longer era of political competition.",
    ],
    effects: { resources: { morale: -8, silver: -25 }, allThreat: 7 },
  }),
  historicalEvent({
    id: "may_fourth_1919",
    year: 1919,
    month: 5,
    title: "May Fourth Movement",
    body: "Nationalism, student activism, and New Culture politics intensify.",
    regionId: "jingshi",
    introSummary:
      "The May Fourth Movement was at once a protest against the Versailles settlement and a broader intellectual revolt aimed at rebuilding Chinese society. Historians link it to new forms of nationalism, mass politics, and cultural criticism that would shape the rest of the century.",
    dialogue: [
      narratorLine(
        "Students flood the streets. News from Versailles turns indignation into movement. The crowd is no longer outside politics; it has become one of its most powerful new actors.",
      ),
      councilLine(
        "zhang_jian",
        "Versailles has taught the cities a bitter lesson: international principle does not protect a weak nation. Public anger now moves through students, merchants, and urban society at once.",
      ),
      councilLine(
        "hu_shi",
        "And that anger is not only emotional. It asks what kind of institutions, knowledge, and civic order must be built if China is to survive in a world that speaks of justice while preserving hierarchy.",
      ),
      councilLine(
        "liang_qichao",
        "Patriotism can renew a state, but not if every hierarchy is swept aside without replacement. Moral energy must become political structure, not only street pressure.",
      ),
      councilLine(
        "hu_shi",
        "Then give it structure, not suspicion. If the educated public speaks and the state only fears it, the state will educate its own critics faster than its own servants.",
      ),
    ],
    taskBriefs: [
      "Harness reformist energy without letting the center lose control.",
      "Translate patriotic mobilization into modernization gains.",
      "Prevent unrest in the Capital from hardening into paralysis.",
    ],
    effects: { resources: { morale: 6, weaponTech: 2, diplomacy: 4 }, threats: { jingshi: 4, shanghai: 3 } },
  }),
  historicalEvent({
    id: "may_thirtieth_incident_1925",
    year: 1925,
    month: 5,
    title: "May Thirtieth Movement",
    body: "Shanghai shootings trigger nationwide anti-imperialist boycotts, strikes, and political mobilization.",
    regionId: "shanghai",
    introSummary:
      "The May Thirtieth Incident began in Shanghai but quickly became a nationwide anti-imperialist movement. Its importance in the literature lies in how labor, students, merchants, and political parties converged in a shared nationalist response.",
    dialogue: [
      narratorLine(
        "Shots are fired in Shanghai. Almost immediately, the city stops being only a port and becomes a political furnace in which labor, students, merchants, and national anger are fused together.",
      ),
      councilLine(
        "zhang_jian",
        "This is what happens when treaty-port modernity and political humiliation collide inside the same urban space. Commerce itself becomes partisan.",
      ),
      councilLine(
        "liang_qichao",
        "And the meaning of that collision is larger than Shanghai. Public politics now refuses to remain the property of elites alone.",
      ),
      councilLine(
        "chiang_kaishek",
        "Mass mobilization can be useful, but only if it strengthens a national center rather than consuming it. Disorder in a strategic city is still disorder.",
      ),
      councilLine(
        "zhang_jian",
        "True. But if the center hears only disorder and not the anti-imperial wound beneath it, then it will misread the country again.",
      ),
    ],
    taskBriefs: [
      "Keep Shanghai stable while anti-imperialist energy surges.",
      "Convert mobilization into political strength, not uncontrolled damage.",
      "Protect revenue from a prolonged strike and boycott cycle.",
    ],
    effects: { resources: { silver: -18, morale: 5, diplomacy: 6 }, threats: { shanghai: 8, ningbo: 4 } },
  }),
  historicalEvent({
    id: "northern_expedition_1926",
    year: 1926,
    month: 7,
    title: "Northern Expedition Begins",
    body: "The Nationalist military campaign seeks to break warlord rule and rebuild a central state.",
    regionId: "guangzhou",
    introSummary:
      "The Northern Expedition was both a military campaign and a political project of reunification. Historians emphasize that its successes depended not only on armies, but also on propaganda, organization, and the temporary alliance structure behind it.",
    dialogue: [
      narratorLine(
        "The campaign northward begins under banners of unification, but every mile of advance raises the same question: can military success become durable political order?",
      ),
      councilLine(
        "chiang_kaishek",
        "Fragmentation will not cure itself. It must be broken. Armies, railways, arsenals, ports, and provincial power all have to be pulled back toward a functioning center.",
      ),
      councilLine(
        "liang_qichao",
        "A center restored by force alone risks inheriting the same instability under a new flag. Reunification must also persuade, not simply compel.",
      ),
      councilLine(
        "zhang_jian",
        "And while armies advance, someone still has to keep workshops open, tax receipts moving, and local society from collapsing under requisition.",
      ),
      councilLine(
        "chiang_kaishek",
        "Then the campaign must win quickly enough that exhaustion does not overtake legitimacy before the state is rebuilt.",
      ),
    ],
    taskBriefs: [
      "Sustain momentum from the south without exhausting silver and arms.",
      "Prepare for power struggles as military success reshapes politics.",
      "Manage coastal theaters while attention shifts inland.",
    ],
    effects: { resources: { silver: -28, arms: -12, morale: 4 }, allThreat: -2, threats: { guangzhou: 4, shanghai: 5, nanjing: 6 } },
  }),
  historicalEvent({
    id: "shanghai_purge_1927",
    year: 1927,
    month: 4,
    title: "Shanghai Purge and KMT-CCP Split",
    body: "The United Front fractures, and anti-communist violence reshapes the political field.",
    regionId: "shanghai",
    introSummary:
      "The 1927 split in Shanghai shattered the first United Front and turned a coalition strategy into a more protracted civil conflict. In historical writing it often marks the end of one revolutionary pathway and the start of another.",
    taskBriefs: [
      "Prevent Shanghai from collapsing into open political terror.",
      "Expect internal conflict to become a long-term strategic burden.",
      "Preserve national capacity while elite alliances break apart.",
    ],
    effects: { resources: { silver: -20, morale: -7, population: -3, diplomacy: 3 }, threats: { shanghai: 10, nanjing: 6 } },
  }),
  historicalEvent({
    id: "northeast_flag_replacement_1928",
    year: 1928,
    month: 12,
    title: "Northeast Flag Replacement and Nominal Unification",
    body: "The Nanjing Nationalist Government achieves nominal national unification.",
    regionId: "nanjing",
    introSummary:
      "Nominal unification in 1928 strengthened the Nanjing regime, but historians stress that political unity still rested on incomplete military subordination and uneven administrative reach. It was a consolidation, not a final resolution.",
    dialogue: [
      narratorLine(
        "At last, the map can be read as more unified than before. But every official in Nanjing understands the warning hidden inside the achievement: nominal unity is not the same as deep control.",
      ),
      councilLine(
        "chiang_kaishek",
        "This is a victory, and it should be treated as one. Fragmentation has been pushed back, and the center now speaks in a stronger national voice.",
      ),
      councilLine(
        "zhang_jian",
        "Yes, but a stronger voice is not yet a stronger reach. Administration, local trust, and economic recovery still lag behind political symbolism.",
      ),
      councilLine(
        "tv_soong",
        "And symbolism cannot service debt, coordinate taxation, or build reserves on its own. Unification must now become fiscal reality, or it will fade into ceremony.",
      ),
      councilLine(
        "chiang_kaishek",
        "Then the state must use this moment before the next crisis arrives to test whether unity can be made durable.",
      ),
    ],
    taskBriefs: [
      "Use unification gains to rebuild resources and morale.",
      "Do not mistake nominal unity for complete control.",
      "Fortify eastern theaters before the next external crisis.",
    ],
    effects: { resources: { silver: 55, morale: 6, diplomacy: -5 }, allThreat: -5 },
  }),
  historicalEvent({
    id: "mukden_incident_1931",
    year: 1931,
    month: 9,
    title: "Mukden Incident",
    body: "Japan seizes the initiative in Manchuria, exposing the limits of Chinese strategic coordination.",
    regionId: "jingshi",
    introSummary:
      "The Mukden Incident is widely understood as a staged pretext that enabled the rapid Japanese occupation of Manchuria. It demonstrated how vulnerable China remained when regional military realities outran central coordination and international guarantees proved weak.",
    dialogue: [
      narratorLine(
        "One explosion. One pretext. Then occupation moves faster than diplomacy. The northeast becomes the place where everyone can see how little principle protects a state that cannot immediately defend itself.",
      ),
      councilLine(
        "zhang_xueliang",
        "Mukden proves that encroachment has become occupation. We are no longer discussing pressure on the frontier; we are watching territory vanish under force while the international order hesitates.",
      ),
      councilLine(
        "chiang_kaishek",
        "Paper protests will not restore authority. If the state cannot answer this through coordination and resolve, the public will conclude that sovereignty itself has become negotiable.",
      ),
      councilLine(
        "tv_soong",
        "Occupation in the northeast will spread consequences far beyond the northeast. Prices, migration, trade routes, and social confidence will all absorb the shock long before formal strategy catches up.",
      ),
      councilLine(
        "zhang_xueliang",
        "Then stop asking the northeast to absorb history alone. A national humiliation answered region by region will end in national dismemberment.",
      ),
    ],
    taskBriefs: [
      "Prepare for a larger external war, not a one-off border crisis.",
      "Strengthen the Capital and national reserve simultaneously.",
      "Expect diplomatic pressure to rise faster than material help arrives.",
    ],
    effects: { resources: { silver: -35, morale: -8, diplomacy: 10 }, threats: { jingshi: 8, nanjing: 6, shanghai: 8 } },
  }),
  historicalEvent({
    id: "january_28_incident_1932",
    year: 1932,
    month: 1,
    title: "January 28 Incident in Shanghai",
    body: "Open urban warfare reaches Shanghai, forcing heavy military and fiscal response in a major coastal metropolis.",
    regionId: "shanghai",
    introSummary:
      "The January 28 Incident showed that full-scale conflict could now erupt in one of China's principal treaty-port cities. For historians, it is a stark reminder that economic modernity and military vulnerability could coexist in the same urban space.",
    dialogue: [
      narratorLine(
        "Shanghai becomes a battlefield. Modern finance, foreign concessions, urban density, and artillery fire now occupy the same map at once.",
      ),
      councilLine(
        "zhang_xueliang",
        "When war reaches a city like this, everyone can see the truth: modernity does not shield us from violence. It only raises the cost of absorbing it.",
      ),
      councilLine(
        "tv_soong",
        "And those costs are immense. Every day of urban warfare damages revenue, population confidence, transport, and the economic organs on which future resistance depends.",
      ),
      councilLine(
        "chiang_kaishek",
        "Yet withdrawal has a cost too. If strategic cities are yielded too lightly, the country learns to expect retreat before resistance has even begun.",
      ),
      councilLine(
        "hu_shi",
        "Which is why the state now has to persuade as well as fight. The people must feel that sacrifice belongs to a purpose, not only to another emergency.",
      ),
    ],
    taskBriefs: [
      "Hold Shanghai at high cost without breaking the coast-wide defense line.",
      "Protect arms and population during urban fighting.",
      "Reinforce nearby eastern theaters before pressure spreads.",
    ],
    effects: { resources: { silver: -22, arms: -12, population: -4, morale: -5 }, threats: { shanghai: 16, ningbo: 8, nanjing: 5 } },
  }),
  historicalEvent({
    id: "december_ninth_movement_1935",
    year: 1935,
    month: 12,
    title: "December Ninth Movement",
    body: "Student protests in Beijing intensify pressure for national resistance to Japanese encroachment.",
    regionId: "jingshi",
    introSummary:
      "The December Ninth Movement is often read as a moment when student nationalism pushed anti-Japanese resistance back to the center of political life. It increased pressure on leaders to prioritize national survival over factional struggle.",
    dialogue: [
      narratorLine(
        "Students march in Beijing and force the political class to hear what it has tried to postpone: resistance is no longer a slogan that can be deferred without cost.",
      ),
      councilLine(
        "hu_shi",
        "This movement matters because it names the moral disorder of the moment. A state that asks its people for patience must still show that it understands what history is demanding of it.",
      ),
      councilLine(
        "chiang_kaishek",
        "National will is necessary, but so is order. Passion that outruns strategy can produce a ruinous theatre of patriotism.",
      ),
      councilLine(
        "zhang_xueliang",
        "And strategy that outruns the nation's patience can lose the country before it saves it. The people are telling us that delay now has its own political cost.",
      ),
      councilLine(
        "tv_soong",
        "Then whatever comes next must be planned as endurance, not as gesture. Morale, finance, grain, movement, supply: resistance that cannot be sustained will simply collapse in public view.",
      ),
    ],
    taskBriefs: [
      "Use popular patriotism to strengthen morale rather than disorder.",
      "Reduce Capital threat while resistance politics intensifies.",
      "Prepare for broader anti-Japanese coordination.",
    ],
    effects: { resources: { morale: 6, diplomacy: 3 }, allThreat: 2, threats: { jingshi: 5 } },
  }),
  historicalEvent({
    id: "xian_incident_1936",
    year: 1936,
    month: 12,
    title: "Xi'an Incident",
    body: "The logic of civil war gives way to a united front against Japan.",
    regionId: "national",
    introSummary:
      "The Xi'an Incident forced a strategic reordering: suppressing domestic rivals could no longer take priority over resisting Japan. In historical interpretation, it marks a decisive political turn toward a united anti-Japanese front.",
    dialogue: [
      narratorLine(
        "At Xi'an, the logic of internal struggle collides with the urgency of national survival. Political order itself is forced to reconsider what danger comes first.",
      ),
      councilLine(
        "chiang_kaishek",
        "Xi'an is a constitutional shock as much as a military one. It reveals that the hierarchy of political enemies has changed, and that domestic command can no longer be separated from national survival.",
      ),
      councilLine(
        "zhang_xueliang",
        "A divided command structure cannot meet a widening invasion. Whatever our internal quarrels, strategy now demands some form of coordinated resistance.",
      ),
      councilLine(
        "hu_shi",
        "This is the political meaning of the crisis: reform, revolution, and resistance have converged. The state must now reorganize itself around a war it can no longer postpone.",
      ),
      councilLine(
        "tv_soong",
        "If that reordering fails, local society will pay in hunger, disruption, and coercion. If it succeeds, public endurance may finally align with national purpose.",
      ),
      councilLine(
        "chiang_kaishek",
        "And if coordinated resistance collapses into factional opportunism?",
      ),
      councilLine(
        "zhang_xueliang",
        "Then the fault will not lie in unity attempted too early, but in delay defended too long.",
      ),
    ],
    taskBriefs: [
      "Convert political shock into strategic coordination.",
      "Reduce nationwide threat before full war arrives.",
      "Use the final prewar year to consolidate morale, arms, and reserves.",
    ],
    effects: { resources: { morale: 8, diplomacy: -6, arms: 10 }, allThreat: -4 },
  }),
];

const REFORM_ERA_EVENTS = [
  historicalEvent({
    id: "household_responsibility_1981",
    year: 1981,
    month: 1,
    title: "Household Responsibility System Consolidates",
    body: "Rural reform raises output, loosens collective constraints, and creates momentum for a broader development turn.",
    regionId: "national",
    introSummary:
      "Rural reform in the early 1980s is often treated as the first decisive breakthrough of the reform era. By shifting incentives at the village level, the state improved agricultural output while testing a less rigid form of economic management.",
    taskBriefs: [
      "Convert rural gains into national fiscal recovery.",
      "Use early success to support wider reform without overheating the system.",
      "Keep Beijing stable while experimentation spreads outward.",
    ],
    effects: { resources: { grain: 26, silver: 20, morale: 4, population: 6 }, allThreat: -3 },
  }),
  historicalEvent({
    id: "coastal_opening_1984",
    year: 1984,
    month: 5,
    title: "Coastal Opening Expands Beyond the First Special Economic Zones",
    body: "New coastal cities and development policies deepen China's turn toward export-oriented growth and foreign investment.",
    regionId: "guangzhou",
    introSummary:
      "The 1984 coastal-opening decisions widened reform beyond a handful of experimental zones. Historians and political economists often see this as the moment when the coast became the strategic interface between domestic reform and global capital.",
    taskBriefs: [
      "Direct investment to the coast without starving inland capacity.",
      "Build ports and development zones where reform can scale quickly.",
      "Balance growth enthusiasm with administrative control.",
    ],
    effects: {
      resources: { silver: 55, steel: 10, arms: 6, diplomacy: -3, morale: 3 },
      threats: { guangzhou: -5, xiamen: -4, shanghai: -3, ningbo: -2 },
    },
  }),
  historicalEvent({
    id: "beijing_protests_1989",
    year: 1989,
    month: 5,
    title: "Beijing Spring Protests",
    body: "Calls for reform, accountability, and political participation gather in the capital and radiate outward.",
    regionId: "jingshi",
    introSummary:
      "The 1989 protest movement is central to scholarship on reform-era politics because it exposed a widening gap between economic change and political expectations. Beijing became the symbolic center of a crisis over representation, legitimacy, and the boundaries of reform.",
    taskBriefs: [
      "Prevent capital instability from cascading into nationwide disruption.",
      "Protect morale while keeping strategic capacity intact.",
      "Prepare for a sharp shift in China's external environment.",
    ],
    effects: { resources: { morale: -12, diplomacy: 8, silver: -20 }, allThreat: 8, threats: { jingshi: 14 } },
  }),
  historicalEvent({
    id: "sanctions_retrenchment_1989",
    year: 1989,
    month: 7,
    title: "Post-1989 Sanctions and Retrenchment",
    body: "International pressure rises as the state recentralizes control and development strategy enters a more cautious phase.",
    regionId: "jingshi",
    introSummary:
      "After 1989, sanctions and reputational damage altered China's international position, but did not end reform. The key historical issue was whether the party-state would retreat from opening entirely or rework it under tighter political control.",
    taskBriefs: [
      "Absorb diplomatic and financial pressure without losing reform capacity.",
      "Stabilize Beijing before reopening the development agenda.",
      "Treat external pressure and internal control as linked problems.",
    ],
    effects: { resources: { silver: -45, diplomacy: 14, morale: -6 }, allThreat: 5, threats: { jingshi: 6, shanghai: 4 } },
  }),
  historicalEvent({
    id: "southern_tour_1992",
    year: 1992,
    month: 1,
    title: "Deng Xiaoping's Southern Tour",
    body: "Reform is relaunched at speed, with the coast again positioned as the leading edge of development.",
    regionId: "guangzhou",
    introSummary:
      "The Southern Tour is widely interpreted as the political turning point that restarted market reform after the uncertainty that followed 1989. It restored momentum by tying legitimacy to growth, experimentation, and visible coastal success.",
    taskBriefs: [
      "Use renewed confidence to expand development zones and ports.",
      "Turn coastal momentum into nationwide gains rather than regional imbalance alone.",
      "Keep fiscal control while growth accelerates.",
    ],
    effects: {
      resources: { silver: 70, morale: 6, steel: 12, weaponTech: 2, diplomacy: -4 },
      threats: { guangzhou: -8, shanghai: -6, xiamen: -4 },
    },
  }),
  historicalEvent({
    id: "tax_sharing_1994",
    year: 1994,
    month: 1,
    title: "Tax-Sharing Reform Recentralizes Fiscal Capacity",
    body: "Beijing rebuilds revenue control even as marketization and local competition continue to deepen.",
    regionId: "national",
    introSummary:
      "The 1994 tax-sharing reform is often treated as a key institutional moment in reform-era state-building. It strengthened central revenue collection while preserving local incentives to pursue growth, creating a more durable but also more uneven development structure.",
    taskBriefs: [
      "Use stronger central revenue to upgrade infrastructure and research.",
      "Prevent local discontent from rising under recentralization.",
      "Reinvest fiscal gains into regions that sustain national growth.",
    ],
    effects: { resources: { silver: 60, morale: -2, steel: 6 }, allThreat: -2 },
  }),
  historicalEvent({
    id: "hong_kong_1997",
    year: 1997,
    month: 7,
    title: "Hong Kong Returns to Chinese Sovereignty",
    body: "A major transfer of sovereignty also deepens China's role in global finance and post-Cold War diplomacy.",
    regionId: "shanghai",
    introSummary:
      "The 1997 handover mattered far beyond symbolism. It linked sovereignty, finance, and international status, and it reinforced the idea that China's reform era was now inseparable from its position in global markets and postcolonial negotiation.",
    taskBriefs: [
      "Translate symbolic return into economic and financial advantage.",
      "Use coastal centers to absorb new flows of capital and commerce.",
      "Keep external pressure low while visibility rises.",
    ],
    effects: { resources: { silver: 50, morale: 7, diplomacy: -5 }, threats: { shanghai: -4, ningbo: -2 } },
  }),
  historicalEvent({
    id: "wto_bilateral_1999",
    year: 1999,
    month: 11,
    title: "U.S.-China WTO Agreement Clears the Way for Accession",
    body: "Trade negotiations accelerate China's entry into the rules and disciplines of global commerce.",
    regionId: "shanghai",
    introSummary:
      "Late-1990s WTO negotiations are significant because they reveal how Chinese reform was shaped through negotiation with international institutions rather than through purely domestic planning. Entry promised scale and market access, but also new exposure to competition and legal obligation.",
    taskBriefs: [
      "Prepare ports and development zones for a major trade surge.",
      "Upgrade policy capacity before deeper global integration locks in new rules.",
      "Keep social pressure contained as restructuring intensifies.",
    ],
    effects: { resources: { silver: 35, diplomacy: -3, weaponTech: 1 }, threats: { shanghai: -3, ningbo: -2, xiamen: -1 } },
  }),
  historicalEvent({
    id: "wto_accession_2001",
    year: 2001,
    month: 12,
    title: "China Joins the World Trade Organization",
    body: "Global market access expands dramatically while domestic restructuring pressures intensify.",
    regionId: "national",
    introSummary:
      "China's WTO accession is one of the defining events of the reform era. Scholars often describe it as the point when the country's development model became deeply embedded in global production, logistics, and export competition.",
    taskBriefs: [
      "Exploit trade access without letting inequality and pressure spiral.",
      "Upgrade research and infrastructure as growth accelerates.",
      "Use national development policy to keep the coast connected to the interior.",
    ],
    effects: {
      resources: { silver: 90, steel: 16, arms: 10, morale: 5, diplomacy: -4, weaponTech: 2 },
      allThreat: -2,
    },
  }),
  historicalEvent({
    id: "sars_2003",
    year: 2003,
    month: 4,
    title: "SARS Outbreak Tests Public Health and Information Governance",
    body: "Disease control, transparency, and urban management become major governance challenges.",
    regionId: "jingshi",
    introSummary:
      "SARS matters historically because it exposed the risks created by rapid urbanization and uneven information flows. It also demonstrated that public-health crisis management had become a crucial part of state legitimacy in a globalized China.",
    taskBriefs: [
      "Protect key cities from cascading pressure and loss of confidence.",
      "Use central coordination to contain crisis quickly.",
      "Rebuild public confidence after the immediate shock.",
    ],
    effects: { resources: { silver: -50, population: -8, morale: -7, diplomacy: 4 }, allThreat: 6, threats: { jingshi: 10, shanghai: 8, nanjing: 5 } },
  }),
  historicalEvent({
    id: "olympics_2008",
    year: 2008,
    month: 8,
    title: "Beijing Olympics Showcase National Prestige",
    body: "Global visibility peaks as the state turns development achievements into an international spectacle.",
    regionId: "jingshi",
    introSummary:
      "The 2008 Olympics are often read as a culmination of reform-era confidence: infrastructure, image, and organizational capacity were placed on display before a global audience. The event symbolized arrival, but also raised expectations about what the state could deliver.",
    taskBriefs: [
      "Convert prestige into durable confidence rather than one-off symbolism.",
      "Keep Beijing stable under intense international attention.",
      "Leverage visibility to lower external pressure and sustain growth.",
    ],
    effects: { resources: { silver: -28, morale: 10, diplomacy: -6, steel: 6 }, threats: { jingshi: -6 } },
  }),
  historicalEvent({
    id: "financial_crisis_2008",
    year: 2008,
    month: 11,
    title: "Global Financial Crisis and Domestic Stimulus",
    body: "Export exposure becomes a vulnerability, forcing the state to rely on infrastructure, credit, and internal demand.",
    regionId: "national",
    introSummary:
      "The global financial crisis underscored how deeply China's growth model depended on world markets. The large domestic stimulus that followed is central to scholarship on post-2008 China because it preserved growth while expanding local debt, construction, and structural imbalance.",
    taskBriefs: [
      "Spend aggressively enough to stabilize growth without exhausting reserves.",
      "Push infrastructure and industrial materials into the national base.",
      "Prevent coastal slowdown from becoming a legitimacy crisis.",
    ],
    effects: { resources: { silver: -70, steel: 20, arms: 8, morale: 3 }, allThreat: 4, threats: { shanghai: 4, guangzhou: 4, xiamen: 3 } },
  }),
  historicalEvent({
    id: "belt_road_2013",
    year: 2013,
    month: 9,
    title: "Belt and Road Initiative Announced",
    body: "External connectivity, overseas infrastructure, and development diplomacy become central to China's global posture.",
    regionId: "national",
    introSummary:
      "The Belt and Road Initiative signaled a new phase in which China sought not only to participate in globalization, but also to shape its infrastructure and geography. Historians and policy scholars often read it as an outward projection of domestic development capacity and excess industrial capital.",
    taskBriefs: [
      "Support outward ambition without overextending national resources.",
      "Use development capacity as foreign policy leverage.",
      "Keep domestic confidence high while external commitments expand.",
    ],
    effects: { resources: { silver: -35, steel: 14, diplomacy: -2, morale: 3 }, allThreat: -1 },
  }),
  historicalEvent({
    id: "made_in_china_2015",
    year: 2015,
    month: 5,
    title: "Industrial Upgrading and Technology Strategy Intensify",
    body: "The state pushes manufacturing up the value chain and ties growth more closely to innovation and technological capacity.",
    regionId: "shanghai",
    introSummary:
      "Mid-2010s industrial policy is important because it reveals a shift from growth by scale alone to growth by technological upgrading. This was not simply an economic adjustment; it also raised geopolitical attention to China's industrial ambitions.",
    taskBriefs: [
      "Invest in research and equipment rather than low-end expansion alone.",
      "Use coastal centers to anchor technological upgrading.",
      "Expect external pressure to rise as capacity deepens.",
    ],
    effects: { resources: { silver: -30, weaponTech: 3, steel: 8, arms: 6, morale: 2 }, threats: { shanghai: -2, ningbo: -1 } },
  }),
  historicalEvent({
    id: "trade_war_2018",
    year: 2018,
    month: 7,
    title: "U.S.-China Trade War Begins",
    body: "Tariffs, strategic distrust, and supply-chain stress expose the political limits of interdependence.",
    regionId: "shanghai",
    introSummary:
      "The trade war is historically significant because it challenged the assumption that deep economic integration would stabilize great-power relations. It turned tariffs, technology, and supply chains into overt strategic instruments.",
    taskBriefs: [
      "Protect the coast from sustained commercial pressure.",
      "Rebalance toward resilience rather than dependence alone.",
      "Hold morale steady as external pressure rises sharply.",
    ],
    effects: {
      resources: { silver: -65, diplomacy: 16, morale: -5, steel: -6 },
      threats: { shanghai: 12, ningbo: 10, guangzhou: 8, xiamen: 6, nanjing: 4 },
    },
  }),
  historicalEvent({
    id: "pandemic_2020",
    year: 2020,
    month: 1,
    title: "COVID-19 Pandemic and Lockdown Shock",
    body: "A public-health emergency disrupts mobility, trade, and governance while testing the state's capacity for large-scale coordination.",
    regionId: "national",
    introSummary:
      "The 2020 pandemic is a defining endpoint for this campaign because it compressed many reform-era themes into one crisis: urban vulnerability, centralized coordination, supply-chain disruption, and the global visibility of China's governance model.",
    taskBriefs: [
      "Stabilize national capacity under simultaneous health and economic pressure.",
      "Protect coastal regions from compounding disruption.",
      "Finish the campaign with reserves, technology, and confidence still intact.",
    ],
    effects: { resources: { silver: -85, population: -10, morale: -8, diplomacy: 10, arms: -8 }, allThreat: 10 },
  }),
];

export const HISTORICAL_EVENTS = ALL_HISTORICAL_EVENTS.filter((event) => event.year >= CAMPAIGN_START_YEAR && event.year <= CAMPAIGN_END_YEAR);
export const TIMELINE_EVENTS = ALL_HISTORICAL_EVENTS.filter((event) => event.year >= TIMELINE_START_YEAR && event.year <= CAMPAIGN_END_YEAR);

function historicalEvent(event) {
  if (!hasMeaningfulHistoricalEffects(event.effects)) {
    throw new Error(`Historical event "${event.id}" is missing gameplay effects.`);
  }

  return {
    ...event,
    dialogue: event.dialogue || buildHistoricalDialogue(event),
    apply: (state) => {
      applyHistoricalEffects(state, event.effects || {});
    },
  };
}

function hasMeaningfulHistoricalEffects(effects) {
  if (!effects || typeof effects !== "object") return false;

  const hasNonZeroEntries = (value) =>
    Boolean(
      value &&
        typeof value === "object" &&
        Object.values(value).some((item) => typeof item === "number" && item !== 0),
    );

  return [
    hasNonZeroEntries(effects.resources),
    hasNonZeroEntries(effects.threats),
    hasNonZeroEntries(effects.garrisons),
    typeof effects.allThreat === "number" && effects.allThreat !== 0,
    typeof effects.coastalThreat === "number" && effects.coastalThreat !== 0,
  ].some(Boolean);
}

function applyHistoricalEffects(state, effects) {
  if (effects.resources) {
    Object.entries(effects.resources).forEach(([key, delta]) => {
      if (key === "morale" || key === "diplomacy") {
        state.resources[key] = clamp(state.resources[key] + delta, 0, 100);
        return;
      }
      if (key === "silver") {
        state.resources.silver = Math.max(-180, state.resources.silver + delta);
        return;
      }
      state.resources[key] = Math.max(0, state.resources[key] + delta);
    });
  }

  if (effects.allThreat) {
    applyThreatDelta(state, state.regions.map((region) => region.id), effects.allThreat);
  }

  if (effects.coastalThreat) {
    applyThreatDelta(state, ["guangzhou", "humen", "xiamen", "ningbo", "shanghai", "nanjing"], effects.coastalThreat);
  }

  if (effects.threats) {
    Object.entries(effects.threats).forEach(([regionId, delta]) => {
      applyThreatDelta(state, [regionId], delta);
    });
  }

  if (effects.garrisons) {
    Object.entries(effects.garrisons).forEach(([regionId, delta]) => {
      const region = getRegion(state, regionId);
      if (region && !region.lost && !region.resourceHub) {
        region.garrison = Math.max(0, region.garrison + delta);
      }
    });
  }
}

function applyThreatDelta(state, regionIds, delta) {
  regionIds.forEach((regionId) => {
    const region = getRegion(state, regionId);
    if (!region || region.lost || region.resourceHub) return;
    region.threat = clamp(region.threat + delta, 0, 120);
  });
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function nextSeed(seed) {
  return (1664525 * seed + 1013904223) >>> 0;
}

function nextRandom(seed) {
  const value = nextSeed(seed);
  return { value, random: value / 4294967296 };
}

function withRandom(state) {
  const roll = nextRandom(state.rngSeed);
  state.rngSeed = roll.value;
  return roll.random;
}

function cloneState(state) {
  return {
    ...state,
    resources: { ...state.resources },
    cooldowns: { ...state.cooldowns },
    regions: state.regions.map((region) => ({
      ...region,
      adjacent: [...region.adjacent],
      facilities: region.facilities.map((facility) => ({ ...facility })),
    })),
    logs: [...state.logs],
    lastEvent: state.lastEvent ? { ...state.lastEvent } : null,
    activeRandomEvent: state.activeRandomEvent ? { ...state.activeRandomEvent } : null,
    triggeredHistoricalEvents: { ...state.triggeredHistoricalEvents },
    pendingBattles: state.pendingBattles.map((battle) => ({ ...battle })),
    recentHistoricalEvents: (state.recentHistoricalEvents || []).map((event) => ({ ...event })),
  };
}

function addLog(state, text) {
  state.logs.push(`${state.year}/${state.month}: ${text}`);
  if (state.logs.length > 80) {
    state.logs.shift();
  }
}

function getRegion(state, regionId) {
  return state.regions.find((region) => region.id === regionId);
}

function totalFacilityLevel(region, type) {
  return region.facilities.reduce(
    (sum, item) => (item.type === type && !item.damaged ? sum + item.level : sum),
    0,
  );
}

function totalFacilityPower(region, type) {
  // Lv1=1.0, Lv2=2.5, Lv3=4.0 (each upgrade adds +150% base output)
  return region.facilities.reduce((sum, item) => {
    if (item.type !== type || item.damaged) return sum;
    return sum + (1 + (item.level - 1) * 1.5);
  }, 0);
}

function campaignProgress(state) {
  const total = Math.max(1, state.config.totalMonths);
  return clamp((state.currentTurn - 1) / total, 0, 1);
}

function keyPortStats(state) {
  const keyPorts = state.regions.filter((region) => region.keyPort);
  const lost = keyPorts.filter((region) => region.lost).length;
  return { total: keyPorts.length, lost, held: keyPorts.length - lost };
}

function pickControlledRegion(state, random) {
  const available = state.regions.filter((region) => !region.lost);
  if (available.length === 0) return null;
  const index = Math.floor(random * available.length);
  return available[index];
}

function canAfford(state, cost) {
  if (state.actionPoints < (cost.ap || 0)) return false;
  if (state.marchPoints < (cost.march || 0)) return false;
  if (state.resources.silver < (cost.silver || 0)) return false;
  if (state.resources.grain < (cost.grain || 0)) return false;
  if (state.resources.arms < (cost.arms || 0)) return false;
  if (state.resources.steel < (cost.steel || 0)) return false;
  return true;
}

function payCost(state, cost) {
  state.actionPoints -= cost.ap || 0;
  state.marchPoints -= cost.march || 0;
  state.resources.silver -= cost.silver || 0;
  state.resources.grain -= cost.grain || 0;
  state.resources.arms -= cost.arms || 0;
  state.resources.steel -= cost.steel || 0;
}

function getCooldownKey(action) {
  if (action.type === "buildFacility" || action.type === "upgradeFacility" || action.type === "repairFacility") {
    return `${action.type}:${action.regionId || ""}:${action.facilityType || ""}`;
  }

  if (action.type === "upgradeRegion") {
    return `${action.type}:${action.regionId || ""}`;
  }

  return action.type;
}

export function getActionCooldown(state, action) {
  const key = getCooldownKey(action);
  return state.cooldowns[key] || 0;
}

function setActionCooldown(state, action) {
  const cooldown = ACTION_COOLDOWNS[action.type] || 0;
  const key = getCooldownKey(action);
  state.cooldowns[key] = cooldown;
}

function reduceCooldownsByDay(state) {
  Object.keys(state.cooldowns).forEach((key) => {
    const next = state.cooldowns[key] - 1;
    if (next <= 0) {
      delete state.cooldowns[key];
    } else {
      state.cooldowns[key] = next;
    }
  });
}

function evaluateState(state) {
  if (state.status !== "running") return state;

  state.regions.forEach((region) => {
    if (region.lost || region.resourceHub) return;
    if (region.threat >= 100) {
      region.lost = true;
      region.garrison = 0;
      region.fort = 0;
      region.facilities = [];
      addLog(state, `${region.name} is lost after threat reaches 100.`);
    }
  });

  const ports = keyPortStats(state);

  if (state.resources.morale <= 0) {
    state.status = "lost";
    state.resultReason = "Public support is exhausted; regional cohesion collapses.";
    return state;
  }

  if (state.resources.population <= 0) {
    state.status = "lost";
    state.resultReason = "Population is exhausted; sustainable mobilization is no longer possible.";
    return state;
  }

  if (state.resources.silver < -220) {
    state.status = "lost";
    state.resultReason = "Fiscal collapse makes coastal defense and state reform impossible to sustain.";
    return state;
  }

  if (ports.lost >= 3) {
    state.status = "lost";
    state.resultReason = "Key coastal regions fall in succession; the defensive system collapses.";
    return state;
  }

  if (state.currentTurn > state.config.totalMonths) {
    if (ports.held >= 3 && state.resources.morale >= 35) {
      state.status = "won";
      state.resultReason = "You reach the end of the campaign and preserve the main coastal and political line.";
    } else {
      state.status = "lost";
      state.resultReason = "You survive to the final year, but stability and morale fall below strategic requirements.";
    }
  }

  return state;
}

function applyRegionPressure(state) {
  const weaponDefense = Math.floor(state.resources.weaponTech / 2);
  const progress = campaignProgress(state);
  const eraPressure = Math.floor(progress * 4);
  const diplomacyPressure = Math.floor(state.resources.diplomacy / 40); // 0~2

  state.regions = state.regions.map((region) => {
    const next = {
      ...region,
      facilities: region.facilities.map((facility) => ({ ...facility })),
      adjacent: [...region.adjacent],
    };

    if (next.lost || next.resourceHub) return next;

    const battery = totalFacilityLevel(next, "battery");
    const pressureGain =
      3 +
      (next.keyPort ? 1 : 0) +
      eraPressure +
      diplomacyPressure +
      (progress >= 0.55 ? 1 : 0);
    next.threat = clamp(next.threat + pressureGain, 0, 120);

    const defenseValue =
      next.garrison * 2 +
      next.level * 5 +
      battery * 4 +
      next.fort * 3 +
      weaponDefense +
      Math.floor(state.resources.morale / 15);
    next.threat = clamp(next.threat - Math.floor(defenseValue / 5), 0, 120);

    if (next.threat >= 100) {
      next.lost = true;
      next.garrison = 0;
      next.fort = 0;
      next.facilities = [];
      addLog(state, `${next.name} is lost.`);
      return next;
    }

    if (next.threat >= 72) {
      const attrition = clamp(Math.floor((next.threat - defenseValue / 2) / 28), 0, 2);
      next.garrison = Math.max(0, next.garrison - attrition);
    }

    return next;
  });
}

function applyDailyEconomy(state) {
  let silverIncome = NATIONAL_FIXED_SILVER_INCOME;
  let grainIncome = 5;
  let armsIncome = 1;
  let steelIncome = 1;
  let weaponIncome = 0;

  state.regions.forEach((region) => {
    if (region.lost) return;
    if (region.resourceHub) {
      state.resources.grain += (region.resourceYield?.grain || 0) + Math.floor(totalFacilityPower(region, "granary") * 4);
      state.resources.steel += (region.resourceYield?.steel || 0) + Math.floor(totalFacilityPower(region, "ironmine") * 4);
      return;
    }

    silverIncome +=
      region.tax +
      region.level * 2 +
      Math.floor(totalFacilityPower(region, "dock") * 2) +
      Math.floor(totalFacilityPower(region, "chamber") * 15);
    grainIncome += 2 + Math.floor(totalFacilityPower(region, "granary") * 3);
    armsIncome +=
      Math.floor(totalFacilityPower(region, "battery")) +
      Math.floor(totalFacilityPower(region, "dock")) +
      Math.floor(totalFacilityPower(region, "armory") * 2);
    steelIncome += Math.floor(totalFacilityPower(region, "ironmine"));
    weaponIncome += Math.floor(totalFacilityPower(region, "academy"));
  });

  const totalGarrison = state.regions.reduce((sum, region) => sum + region.garrison, 0);
  const grainUse = Math.floor(totalGarrison * 0.6);

  state.resources.silver += silverIncome;
  state.resources.grain += grainIncome - grainUse;
  state.resources.steel += steelIncome;
  const maxArmsGainBySteel = state.resources.steel * 2;
  const actualArmsGain = Math.min(armsIncome, maxArmsGainBySteel);
  const steelUsedForArms = Math.ceil(actualArmsGain / 2);
  state.resources.arms += actualArmsGain;
  state.resources.steel -= steelUsedForArms;
  state.resources.weaponTech += Math.floor(weaponIncome / 4);

  if (state.resources.grain < 0) {
    state.resources.morale = clamp(state.resources.morale + state.resources.grain, 0, 100);
    addLog(state, "Grain shortage lowers morale." );
    state.resources.grain = 0;
  }
}

function applyMonthlySettlement(state) {
  const totalGarrison = state.regions.reduce((sum, region) => sum + region.garrison, 0);
  const upkeep = 30 + totalGarrison * 2;
  const ports = keyPortStats(state);
  const progress = campaignProgress(state);
  const diplomacyGrowth = progress < 0.35 ? 1 : 2;

  state.resources.silver -= upkeep;
  state.resources.population = clamp(state.resources.population + 1, 0, 9999);
  state.resources.morale = clamp(state.resources.morale + ports.held * 2 - ports.lost * 4, 0, 100);
  state.resources.diplomacy = clamp(state.resources.diplomacy + diplomacyGrowth + (ports.lost >= 2 ? 1 : 0), 0, 100);
  addLog(state, `Annual settlement complete. Administrative upkeep: ${upkeep}.`);
}

function randomEventIds() {
  return new Set(EVENT_POOL.map((event) => event.id));
}

function threatDrivenRandomChance(state) {
  const activeRegions = state.regions.filter((region) => !region.lost && !region.resourceHub);
  if (activeRegions.length === 0) return state.config.randomEventChance;
  const threatAvg = activeRegions.reduce((sum, region) => sum + region.threat, 0) / activeRegions.length;
  const progress = campaignProgress(state);
  const baseChance = state.config.randomEventChance * (0.55 + progress * 0.6);
  const extraChance = threatAvg / 320 + Math.max(0, threatAvg - 60) / 260;
  return clamp(baseChance + extraChance, 0.08, 0.78);
}

function maybeTriggerRandomEvent(state) {
  state.lastEvent = null;
  state.eventRegionId = "";

  const chanceRoll = withRandom(state);
  const dynamicChance = threatDrivenRandomChance(state);
  if (chanceRoll > dynamicChance) {
    return;
  }

  const pick = Math.floor(withRandom(state) * EVENT_POOL.length);
  const event = EVENT_POOL[pick];
  const eventRandom = withRandom(state);

  event.apply(state, eventRandom);
  state.lastEvent = {
    id: event.id,
    title: event.title,
    body: event.body,
    regionId: state.eventRegionId || "",
  };
  if (state.lastEvent.regionId && randomEventIds().has(state.lastEvent.id)) {
    state.activeRandomEvent = {
      id: state.lastEvent.id,
      regionId: state.lastEvent.regionId,
      unresolved: true,
    };
  } else {
    state.activeRandomEvent = null;
  }

  if (state.lastEvent.regionId) {
    const region = getRegion(state, state.lastEvent.regionId);
    addLog(state, `Random event "${event.title}" affects ${region ? region.name : "Coastal Region"}.`);
  } else {
    addLog(state, `Random event "${event.title}" occurs.`);
  }
}

function resolveRandomEventIfPossible(state, regionId) {
  if (!state.activeRandomEvent || !state.activeRandomEvent.unresolved) return;
  if (state.activeRandomEvent.regionId !== regionId) return;
  const region = getRegion(state, regionId);
  if (!region || region.lost) return;

  region.threat = clamp(region.threat - 18, 0, 120);
  state.activeRandomEvent = null;
  addLog(state, `${region.name} responds successfully; the disruption is contained and pressure drops sharply.`);
}

function maybeTriggerSkirmish(state) {
  const activeRegions = state.regions.filter((region) => !region.lost && !region.resourceHub);
  if (activeRegions.length === 0) return;
  const threatAvg = activeRegions.reduce((sum, region) => sum + region.threat, 0) / activeRegions.length;
  const progress = campaignProgress(state);
  const earlyGuard = state.currentTurn <= 24 ? -0.05 : 0;
  const skirmishChance = clamp(0.08 + progress * 0.08 + threatAvg / 380 + earlyGuard, 0.03, 0.36);
  if (withRandom(state) > skirmishChance) return;
  const candidates = activeRegions;
  if (candidates.length === 0) return;

  const region = candidates[Math.floor(withRandom(state) * candidates.length)];
  const garrisonLoss = clamp(1 + Math.floor(withRandom(state) * 2), 1, 2);
  region.garrison = Math.max(0, region.garrison - garrisonLoss);
  region.threat = clamp(region.threat + 6, 0, 120);

  let damagedFacilityName = "";
  const healthyFacilities = region.facilities.filter((facility) => !facility.damaged);
  if (healthyFacilities.length > 0 && withRandom(state) < 0.7) {
    const target = healthyFacilities[Math.floor(withRandom(state) * healthyFacilities.length)];
    target.damaged = true;
    damagedFacilityName = FACILITY_META[target.type]?.name || "";
  }

  state.lastEvent = {
    id: `skirmish_${region.id}_${state.currentTurn}`,
    title: "Local Disruption",
    body: damagedFacilityName
      ? `${region.name} suffers a local disruption, loses ${garrisonLoss} response capacity, and ${damagedFacilityName} is damaged.`
      : `${region.name} suffers a local disruption and loses ${garrisonLoss} response capacity.`,
    regionId: region.id,
  };
  addLog(state, state.lastEvent.body);
}

function battlePlayerStrength(state, region) {
  const battery = totalFacilityPower(region, "battery");
  const armory = totalFacilityPower(region, "armory");
  const academy = totalFacilityPower(region, "academy");
  return (
    region.garrison * 6 +
    region.level * 8 +
    Math.floor(battery * 5) +
    Math.floor(armory * 4) +
    Math.floor(academy * 2) +
    state.resources.weaponTech * 3 +
    Math.floor(state.resources.morale / 2) +
    Math.floor(state.resources.arms / 5) +
    Math.floor(state.resources.steel / 30)
  );
}

function resolvePendingBattles(state) {
  if (state.pendingBattles.length === 0) return;

  const remaining = [];
  state.pendingBattles.forEach((battle) => {
    const nextBattle = { ...battle, turnsRemaining: battle.turnsRemaining - 1 };
    if (nextBattle.turnsRemaining > 0) {
      remaining.push(nextBattle);
      return;
    }

    const region = getRegion(state, battle.regionId);
    if (!region || region.lost || region.resourceHub) {
      addLog(state, `Scheduled crisis "${battle.title}" is canceled because the regional status changed.`);
      return;
    }

    const playerStrength = battlePlayerStrength(state, region);
    const enemyStrength =
      battle.enemyStrength + Math.floor(state.resources.diplomacy / 4) + Math.floor(withRandom(state) * 14);

    if (playerStrength >= enemyStrength) {
      region.threat = clamp(region.threat - 10, 0, 120);
      state.resources.morale = clamp(state.resources.morale + 2, 0, 100);
      state.lastEvent = {
        id: `battle_win_${battle.id}`,
        title: `Crisis Managed: ${battle.title}`,
        body: `${region.name} absorbs the crisis successfully (our capacity ${playerStrength} vs pressure ${enemyStrength}).`,
        regionId: region.id,
      };
      addLog(state, `${region.name} contains the crisis; regional pressure stabilizes.`);
      return;
    }

    region.garrison = 0;
    region.threat = 100;
    region.lost = true;
    region.fort = 0;
    region.facilities = [];
    state.resources.morale = clamp(state.resources.morale - 4, 0, 100);
    state.lastEvent = {
      id: `battle_lose_${battle.id}`,
      title: `Regional Breakdown: ${battle.title}`,
      body: `${region.name} fails to contain the crisis and drops out of effective control (our capacity ${playerStrength} vs pressure ${enemyStrength}).`,
      regionId: region.id,
    };
    addLog(state, `${region.name} loses effective control after the crisis escalates.`);
  });

  state.pendingBattles = remaining;
}

function maybeTriggerEarlyConflict(state) {
  if (state.currentTurn > state.config.earlyConflictMaxTurn) return;
  if (state.pendingBattles.length >= 3) return;

  if (withRandom(state) > state.config.earlyConflictChance) return;

  const candidates = state.regions.filter((region) => !region.lost && !region.resourceHub && region.id !== "jingshi");
  if (candidates.length === 0) return;

  const region = candidates[Math.floor(withRandom(state) * candidates.length)];
  const delaySpan = state.config.battleDelayMax - state.config.battleDelayMin + 1;
  const delay = state.config.battleDelayMin + Math.floor(withRandom(state) * delaySpan);
  const enemyStrength = 44 + Math.floor(campaignProgress(state) * 28) + Math.floor(withRandom(state) * 20);

  const battle = {
    id: `${state.year}${String(state.month).padStart(2, "0")}_${region.id}_${state.pendingBattles.length}`,
    regionId: region.id,
    turnsRemaining: delay,
    enemyStrength,
    title: `${region.name} Regional Crisis`,
  };
  state.pendingBattles.push(battle);
  state.lastEvent = {
    id: `conflict_${battle.id}`,
    title: "Regional Pressure Escalates",
    body: `${region.name} shows signs of mounting pressure; a major crisis is expected in ${delay} year(s).`,
    regionId: region.id,
  };
  addLog(state, `${region.name} faces an early crisis; major pressure is expected in ${delay} year(s).`);
}

function maybeTriggerHistoricalEventsForYear(state) {
  state.recentHistoricalEvents = [];
  const events = HISTORICAL_EVENTS.filter(
    (item) => item.year === state.year && !state.triggeredHistoricalEvents[item.id],
  ).sort((a, b) => a.month - b.month);

  if (events.length === 0) return [];

  const originalMonth = state.month;
  events.forEach((event) => {
    state.month = event.month;
    state.eventRegionId = "";
    event.apply(state);
    const regionId = event.regionId || state.eventRegionId || "";
    state.lastEvent = {
      id: event.id,
      title: event.title,
      body: event.body,
      introSummary: event.introSummary || event.body,
      dialogue: event.dialogue || [],
      taskBriefs: event.taskBriefs || [],
      effects: event.effects || {},
      year: event.year,
      month: event.month,
      regionId,
    };
    state.recentHistoricalEvents.push({
      id: event.id,
      title: event.title,
      body: event.body,
      introSummary: event.introSummary || event.body,
      dialogue: event.dialogue || [],
      taskBriefs: event.taskBriefs || [],
      effects: event.effects || {},
      year: event.year,
      month: event.month,
      regionId,
    });
    state.triggeredHistoricalEvents[event.id] = true;
    state.activeRandomEvent = null;
    addLog(state, `Historical event "${event.title}" triggered.`);
  });
  state.month = originalMonth;
  return state.recentHistoricalEvents;
}

function validateRegionAction(next, action) {
  const region = getRegion(next, action.regionId);
  if (!region) {
    return { error: "Please select a valid region.", region: null };
  }
  if (region.lost) {
    return { error: "This region is lost and cannot act.", region: null };
  }
  if (
    region.resourceHub &&
    action.type !== "buildFacility" &&
    action.type !== "upgradeFacility" &&
    action.type !== "repairFacility"
  ) {
    return { error: "The National Reserve Bureau is for resource management only and cannot perform this action.", region: null };
  }
  return { error: "", region };
}

function applyBuildFacility(next, action) {
  const check = validateRegionAction(next, action);
  if (check.error) return { state: next, error: check.error, effect: null };
  const region = check.region;
  const facilityType = action.facilityType;

  if (!FACILITY_META[facilityType]) {
    return { state: next, error: "Invalid facility type.", effect: null };
  }

  if (facilityType === "chamber" && !CHAMBER_ALLOWED_REGION_IDS.has(region.id)) {
    return { state: next, error: "Only Shanghai, Xiamen, Fuzhou, Guangzhou, and Ningbo can build Merchant Guilds.", effect: null };
  }

  if (region.resourceHub) {
    if (!RESOURCE_FACILITY_TYPES.includes(facilityType)) {
      return { state: next, error: "The National Reserve Bureau can only build resource facilities (Granary / Iron Foundry).", effect: null };
    }
    if (region.facilities.length >= 20) {
      return { state: next, error: "The National Reserve Bureau is full (max 20 facilities).", effect: null };
    }
  } else {
    const existing = region.facilities.find((item) => item.type === facilityType);
    if (existing) {
      return { state: next, error: "This facility already exists; use Upgrade Facility instead.", effect: null };
    }
    if (region.facilities.length >= 4) {
      return { state: next, error: "This region is full (max 4 facilities).", effect: null };
    }
  }

  const cost = FACILITY_META[facilityType].baseCost;
  if (!canAfford(next, cost)) {
    return { state: next, error: "Insufficient resources or AP to build this facility.", effect: null };
  }

  payCost(next, cost);
  region.facilities.push({ type: facilityType, level: 1, damaged: false });
  region.threat = clamp(region.threat - 5, 0, 120);
  resolveRandomEventIfPossible(next, region.id);
  setActionCooldown(next, action);
  addLog(next, `${region.name} builds facility "${FACILITY_META[facilityType].name}".`);

  return {
    state: evaluateState(next),
    error: "",
    effect: { kind: "buildFacility", regionId: region.id, facilityType },
  };
}

function applyUpgradeFacility(next, action) {
  const check = validateRegionAction(next, action);
  if (check.error) return { state: next, error: check.error, effect: null };
  const region = check.region;
  const facilityType = action.facilityType;

  if (!FACILITY_META[facilityType]) {
    return { state: next, error: "Invalid facility type.", effect: null };
  }

  if (facilityType === "chamber" && !CHAMBER_ALLOWED_REGION_IDS.has(region.id)) {
    return { state: next, error: "Only Shanghai, Xiamen, Fuzhou, Guangzhou, and Ningbo can upgrade Merchant Guilds.", effect: null };
  }

  if (region.resourceHub && !RESOURCE_FACILITY_TYPES.includes(facilityType)) {
    return { state: next, error: "The National Reserve Bureau can only upgrade resource facilities (Granary / Iron Foundry).", effect: null };
  }

  const sameTypeFacilities = region.facilities.filter((item) => item.type === facilityType);
  const facility = sameTypeFacilities.sort((a, b) => a.level - b.level)[0];
  if (!facility) {
    return { state: next, error: "This region has not built that facility yet.", effect: null };
  }

  if (facility.level >= 3) {
    return { state: next, error: "This facility is already at max level.", effect: null };
  }

  const cost = {
    ap: 2,
    silver: Math.ceil(FACILITY_META[facilityType].levelCost.silver * facility.level * 2.5),
    grain: Math.ceil((FACILITY_META[facilityType].levelCost.grain || 0) * facility.level * 2.5),
    arms: Math.ceil((FACILITY_META[facilityType].levelCost.arms || 0) * facility.level * 2.5),
    steel: Math.ceil((FACILITY_META[facilityType].levelCost.steel || 0) * facility.level * 2.5),
  };

  if (!canAfford(next, cost)) {
    return { state: next, error: "Insufficient resources or AP to upgrade this facility.", effect: null };
  }

  payCost(next, cost);
  facility.level += 1;
  resolveRandomEventIfPossible(next, region.id);
  setActionCooldown(next, action);
  addLog(next, `${region.name} facility "${FACILITY_META[facilityType].name}" reaches level ${facility.level}.`);

  return {
    state: evaluateState(next),
    error: "",
    effect: { kind: "upgradeFacility", regionId: region.id, facilityType },
  };
}

function applyRepairFacility(next, action) {
  const check = validateRegionAction(next, action);
  if (check.error) return { state: next, error: check.error, effect: null };
  const region = check.region;
  const facilityType = action.facilityType;

  const facility = region.facilities.find((item) => item.type === facilityType && item.damaged);
  if (!facility) {
    return { state: next, error: "This facility is not damaged and does not need repair.", effect: null };
  }

  const cost = { ap: 1, silver: 10, steel: 4 };
  if (!canAfford(next, cost)) {
    return { state: next, error: "Insufficient resources or AP to repair this facility.", effect: null };
  }

  payCost(next, cost);
  facility.damaged = false;
  resolveRandomEventIfPossible(next, region.id);
  setActionCooldown(next, action);
  addLog(next, `${region.name} completes repair on "${FACILITY_META[facilityType].name}".`);

  return {
    state: evaluateState(next),
    error: "",
    effect: { kind: "repairFacility", regionId: region.id, facilityType },
  };
}

function applyUpgradeRegion(next, action) {
  const check = validateRegionAction(next, action);
  if (check.error) return { state: next, error: check.error, effect: null };
  const region = check.region;

  if (region.level >= 3) {
    return { state: next, error: "Region is already at max level.", effect: null };
  }

  const cost = {
    ap: 3,
    silver: 28 + region.level * 20,
    grain: 8 + region.level * 4,
    arms: 6 + region.level * 4,
  };

  if (!canAfford(next, cost)) {
    return { state: next, error: "Insufficient resources or AP to upgrade this region.", effect: null };
  }

  payCost(next, cost);
  region.level += 1;
  region.garrison += 1;
  region.threat = clamp(region.threat - 8, 0, 120);
  resolveRandomEventIfPossible(next, region.id);
  setActionCooldown(next, action);
  addLog(next, `${region.name} upgraded to level ${region.level}; overall defense improves.`);

  return {
    state: evaluateState(next),
    error: "",
    effect: { kind: "upgradeRegion", regionId: region.id },
  };
}

export function createInitialState(seed = 7, config = DEFAULT_CONFIG) {
  const mergedConfig = { ...DEFAULT_CONFIG, ...config };
  return {
    config: mergedConfig,
    year: mergedConfig.startYear,
    month: mergedConfig.startMonth,
    currentTurn: 1,
    actionPoints: mergedConfig.dailyActionPoints,
    marchPoints: mergedConfig.dailyMarchPoints,
    resources: {
      silver: 1000,
      grain: 130,
      population: 520,
      steel: 80,
      arms: 95,
      morale: 72,
      diplomacy: 20,
      weaponTech: 0,
    },
    regions: REGIONS.map((region) => ({
      ...region,
      level: 1,
      threat: region.resourceHub ? 0 : region.keyPort ? 24 : 16,
      fort: region.resourceHub ? 0 : region.keyPort ? 2 : 1,
      garrison: region.resourceHub ? 0 : region.keyPort ? 6 : 4,
      facilities: [],
      lost: false,
    })),
    logs: [
      `${mergedConfig.startYear}/${mergedConfig.startMonth}: Campaign begins. Coastal defense, fiscal strain, and selective reform shape the empire's future.`,
    ],
    cooldowns: {},
    status: "running",
    resultReason: "",
    rngSeed: seed,
    lastEvent: null,
    activeRandomEvent: null,
    eventRegionId: "",
    triggeredHistoricalEvents: {},
    pendingBattles: [],
    recentHistoricalEvents: [],
  };
}

export function getAvailableMoveTargets(state, fromRegionId) {
  const from = getRegion(state, fromRegionId);
  if (!from) return [];

  return from.adjacent
    .map((id) => getRegion(state, id))
    .filter((region) => region && !region.lost)
    .map((region) => region.id);
}

export function performAction(state, action) {
  const next = cloneState(state);
  next.lastEvent = null;

  if (next.status !== "running") {
    return { state: next, error: "The campaign has ended. Please restart.", effect: null };
  }

  const actionCooldown = getActionCooldown(next, action);
  if (ACTION_COOLDOWNS[action.type] && actionCooldown > 0) {
    return { state: next, error: `This action is on cooldown for ${actionCooldown} year(s).`, effect: null };
  }

  if (action.type === "buildFacility") return applyBuildFacility(next, action);
  if (action.type === "upgradeFacility") return applyUpgradeFacility(next, action);
  if (action.type === "repairFacility") return applyRepairFacility(next, action);
  if (action.type === "upgradeRegion") return applyUpgradeRegion(next, action);

  if (action.type === "negotiate") {
    const cost = { ap: 2 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient AP for negotiation.", effect: null };
    }

    payCost(next, cost);
    const silverDelta = Math.floor(withRandom(next) * 35) - 8;
    const diplomacyDrop = 2 + Math.floor(withRandom(next) * 4);
    next.resources.silver += silverDelta;
    next.resources.diplomacy = clamp(next.resources.diplomacy - diplomacyDrop, 0, 100);
    setActionCooldown(next, action);
    addLog(
      next,
      `Trade negotiation ends: Silver ${silverDelta >= 0 ? "+" : ""}${silverDelta}, Diplomatic Pressure -${diplomacyDrop}.`,
    );

    return { state: evaluateState(next), error: "", effect: { kind: "diplomacy" } };
  }

  if (action.type === "research") {
    const cost = { ap: 3, silver: 22 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient resources or AP for research reform.", effect: null };
    }
    payCost(next, cost);
    next.resources.weaponTech += 1;
    setActionCooldown(next, action);
    addLog(next, "Research reform complete; weapon modernization improves.");
    return { state: evaluateState(next), error: "", effect: { kind: "research" } };
  }

  if (action.type === "logistics") {
    const cost = { ap: 2, silver: 10 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient resources or AP to organize logistics.", effect: null };
    }
    payCost(next, cost);
    next.marchPoints = clamp(next.marchPoints + 2, 0, 6);
    setActionCooldown(next, action);
    addLog(next, "Logistics organized; this year's march points increase.");
    return { state: evaluateState(next), error: "", effect: { kind: "logistics" } };
  }

  const check = validateRegionAction(next, action);
  if (check.error) return { state: next, error: check.error, effect: null };
  const region = check.region;

  if (action.type === "recruit") {
    const armoryLevel = totalFacilityLevel(region, "armory");
    const cost = { ap: 2, silver: 15 + armoryLevel * 4, grain: 6 };
    if (!canAfford(next, cost) || next.resources.population < 2) {
      return { state: next, error: "Insufficient resources or AP to expand response teams.", effect: null };
    }
    payCost(next, cost);
    next.resources.population -= 2;
    region.garrison += 2;
    next.resources.morale = clamp(next.resources.morale - 3, 0, 100);
    resolveRandomEventIfPossible(next, region.id);
    setActionCooldown(next, action);
    addLog(next, `${region.name} expands local response teams; Capacity +2.`);
    return { state: evaluateState(next), error: "", effect: { kind: "recruit", regionId: region.id } };
  }

  if (action.type === "patrol") {
    const cost = { ap: 1, arms: 1, steel: 1 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient AP, Equipment, or Materials to inspect the port network.", effect: null };
    }
    payCost(next, cost);
    const reduction = 10 + Math.floor(next.resources.weaponTech / 3) + totalFacilityLevel(region, "battery");
    region.threat = clamp(region.threat - reduction, 0, 120);
    resolveRandomEventIfPossible(next, region.id);
    setActionCooldown(next, action);
    addLog(next, `${region.name} completes a port and compliance inspection; pressure decreases.`);
    return { state: evaluateState(next), error: "", effect: { kind: "patrol", regionId: region.id } };
  }

  if (action.type === "crackdown") {
    const cost = { ap: 2, silver: 12 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient AP or Silver for this security campaign.", effect: null };
    }
    payCost(next, cost);
    region.threat = clamp(region.threat - 6, 0, 120);
    next.resources.morale = clamp(next.resources.morale + 4, 0, 100);
    resolveRandomEventIfPossible(next, region.id);
    setActionCooldown(next, action);
    addLog(next, `${region.name} carries out a security campaign; public support rises but the treasury is strained.`);
    return { state: evaluateState(next), error: "", effect: { kind: "crackdown", regionId: region.id } };
  }

  if (action.type === "move") {
    const to = getRegion(next, action.targetRegionId);
    if (!to || region.adjacent.includes(to.id) === false || to.lost) {
      return { state: next, error: "Invalid transfer target; it must be adjacent and not lost.", effect: null };
    }

    const transfer = clamp(action.amount || 2, 1, 6);
    if (region.garrison <= transfer) {
      return { state: next, error: "Source region lacks enough garrison to transfer.", effect: null };
    }

    const cost = { ap: 1, march: 1 };
    if (!canAfford(next, cost)) {
      return { state: next, error: "Insufficient AP or Coordination to transfer personnel.", effect: null };
    }

    payCost(next, cost);
    region.garrison -= transfer;
    to.garrison += transfer;
    resolveRandomEventIfPossible(next, region.id);
    resolveRandomEventIfPossible(next, to.id);
    setActionCooldown(next, action);
    addLog(next, `Transferred ${transfer} response units from ${region.name} to ${to.name}.`);

    return {
      state: evaluateState(next),
      error: "",
      effect: { kind: "move", fromRegionId: region.id, toRegionId: to.id, amount: transfer },
    };
  }

  return { state: next, error: "Unknown action.", effect: null };
}

export function endDay(state) {
  const next = cloneState(state);

  if (next.status !== "running") return next;
  next.recentHistoricalEvents = [];

  if (next.marchPoints > 0) {
    next.marchPoints -= 1;
    addLog(next, "End the year, spending 1 March to advance to the next year.");
  } else {
    next.resources.morale = clamp(next.resources.morale - 2, 0, 100);
    addLog(next, "March points exhausted; forcing year advancement costs Public Support -2.");
  }

  reduceCooldownsByDay(next);
  applyDailyEconomy(next);
  applyMonthlySettlement(next);
  applyRegionPressure(next);
  maybeTriggerEarlyConflict(next);
  maybeTriggerSkirmish(next);
  resolvePendingBattles(next);

  const historicalTriggered = maybeTriggerHistoricalEventsForYear(next);
  if (historicalTriggered.length === 0 && !next.lastEvent) {
    maybeTriggerRandomEvent(next);
  }

  next.month = 1;
  next.year += 1;
  next.currentTurn += 1;

  next.actionPoints = next.config.dailyActionPoints;
  next.marchPoints = next.config.dailyMarchPoints;

  return evaluateState(next);
}
