import mongoose from "mongoose";
const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["Repair", "Recycle", "Donate", "Sell"], required: true },
  description: String,
  address: { type: String, required: true },
  city: { type: String, required: true, index: true },
  phone: String,
  website: String,
  verified: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model("Service", serviceSchema);
