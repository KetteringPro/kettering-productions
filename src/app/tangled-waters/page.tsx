import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Tangled Waters | Kettering Productions",
  description: "4-Season Scripted Mystery Dramedy. What happens at sea… doesn't always come back.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function TangledWatersPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #000000, #111827)",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "clamp(1.5rem, 4vw, 2.5rem)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "850px",
        }}
      >
        {/* Back nav */}
        <div style={{ marginBottom: "1.5rem" }}>
          <Link
            href="/"
            style={{
              color: "#9ca3af",
              textDecoration: "none",
              fontSize: "0.85rem",
              letterSpacing: "0.03em",
            }}
          >
            ← Kettering Productions
          </Link>
        </div>

        {/* Hero */}
        <section style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <h1
            style={{
              fontSize: "clamp(2rem, 6vw, 3.2rem)",
              fontWeight: 600,
              color: "#fecdd3",
              letterSpacing: "0.06em",
              marginBottom: "0.4rem",
              fontStyle: "italic",
              textShadow: "0 2px 8px rgba(0,0,0,0.8)",
            }}
          >
            Tangled Waters
          </h1>

          <p
            style={{
              fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)",
              color: "#9ca3af",
              fontStyle: "italic",
              marginBottom: "0.75rem",
            }}
          >
            4-Season Scripted Mystery Dramedy · Kettering Productions LLC
          </p>

          <p
            style={{
              fontSize: "clamp(1.1rem, 2.8vw, 1.4rem)",
              color: "#e5e7eb",
              fontStyle: "italic",
              fontWeight: 500,
              letterSpacing: "0.04em",
            }}
          >
            What happens at sea… doesn&apos;t always come back.
          </p>
        </section>

        {/* Primary hero image — pier/arrival shot */}
        <div
          style={{
            width: "100%",
            marginBottom: "0.5rem",
          }}
        >
          <Image
            src="/tangled-waters-pier.jpeg"
            alt="Carnival Sunshine docked at golden hour — the arrival, before anything goes wrong"
            width={1200}
            height={675}
            priority
            style={{
              borderRadius: "8px",
              objectFit: "cover",
              width: "100%",
              maxHeight: "380px",
              display: "block",
            }}
          />
        </div>
        <p
          style={{
            fontSize: "0.72rem",
            color: "#4b5563",
            fontStyle: "italic",
            textAlign: "right",
            marginBottom: "2.5rem",
          }}
        >
          Shot aboard Carnival Sunshine &amp; Carnival Miracle
        </p>

        {/* Logline */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 2.5rem",
            padding: "0 1rem",
          }}
        >
          <p
            style={{
              fontSize: "clamp(1rem, 2.4vw, 1.15rem)",
              lineHeight: 1.75,
              color: "#d1d5db",
              marginBottom: "1.25rem",
            }}
          >
            An anthology mystery dramedy set aboard cruise ships, where each season delivers a new voyage, a new ensemble, and a new mystery — with one woman at the center of chaos she didn&apos;t sign up for.
          </p>
          <p
            style={{
              fontSize: "clamp(1rem, 2.4vw, 1.15rem)",
              color: "#fecdd3",
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            <em>White Lotus</em> meets <em>Only Murders in the Building</em> meets <em>The Afterparty.</em>
          </p>
        </section>

        {/* The Format — with secondary night image */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 2rem",
            padding: "0 1rem",
          }}
        >
          <h2
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fecdd3",
              marginBottom: "0.75rem",
            }}
          >
            The Format
          </h2>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 1.8,
              color: "#d1d5db",
              marginBottom: "1rem",
            }}
          >
            Each season opens with someone missing and cuts back 72 hours to watch the mystery unfold in real time. The mystery type shifts every season — disappearance, con, double mystery, framing — so the audience never knows what they&apos;re watching until they&apos;re already hooked.
          </p>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 1.8,
              color: "#d1d5db",
              marginBottom: "1.5rem",
            }}
          >
            Roxy is the constant thread: the accidental investigator who notices what everyone else misses.
          </p>

          {/* Secondary image — night deck, moody */}
          <div style={{ width: "100%", marginBottom: "0.5rem" }}>
            <Image
              src="/tangled-waters-night.jpeg"
              alt="Night deck on Carnival Miracle — empty lounge chairs, moody blue lighting"
              width={1200}
              height={675}
              style={{
                borderRadius: "8px",
                objectFit: "cover",
                width: "100%",
                maxHeight: "320px",
                display: "block",
              }}
            />
          </div>
          <p
            style={{
              fontSize: "0.72rem",
              color: "#4b5563",
              fontStyle: "italic",
              textAlign: "right",
              marginBottom: "1.5rem",
            }}
          >
            Shot aboard Carnival Sunshine &amp; Carnival Miracle
          </p>
        </section>

        {/* The World */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 2rem",
            padding: "0 1rem",
          }}
        >
          <h2
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fecdd3",
              marginBottom: "0.75rem",
            }}
          >
            The World
          </h2>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 1.8,
              color: "#d1d5db",
            }}
          >
            Based on the creator&apos;s actual cruise experiences across 11+ voyages and 25+ countries. A companion series to <em>It&apos;ll Be Fine</em>, set in the same universe. Same creator. Same universe. Different vessels.
          </p>
        </section>

        {/* What's Ready */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 3rem",
            padding: "0 1rem",
          }}
        >
          <h2
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fecdd3",
              marginBottom: "0.75rem",
            }}
          >
            What&apos;s Ready
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 2,
              color: "#d1d5db",
            }}
          >
            <li>Season 1 pilot script — complete</li>
            <li>All 4 seasons fully outlined</li>
            <li>Complete character bibles</li>
            <li>Full episode structures</li>
            <li>Companion series to <em>It&apos;ll Be Fine</em> — cross-IP extensions built in</li>
          </ul>
        </section>

        {/* Pilot Script CTA */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 3rem",
            padding: "0 1rem",
          }}
        >
          <Link
            href="/tangled-waters/pilot-script"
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
          <p
            style={{
              fontSize: "0.75rem",
              color: "#6b7280",
              fontStyle: "italic",
              marginTop: "0.75rem",
            }}
          >
            Industry access granted selectively due to ongoing legal sensitivity.
          </p>
        </section>

        {/* Footer */}
        <footer
          style={{
            fontSize: "0.8rem",
            color: "#9ca3af",
            textAlign: "center",
            paddingTop: "1rem",
            lineHeight: 1.8,
            borderTop: "1px solid rgba(148,163,253,0.12)",
          }}
        >
          © 2026 <span style={{ color: "#fecdd3" }}>Kettering Productions LLC</span> · All Rights Reserved
          <br />
          <a
            href="mailto:info@ketteringproductions.com"
            style={{ color: "#fecdd3", textDecoration: "underline" }}
          >
            info@ketteringproductions.com
          </a>
        </footer>
      </div>
    </main>
  );
}
