import Link from "next/link";
import { Search, QrCode, ExternalLink, Pencil, Copy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getAllCards } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function Home() {
  const cards = getAllCards();
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-[#1a1a4e] px-8 py-6">
        <div className="mx-auto flex max-w-3xl items-start justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.25em] text-gray-400 uppercase">
              Nexus &bull; Card Admin
            </p>
            <h1 className="mt-1 text-xl font-semibold text-white">
              Digital Business Cards
            </h1>
            <p className="mt-0.5 text-sm text-gray-400">
              Manage cards for colleagues and CFCs
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-600 text-sm font-medium text-white">
            Pf
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        {/* Search bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or slug..."
            className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Card list */}
        <div className="flex flex-col gap-4">
          {cards.map((card) => (
            <Card key={card.slug} className="gap-3 px-4 py-4 sm:px-6 sm:py-5">
              {/* Top row: avatar + info */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgb(0,149,255)] text-xs font-semibold text-white sm:h-12 sm:w-12 sm:text-sm"
                >
                  {card.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold leading-snug text-gray-900">
                    {card.name}
                  </p>
                  <p className="text-sm text-gray-500">{card.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-gray-400">
                    /{card.slug}
                  </p>
                </div>
              </div>

              {/* Actions — stack on mobile, inline on sm+ */}
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <Button
                  className="bg-[rgb(0,149,255)] px-3 font-bold text-white hover:bg-[rgb(0,130,225)]"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  Share QR
                </Button>
                <Link href={`/${card.slug}`}>
                  <Button variant="outline" className="px-3 font-bold">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                </Link>
                <Button variant="outline" className="px-3 font-bold">
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </Button>
                <Button variant="outline" className="px-3 font-bold">
                  <Copy className="h-3.5 w-3.5" />
                  Copy URL
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Add new card */}
        <Link
          href="/new"
          className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 text-sm font-medium text-gray-400 transition-colors hover:border-gray-400 hover:text-gray-500"
        >
          <Plus className="h-4 w-4" />
          Add new card
        </Link>
      </main>
    </div>
  );
}
