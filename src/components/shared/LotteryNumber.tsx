"use client";

import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";

interface DigitToken {
  kind: "digit";
  char: string;
  digit: number;
  digitIndex: number;
}

interface StaticToken {
  kind: "static";
  char: string;
}

type CharToken = DigitToken | StaticToken;

const LINE_HEIGHT_EM = 1.2;

function tokenizeValue(val: string): CharToken[] {
  const tokens: CharToken[] = [];
  let digitIndex = 0;

  for (const ch of val) {
    if (ch >= "0" && ch <= "9") {
      tokens.push({
        kind: "digit",
        char: ch,
        digit: ch.charCodeAt(0) - 48,
        digitIndex,
      });
      digitIndex += 1;
    } else {
      tokens.push({ kind: "static", char: ch });
    }
  }

  return tokens;
}

function extractDigits(val: string): number[] {
  const out: number[] = [];
  for (const ch of val) {
    if (ch >= "0" && ch <= "9") {
      out.push(ch.charCodeAt(0) - 48);
    }
  }
  return out;
}

function buildReelDigits(
  startDigit: number,
  targetDigit: number,
  extraCycles: number
): number[] {
  const steps: number[] = [startDigit];
  const minSteps = 10 + extraCycles;

  for (let i = 1; i <= minSteps; i++) {
    steps.push((startDigit + i) % 10);
  }

  const last = steps[steps.length - 1];
  const remainder = (targetDigit - last + 10) % 10;
  for (let j = 1; j <= remainder; j++) {
    steps.push((last + j) % 10);
  }

  return steps;
}

interface LotteryNumberProps {
  value: string;
  className?: string;
  immediate?: boolean;
  replayKey?: number;
  replayOnHover?: boolean;
}

export function LotteryNumber({
  value,
  className = "",
  immediate = false,
  replayKey = 0,
  replayOnHover = false,
}: LotteryNumberProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasEnteredRef = useRef(false);
  const prevValueRef = useRef(value);
  const prevReplayKeyRef = useRef(replayKey);
  const lastSpinMsRef = useRef(0);

  const [rollState, setRollState] = useState<{
    nonce: number;
    prevDigits: number[] | null;
  }>({ nonce: 0, prevDigits: null });

  const triggerSpin = (prevDigits: number[] | null = null) => {
    const now = performance.now();
    if (now - lastSpinMsRef.current < 220) return;
    lastSpinMsRef.current = now;
    setRollState((s) => ({
      nonce: s.nonce + 1,
      prevDigits,
    }));
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (immediate) {
      if (!hasEnteredRef.current) {
        hasEnteredRef.current = true;
        const raf = window.requestAnimationFrame(() => {
          triggerSpin(null);
        });
        return () => window.cancelAnimationFrame(raf);
      }
      return;
    }

    const node = containerRef.current;
    if (!node || hasEnteredRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasEnteredRef.current) {
            hasEnteredRef.current = true;
            triggerSpin(null);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (prevValueRef.current === value) return;
    const previousStr = prevValueRef.current;
    prevValueRef.current = value;

    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true;
    }

    const raf = window.requestAnimationFrame(() => {
      lastSpinMsRef.current = 0;
      triggerSpin(extractDigits(previousStr));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [value]);

  useEffect(() => {
    if (prevReplayKeyRef.current === replayKey) return;
    prevReplayKeyRef.current = replayKey;

    if (!hasEnteredRef.current) {
      hasEnteredRef.current = true;
    }

    const raf = window.requestAnimationFrame(() => {
      triggerSpin(null);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [replayKey]);

  const tokens = useMemo(() => tokenizeValue(value), [value]);
  const isRolling = rollState.nonce > 0;

  return (
    <span
      ref={containerRef}
      onMouseEnter={replayOnHover ? () => triggerSpin(null) : undefined}
      className={`inline-flex items-center whitespace-nowrap tabular-nums ${className}`}
    >
      <span className="sr-only">{value}</span>
      <span
        aria-hidden="true"
        className="inline-flex items-center"
        style={{ lineHeight: `${LINE_HEIGHT_EM}em` }}
      >
        {tokens.map((tok, idx) => {
          if (tok.kind === "static") {
            return (
              <span
                key={`s-${idx}-${tok.char}`}
                className="inline-flex items-center whitespace-pre"
                style={{
                  height: `${LINE_HEIGHT_EM}em`,
                  lineHeight: `${LINE_HEIGHT_EM}em`,
                }}
              >
                {tok.char}
              </span>
            );
          }

          const offsetStart = (tok.digit + 3 + tok.digitIndex * 2) % 10;
          const startDigit =
            rollState.prevDigits && rollState.prevDigits[tok.digitIndex] !== undefined
              ? rollState.prevDigits[tok.digitIndex]
              : offsetStart;
          const reelDigits = isRolling
            ? buildReelDigits(
                startDigit,
                tok.digit,
                Math.min(tok.digitIndex, 4) * 2
              )
            : [tok.digit];
          const endEm = -((reelDigits.length - 1) * LINE_HEIGHT_EM);
          const durationMs = 780 + Math.min(tok.digitIndex, 5) * 90;
          const delayMs = Math.min(tok.digitIndex, 6) * 45;

          const trackStyle = {
            "--lottery-end": `${endEm}em`,
            ...(isRolling
              ? {
                  animationDuration: `${durationMs}ms`,
                  animationDelay: `${delayMs}ms`,
                }
              : {}),
          } as CSSProperties;

          return (
            <span
              key={`d-${idx}`}
              className="relative inline-block overflow-hidden align-top"
              style={{
                width: "1ch",
                height: `${LINE_HEIGHT_EM}em`,
              }}
            >
              <span
                key={`track-${rollState.nonce}`}
                data-rolling={isRolling ? "true" : "false"}
                className="lottery-reel-track flex flex-col items-center will-change-transform"
                style={trackStyle}
              >
                {reelDigits.map((digitVal, stepIdx) => (
                  <span
                    key={stepIdx}
                    className="flex w-full items-center justify-center leading-none"
                    style={{ height: `${LINE_HEIGHT_EM}em` }}
                  >
                    {digitVal}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
