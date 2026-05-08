import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDUFINTRA ",
  description: "EDUFINTRA ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/assets/images/favicon.png" type="image/x-icon" />
        <link rel="stylesheet" href="/assets/css/plugins.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body className="modern-agency">
        {children}

          {/* GSAP vendor scripts */}
        <Script src="/assets/js/vendor/gsap.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/ScrollTrigger.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/ScrollSmoother.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/ScrollToPlugin.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/SplitText.min.js" strategy="beforeInteractive" />
        {/* jQuery + Bootstrap + Swiper */}
        <Script src="/assets/js/vendor/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/vendor/swiper-bundle.min.js" strategy="beforeInteractive" />
        {/* Main template JS — runs after hydration */}
        <Script src="/assets/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
