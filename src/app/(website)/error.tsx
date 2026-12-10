"use client";

import { PHONE_HREF } from "@/config/contact";
import { useEffect } from "react";
import StatusScreen, { STATUS_PRIMARY, STATUS_SECONDARY } from "@/components/ui/StatusScreen";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-navy-deep pb-8">
      <StatusScreen
        title="Something went wrong"
        message={"This page did not load correctly. Try again, or call us on +33\u00a09\u00a060\u00a041\u00a094\u00a087."}
      >
        <button type="button" onClick={() => retry()} className={STATUS_PRIMARY}>
          Try again
        </button>
        <a href={PHONE_HREF} className={STATUS_SECONDARY}>
          Call us
        </a>
      </StatusScreen>
    </div>
  );
}
