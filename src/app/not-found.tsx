import type { Metadata } from "next";
import Link from "next/link";
import WebsiteLayout from "./(website)/layout";
import StatusScreen, { STATUS_PRIMARY, STATUS_SECONDARY } from "@/components/ui/StatusScreen";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <WebsiteLayout>
      <div className="bg-[#071a3d] pb-8">
        <StatusScreen
          code="404"
          title="Page not found"
          message="The page you opened does not exist or has moved."
        >
          <Link href="/" className={STATUS_PRIMARY}>
            Back to home
          </Link>
          <Link href="/hajj-umrah" className={STATUS_SECONDARY}>
            Hajj &amp; Umrah
          </Link>
          <Link href="/visa" className={STATUS_SECONDARY}>
            Visa help
          </Link>
          <Link href="/contact" className={STATUS_SECONDARY}>
            Contact us
          </Link>
        </StatusScreen>
      </div>
    </WebsiteLayout>
  );
}
