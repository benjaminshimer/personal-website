"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "OPIR Intelligence",
  "Electronic Signals Intelligence",
  "Radar & RF Analysis",
  "Scientific & Technical Intelligence",
  "Missile & Space Intelligence",
  "Electrical Engineering Technology",
];

export default function HeroTyping() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const phrase = PHRASES[phraseIndex];
    const isComplete = text === phrase;
    const isEmpty = text.length === 0;
    const delay = isComplete ? 1700 : isEmpty ? 350 : isDeleting ? 40 : 70;

    const timer = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
      } else if (isEmpty) {
        setPhraseIndex((current) => (current + 1) % PHRASES.length);
        setIsDeleting(false);
      } else if (isDeleting) {
        setText((current) => current.slice(0, -1));
      } else {
        setText(phrase.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phraseIndex, reducedMotion, text, isDeleting]);

  const displayText = reducedMotion ? PHRASES[0] : text;

  return (
    <p className="hero-typing mt-5 min-h-6 font-mono text-[15px] tracking-[0.1em] text-white/55" aria-live="polite">
      {displayText}<span aria-hidden="true" className="typing-cursor">_</span>
    </p>
  );
}
