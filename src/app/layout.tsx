import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ketteringproductions.com"),
  title: "Kettering Productions",
  description:
    "Same universe. Different vessels. Three original series from Kettering Productions LLC — It'll Be Fine, Tangled Waters, and WTF Just Happened.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Kettering Productions",
    description:
      "Same universe. Different vessels. Three original series from Kettering Productions LLC.",
    url: "https://ketteringproductions.com/",
    siteName: "Kettering Productions",
    images: [
      {
        url: "https://ketteringproductions.com/social-itll-be-fine.png",
        width: 1200,
        height: 630,
        alt: "Kettering Productions",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kettering Productions",
    description:
      "Same universe. Different vessels. Three original series from Kettering Productions LLC.",
    images: ["https://ketteringproductions.com/social-itll-be-fine.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-58JWF71Z2Z"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-58JWF71Z2Z');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}