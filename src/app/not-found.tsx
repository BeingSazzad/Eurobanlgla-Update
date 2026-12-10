import type { Metadata } from "next";
import Link from "next/link";
import WebsiteLayout from "./(website)/layout";
import StatusScreen, { STATUS_PRIMARY } from "@/components/ui/StatusScreen";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <WebsiteLayout>
      <StatusScreen
        code="404"
        title="Page not found"
        message="The page you opened does not exist or has moved."
      >
        <Link href="/" className={STATUS_PRIMARY}>
          Back to home
        </Link>
      </StatusScreen>
    </WebsiteLayout>
  );
}
