// server.js
import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import ProcessedMessage from "./models/ProcessedMessage.js"; // ✅ Import our model
import messagesRoute from "./routes/messages.js"; // ✅ Import messages route

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ✅ Webhook verification
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode && token) {
    if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
      console.log("✅ Webhook verified!");
      return res.status(200).send(challenge);
    } else {
      return res.sendStatus(403);
    }
  }
  res.sendStatus(400);
});

// ✅ Webhook receiver
app.post("/webhook", async (req, res) => {
  try {
    const body = req.body;

    if (body.object) {
      console.log("📥 Received webhook payload:", JSON.stringify(body, null, 2));

      if (body.entry && body.entry[0].changes) {
        for (const change of body.entry[0].changes) {
          const value = change.value;

          // 📩 Incoming messages
          if (value.messages) {
            const msg = value.messages[0];
            const contact = value.contacts ? value.contacts[0] : {};

            await ProcessedMessage.create({
              wa_id: contact.wa_id || msg.from,
              name: contact.profile?.name || "",
              number: msg.from,
              direction: "in",
              text: msg.text?.body || "",
              timestamp: new Date(Number(msg.timestamp) * 1000),
              status: "sent",
              meta_msg_id: msg.id
            });

            console.log("💾 Processed message stored in DB");
          }
          // 📌 Status updates
          else if (value.statuses) {
            const status = value.statuses[0];

            await ProcessedMessage.findOneAndUpdate(
              { meta_msg_id: status.id },
              { status: status.status },
              { new: true }
            );

            console.log(`✅ Status updated to ${status.status}`);
          }
        }
      }
      res.sendStatus(200);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error("❌ Error processing webhook:", error);
    res.sendStatus(500);
  }
});

// ✅ Messages API route
app.use("/messages", messagesRoute);

// 🚀 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
