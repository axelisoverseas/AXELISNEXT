"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Floating "AI course finder" launcher, fixed on every page like the WhatsApp
// button. Opens the same static widget as /ai-finder in a panel (compact mode).
// `bottom` lifts it above any other floating button in the same corner.
export default function AiFinderFloat({ audience = "student", bottom = 24 }) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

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
            <strong style={{ fontSize: 15 }}>AI course finder</strong>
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
      <button
        type="button"
        onClick={() => { setSeen(true); setOpen((o) => !o); }}
        aria-expanded={open}
        aria-label="Open the AI course finder"
        style={{
          position: "fixed", right: 24, bottom, zIndex: 60, display: "flex", alignItems: "center", gap: 8,
          height: 52, padding: "0 18px 0 14px", borderRadius: 999, border: 0, cursor: "pointer",
          background: "#16265C", color: "#fff", fontWeight: 700, fontSize: 15,
          boxShadow: "0 8px 24px rgba(22,38,92,.35)",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2z" fill="#E2D42D" />
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" fill="#3590F3" />
        </svg>
        {open ? "Close" : "AI course finder"}
      </button>
    </>
  );
}
