import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema({
  sessionId: String,
  simulation: String,
  startTime: Date,
  endTime: Date,
  duration: Number // seconds
});

export default mongoose.model("Session", SessionSchema);
