import { conversations } from "../sampleData";

function ChatList({ setActiveChat }) {
  return (
    <div>
      {conversations.map(chat => (
        <div
          key={chat.id}
          onClick={() => setActiveChat(chat)}
          style={{ cursor: "pointer", padding: "10px" }}
        >
          <strong>{chat.name}</strong>
          <p>{chat.messages[chat.messages.length - 1]?.text}</p>
        </div>
      ))}
    </div>
  );
}

export default ChatList;
