import type { CSSProperties } from "react";
import { profile } from "@/content/profile";
import { Walkout } from "./hero-ball";

import "./walkout.css";

export function Hero() {
  return (
    <>
      <Walkout
        name={
          <div className="walkout-name-depth">
            <h1 id="hero-title" className="walkout-name">
              <span className="sr-only">{profile.name}</span>
              {[profile.firstName, profile.lastName].map((word, line) => (
                <span key={word} className="walkout-line" aria-hidden>
                  {[...word].map((letter, i) => (
                    <span key={i} className="walkout-mask">
                      <span className="walkout-letter" style={{ "--i": i + line * 2 } as CSSProperties}>{letter}</span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <span className="walkout-underline" aria-hidden />
          </div>
        }
      />
    </>
  );
}
