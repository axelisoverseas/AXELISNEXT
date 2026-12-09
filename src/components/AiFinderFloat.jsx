"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Floating "AI course finder" launcher, fixed on every page like the WhatsApp
// button. Opens the same static widget as /ai-finder in a panel (compact mode).
// `bottom` lifts it above any other floating button in the same corner.
export default function AiFinderFloat({ audience = "student", bottom = 24 }) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [hello, setHello] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

  // One friendly nudge per visit, a few seconds in; never again once closed or used.
  useEffect(() => {
    let t;
    try {
      if (!sessionStorage.getItem("axiHello")) t = setTimeout(() => setHello(true), 5000);
    } catch (e) {}
    return () => clearTimeout(t);
  }, []);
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
    <>
      {open && (
        <div
          role="dialog"
          aria-label="AI course finder"
          style={{
            position: "fixed", right: 16, bottom: bottom + 68, zIndex: 60,
            width: "min(420px, calc(100vw - 32px))", height: "min(640px, calc(100vh - " + (bottom + 100) + "px))",
            background: "#fff", borderRadius: 16, boxShadow: "0 18px 50px rgba(22,38,92,.28)",
            border: "1px solid #e3e7ef", overflow: "hidden", display: "flex", flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "#16265C", color: "#fff" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="/ai-finder-widget/axi.svg" alt="" width={34} height={34} style={{ background: "#fff", borderRadius: 999, padding: 2 }} />
              <span style={{ lineHeight: 1.15 }}>
                <strong style={{ fontSize: 15, display: "block" }}>Axi</strong>
                <span style={{ fontSize: 12, opacity: 0.8 }}>AI course finder</span>
              </span>
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close"
              style={{ background: "transparent", border: 0, color: "#fff", fontSize: 22, lineHeight: 1, cursor: "pointer" }}>×</button>
          </div>
          {seen && (
            <iframe
              ref={ref}
              src={`/ai-finder-widget/index.html?audience=${audience}&compact=1`}
              title="Axelis AI course finder"
              style={{ flex: 1, width: "100%", border: 0 }}
            />
          )}
        </div>
      )}
      {hello && !open && (
        <div
          style={{
            position: "fixed", right: 24, bottom: bottom + 66, zIndex: 60, maxWidth: 250,
            background: "#fff", color: "#16265C", borderRadius: 14, padding: "12px 34px 12px 14px",
            boxShadow: "0 10px 30px rgba(22,38,92,.25)", border: "1px solid #e3e7ef", fontSize: 14, lineHeight: 1.4,
          }}
        >
          <button type="button" onClick={dismissHello} aria-label="Dismiss"
            style={{ position: "absolute", top: 4, right: 8, background: "transparent", border: 0, fontSize: 18, color: "#5b6478", cursor: "pointer" }}>×</button>
          <strong>Hi, I&apos;m Axi!</strong>{" "}
          {audience === "partner" ? "Tell me what your student wants and I'll find matching courses." : "Tell me what you want to study and I'll find courses for you."}
        </div>
      )}
      <button
        type="button"
        onClick={() => { setSeen(true); dismissHello(); setOpen((o) => !o); }}
        aria-expanded={open}
        aria-label={open ? "Close Axi, the AI course finder" : "Ask Axi, the AI course finder"}
        style={{
          position: "fixed", right: 24, bottom, zIndex: 60, display: "flex", alignItems: "center", gap: 8,
          height: 56, padding: "0 18px 0 6px", borderRadius: 999, border: 0, cursor: "pointer",
          background: "#16265C", color: "#fff", fontWeight: 700, fontSize: 15,
          boxShadow: "0 8px 24px rgba(22,38,92,.35)",
        }}
      >
        <img src="/ai-finder-widget/axi.svg" alt="" width={44} height={44}
          style={{ background: "#fff", borderRadius: 999, padding: 2, display: "block" }} />
        {open ? "Close" : "Ask Axi"}
      </button>
    </>
  );
}
