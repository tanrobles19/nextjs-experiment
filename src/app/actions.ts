"use server";

import { redirect } from "next/navigation";
import { addCard, slugExists } from "@/lib/data";

export async function createCard(formData: FormData) {
  const name = (formData.get("name") as string)?.trim();
  const title = (formData.get("title") as string)?.trim();
  const department = (formData.get("department") as string)?.trim();
  const slug = (formData.get("slug") as string)?.trim().toLowerCase();
  const email = (formData.get("email") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const location = (formData.get("location") as string)?.trim();
  const linkedin = (formData.get("linkedin") as string)?.trim();

  if (!name || !slug) {
    return { error: "Name and slug are required." };
  }

  if (slugExists(slug)) {
    return { error: `Slug "/${slug}" is already taken.` };
  }

  addCard({
    name,
    title: title || "",
    department: department || "",
    slug,
    initials: "",
    email: email || "",
    phone: phone || "",
    location: location || "",
    linkedin: linkedin || "",
  });

  redirect("/");
}
