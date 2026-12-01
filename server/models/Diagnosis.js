import mongoose from "mongoose";
const diagnosisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  device: { type: mongoose.Schema.Types.ObjectId, ref: "Device", required: true },
  description: { type: String, required: true, maxlength: 2000 },
  symptoms: [{ type: String }],
  imagePath: String,
  likelyIssue: String,
  confidence: Number,
  estimatedRepairCost: Number,
  estimatedCurrentValue: Number,
  replacementCost: Number,
  difficulty: { type: String, enum: ["Easy", "Moderate", "Hard"], default: "Moderate" },
  partsAvailable: { type: Boolean, default: true },
  deviceAge: Number,
  repairScore: Number,
  recommendation: { type: String, enum: ["Repair", "Sell", "Donate", "Recycle", "Replace"], default: "Repair" },
  nextAction: String
}, { timestamps: true });
export default mongoose.model("Diagnosis", diagnosisSchema);
