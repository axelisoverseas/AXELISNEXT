"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Floating AI course finder, fixed on every page like the WhatsApp button.
// The face is Rishabh (founder); the copy always says "my AI" and the avatar
// carries an "AI" badge, so nobody thinks they are chatting with him live.
// `bottom` lifts it above any other floating button in the same corner.
const COPY = {
  student: {
    title: "Find your uni in 30 sec",
    sub: "Free AI shortlist",
    hello: "Not sure which university fits you? Tell my AI what you want to study and where. It shortlists matching universities in 30 seconds, free.",
  },
  partner: {
    title: "Got a student?",
    sub: "Matching unis in 30 sec",
    hello: "Got a student profile? Paste it into my AI and get matching universities with the charter we place them under, in 30 seconds.",
  },
};
const AVATAR = "/ai-finder-widget/rishabh-avatar.jpg";

function Avatar({ size, pulse }) {
  return (
    <span className={pulse ? "axf-pulse" : ""} style={{ position: "relative", display: "inline-block", width: size, height: size, flex: "none" }}>
      <img src={AVATAR} alt="Rishabh, founder of Axelis" width={size} height={size}
        style={{ width: size, height: size, borderRadius: 999, objectFit: "cover", border: "2px solid #fff", display: "block" }} />
      <span style={{ position: "absolute", right: -2, bottom: -2, background: "#3590F3", color: "#fff", fontSize: size > 40 ? 10 : 9,
        fontWeight: 800, lineHeight: 1, padding: "3px 4px", borderRadius: 6, border: "2px solid #fff" }}>AI</span>
      <span style={{ position: "absolute", right: 1, top: 1, width: size > 40 ? 11 : 9, height: size > 40 ? 11 : 9,
        borderRadius: 999, background: "#22c55e", border: "2px solid #fff" }} />
    </span>
  );
}

export default function AiFinderFloat({ audience = "student", bottom = 24 }) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [hello, setHello] = useState(false);
  const pathname = usePathname();
  const c = COPY[audience] || COPY.student;

  // One nudge per visit, a few seconds in; never again once closed or used.
  // Not on /phdpays: it would cover the self-check, and it shortlists taught courses. The button stays.
  const quiet = pathname === "/phdpays";
  useEffect(() => {
    let t;
    if (quiet) return undefined;
    try {
      if (!sessionStorage.getItem("axiHello")) t = setTimeout(() => setHello(true), 5000);
    } catch (e) {}
    return () => clearTimeout(t);
  }, [quiet]);
  // On a phone the button would sit on the page's own WhatsApp button, so there it waits for the first scroll past it.
  const [past, setPast] = useState(false);
  useEffect(() => {
    if (!quiet) return undefined;
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [quiet]);
  function dismissHello() {
    setHello(false);
    try { sessionStorage.setItem("axiHello", "1"); } catch (e) {}
  }

  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") setOpen(false); }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  if (pathname && pathname.startsWith("/ai-finder")) return null;

  return (
    <div className="axf-root">
      <style>{`
        .axf-pulse::before { content: ""; position: absolute; inset: -4px; border-radius: 999px; border: 2px solid #3590F3;
          animation: axfPulse 2.4s ease-out infinite; }
        @keyframes axfPulse { 0% { transform: scale(.9); opacity: .9; } 80%, 100% { transform: scale(1.35); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .axf-pulse::before { animation: none; display: none; } }
        html[data-wa-open] .axf-root { visibility: hidden; }
        @media (max-width: 767px) { .axf-wait { visibility: hidden; } }
      `}</style>

      {open && (
        <div
          role="dialog"
          aria-label="Rishabh's AI counsellor"
          style={{
            position: "fixed", right: 16, bottom: bottom + 72, zIndex: 60,
            width: "min(420px, calc(100vw - 32px))", height: "min(660px, calc(100vh - " + (bottom + 104) + "px))",
            background: "#fff", borderRadius: 16, boxShadow: "0 18px 50px rgba(22,38,92,.28)",
            border: "1px solid #e3e7ef", overflow: "hidden", display: "flex", flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "#16265C", color: "#fff" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar size={38} />
              <span style={{ lineHeight: 1.2 }}>
                <strong style={{ fontSize: 15, display: "block" }}>Rishabh&apos;s AI counsellor</strong>
                <span style={{ fontSize: 12, opacity: 0.8 }}>Founder, Axelis · shortlists in 30 sec</span>
              </span>
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close"
              style={{ background: "transparent", border: 0, color: "#fff", fontSize: 22, lineHeight: 1, cursor: "pointer" }}>×</button>
          </div>
          {seen && (
            <iframe
              src={`/ai-finder-widget/index.html?audience=${audience}&compact=1`}
              title="Axelis AI course finder"
              style={{ flex: 1, width: "100%", border: 0 }}
            />
          )}
        </div>
      )}

      {hello && !quiet && !open && (
        <div
          style={{
            position: "fixed", right: 24, bottom: bottom + 70, zIndex: 60, maxWidth: 270,
            background: "#fff", color: "#16265C", borderRadius: 14, padding: "12px 34px 12px 14px",
            boxShadow: "0 10px 30px rgba(22,38,92,.25)", border: "1px solid #e3e7ef", fontSize: 14, lineHeight: 1.45,
          }}
        >
          <button type="button" onClick={dismissHello} aria-label="Dismiss"
            style={{ position: "absolute", top: 4, right: 8, background: "transparent", border: 0, fontSize: 18, color: "#5b6478", cursor: "pointer" }}>×</button>
          <strong>Hi, I&apos;m Rishabh, founder of Axelis.</strong> {c.hello}
          <button type="button" onClick={() => { setSeen(true); dismissHello(); setOpen(true); }}
            style={{ display: "block", marginTop: 8, background: "#3590F3", color: "#fff", border: 0, borderRadius: 8,
              padding: "7px 12px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
            {audience === "partner" ? "Match a student" : "Find my university"}
          </button>
        </div>
      )}

      <button
        type="button"
        className={quiet && !past && !open ? "axf-wait" : undefined}
        onClick={() => { setSeen(true); dismissHello(); setOpen((o) => !o); }}
        aria-expanded={open}
        aria-label={open ? "Close the AI course finder" : `${c.title}: open Rishabh's AI counsellor`}
        style={{
          position: "fixed", right: 24, bottom, zIndex: 60, display: "flex", alignItems: "center", gap: 10,
          height: 60, padding: "0 18px 0 6px", borderRadius: 999, border: 0, cursor: "pointer",
          background: "#16265C", color: "#fff", textAlign: "left",
          boxShadow: "0 8px 24px rgba(22,38,92,.35)",
        }}
      >
        <Avatar size={48} pulse={!open} />
        {open ? (
          <strong style={{ fontSize: 15 }}>Close</strong>
        ) : (
          <span style={{ lineHeight: 1.15 }}>
            <strong style={{ fontSize: 15, display: "block" }}>{c.title}</strong>
            <span style={{ fontSize: 12, color: "#E2D42D", fontWeight: 700 }}>{c.sub}</span>
          </span>
        )}
      </button>
    </div>
  );
}
