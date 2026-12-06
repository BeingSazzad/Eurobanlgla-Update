"use client";

import React from "react";
import { Modal } from "antd";
import { ShieldCheck } from "lucide-react";
import { LEGAL_DOCUMENTS } from "@/Mockdata";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openLegalModal } from "@/redux/slices/travelSlice";

export default function LegalNoticeModal() {
  const dispatch = useAppDispatch();
  const activeKey = useAppSelector((state) => state.travel.activeLegalDoc);
  const doc = activeKey ? LEGAL_DOCUMENTS[activeKey] : null;

  return (
    <Modal
      open={Boolean(doc)}
      onCancel={() => dispatch(openLegalModal(null))}
      footer={null}
      width={560}
      centered
      destroyOnHidden
    >
      {doc && (
        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
            <ShieldCheck className="h-4 w-4" />
            <span>{doc.subtitle}</span>
          </div>
          <h3 className="mt-2 font-display text-[24px] font-bold text-[#091c3a] leading-tight">
            {doc.title}
          </h3>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#334155]">
            {doc.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex justify-end border-t border-[#1558b0]/10 pt-4">
            <button
              type="button"
              onClick={() => dispatch(openLegalModal(null))}
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#0066cc] px-6 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
