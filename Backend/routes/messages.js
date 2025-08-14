import express from "express";
import ProcessedMessage from "../models/ProcessedMessage.js"; // DB model

const router = express.Router();

// GET /messages → return all messages
router.get("/", async (req, res) => {
  try {
    // For now, let's use sample data — later replace with:
    // const messages = await ProcessedMessage.find();

    const sampleMessages = [
      {
        _id: "1",
        wa_id: "1234567890",
        name: "John Doe",
        number: "1234567890",
        direction: "in",
        text: "Hello! This is a test message.",
        timestamp: new Date(),
        status: "sent",
        meta_msg_id: "abc123"
      },
      {
        _id: "2",
        wa_id: "9876543210",
        name: "Jane Smith",
        number: "9876543210",
        direction: "out",
        text: "Hi Jane! How are you?",
        timestamp: new Date(),
        status: "delivered",
        meta_msg_id: "def456"
      }
    ];

    res.json(sampleMessages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
