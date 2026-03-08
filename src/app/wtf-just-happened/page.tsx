import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "WTF Just Happened | Kettering Productions",
  description: "Four-Book Fiction Series. Fiction. Loosely. Don't ask questions.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function WTFJustHappenedPage() {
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
            WTF Just Happened
          </h1>

          <p
            style={{
              fontSize: "clamp(0.85rem, 1.8vw, 0.95rem)",
              color: "#9ca3af",
              fontStyle: "italic",
              marginBottom: "0.75rem",
            }}
          >
            Four-Book Fiction Series · Kettering Productions LLC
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
            Fiction. Loosely. Don&apos;t ask questions.
          </p>
        </section>

        {/* Book Cover — above the fold, centered */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "2.5rem",
          }}
        >
          <Image
            src="/wtf-cover.png"
            alt="WTF Just Happened — Book Cover"
            width={480}
            height={720}
            priority
            style={{
              borderRadius: "8px",
              objectFit: "cover",
              width: "min(100%, 380px)",
              height: "auto",
              display: "block",
              boxShadow: "0 16px 48px rgba(254,205,211,0.15)",
            }}
          />
        </div>

        {/* Description */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 2rem",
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
            A four-book fiction series following Roxy Star — tech consultant, single mother of three, and a woman who built an entire life on the principle of &ldquo;say yes first, figure it out later.&rdquo;
          </p>
          <p
            style={{
              fontSize: "clamp(1rem, 2.4vw, 1.15rem)",
              lineHeight: 1.75,
              color: "#d1d5db",
            }}
          >
            Book 1 centers on the relationship at the heart of everything: two people who independently built the same life three hours apart, and what happened when they finally collided.
          </p>
        </section>

        {/* The Voice */}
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
            The Voice
          </h2>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 1.8,
              color: "#d1d5db",
            }}
          >
            Conversational and unflinching. Told the way Roxy would actually tell it — with zero therapy-speak and a mic drop at the end of every chapter.
          </p>
        </section>

        {/* The Series */}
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
            The Series
          </h2>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
              lineHeight: 1.8,
              color: "#d1d5db",
            }}
          >
            The arc traces the story of <em>It&apos;ll Be Fine</em> across four volumes — functioning both as a standalone read and as a companion to the scripted universe.
          </p>
        </section>

        {/* Status */}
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
            Status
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
            <li>Book 1: Nearly complete</li>
            <li>Book 2: In development</li>
            <li>Books 3–4: Outlined</li>
          </ul>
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
