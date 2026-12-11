"use client";

import type { ReactNode } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider, type ThemeConfig } from "antd";

// Same values as the colour tokens and the field utility in globals.css
const THEME: ThemeConfig = {
  token: {
    colorPrimary: "#0066cc",
    colorText: "#091c3a",
    // --color-muted: placeholder text needs 4.5:1 contrast on white
    colorTextPlaceholder: "#52647a",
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
};

/**
 * antd, for the pages whose forms use its Select: home (quote and contact forms) and contact.
 * Wrapping only those pages keeps antd's code and styles out of every other page.
 */
export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <AntdRegistry layer>
      <ConfigProvider theme={THEME}>
        {/* No wrapper element: App only gives the forms message() with this theme */}
        <App component={false}>{children}</App>
      </ConfigProvider>
    </AntdRegistry>
  );
}
