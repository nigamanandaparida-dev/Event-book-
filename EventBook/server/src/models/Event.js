import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: String, required: true, enum: ["Technology", "Business", "Music", "Education", "Sports", "Other"] },
  date: { type: Date, required: true },
  location: { type: String, required: true, trim: true, maxlength: 150 },
  capacity: { type: Number, required: true, min: 1, max: 100000 },
  imageUrl: { type: String, default: "" },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

eventSchema.index({ title: "text", description: "text", location: "text" });
export default mongoose.model("Event", eventSchema);
