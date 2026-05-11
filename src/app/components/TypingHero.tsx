"use client";

import { useEffect, useState } from "react";

export default function TypingHero() {
  const fullText = "Hi, I'm ";
  const name = "Prateek";
  const total = fullText.length + name.length;

  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < total) {
      const timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 90);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, total]);

  const visiblePrefix = fullText.slice(0, Math.min(charIndex, fullText.length));
  const visibleName = charIndex > fullText.length
    ? name.slice(0, charIndex - fullText.length)
    : "";

  return (
    <h1
      style={{
        fontSize: "clamp(2.8rem, 7vw, 4.2rem)",
        lineHeight: "1.1",
        fontWeight: 800,
        marginBottom: "20px",
        letterSpacing: "-0.02em",
      }}
    >
      {visiblePrefix}
      {visibleName && <span className="gradient-text">{visibleName}</span>}
      <span className="typing-cursor" />
    </h1>
  );
}
