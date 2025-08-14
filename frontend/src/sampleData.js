// src/sampleData.js
const conversations = [
  {
    id: "conv1",
    wa_id: "919999888877",
    name: "John Doe",
    number: "+91 99998 88877",
    messages: [
      {
        id: "wamid1",
        direction: "in",
        text: "Hey, how are you?",
        timestamp: "2025-08-14T10:00:00Z",
        status: "delivered"
      },
      {
        id: "wamid2",
        direction: "out",
        text: "I’m good! How about you?",
        timestamp: "2025-08-14T10:02:00Z",
        status: "sent"
      }
    ]
  },
  {
    id: "conv2",
    wa_id: "919111222233",
    name: "Jane Smith",
    number: "+91 91112 22233",
    messages: [
      {
        id: "wamid3",
        direction: "in",
        text: "Are you coming to the meeting?",
        timestamp: "2025-08-14T11:00:00Z",
        status: "read"
      },
      {
        id: "wamid4",
        direction: "out",
        text: "Yes, I’ll be there in 5 minutes.",
        timestamp: "2025-08-14T11:05:00Z",
        status: "sent"
      }
    ]
  }
];

export default conversations;
