import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ChatListItem from './ChatListItem'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export default function Sidebar(){
  const [convos, setConvos] = useState([])

  useEffect(() => {
    fetchConversations()
    const id = setInterval(fetchConversations, 2500) // poll every 2.5s
    return () => clearInterval(id)
  }, [])

  async function fetchConversations(){
    try {
      const res = await axios.get(`${API}/messages`)
      const rows = res.data || []
      // Group messages by wa_id (extract if present in payload)
      const grouped = {}
      rows.forEach(doc => {
        // `doc.data` may contain incoming message object: look for 'from' or 'wa_id' fields
        const payload = doc.data || {}
        const wa = payload.from || payload?.recipient_id || payload?.wa_id || payload?.sender || 'unknown'
        const name = payload.profile?.name || payload?.contact?.profile?.name || payload?.name || wa
        if (!grouped[wa]) grouped[wa] = { wa_id: wa, name, last: payload, items: [] }
        grouped[wa].items.push({...payload, ts: doc.createdAt})
        grouped[wa].last = payload
      })
      // convert to array sorted by latest
      const list = Object.values(grouped).sort((a,b) => {
        const at = new Date(b.items[b.items.length-1]?.ts||0) - new Date(a.items[a.items.length-1]?.ts||0)
        return at
      })
      setConvos(list)
    } catch(err){
      console.error('fetchConversations', err)
    }
  }

  return (
    <div className="sidebar">
      <div className="header">
        <div style={{fontWeight:800, fontSize:22, color:'#e8f5f2'}}>WhatsApp</div>
      </div>

      <div className="search">
        <input placeholder="Search or start new chat" style={{width:'100%', padding:10, borderRadius:20, border:'none', outline:'none', background:'#0f1a1a', color:'#e6eef0'}}/>
      </div>

      <div className="list">
        {convos.length === 0 ? (
          <div style={{padding:20, color:'#9fb1ad'}}>No conversations</div>
        ) : (
          convos.map(c => (
            <ChatListItem key={c.wa_id} conv={c} />
          ))
        )}
      </div>
    </div>
  )
}
