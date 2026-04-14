import fs from "fs";
import path from "path";
import Papa from "papaparse";

export interface CardData {
  name: string;
  title: string;
  department: string;
  slug: string;
  initials: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
}

const CSV_PATH = path.join(process.cwd(), "data", "cards.csv");

export function getAllCards(): CardData[] {
  const csv = fs.readFileSync(CSV_PATH, "utf-8");
  const result = Papa.parse<CardData>(csv, {
    header: true,
    skipEmptyLines: true,
  });
  return result.data;
}

export function getCardBySlug(slug: string): CardData | undefined {
  return getAllCards().find((c) => c.slug === slug);
}

export function addCard(card: CardData): void {
  const cards = getAllCards();

  // Generate initials from name
  card.initials = card.name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  cards.push(card);

  const csv = Papa.unparse(cards, {
    columns: [
      "name",
      "title",
      "department",
      "slug",
      "initials",
      "email",
      "phone",
      "location",
      "linkedin",
    ],
  });
  fs.writeFileSync(CSV_PATH, csv + "\n", "utf-8");
}

export function slugExists(slug: string): boolean {
  return getAllCards().some((c) => c.slug === slug);
}
