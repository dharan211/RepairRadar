import Diagnosis from "../models/Diagnosis.js";
import Device from "../models/Device.js";
import { diagnose, calculateRepairScore } from "../services/diagnosisEngine.js";

export async function createDiagnosis(req, res, next) {
  try {
    const { deviceId, description, currentValue = 300, replacementCost = 600, age = 2, partsAvailable = true } = req.body;
    const rawSymptoms = req.body.symptoms || [];
    const symptoms = Array.isArray(rawSymptoms) ? rawSymptoms : String(rawSymptoms).split(",").filter(Boolean);
    const device = await Device.findOne({ _id: deviceId, user: req.user._id });
    if (!device) return res.status(404).json({ message: "Choose one of your saved devices." });
    if (!description?.trim()) return res.status(400).json({ message: "Describe what is going wrong." });
    const result = diagnose(description, symptoms);
    const estimatedRepairCost = Math.round((result.cost[0] + result.cost[1]) / 2);
    const score = calculateRepairScore({ repairCost: estimatedRepairCost, currentValue, replacementCost, age, difficulty: result.difficulty, partsAvailable: partsAvailable === true || partsAvailable === "true" });
    const diagnosis = await Diagnosis.create({
      user: req.user._id, device: device._id, description, symptoms,
      imagePath: req.file ? `/uploads/${req.file.filename}` : undefined,
      likelyIssue: result.issue, confidence: result.confidence, estimatedRepairCost,
      estimatedCurrentValue: Number(currentValue), replacementCost: Number(replacementCost),
      difficulty: result.difficulty, partsAvailable: partsAvailable === true || partsAvailable === "true",
      deviceAge: Number(age), repairScore: score.score, recommendation: score.recommendation, nextAction: result.advice
    });
    res.status(201).json({ ...diagnosis.toObject(), advice: result.advice, costRange: result.cost, device });
  } catch (e) { next(e); }
}
export async function listDiagnoses(req, res, next) {
  try {
    const items = await Diagnosis.find({ user: req.user._id }).populate("device").sort({ createdAt: -1 }).limit(100);
    res.json(items);
  } catch (e) { next(e); }
}
export async function getDiagnosis(req, res, next) {
  try {
    const item = await Diagnosis.findOne({ _id: req.params.id, user: req.user._id }).populate("device");
    if (!item) return res.status(404).json({ message: "Diagnosis not found." });
    res.json(item);
  } catch (e) { next(e); }
}
export async function updateAction(req, res, next) {
  try {
    const allowed = ["Repair", "Sell", "Donate", "Recycle", "Replace"];
    if (!allowed.includes(req.body.action)) return res.status(400).json({ message: "Invalid next action." });
    const item = await Diagnosis.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { recommendation: req.body.action }, { new: true });
    if (!item) return res.status(404).json({ message: "Diagnosis not found." });
    res.json(item);
  } catch (e) { next(e); }
}
