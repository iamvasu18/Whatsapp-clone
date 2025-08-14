import React from 'react'

export default function ChatListItem({ conv }){
  const latest = conv.items[conv.items.length-1]
  const preview = latest?.text?.body || latest?.body || latest?.message || (latest?.type==='status' ? latest.status : '')
  const time = latest?.ts ? new Date(latest.ts).toLocaleTimeString() : ''
  return (
    <div className="chat-list-item">
      <div className="chat-avatar"></div>
      <div className="chat-meta">
        <div className="name">{conv.name}</div>
        <div className="preview">{preview}</div>
      </div>
      <div style={{color:'#9fb1ad', fontSize:12}}>{time}</div>
    </div>
  )
}
