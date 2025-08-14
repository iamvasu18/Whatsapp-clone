import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import dayjs from 'dayjs'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export default function ChatWindow(){
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null) // wa_id
  const [text, setText] = useState('')
  const elRef = useRef(null)

  // fetch messages periodically
  useEffect(() => {
    fetchMessages()
    const id = setInterval(fetchMessages, 2500)
    return () => clearInterval(id)
  }, [])

  async function fetchMessages(){
    try {
      const res = await axios.get(`${API}/messages`)
      const rows = res.data || []
      // flatten into conversations -> group by wa id and store full messages for selected user
      // simplest: store all messages and show by selected
      setMessages(rows.map(r => ({ _id:r._id, type:r.type, data:r.data, ts:r.createdAt })))
      if (!selected){
        // auto-select first conversation by extracting wa id of first message
        const first = rows[0]
        if (first){
          const wa = first.data?.from || first.data?.recipient_id || first.data?.wa_id || 'unknown'
          setSelected(wa)
        }
      }
    } catch(err){
      console.error(err)
    }
  }

  const groupedBy = messages.reduce((acc, m) => {
    const payload = m.data || {}
    const wa = payload.from || payload.recipient_id || payload.wa_id || payload.sender || 'unknown'
    acc[wa] = acc[wa] || []
    acc[wa].push(m)
    return acc
  }, {})

  const current = groupedBy[selected] || []

  useEffect(() => {
    if (elRef.current) elRef.current.scrollTop = elRef.current.scrollHeight
  }, [current.length])

  async function sendMessage(){
    if (!text.trim()) return
    // POST to /send (backend must handle saving to DB - snippet below)
    try {
      await axios.post(`${API}/send`, {
        wa_id: selected || 'demo-1',
        name: 'You',
        text: text
      })
      setText('')
      await fetchMessages()
    } catch(err){
      console.error('sendMessage', err)
    }
  }

  return (
    <div className="chat-area">
      <div className="header" style={{padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,0.03)'}}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <div className="chat-avatar" />
          <div style={{color:'#e8f5f2', fontWeight:700}}>{selected || 'No chat selected'}</div>
        </div>
      </div>

      <div ref={elRef} className="messages">
        {current.length === 0 ? (
          <div style={{color:'#9fb1ad'}}>No messages found for this chat.</div>
        ) : current.map(m => {
          const payload = m.data || {}
          const body = payload.text?.body || payload.body || payload.message || (m.type==='status' ? payload.status : '')
          const from = payload.from || payload.recipient_id || payload.wa_id || 'unknown'
          const me = (from === (selected && selected) && payload.from !== undefined) ? false : (payload.from === undefined) // heuristic
          // better: if doc.type==='message' and doc.data.from === your own number -> incoming/outgoing check
          const sentByMe = payload.from === undefined || payload.from === 'your-business-number' ? true : false
          const time = m.ts ? dayjs(m.ts).format('DD MMM HH:mm') : ''
          const cls = sentByMe ? 'msg sent' : 'msg received'
          return (
            <div key={m._id} style={{display:'flex', flexDirection:'column', alignItems: sentByMe ? 'flex-end' : 'flex-start'}}>
              <div className={cls} style={{maxWidth:'70%'}}>{body}</div>
              <div className="msg-meta">{time}</div>
            </div>
          )
        })}
      </div>

      <div className="input-bar">
        <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Type a message" onKeyDown={(e)=>{ if(e.key==='Enter') sendMessage() }} />
        <button className="send-btn" onClick={sendMessage}>Send</button>
      </div>
    </div>
  )
}
