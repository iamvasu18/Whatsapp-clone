// src/components/Message.jsx
import React from "react";

export default function Message({ msg }) {
  const isOutgoing = msg.direction === "out";

  return (
    <div
      style={{
        textAlign: isOutgoing ? "right" : "left",
        margin: "5px 0"
      }}
    >
      <div
        style={{
          display: "inline-block",
          padding: "8px 12px",
          borderRadius: "10px",
          background: isOutgoing ? "#DCF8C6" : "#FFF",
          border: "1px solid #ccc"
        }}
      >
        {msg.text}
      </div>
      <div style={{ fontSize: "0.8em", color: "#888" }}>
        {new Date(msg.timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
}
