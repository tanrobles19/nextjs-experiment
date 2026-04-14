import { notFound } from "next/navigation";
import { Mail, Phone, MapPin } from "lucide-react";
import { getCardBySlug } from "@/lib/data";
import { SaveContactButton } from "@/components/save-contact-button";

export const dynamic = "force-dynamic";

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const card = getCardBySlug(slug);

  if (!card) {
    notFound();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12 font-sans">
      <div className="flex w-full max-w-[420px] flex-col items-center">
        {/* Card */}
        <div className="w-full overflow-hidden rounded-3xl bg-gradient-to-b from-[#0d1148] via-[#152068] to-[#243590] shadow-[0_25px_60px_-12px_rgba(0,0,0,0.5)]">
          {/* Section 1 — Header / Identity */}
          <div className="flex flex-col items-center px-8 pt-6 pb-5">
            {/* Pfizer logo */}
            <div className="mb-6 flex w-full items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 text-white"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="text-sm font-semibold tracking-wide text-white">
                Pfizer
              </span>
            </div>

            {/* Avatar */}
            <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-sky-400 text-2xl font-bold text-white ring-[3px] ring-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
              {card.initials}
            </div>

            {/* Name & title */}
            <h1 className="mt-5 text-2xl font-bold text-white">{card.name}</h1>
            <p className="mt-1 text-sm font-medium text-blue-200">
              {card.title}
            </p>
            <p className="mt-0.5 text-xs text-blue-300/70">
              {card.department}
            </p>
          </div>

          {/* Section 2 — Contact Details */}
          <div className="mx-4 mb-3 rounded-2xl bg-white/[0.08] px-6 py-5 backdrop-blur-sm">
            <div className="flex flex-col gap-5">
              {/* Email */}
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-300/80" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300/80">
                    Email
                  </p>
                  <p className="text-sm text-white">{card.email}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-300/80" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300/80">
                    Phone
                  </p>
                  <p className="text-sm text-white">{card.phone}</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-300/80" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300/80">
                    Location
                  </p>
                  <p className="text-sm text-white">{card.location}</p>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-3.5">
                <svg
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blue-300/80"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-300/80">
                    LinkedIn
                  </p>
                  <p className="text-sm text-white">{card.linkedin}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3 — Actions */}
          <div className="flex flex-col gap-2.5 px-4 pb-6">
            <SaveContactButton card={card} />
          </div>
        </div>

        {/* Section 4 — Footer */}
        <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-400">
          Pfizer Digital Business Card
        </p>
      </div>
    </div>
  );
}
