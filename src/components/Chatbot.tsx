import { useState, useRef, useEffect } from 'react'
import { BUSINESS } from '../data'
import { ChatIcon, CloseIcon, SendIcon, CakeIcon, ClockIcon, BagIcon } from './Icons'
import type { Page } from './Navbar'

type Msg = { from: 'bot' | 'user'; text: string }

type Props = { onNavigate: (p: Page) => void }

export default function Chatbot({ onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([
    { from: 'bot', text: "Welcome to Kim's Kakes! 🎂 Looking for a custom quote or ready to order our signature bento cakes?" },
  ])
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  const push = (text: string, from: 'bot' | 'user') => {
    setMessages((m) => [...m, { from, text }])
  }

  const quickAction = (label: string) => {
    push(label, 'user')
    let reply = ''
    if (label === 'Custom Cake Quote') {
      reply = "I'd love to help! Our Custom Cake Inquiry form captures everything Kim needs — cake type, servings, theme, dietary needs, and event details — so you skip the back-and-forth. Tap 'Custom Cakes' in the menu to start. 🎂"
      setTimeout(() => onNavigate('custom'), 600)
    } else if (label === 'Timings') {
      reply = `We're open every day — Monday through Sunday, 9:00 AM to 9:00 PM. Pickup and consultations by appointment at ${BUSINESS.address}. ⏰`
    } else if (label === 'View Ready Menu') {
      reply = "Our ready-to-order treats include Signature Cupcakes, Mini Bento Cakes, Decorated Holiday Cookies, and Holiday Treats Boxes — all with size and flavor options. Opening the menu now! 🧁"
      setTimeout(() => onNavigate('menu'), 600)
    } else {
      reply = "How else can I help you today?"
    }
    setTimeout(() => push(reply, 'bot'), 700)
  }

  return (
    <div className="chatbot">
      {open && (
        <div className="chat-panel glass">
          <div className="chat-head">
            <div className="avatar"><CakeIcon size={22} /></div>
            <div>
              <h4>Kim's Kakes Assistant</h4>
              <div className="status">● Online · replies instantly</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: 'auto', color: '#fff' }}><CloseIcon size={20} /></button>
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>{m.text}</div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-quick">
            <button className="quick-btn" onClick={() => quickAction('Custom Cake Quote')}>Custom Cake Quote</button>
            <button className="quick-btn" onClick={() => quickAction('Timings')}>Timings</button>
            <button className="quick-btn" onClick={() => quickAction('View Ready Menu')}>View Ready Menu</button>
          </div>
        </div>
      )}

      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label="Chat with Kim's Kakes">
        {open ? <CloseIcon size={26} /> : <ChatIcon size={26} />}
        {!open && <span className="ping" />}
      </button>
    </div>
  )
}
