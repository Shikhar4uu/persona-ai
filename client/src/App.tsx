import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { PERSONAS } from "./personas";
import type { PersonaId } from "./personas";
import { streamReply } from "./api";
import type { Msg } from "./api";
import "./App.css";

export default function App() {
  const [persona, setPersona] = useState<PersonaId>("hitesh"); // which persona is active
  const [messages, setMessages] = useState<Msg[]>([]);         // the conversation
  const [input, setInput] = useState("");                      // text box value
  const [busy, setBusy] = useState(false);                     // waiting for a reply?
  const endRef = useRef<HTMLDivElement>(null);                 // to auto-scroll
  const p = PERSONAS[persona];

  // Auto-scroll to the newest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send() {
    if (!input.trim() || busy) return;

    // add the user's message
    const next: Msg[] = [...messages, { role: "user", content: input }];
    setMessages(next);
    setInput("");
    setBusy(true);

    // add an empty assistant bubble that we'll fill as tokens arrive
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      await streamReply(persona, next, (tok) => {
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = {
            role: "assistant",
            content: copy[copy.length - 1].content + tok, // append each token
          };
          return copy;
        });
      });
    } catch {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "⚠️ Error reaching server. Is the backend running?",
        };
        return copy;
      });
    }
    setBusy(false);
  }

  return (
    <div className="app">
      {/* Persona switcher */}
      <header className="switcher">
        {(Object.keys(PERSONAS) as PersonaId[]).map((id) => (
          <button
            key={id}
            className={persona === id ? "tab active" : "tab"}
            style={persona === id ? { background: PERSONAS[id].accent } : undefined}
            onClick={() => {
              setPersona(id);
              setMessages([]); // fresh chat when you switch person
            }}
          >
            {PERSONAS[id].name}
          </button>
        ))}
      </header>

      <p className="tagline" style={{ color: p.accent }}>{p.tagline}</p>

      {/* Messages */}
      <div className="chat">
        {messages.length === 0 && <div className="greeting">{p.greeting}</div>}
        {messages.map((m, i) => (
          <div key={i} className={`row ${m.role}`}>
            <div
              className="bubble"
              style={m.role === "assistant" ? { borderColor: p.accent } : undefined}
            >
              {m.content
                ? <ReactMarkdown>{m.content}</ReactMarkdown>
                : <span className="dots">…</span>}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input box */}
      <div className="composer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={`Ask ${p.name}…`}
        />
        <button onClick={send} disabled={busy} style={{ background: p.accent }}>
          {busy ? "…" : "Send"}
        </button>
      </div>
    </div>
  );
}