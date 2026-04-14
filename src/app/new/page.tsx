"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, User, Briefcase, Building2, Link2, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createCard } from "@/app/actions";

export default function NewCardPage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [slug, setSlug] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [error, setError] = useState("");

  function handleNameChange(value: string) {
    setName(value);
    const parts = value.trim().toLowerCase().split(/\s+/);
    if (parts.length >= 2) {
      setSlug(parts[0][0] + parts[parts.length - 1]);
    } else if (parts.length === 1 && parts[0]) {
      setSlug(parts[0]);
    } else {
      setSlug("");
    }
  }

  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  async function handleSubmit(formData: FormData) {
    setError("");
    const result = await createCard(formData);
    if (result?.error) {
      setError(result.error);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-[#1a1a4e] px-8 py-6">
        <div className="mx-auto flex max-w-3xl items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-white/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gray-400">
              Nexus &bull; Card Admin
            </p>
            <h1 className="mt-1 text-xl font-semibold text-white">
              New Business Card
            </h1>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <form action={handleSubmit} className="rounded-xl bg-white p-6 ring-1 ring-gray-200 sm:p-8">
          {/* Live preview avatar */}
          <div className="mb-8 flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[rgb(0,149,255)] text-lg font-bold text-white">
              {initials || "?"}
            </div>
            {name && (
              <div className="text-center">
                <p className="text-base font-bold text-gray-900">{name}</p>
                {title && <p className="text-sm text-gray-500">{title}</p>}
                {slug && (
                  <p className="mt-0.5 font-mono text-xs text-gray-400">
                    /{slug}
                  </p>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-6">
            {/* Personal info section */}
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                Personal Information
              </legend>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <User className="h-4 w-4 text-gray-400" />
                  Full Name
                </label>
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder="Jordan Smith"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="title" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Briefcase className="h-4 w-4 text-gray-400" />
                  Role / Position
                </label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Senior CRM Strategist"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="department" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Building2 className="h-4 w-4 text-gray-400" />
                  Department
                </label>
                <Input
                  id="department"
                  name="department"
                  placeholder="Sales & Marketing Engineering"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="slug" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Link2 className="h-4 w-4 text-gray-400" />
                  Preview URL Slug
                </label>
                <div className="flex items-center gap-0">
                  <span className="flex h-10 items-center rounded-l-lg border border-r-0 border-input bg-gray-50 px-3 text-sm text-gray-500">
                    /
                  </span>
                  <Input
                    id="slug"
                    name="slug"
                    required
                    placeholder="jsmith"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                    className="h-10 rounded-l-none"
                  />
                </div>
              </div>
            </fieldset>

            <div className="border-t border-gray-100" />

            {/* Contact info section */}
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
                Contact Information
              </legend>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Mail className="h-4 w-4 text-gray-400" />
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jordan.smith@pfizer.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Phone className="h-4 w-4 text-gray-400" />
                  Phone
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (212) 733-2323"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="location" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  Location
                </label>
                <Input
                  id="location"
                  name="location"
                  placeholder="New York, NY"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="linkedin" className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <svg className="h-4 w-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </label>
                <Input
                  id="linkedin"
                  name="linkedin"
                  placeholder="linkedin.com/in/jordansmith"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="h-10"
                />
              </div>
            </fieldset>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link href="/">
              <Button type="button" variant="outline" className="w-full font-bold sm:w-auto">
                Cancel
              </Button>
            </Link>
            <Button type="submit" className="w-full bg-[rgb(0,149,255)] font-bold text-white hover:bg-[rgb(0,130,225)] sm:w-auto">
              Create Card
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
