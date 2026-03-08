import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Kettering Productions",
  description: "Same universe. Different vessels. Three original series from Kettering Productions LLC.",
  icons: {
    icon: "/favicon.ico",
  },
};

const pillars = [
  {
    title: "It'll Be Fine.",
    genre: "8-Season Scripted Dramedy",
    hook: "Bad Ideas. Bigger Adventures.",
    href: "/itll-be-fine",
  },
  {
    title: "Tangled Waters",
    genre: "4-Season Scripted Mystery Dramedy",
    hook: "What happens at sea… doesn't always come back.",
    href: "/tangled-waters",
  },
  {
    title: "WTF Just Happened",
    genre: "Four-Book Fiction Series",
    hook: "Fiction. Loosely. Don't ask questions.",
    href: "/wtf-just-happened",
  },
];

export default function Home() {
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
      {/* Logo */}
      <header
        style={{
          marginTop: "clamp(0.5rem, 2vh, 1rem)",
          marginBottom: "clamp(1.5rem, 4vh, 2.5rem)",
          textAlign: "center",
        }}
      >
        <Link href="/" style={{ display: "inline-flex", alignItems: "center" }}>
          <Image
            src="/brand/kettering-logo-rose.svg"
            alt="Kettering Productions"
            width={380}
            height={95}
            priority
            style={{ display: "block" }}
          />
        </Link>
        <p
          style={{
            fontSize: "clamp(0.95rem, 2.2vw, 1.1rem)",
            color: "#9ca3af",
            fontStyle: "italic",
            marginTop: "0.75rem",
            letterSpacing: "0.04em",
          }}
        >
          Same universe. Different vessels.
        </p>
      </header>

      {/* Cinematic image strip — full bleed */}
      <div
        style={{
          alignSelf: "stretch",
          height: "220px",
          overflow: "hidden",
          marginBottom: "2.5rem",
          marginLeft: "calc(-1 * clamp(1.5rem, 4vw, 2.5rem))",
          marginRight: "calc(-1 * clamp(1.5rem, 4vw, 2.5rem))",
          position: "relative",
        }}
      >
        <img
          src="/images/marina-hero2.jpg"
          alt=""
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 60%",
            display: "block",
          }}
        />
        {/* Fade-to-dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, #0a0a0f 100%)",
          }}
        />
      </div>

      {/* 3 Pillar Tiles */}
      <section
        style={{
          width: "100%",
          maxWidth: "900px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}
      >
        {pillars.map((pillar) => (
          <Link
            key={pillar.href}
            href={pillar.href}
            className="pillar-tile"
            style={{
              display: "block",
              textDecoration: "none",
              padding: "2rem 1.5rem",
              border: "1px solid",
              borderRadius: "12px",
              background: "linear-gradient(145deg, rgba(15,23,42,0.9), rgba(9,9,11,0.9))",
            }}
          >
            <h2
              style={{
                fontSize: "clamp(1.3rem, 3vw, 1.6rem)",
                fontWeight: 600,
                color: "#fecdd3",
                marginBottom: "0.4rem",
                letterSpacing: "0.03em",
              }}
            >
              {pillar.title}
            </h2>
            <p
              style={{
                fontSize: "0.8rem",
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "0.75rem",
              }}
            >
              {pillar.genre}
            </p>
            <p
              style={{
                fontSize: "clamp(0.95rem, 2vw, 1.05rem)",
                color: "#d1d5db",
                fontStyle: "italic",
                lineHeight: 1.6,
                marginBottom: "1.25rem",
              }}
            >
              {pillar.hook}
            </p>
            <span
              style={{
                fontSize: "0.85rem",
                color: "#fecdd3",
                letterSpacing: "0.05em",
              }}
            >
              Explore →
            </span>
          </Link>
        ))}
      </section>

      {/* Footer */}
      <footer
        style={{
          fontSize: "0.8rem",
          color: "#9ca3af",
          textAlign: "center",
          marginTop: "auto",
          paddingTop: "1rem",
          lineHeight: 1.8,
        }}
      >
        © 2026 <span style={{ color: "#fecdd3" }}>Kettering Productions LLC</span> · All Rights Reserved
        <br />
        <a
          href="mailto:info@ketteringproductions.com"
          style={{ color: "#fecdd3", textDecoration: "underline" }}
        >
          info@ketteringproductions.com
        </a>{" "}
        ·{" "}
        <a
          href="https://www.KetteringProductions.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#fecdd3", textDecoration: "underline" }}
        >
          www.KetteringProductions.com
        </a>
      </footer>
    </main>
  );
}
