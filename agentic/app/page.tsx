'use client';

import { FormEvent, useMemo, useRef, useState } from "react";
import styles from "./page.module.css";
import { answerQuestionAboutHumans } from "@/lib/humanAgent";

type Message = {
  role: "user" | "agent";
  text: string;
};

const EXAMPLES: string[] = [
  "Wie funktioniert der menschliche Kreislauf?",
  "Warum sind Menschen kulturell so verschieden?",
  "Wie hat sich der Mensch evolutionär entwickelt?",
  "Wie viele Sprachen sprechen Menschen weltweit?",
  "Was zeichnet das Bewusstsein des Menschen aus?",
];

export default function Home() {
  const [question, setQuestion] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "agent",
      text: "Frag mich alles über den Menschen – Anatomie, Geschichte, Kultur, Psychologie, Zukunft. Ich helfe dir mit fundierten Antworten.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAsk = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      role: "user",
      text: trimmed,
    };

    const response: Message = {
      role: "agent",
      text: answerQuestionAboutHumans(trimmed),
    };

    setMessages((prev) => [...prev, userMessage, response]);
    setQuestion("");
    inputRef.current?.focus();
  };

  const reversedMessages = useMemo(() => [...messages].reverse(), [messages]);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>Mensch-Agent</h1>
          <p className={styles.subtitle}>
            Eine wissensreiche Assistentin, die deine Fragen über den Menschen
            beantwortet.
          </p>
        </header>

        <section className={styles.chatSection}>
          <div className={styles.chat} aria-live="polite">
            {reversedMessages.map((message, index) => (
              <article
                key={`${message.role}-${index}-${message.text.slice(0, 10)}`}
                className={`${styles.message} ${
                  message.role === "agent"
                    ? styles.messageAgent
                    : styles.messageUser
                }`}
              >
                <span className={styles.messageLabel}>
                  {message.role === "agent" ? "Agent" : "Du"}
                </span>
                <p className={styles.messageText}>{message.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.examples}>
          <h2 className={styles.examplesTitle}>Beispiele</h2>
          <div className={styles.exampleList}>
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                className={styles.exampleButton}
                onClick={() => {
                  setQuestion(example);
                  inputRef.current?.focus();
                }}
              >
                {example}
              </button>
            ))}
          </div>
        </section>

        <form className={styles.form} onSubmit={handleAsk}>
          <label className={styles.label} htmlFor="question">
            Deine Frage über den Menschen
          </label>
          <div className={styles.inputRow}>
            <input
              ref={inputRef}
              id="question"
              name="question"
              className={styles.input}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Frag z. B. nach Anatomie, Kultur, Geschichte oder Zukunft des Menschen..."
              autoComplete="off"
            />
            <button type="submit" className={styles.submit}>
              Antworten
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

