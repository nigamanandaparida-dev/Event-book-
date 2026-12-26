import Event from "../models/Event.js";

export async function stats(req, res) {
  const mine = await Event.find({ organizer: req.user._id });
  const totalEvents = mine.length;
  const totalRegistrations = mine.reduce((sum, event) => sum + event.attendees.length, 0);
  const upcomingEvents = mine.filter(event => event.date > new Date()).length;
  res.json({ stats: { totalEvents, totalRegistrations, upcomingEvents, events: mine.sort((a,b) => a.date - b.date) } });
}
