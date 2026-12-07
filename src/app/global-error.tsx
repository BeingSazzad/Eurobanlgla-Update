"use client";

// Replaces the root layout, so it brings its own document and styles.
import StatusScreen, { STATUS_PRIMARY } from "@/components/ui/StatusScreen";
import "./globals.css";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#071a3d] antialiased">
        <title>Something went wrong | Euro Bangla Travels</title>
        <StatusScreen
          title="Something went wrong"
          message={"The site did not load correctly. Try again, or call us on +33\u00a09\u00a060\u00a041\u00a094\u00a087."}
        >
          <button type="button" onClick={() => retry()} className={STATUS_PRIMARY}>
            Try again
          </button>
        </StatusScreen>
      </body>
    </html>
  );
}
