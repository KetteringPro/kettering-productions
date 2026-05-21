"use client";

import Link from "next/link";
import React, { useState } from "react";

const seasons = [
  {
    id: "S1",
    title: "S1 – The Beginning<br />(Aug–Sep 2023)",
    description:
      "A Vanilla Ice concert leads to a yacht invitation from a silver-bearded stranger who seems equal parts charming, reckless, and impossible to read. The chemistry is immediate. The fallout lasts years.",
    mantra: "Everyone has doubts. Roxy doesn't. It'll be fine.",
    cliffhanger: "One lie sends Ryder running.",
  },
  {
    id: "S2",
    title: "S2 – The Villain Era<br />(Sep 2023–Mar 2024)",
    description:
      "Roxy tries to move on while Ryder cycles back into a previous relationship already collapsing under its own toxicity. Even with a protection order in place, the surveillance never really stops. Story views become intelligence gathering. Silence becomes strategy. Every interaction starts feeling loaded. Then he calls.",
    mantra: "The chaos escalates faster than she can reframe it—but Roxy keeps moving. It'll be fine... right?",
    cliffhanger: "She answers anyway.",
  },
  {
    id: "S3",
    title: "S3 – The Reconciliation<br />(Apr–Sep 2024)",
    description:
      "Privately, they're inseparable. Publicly, they're \"just friends.\" The season spirals through luxury trips, emotional whiplash, strategic distance, and increasingly blurred loyalty lines. St. Thomas. A hospitalization back home. A DJ pool party that ends badly.",
    mantra: "She knows better now. She goes back anyway. It'll be fine—because she believes she can handle whatever comes next.",
    cliffhanger: "She keeps mistaking secrecy for safety.",
  },
  {
    id: "S4",
    title: "S4 – The Domestic Season<br />(Oct 2024–Jan 2025)",
    description:
      "Matching smart homes. Shared routines. Dogs in pajamas. The illusion of permanence. For the first time, it almost feels normal. Which makes what comes next far more dangerous.",
    mantra: "The calm feels earned. Almost convincing. It'll be fine—because not believing that would require stopping.",
    cliffhanger: "They stop acting like they're dating and start acting married.",
  },
  {
    id: "S5",
    title: "S5 – The Unraveling<br />(Dec 2024–May 2025)",
    description:
      "The cracks stop hiding. Other women appear. Stories stop matching. The manipulation gets harder to explain away. What once felt intoxicating now feels impossible to control.",
    mantra: "The cracks spread faster than the reframes. For the first time, \"it'll be fine\" sounds less like confidence and more like a gamble.",
    cliffhanger: "For the first time, she wonders if love and chaos have become the same thing.",
  },
  {
    id: "S6",
    title: "S6 – The Breakdown<br />(May–Oct 2025)",
    description:
      "The season begins with a SWAT team and ends with a courtroom. Public collapse replaces private dysfunction. The consequences become impossible to contain. For the first time, optimism isn't enough to save her.",
    mantra: "Roxy keeps moving forward—but this time, optimism isn't enough. It'll be fine... until it isn't.",
    cliffhanger: "She finally sees him clearly.",
    hoverText: "This is where it all implodes. For him.",
  },
  {
    id: "S7",
    title: "S7 – The New Beginning<br />(Oct–Nov 2025)",
    description:
      "After years of chaos, Roxy tries something entirely different: a powerful, intelligent man who offers structure, consistency, and control. At first, it feels safer. Then the control stops feeling metaphorical. What begins as stability slowly slides into psychological dominance, rigid expectations, and a version of intimacy that starts looking less like love and more like ownership.",
    mantra: "This time, \"it'll be fine\" isn't reassurance. It's assessment.",
    cliffhanger: "The safest man in the room may be the scariest one yet.",
  },
  {
    id: "S8",
    title: "S8 – The Empire<br />(NOV 2025 – FEB 2026)",
    description:
      "Roxy throws herself completely into building a future that no longer depends on anyone else. The businesses multiply. The workload becomes relentless. The image looks successful from the outside. Behind the scenes, the money isn't coming fast enough and financial collapse starts creeping closer. Right when she's running out of options, the phone rings.",
    mantra: "Roxy keeps going. It'll be fine — even when the math says otherwise.",
    cliffhanger: "This time, he says he wants to help.",
  },
  {
    id: "S9",
    title: "S9 – THE RETURN<br />(MAR–MAY 2026)",
    description:
      "He calls. She answers. What begins as reconciliation turns into a blurred domestic arrangement involving his ex-girlfriend — a woman already facing recent assault charges — collapsing boundaries, and a promise that should never have been broken. When violence enters the home, the central question of the series changes: was he ever protecting her at all?",
    mantra: "This time, \"it'll be fine\" isn't a mantra. It's a verdict.",
    cliffhanger: "The wrong person stayed.",
    comingSoon: true,
  },
];

function SeasonCard({ season }: { season: typeof seasons[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: "0.75rem",
        padding: "1rem 1.1rem",
        background: "linear-gradient(145deg, rgba(15,23,42,0.98), rgba(9,9,11,0.98))",
        border:
          season.id === "S9"
            ? "1px solid rgba(254,205,211,0.4)"
            : season.id === "S6"
            ? "1px solid rgba(254,205,211,0.25)"
            : "1px solid rgba(148,163,253,0.16)",
        boxShadow:
          season.id === "S9"
            ? "0 14px 32px rgba(254,205,211,0.15)"
            : season.id === "S6"
            ? "0 14px 32px rgba(254,205,211,0.08)"
            : "0 14px 32px rgba(15,23,42,0.9)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        position: "relative" as const,
        display: "flex",
        flexDirection: "column" as const,
        height: "100%",
      }}
    >
      {season.hoverText && isHovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(2, 8, 23, 0.95)",
            borderRadius: "0.75rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <p
            style={{
              color: "#fecdd3",
              fontSize: "1.1rem",
              fontWeight: 600,
              fontStyle: "italic",
              textAlign: "center",
              padding: "1rem",
            }}
          >
            {season.hoverText}
          </p>
        </div>
      )}

      <h3
        style={{
          fontSize: "0.9rem",
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#fecdd3",
          margin: 0,
          minHeight: "2.5rem",
        }}
        dangerouslySetInnerHTML={{ __html: season.title }}
      />

      <p
        style={{
          marginTop: "0.5rem",
          marginBottom: "0.5rem",
          fontSize: "0.84rem",
          color: "#d1d5db",
          lineHeight: 1.5,
          display: "-webkit-box",
          WebkitLineClamp: 6,
          WebkitBoxOrient: "vertical" as const,
          overflow: "hidden",
          minHeight: "7.6rem",
        }}
      >
        {season.description}
      </p>

      <p
        style={{
          margin: "0.4rem 0",
          fontSize: "0.78rem",
          color: "#e5e7eb",
          fontStyle: "italic",
          borderLeft: "2px solid rgba(254,205,211,0.4)",
          paddingLeft: "0.6rem",
          lineHeight: 1.45,
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical" as const,
          overflow: "hidden",
          minHeight: "4.5rem",
        }}
      >
        {season.mantra}
      </p>

      <div
        style={{
          width: "100%",
          height: "180px",
          marginTop: "0.5rem",
          marginBottom: "0.5rem",
          borderRadius: "0.5rem",
          overflow: "hidden",
        }}
      >
        <img
          src={`/images/season_${season.id[1]}.jpg`}
          alt={season.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }}
        />
      </div>

      <p
        style={{
          margin: 0,
          marginTop: "auto",
          fontSize: "0.78rem",
          color: season.id === "S9" ? "#fecdd3" : "#9ca3af",
          fontStyle: "italic",
          lineHeight: 1.4,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical" as const,
          overflow: "hidden",
          minHeight: "2.2rem",
        }}
      >
        {season.cliffhanger}
      </p>
    </div>
  );
}

export default function SeriesOverviewPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "2.5rem 1.75rem 2rem",
        backgroundColor: "#020817",
        color: "#e5e7eb",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "960px",
          lineHeight: 1.6,
        }}
      >
        {/* Back nav */}
        <div style={{ marginBottom: "1.5rem" }}>
          <Link
            href="/itll-be-fine"
            style={{
              color: "#9ca3af",
              textDecoration: "none",
              fontSize: "0.85rem",
              letterSpacing: "0.03em",
            }}
          >
            ← It&apos;ll Be Fine
          </Link>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "2.15rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: "#fecdd3",
            marginBottom: "0.25rem",
          }}
        >
          {"It'll Be Fine."}
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "#e5e7eb",
            fontStyle: "italic",
            marginBottom: "0.75rem",
            letterSpacing: "0.03em",
          }}
        >
          Bad ideas. Bigger adventures.
        </p>

        {/* Interrupt line */}
        <p
          style={{
            fontSize: "0.95rem",
            color: "#fecdd3",
            fontStyle: "italic",
            marginBottom: "1rem",
          }}
        >
          Everything below actually happened. Every escalation is documented.
        </p>

        <p
          style={{
            marginTop: 0,
            marginBottom: "1.25rem",
            fontSize: "0.96rem",
            color: "#d1d5db",
          }}
        >
          A woman rebuilding her life gets pulled into a two-year relationship built on yacht culture, blurred boundaries, emotional surveillance, and modern communication warfare. FaceTime becomes intimacy. Story views become intelligence gathering. Leaving someone on unread becomes punishment. What begins as escape spirals into obsession, manipulation, public collapse, and a final betrayal disguised as love. A nine-season series based on the true story of a woman who keeps trying to leave — and a man who keeps calling her back.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "0.75rem",
          }}
        >
          <Link
            href="/pilot-script"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "#fecdd3",
              color: "#020817",
              fontWeight: 600,
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "0.5rem",
            }}
          >
            Read the Pilot Script
          </Link>
          <a
            href="/Itll_Be_Fine_Pitch.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.5rem",
              backgroundColor: "transparent",
              color: "#fecdd3",
              fontWeight: 600,
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "0.5rem",
              border: "1px solid #fecdd3",
            }}
          >
            View Pitch Deck
          </a>
        </div>

        {/* Legal note */}
        <p
          style={{
            fontSize: "0.75rem",
            color: "#6b7280",
            fontStyle: "italic",
            marginBottom: "1.5rem",
          }}
        >
          Industry access granted selectively due to ongoing legal sensitivity.
        </p>

        {/* Season Arcs header */}
        <h2
          style={{
            fontSize: "0.9rem",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#fecdd3",
            marginTop: "1.25rem",
            marginBottom: "0.75rem",
          }}
        >
          Season Arcs
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {seasons.map((season) => (
            <SeasonCard key={season.id} season={season} />
          ))}
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: "1.5rem",
            fontSize: "0.75rem",
            color: "#6b7280",
            borderTop: "1px solid rgba(148,163,253,0.12)",
            paddingTop: "0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          <div>
            <Link href="/itll-be-fine" style={{ color: "#9ca3af", textDecoration: "none" }}>
              ← It&apos;ll Be Fine
            </Link>
          </div>
          <div>
            © 2026 Kettering Productions LLC · All Rights Reserved · Christy Kettering ·{" "}
            <a href="mailto:christy@ketteringproductions.com" style={{ color: "#9ca3af", textDecoration: "none" }}>
              christy@ketteringproductions.com
            </a>{" "}
            ·{" "}
            <a href="https://www.ketteringproductions.com" style={{ color: "#9ca3af", textDecoration: "none" }}>
              www.ketteringproductions.com
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
