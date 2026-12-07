import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/archivo/800.css";
import { DocsMotion } from "@/components/DocsMotion";
import "./globals.css";

const SITE_DESCRIPTION =
  "Check whether your work was reused, and get evidence anyone can verify. Traceweave is an open specification with free tools for source code and plain-text writing, and by default it runs on your own machine.";

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.traceweave.org"),
  title: {
    default: "Traceweave — Experimental Content-Recognition Specification",
    template: "%s — Traceweave",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Traceweave — Experimental Content-Recognition Specification",
    description: SITE_DESCRIPTION,
    type: "website",
    url: "https://docs.traceweave.org",
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "-IPyg_NLzCVoP4Do0sTipMdGrcSmx-b_D8wxAGjufO0",
  },
};

const GA_MEASUREMENT_ID = "G-17KBP81X68";
const CLARITY_PROJECT_ID = "zl09brad3y";
const CF_BEACON_TOKEN = "63a734d30d4d4c4784ba55b2c6f9ff98";

const THEME_INIT_SCRIPT = `(function(){try{var m=localStorage.getItem("traceweave-theme");if(m==="light"||m==="dark"){document.documentElement.setAttribute("data-theme",m);}if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("has-motion");setTimeout(function(){document.documentElement.classList.add("hero-entered");},1500);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <DocsMotion />
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
            <Script id="microsoft-clarity" strategy="afterInteractive">
              {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");`}
            </Script>
            <Script
              src="https://static.cloudflareinsights.com/beacon.min.js"
              data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
