import mongoose from "mongoose";
const deviceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ["Phone", "Laptop", "Tablet", "TV", "Appliance", "Other"], default: "Other" },
  brand: { type: String, default: "" },
  model: { type: String, default: "" },
  purchaseYear: { type: Number, min: 1990, max: 2035 },
  condition: { type: String, enum: ["Excellent", "Good", "Fair", "Poor"], default: "Fair" }
}, { timestamps: true });
export default mongoose.model("Device", deviceSchema);
