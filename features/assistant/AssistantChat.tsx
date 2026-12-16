"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { maxQuestionLength, maxTurns, type ChatMessage } from "./conversation";
import styles from "./assistant.module.css";

const suggestions = [
  {
    label: "Explore IT courses",
    question: "What IT courses can I explore at the Academy?",
    icon: "m2 9 10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
  },
  {
    label: "Find a workshop",
    question: "Where can I find upcoming workshops?",
    icon: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Z M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h2",
  },
  {
    label: "Get a project quote",
    question: "How do I request a quote for my project?",
    icon: "M5 3h10l4 4v14H5z M14 3v5h5M9 12h6m-6 4h4",
  },
];

export function AssistantChat() {
  const questionId = useId();
  const privacyId = useId();
  const historyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inFlight = useRef(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [outgoing, setOutgoing] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const history = historyRef.current;
    if (history) history.scrollTop = messages.length || outgoing ? history.scrollHeight : 0;
  }, [messages, outgoing, pending, error]);

  async function send(question: string) {
    const text = question.trim();
    if (!text || inFlight.current) return;
    inFlight.current = true;
    const message: ChatMessage = { role: "user", text };
    const history = messages.slice(-(maxTurns - 1));
    setDraft("");
    setOutgoing(text);
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify([...history, message]),
      });
      const result: { answer?: string; error?: string } = await response.json();
      if (!response.ok || !result.answer) {
        setError(result.error ?? "No reply received. Please try again.");
        return;
      }
      const answer: ChatMessage = { role: "assistant", text: result.answer };
      setMessages((previous) => [...previous, message, answer]);
      setOutgoing("");
    } catch {
      setError("Couldn't reach the assistant. Please try again.");
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!outgoing) void send(draft);
  }

  function submitOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  function editMessage() {
    setDraft(outgoing);
    setOutgoing("");
    setError("");
    inputRef.current?.focus();
  }

  return (
    <div className={styles.chat}>
      <div ref={historyRef} className={styles.history} role="region" aria-label="Scroll conversation" tabIndex={0}>
        <div className={styles.transcript} role="log" aria-label="Conversation" aria-relevant="additions text">
          <div className={messages.length || outgoing ? styles.reply : styles.welcome}>
            {messages.length || outgoing ? (
              <p>Hi! How can I help?</p>
            ) : (
              <>
                <strong>Hi, how can I help?</strong>
                <p>Ask me about IT TechFusion or choose a topic to get started.</p>
              </>
            )}
          </div>
          {messages.map(({ role, text }, index) => (
            <div key={index} className={role === "user" ? styles.visitor : styles.reply}>
              <span className={styles.messageLabel}>{role === "user" ? "You" : "Assistant"}</span>
              <p>{text}</p>
            </div>
          ))}
          {outgoing && <div className={styles.visitor}><span className={styles.messageLabel}>You</span><p>{outgoing}</p></div>}
        </div>
        {!messages.length && !outgoing && (
          <div className={styles.suggestions} aria-label="Suggested questions" role="group">
            {suggestions.map(({ label, question, icon }) => (
              <button key={label} type="button" onClick={() => void send(question)}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                {label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        )}
        {pending && (
          <div className={styles.typing} role="status">
            <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
            Assistant is typing…
          </div>
        )}
        {error && (
          <div className={styles.failure}>
            <p role="alert">{error}</p>
            <button type="button" onClick={() => void send(outgoing)}>Try again</button>
            <button type="button" onClick={editMessage}>Edit message</button>
          </div>
        )}
      </div>
      <form className={styles.composer} onSubmit={submit}>
        <label className="sr-only" htmlFor={questionId}>Message</label>
        <div className={styles.composeRow}>
          <textarea id={questionId} ref={inputRef} value={draft} rows={1} placeholder="Type a message…"
            maxLength={maxQuestionLength} readOnly={Boolean(outgoing)}
            onChange={(event) => setDraft(event.target.value)} onKeyDown={submitOnEnter}
            aria-describedby={privacyId} />
          <button className={styles.send} type="submit" disabled={Boolean(outgoing) || !draft.trim()}>
            <span className="sr-only">Send message</span>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 20V4M5 11l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p id={privacyId} className={styles.privacy}>Keep personal details out of chat.</p>
      </form>
    </div>
  );
}
