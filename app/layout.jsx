import Script from "next/script";
import "./src/styles.css";

export const metadata = {
  title: "Field Notes — Issue 14, Autumn 2026",
  description:
    "A sample editorial publication: long-form essays, walks and interviews. Fictional magazine, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#f6f0e4"
};

const motionBoot = `if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) { document.documentElement.classList.add("has-motion"); }`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="field-notes-motion" strategy="beforeInteractive">
          {motionBoot}
        </Script>
        {children}
        <noscript>Field Notes needs JavaScript for the issue filter and subscribe form.</noscript>
      </body>
    </html>
  );
}
