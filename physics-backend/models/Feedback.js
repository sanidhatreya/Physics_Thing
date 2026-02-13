import mongoose from "mongoose";

const FeedbackSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["bug", "feature"],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  simulation: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Feedback", FeedbackSchema);
