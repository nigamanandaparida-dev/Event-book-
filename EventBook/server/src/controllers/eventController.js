import Event from "../models/Event.js";

const fields = ["title", "description", "category", "date", "location", "capacity", "imageUrl"];
function validateEvent(body) {
  for (const field of ["title", "description", "category", "date", "location", "capacity"]) {
    if (body[field] === undefined || body[field] === "") return `${field} is required.`;
  }
  if (new Date(body.date) <= new Date() || Number.isNaN(new Date(body.date).getTime())) return "Event date must be in the future.";
  if (!Number.isInteger(Number(body.capacity)) || Number(body.capacity) < 1) return "Capacity must be a positive whole number.";
  if (body.title.trim().length < 3) return "Title must contain at least 3 characters.";
  return null;
}

export async function listEvents(req, res) {
  const { search = "", category = "", upcoming = "true" } = req.query;
  const filter = {};
  if (category && category !== "All") filter.category = category;
  if (upcoming === "true") filter.date = { $gte: new Date() };
  if (search.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [{ title: new RegExp(safe, "i") }, { description: new RegExp(safe, "i") }, { location: new RegExp(safe, "i") }];
  }
  const events = await Event.find(filter).populate("organizer", "name").sort({ date: 1 });
  res.json({ events });
}

export async function getEvent(req, res) {
  const event = await Event.findById(req.params.id).populate("organizer", "name").populate("attendees", "name email");
  if (!event) return res.status(404).json({ message: "Event not found." });
  res.json({ event });
}

export async function createEvent(req, res) {
  const error = validateEvent(req.body);
  if (error) return res.status(400).json({ message: error });
  const data = Object.fromEntries(fields.filter(f => req.body[f] !== undefined).map(f => [f, req.body[f]]));
  const event = await Event.create({ ...data, capacity: Number(data.capacity), organizer: req.user._id });
  res.status(201).json({ event });
}

export async function updateEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found." });
  if (String(event.organizer) !== String(req.user._id)) return res.status(403).json({ message: "You can only edit your own events." });
  const next = { ...event.toObject(), ...req.body };
  const error = validateEvent(next);
  if (error) return res.status(400).json({ message: error });
  if (Number(req.body.capacity ?? event.capacity) < event.attendees.length) return res.status(400).json({ message: "Capacity cannot be lower than current registrations." });
  for (const field of fields) if (req.body[field] !== undefined) event[field] = req.body[field];
  event.capacity = Number(event.capacity);
  await event.save();
  res.json({ event });
}

export async function deleteEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found." });
  if (String(event.organizer) !== String(req.user._id)) return res.status(403).json({ message: "You can only delete your own events." });
  await event.deleteOne();
  res.json({ message: "Event deleted successfully." });
}

export async function registerForEvent(req, res) {
  const event = await Event.findOneAndUpdate(
    { _id: req.params.id, date: { $gt: new Date() }, $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] }, attendees: { $ne: req.user._id } },
    { $addToSet: { attendees: req.user._id } },
    { new: true }
  );
  if (event) return res.json({ message: "Registration successful.", event });
  const existing = await Event.findById(req.params.id);
  if (!existing) return res.status(404).json({ message: "Event not found." });
  if (existing.attendees.some(id => String(id) === String(req.user._id))) return res.status(409).json({ message: "You are already registered for this event." });
  if (existing.date <= new Date()) return res.status(400).json({ message: "Registration is closed because this event has started." });
  return res.status(400).json({ message: "Sorry, this event is full." });
}

export async function cancelRegistration(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found." });
  event.attendees = event.attendees.filter(id => String(id) !== String(req.user._id));
  await event.save();
  res.json({ message: "Registration cancelled." });
}

export async function myRegistrations(req, res) {
  const events = await Event.find({ attendees: req.user._id }).populate("organizer", "name").sort({ date: 1 });
  res.json({ events });
}

export async function attendees(req, res) {
  const event = await Event.findById(req.params.id).populate("attendees", "name email");
  if (!event) return res.status(404).json({ message: "Event not found." });
  if (String(event.organizer) !== String(req.user._id)) return res.status(403).json({ message: "You can only view attendees for your own events." });
  res.json({ attendees: event.attendees });
}
