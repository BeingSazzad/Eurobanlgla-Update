import { PILGRIMAGE_PLANS, PILGRIM_DOCUMENTS, getPilgrimagePlan, planFacts } from "@/data/hajj";
import { pdfResponse } from "@/lib/pdf";

export const dynamicParams = false;

// One PDF per package, made at build time
export function generateStaticParams() {
  return PILGRIMAGE_PLANS.map((p) => ({ plan: p.slug }));
}

/** The package on the agency letterhead, to read offline or share with family before booking. */
export async function GET(_request: Request, { params }: { params: Promise<{ plan: string }> }) {
  const plan = getPilgrimagePlan((await params).plan);
  if (!plan) return new Response("Not found", { status: 404 });

  return pdfResponse(`Euro Bangla Travel - ${plan.name}.pdf`, {
    title: plan.name,
    subtitle: plan.summary,
    blocks: [
      { type: "facts", items: [["From, per person", plan.price], ...planFacts(plan)] },
      { type: "heading", text: "About this package" },
      { type: "text", text: plan.about },
      { type: "heading", text: "Package highlights" },
      { type: "list", items: plan.highlights },
      { type: "heading", text: "What’s included" },
      { type: "list", items: plan.included },
      { type: "heading", text: "Not included" },
      { type: "list", items: plan.notIncluded, muted: true },
      { type: "heading", text: "Documents you need" },
      { type: "checklist", items: PILGRIM_DOCUMENTS },
      { type: "heading", text: "Good to know" },
      { type: "text", text: plan.goodToKnow },
      { type: "small", text: "Booking and cancellation follow our terms and conditions and refund policy." },
    ],
  });
}
