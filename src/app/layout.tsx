import type { Metadata } from "next";
import { Workbench, Silkscreen, Courier_Prime } from "next/font/google";
import Script from "next/script";
import WebAwesomeLoader from "@/components/WebAwesomeLoader";
import KoFiWidget from "@/components/KoFiWidget";
import "./globals.css";

const workbench = Workbench({
  subsets: ["latin"],
  variable: "--font-workbench",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
});

export const metadata: Metadata = {
  title: "Bit Sloppy",
  description: "AI pipeline design, data architecture, and front-end builds using public data and open source tools.",
  openGraph: {
    title: "Bit Sloppy",
    description: "AI pipeline design, data architecture, and front-end builds using public data and open source tools.",
    url: "https://bitsloppy.com",
    siteName: "Bit Sloppy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${workbench.variable} ${silkscreen.variable} ${courierPrime.variable}`}
    >
      <head>
        {/* Web Awesome — default theme tokens */}
        <link
          rel="stylesheet"
          href="https://ka-f.webawesome.com/webawesome@3.14.0/styles/themes/default.css"
        />
        {/* Web Awesome — utility classes */}
        <link
          rel="stylesheet"
          href="https://ka-f.webawesome.com/webawesome@3.14.0/styles/utilities.css"
        />
      </head>
      <body>
        {/* Injects WA component loader as type="module" script */}
        <WebAwesomeLoader />
        <KoFiWidget />
        {children}
      </body>
      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-FK72VFXQK8"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-FK72VFXQK8');
        `}
      </Script>
    </html>
  );
}
