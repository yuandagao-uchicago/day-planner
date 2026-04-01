"use client";

import Link from "next/link";
import { House, HOUSES } from "@/lib/types";

export default function Header({ house }: { house: House }) {
  const h = HOUSES[house];

  return (
    <header className="border-b border-parchment/20 px-6 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <span className="text-2xl">&#x1F5E1;&#xFE0F;</span>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-wide text-parchment">
              The Iron Planner
            </h1>
            <p className="text-xs text-parchment/50 italic">
              &ldquo;{h.words}&rdquo;
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            href="/houses"
            className="ember-glow rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            style={{
              color: h.primary,
              border: `1px solid ${h.primary}33`,
            }}
          >
            {h.name}
          </Link>
        </nav>
      </div>
    </header>
  );
}
