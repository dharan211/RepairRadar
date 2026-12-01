import Device from "../models/Device.js";
export async function listDevices(req, res, next) {
  try { res.json(await Device.find({ user: req.user._id }).sort({ createdAt: -1 })); } catch (e) { next(e); }
}
export async function createDevice(req, res, next) {
  try {
    const device = await Device.create({ ...req.body, user: req.user._id });
    res.status(201).json(device);
  } catch (e) { next(e); }
}
export async function deleteDevice(req, res, next) {
  try {
    const result = await Device.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!result) return res.status(404).json({ message: "Device not found." });
    res.json({ message: "Device removed." });
  } catch (e) { next(e); }
}
