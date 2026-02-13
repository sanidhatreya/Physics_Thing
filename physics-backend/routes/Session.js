import express from "express";
import Session from "../models/Session.js";

const router = express.Router();

// Start session
router.post("/start", async (req, res) => {
  const session = new Session({
    sessionId: req.body.sessionId,
    simulation: req.body.simulation,
    startTime: new Date()
  });
  await session.save();
  res.json({ sessionId: session._id });
});

// End session
router.post("/end", async (req, res) => {
  const session = await Session.findById(req.body.sessionId);
  session.endTime = new Date();
  session.duration =
    (session.endTime - session.startTime) / 1000;
  await session.save();
  res.json({ success: true });
});

export default router;
