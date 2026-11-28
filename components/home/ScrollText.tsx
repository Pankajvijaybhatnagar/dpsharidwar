"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/** Paragraph whose words light up one by one as it scrolls into view. Wrap a word in *asterisks* to highlight it. */
export default function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} word={w} />
      ))}
    </p>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const accent = word.startsWith("*");
  const clean = word.replace(/\*/g, "");
  return (
    <motion.span style={{ opacity }} className={`mr-[0.25em] ${accent ? "font-serif font-normal italic text-saffron-500" : ""}`}>
      {clean}
    </motion.span>
  );
}
