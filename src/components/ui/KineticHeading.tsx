import React, { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { usePerformance } from "../../context/PerformanceContext";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#_";

interface KineticHeadingProps {
  lines: string[];
  className?: string;
  as?: "h2" | "h3";
}

export const KineticHeading: React.FC<KineticHeadingProps> = ({
  lines,
  className = "",
  as = "h2",
}) => {
  const { reducedMotion, tier } = usePerformance();
  const ref = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [renderedLines, setRenderedLines] = useState<string[]>(lines);
  const hasDecodedRef = useRef(false);

  useEffect(() => {
    if (!inView || hasDecodedRef.current) return;
    hasDecodedRef.current = true;

    if (reducedMotion || tier === "eco") {
      setRenderedLines(lines);
      return;
    }

    const duration = 500;
    const start = performance.now();
    let rafId = 0;

    const totalChars = lines.reduce((acc, l) => acc + l.length, 0);

    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      if (p >= 1) {
        setRenderedLines(lines);
        return;
      }

      const settledCount = Math.floor(p * totalChars);
      let cursor = 0;

      const nextLines = lines.map((line) => {
        let out = "";
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === " " || ch === "." || ch === "," || ch === "'" || ch === "-") {
            out += ch;
          } else if (cursor < settledCount) {
            out += ch;
          } else if (cursor < settledCount + 5) {
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          } else {
            out += ch;
          }
          cursor += 1;
        }
        return out;
      });

      setRenderedLines(nextLines);
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [inView, lines, reducedMotion, tier]);

  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {renderedLines.map((line, idx) => (
        <React.Fragment key={idx}>
          {line}
          {idx < renderedLines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </Tag>
  );
};
