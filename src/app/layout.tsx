import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, App as AntdApp } from "antd";
import { MotionConfig } from "motion/react";
import StoreProvider from "@/redux/StoreProvider";
import "./globals.css";

// One family for the whole site: Geist (variable font, every weight from one file).
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Euro Bangla — Specialist in ethnic travel to South Asia & Sub-Saharan Africa",
  description:
    "Since 2012 in Paris, Euro Bangla Travels negotiates the best flights and accompanies families to Bangladesh, India, Sri Lanka and 16 countries across Sub-Saharan Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="antialiased bg-white text-[#091c3a]">
        <AntdRegistry layer>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#0066cc",
                borderRadius: 12,
                fontFamily: "var(--font-geist), ui-sans-serif, system-ui, sans-serif",
              },
              components: {
                Select: {
                  activeBorderColor: "#0066cc",
                  activeOutlineColor: "rgba(0, 102, 204, 0.16)",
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
