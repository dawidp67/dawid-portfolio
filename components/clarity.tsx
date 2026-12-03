// Microsoft Clarity (heatmaps and session recordings). Loads only in production and only when
// NEXT_PUBLIC_CLARITY_ID is set. Form fields are masked: the inquiry form carries data-clarity-mask.
// The script id must not be "clarity": an element id becomes a global, which would hide window.clarity.
// Last changed: 2026-12-03

import Script from "next/script";

export const CLARITY_ID = process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_CLARITY_ID?.trim() : undefined;

export function Clarity() {
  if (!CLARITY_ID || !/^[a-z0-9]+$/i.test(CLARITY_ID)) return null;
  return (
    <Script id="ms-clarity-tag" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
    </Script>
  );
}
