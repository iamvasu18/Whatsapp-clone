// models/ProcessedMessage.js
import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    wa_id: { type: String, index: true },   // user phone
    name: String,                            // contact name (if present)
    number: String,                          // usually same as wa_id
    direction: { type: String, enum: ["in", "out"], default: "in" },
    text: String,
    timestamp: { type: Date, default: Date.now },
    status: { type: String, enum: ["sent", "delivered", "read"], default: "sent" },
    meta_msg_id: { type: String, index: true } // WhatsApp message id
  },
  { collection: "processed_messages" }
);

const ProcessedMessage = mongoose.model("ProcessedMessage", schema);

export default ProcessedMessage;
