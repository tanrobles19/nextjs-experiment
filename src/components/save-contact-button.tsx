"use client";

import { UserRoundPlus } from "lucide-react";
import type { CardData } from "@/lib/data";

export function SaveContactButton({ card }: { card: CardData }) {
  function handleSave() {
    const [firstName, ...rest] = card.name.split(" ");
    const lastName = rest.join(" ");

    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${lastName};${firstName};;;`,
      `FN:${card.name}`,
      `ORG:Pfizer Inc.;${card.department}`,
      `TITLE:${card.title}`,
      `TEL;TYPE=WORK,VOICE:${card.phone}`,
      `EMAIL;TYPE=WORK:${card.email}`,
      `ADR;TYPE=WORK:;;${card.location};;;;`,
      `URL:https://${card.linkedin}`,
      "END:VCARD",
    ].join("\n");

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${card.slug}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleSave}
      className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#0095FF] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_8px_24px_#0095ff4d] transition-all duration-200 hover:brightness-110"
    >
      <UserRoundPlus className="h-4 w-4" />
      Save to contacts
    </button>
  );
}
