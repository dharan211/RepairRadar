const rules = [
  { terms: ["battery", "drain", "charging", "charge", "power"], issue: "Battery or charging system issue", cost: [35, 110], difficulty: "Moderate", advice: "Check the charger and cable first. If the device still loses charge quickly, have the battery and charging port tested." },
  { terms: ["screen", "display", "crack", "flicker", "black screen"], issue: "Display or screen assembly issue", cost: [70, 240], difficulty: "Hard", advice: "Avoid pressing on damaged glass. A technician can test the display connector and panel before replacing parts." },
  { terms: ["slow", "freezing", "hang", "lag", "overheat", "hot"], issue: "Performance, storage or thermal issue", cost: [0, 90], difficulty: "Easy", advice: "Back up important data, check storage and running apps, and ensure vents are clear. Persistent overheating needs inspection." },
  { terms: ["water", "liquid", "wet", "spill"], issue: "Possible liquid damage", cost: [50, 220], difficulty: "Hard", advice: "Power it off, disconnect it and do not charge it. Seek professional inspection promptly." },
  { terms: ["keyboard", "key", "trackpad", "button"], issue: "Input component issue", cost: [25, 130], difficulty: "Moderate", advice: "Check for debris and software settings. If keys or buttons remain unresponsive, request a component inspection." },
  { terms: ["sound", "speaker", "audio", "microphone", "mic"], issue: "Audio component or setting issue", cost: [20, 100], difficulty: "Moderate", advice: "Check volume, output selection and app permissions before arranging a speaker or microphone test." }
];

export function diagnose(description, symptoms = []) {
  const text = `${description} ${symptoms.join(" ")}`.toLowerCase();
  const matches = rules.map(r => ({ rule: r, score: r.terms.filter(t => text.includes(t)).length }))
    .filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  const best = matches[0]?.rule;
  if (!best) return {
    issue: "General hardware or software fault", confidence: 35, cost: [30, 150],
    difficulty: "Moderate", advice: "The symptoms do not point to one clear fault. Note when the issue occurs and arrange a diagnostic check before buying parts."
  };
  return { issue: best.issue, confidence: Math.min(92, 55 + matches[0].score * 12), cost: best.cost, difficulty: best.difficulty, advice: best.advice };
}

export function calculateRepairScore({ repairCost, currentValue, replacementCost, age, difficulty, partsAvailable }) {
  const value = Math.max(1, Number(currentValue) || 1);
  const costRatio = Math.min(1, Math.max(0, Number(repairCost) / value));
  const ageFactor = Math.max(0, Math.min(1, 1 - (Number(age || 0) / 10)));
  const difficultyFactor = difficulty === "Easy" ? 1 : difficulty === "Hard" ? 0.55 : 0.78;
  const partsFactor = partsAvailable ? 1 : 0.35;
  const replacementFactor = Number(replacementCost) > 0
    ? Math.max(0, Math.min(1, 1 - Number(repairCost) / Number(replacementCost))) : 0.5;
  const score = Math.round((0.35 * (1 - costRatio) + 0.20 * ageFactor + 0.15 * difficultyFactor + 0.15 * partsFactor + 0.15 * replacementFactor) * 100);
  let recommendation = "Repair";
  if (!partsAvailable && score < 45) recommendation = "Recycle";
  else if (score < 35) recommendation = "Replace";
  else if (score < 50) recommendation = "Sell";
  return { score, recommendation };
}
