"use client";

import { useEffect, useRef, useState } from "react";

// AI course finder + AI profile match. The widget is static; it calls the
// public, read-only AXLCORE API (crm.axelisoverseas.com/public/ai/*), which
// only returns university / course names, country and charter.
export default function AiFinderEmbed({ audience = "student" }) {
  const ref = useRef(null);
  const [h, setH] = useState(640);

  useEffect(() => {
    function onMsg(e) {
      if (ref.current && e.source !== ref.current.contentWindow) return;
      const next = e.data && e.data.axelisFinderHeight;
      if (typeof next === "number" && next > 320) setH(next);
    }
    addEventListener("message", onMsg);
    return () => removeEventListener("message", onMsg);
  }, []);

  return (
    <iframe
      ref={ref}
      src={`/ai-finder-widget/index.html?audience=${audience}`}
      title="Axelis AI Course Finder"
      scrolling="no"
      style={{ width: "100%", border: 0, display: "block", height: h }}
    />
  );
}
