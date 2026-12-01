import { useEffect, useState } from "react";
import BrandLogo from "../BrandLogo/BrandLogo";
import "./IntroSplash.css";

const BRAND_TEXT = "The Dev Bible";
const LOGO_FADE_MS = 760;
const CHAR_INTERVAL_MS = 68;
const HOLD_AFTER_TYPE_MS = 520;
const EXIT_FADE_MS = 380;

export default function IntroSplash({ onComplete }) {
  const [typedCount, setTypedCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onComplete();
      return undefined;
    }

    let intervalId = null;
    let holdTimerId = null;
    let exitTimerId = null;

    const startTimerId = window.setTimeout(() => {
      setIsTyping(true);
      let index = 0;

      intervalId = window.setInterval(() => {
        index += 1;
        setTypedCount(index);

        if (index >= BRAND_TEXT.length) {
          window.clearInterval(intervalId);
          setIsTyping(false);

          holdTimerId = window.setTimeout(() => {
            setIsExiting(true);
            exitTimerId = window.setTimeout(() => {
              onComplete();
            }, EXIT_FADE_MS);
          }, HOLD_AFTER_TYPE_MS);
        }
      }, CHAR_INTERVAL_MS);
    }, LOGO_FADE_MS);

    function handleKeyDown(event) {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        onComplete();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(startTimerId);
      window.clearInterval(intervalId);
      window.clearTimeout(holdTimerId);
      window.clearTimeout(exitTimerId);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onComplete]);

  const visibleText = BRAND_TEXT.slice(0, typedCount);

  return (
    <div
      className={isExiting ? "intro-splash is-exiting" : "intro-splash"}
      onClick={onComplete}
      role="presentation"
    >
      <div className="intro-splash-inner">
        <div className="intro-splash-logo">
          <BrandLogo size={88} />
        </div>

        <p className="intro-splash-title" aria-label={BRAND_TEXT}>
          <span>{visibleText}</span>
          {isTyping && <span className="intro-splash-caret" aria-hidden="true" />}
        </p>
      </div>
    </div>
  );
}
