"use client";

import { useState } from "react";
import { FAQ } from "@/data/site";
import { sfx } from "@/lib/sfx";
import SectionHead, { Line } from "./SectionHead";
import Icon from "./Icons";

/**
 * Quick answers. Short, answer-first Q&A that people (and answer engines)
 * can read at a glance — mirrored in the FAQPage structured data.
 */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <SectionHead
        index="05"
        label="Quick answers"
        title={
          <>
            <Line>Questions,</Line>
            <Line>
              <em>answered.</em>
            </Line>
          </>
        }
      />
      <div className="faq__list" data-reveal="stagger">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={f.q}>
              <h3 className="faq__q">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => {
                    setOpen(isOpen ? null : i);
                    sfx.type(isOpen ? "back" : "key");
                  }}
                >
                  <span className="faq__num mono small">{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq__text">{f.q}</span>
                  <Icon name="chevron" size={18} className="faq__chev" />
                </button>
              </h3>
              {/* always in the DOM (readable by crawlers); collapsed visually */}
              <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <p>{f.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
