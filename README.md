# WhatsApp Web–Like Application

This project simulates a **WhatsApp Web interface** using a MongoDB backend and a Node.js/React frontend. It processes webhook payloads similar to WhatsApp Business API messages and provides a chat UI.

---

## Features

### Webhook Payload Processor
- Reads JSON payloads from a local folder or endpoint.
- Inserts new messages into MongoDB (`whatsapp.processed_messages`).
- Updates message status (`sent`, `delivered`, `read`) based on payloads.

### WhatsApp Web–Like Frontend
- Displays all conversations grouped by user (`wa_id`).
- Shows message bubbles with date-time and status indicators.
- Displays basic user info (name and number).
- Clean, responsive design for **desktop and mobile**.

### Send Message Demo
- Input box to send messages.
- Messages appear in the conversation UI and are saved to MongoDB.
- Messages are simulated locally (not sent externally).

### Real-Time Updates (Optional Bonus)
- Uses WebSocket (`Socket.IO`) to reflect new messages and status changes in real time.

---

## Tech Stack
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas
- **Frontend:** React, Tailwind CSS
- **Realtime:** Socket.IO (optional)
- **Local Exposure:** Ngrok

---

## Setup Instructions

### 1. Clone Repository
```bash
git clone <repo-url>
cd whatsapp-web-clone

2. Install Dependencies

Backend

cd backend
npm install


Frontend

cd ../frontend
npm install

3. Configure Environment Variables

Create a .env file in the backend folder:

MONGO_URI=<your_mongodb_connection_string>
PORT=5000

4. Start Backend Server
cd backend
npm run dev

5. Start Frontend
cd ../frontend
npm start

6. Expose Backend via Ngrok (Optional)
ngrok http 5000


Copy the generated HTTPS URL and use it as your API base URL in the frontend.
