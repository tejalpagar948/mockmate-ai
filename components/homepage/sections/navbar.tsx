"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines, Menu, X } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { NAV_LINKS } from "../utils/constants";
import { useInterviewModal } from "@/app/context/interview-modal-context";
import { useUser } from "@clerk/nextjs";
type NavbarProps = {
  variant?: "landing" | "dashboard";
};

export default function Navbar({
  variant = "landing",
}: NavbarProps) {
  const { openModal } = useInterviewModal();
  const { user } = useUser()
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isLanding = variant === "landing";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Only real routes can be "current"; hash links point at homepage sections.
  const isActive = (href: string) => !href.includes("#") && pathname === href;

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal-line bg-charcoal">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-accent/60 bg-charcoal-elevated text-accent">
            <AudioLines className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span
            className={`whitespace-nowrap font-display text-warm-white ${
              isLanding ? "text-title-md font-semibold" : "text-headline-sm font-bold"
            }`}
          >
            Mock Mate AI
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1 text-label-lg font-semibold transition-colors duration-150 ${
                  active ? "text-warm-white" : "text-stone-muted hover:text-warm-white"
                }`}
              >
                {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-3">
          {isLanding ? (
            <>
              {!user && <Link
                href="/sign-in"
                className="hidden text-label-lg font-semibold text-stone-muted transition-colors hover:text-warm-white sm:block"
              >
                Log in
              </Link>}

              <button
                type="button"
                onClick={openModal}
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-accent bg-charcoal-elevated px-3 py-2 text-label-lg font-semibold text-warm-white transition-colors duration-150 hover:bg-accent hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent transition-colors group-hover:bg-charcoal" aria-hidden="true" />
                <span className="sm:hidden">Start free</span>
                <span className="hidden sm:inline">Start Free Interview</span>
              </button>
            </>
          ) : (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-9 w-9 border border-charcoal-line",
                },
              }}
            />
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-charcoal-line text-stone-muted transition-colors hover:bg-charcoal-elevated hover:text-warm-white lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-charcoal-line bg-charcoal-surface shadow-2xl shadow-black/40 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-md px-3 py-3 text-label-lg font-semibold transition-colors hover:bg-charcoal-elevated hover:text-warm-white ${
                  isActive(link.href) ? "text-warm-white" : "text-stone-muted"
                }`}
              >
                {link.label}
              </a>
            ))}
            {isLanding && !user && (
              <Link
                href="/sign-in"
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-3 text-label-lg font-semibold text-stone-muted transition-colors hover:bg-charcoal-elevated hover:text-warm-white sm:hidden"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
