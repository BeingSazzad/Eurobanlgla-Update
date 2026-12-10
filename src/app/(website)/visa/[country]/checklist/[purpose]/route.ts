import { OCCUPATIONS, VISA_COUNTRIES, checklistFor, getVisaCountry, purposesFor } from "@/data/visa";
import { pdfResponse, type Block } from "@/lib/pdf";

export const dynamicParams = false;

// One PDF per country and trip purpose, made at build time
export function generateStaticParams() {
  return VISA_COUNTRIES.flatMap((c) => purposesFor(c).map((p) => ({ country: c.slug, purpose: p.id })));
}

/** The visa checklist on the agency letterhead, with boxes to tick off on paper. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ country: string; purpose: string }> }
) {
  const { country: slug, purpose: id } = await params;
  const country = getVisaCountry(slug);
  const purpose = country && purposesFor(country).find((p) => p.id === id);
  if (!country || !purpose) return new Response("Not found", { status: 404 });

  const { route, documents, familyDocuments, showWorkProof } = checklistFor(country, purpose);
  const blocks: Block[] = [
    {
      type: "facts",
      items: [
        ["Visa type", route.visa],
        ["Stay", route.stay],
      ],
    },
  ];
  if (route.notice) blocks.push({ type: "note", text: route.notice });
  blocks.push({ type: "heading", text: "Documents you need" }, { type: "checklist", items: documents });
  if (familyDocuments.length > 0) {
    blocks.push({ type: "heading", text: "Visiting family? Add these" }, { type: "checklist", items: familyDocuments });
  }
  if (showWorkProof) {
    blocks.push(
      { type: "heading", text: "Proof of what you do" },
      { type: "checklist", items: OCCUPATIONS.map((o) => `${o.label}: ${o.proof}`) }
    );
  }
  blocks.push({
    type: "small",
    text: "Checked in December 2026. Rules can change; we confirm them with you before you apply. The embassy makes the decision.",
  });

  return pdfResponse(`Euro Bangla Travel - ${country.name} visa checklist (${purpose.label}).pdf`, {
    title: `${country.name} visa checklist`,
    subtitle: `For: ${purpose.label}`,
    blocks,
  });
}
