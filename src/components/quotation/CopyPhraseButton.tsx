"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyPhraseButton({ phrase }: { phrase: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(phrase);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-700"
    >
      {copied ? <Check size={14} className="text-indigo-600" /> : <Copy size={14} />}
      {copied ? "คัดลอกแล้ว" : "คัดลอกข้อความ"}
    </button>
  );
}
