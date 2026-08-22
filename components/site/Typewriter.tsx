"use client";

import { useEffect, useState } from "react";

type TypewriterProps = { phrases: readonly string[] };

export default function Typewriter({ phrases }: TypewriterProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) return;
    const phrase = phrases[phraseIndex] ?? "";
    let delay = 70;
    if (!deleting && characterIndex === phrase.length) delay = 1600;
    else if (deleting && characterIndex === 0) delay = 350;
    else if (deleting) delay = 40;
    const timeout = window.setTimeout(() => {
      if (!deleting && characterIndex < phrase.length) return setCharacterIndex((value) => value + 1);
      if (!deleting && characterIndex === phrase.length) return setDeleting(true);
      if (deleting && characterIndex > 0) return setCharacterIndex((value) => value - 1);
      setDeleting(false);
      setPhraseIndex((value) => (value + 1) % phrases.length);
    }, delay);
    return () => window.clearTimeout(timeout);
  }, [characterIndex, deleting, phraseIndex, phrases, reducedMotion]);

  const phrase = phrases[phraseIndex] ?? "";
  const visibleText = reducedMotion ? phrases[0] ?? "" : phrase.slice(0, characterIndex);
  return <span className="font-mono text-[15px] tracking-[0.10em] text-white/58" aria-label={reducedMotion ? visibleText : "Professional disciplines"}>{visibleText}{!reducedMotion && <span className="typewriter-cursor" aria-hidden="true">_</span>}</span>;
}
