import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, App as AntdApp } from "antd";
import { MotionConfig } from "motion/react";
import StoreProvider from "@/redux/StoreProvider";
import { OPEN_GRAPH, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/config/site";
import "./globals.css";

// One family for the whole site: Geist (variable font, every weight from one file).
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // "./" resolves to each page's own URL, so every page gets its own canonical.
  alternates: { canonical: "./" },
  // The share image is app/opengraph-image.jpg; pages with their own photo override it.
  openGraph: OPEN_GRAPH,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#071a3d" };

// Dev only: some browser extensions (e.g. VPN and ad-block add-ons) stamp bis_* attributes on every
// element before React loads, which makes the dev overlay report a hydration mismatch. Strip them as
// they appear. Errors thrown by extension scripts (chrome-extension:// stacks) are also kept out of the
// overlay; they are not the site's errors. Production builds ship without this script.
const STRIP_EXTENSION_ATTRIBUTES = `(function(){var ext=function(e){var r=e.reason||e.error;var s=(r&&r.stack)||"";return (e.filename||"").indexOf("-extension://")>0||s.indexOf("-extension://")>0};
var mute=function(e){if(ext(e)){e.stopImmediatePropagation();e.preventDefault()}};
addEventListener("error",mute,true);addEventListener("unhandledrejection",mute,true);
var bad=function(n){return n.indexOf("bis_")===0||n.indexOf("__processed_")===0};
var clean=function(el){if(!el.attributes)return;for(var i=el.attributes.length-1;i>=0;i--){if(bad(el.attributes[i].name))el.removeAttribute(el.attributes[i].name)}};
var sweep=function(root){clean(root);var all=root.querySelectorAll?root.querySelectorAll("*"):[];for(var i=0;i<all.length;i++)clean(all[i])};
sweep(document.documentElement);
new MutationObserver(function(list){for(var i=0;i<list.length;i++){var m=list[i];if(m.type==="attributes")clean(m.target);else for(var j=0;j<m.addedNodes.length;j++)if(m.addedNodes[j].nodeType===1)sweep(m.addedNodes[j])}}).observe(document.documentElement,{attributes:true,childList:true,subtree:true});})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      {process.env.NODE_ENV === "development" && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: STRIP_EXTENSION_ATTRIBUTES }} />
        </head>
      )}
      <body className="antialiased bg-white text-ink">
        <AntdRegistry layer>
          <ConfigProvider
            theme={{
              // Same values as the colour tokens and the field utility in globals.css
              token: {
                colorPrimary: "#0066cc",
                colorText: "#091c3a",
                colorTextPlaceholder: "#7c92ad",
                colorBorder: "#c9dcf3",
                borderRadius: 12,
                fontFamily: "var(--font-geist), ui-sans-serif, system-ui, sans-serif",
              },
              components: {
                // A large select matches a native field: 48px high, 15px text, 4px soft focus ring
                Select: {
                  controlHeightLG: 48,
                  fontSizeLG: 15,
                  activeBorderColor: "#0066cc",
                  hoverBorderColor: "rgba(0, 102, 204, 0.45)",
                  activeOutlineColor: "rgba(0, 102, 204, 0.12)",
                  controlOutlineWidth: 4,
                },
              },
            }}
          >
            <AntdApp>
              <StoreProvider>
                <MotionConfig reducedMotion="user">{children}</MotionConfig>
              </StoreProvider>
            </AntdApp>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
