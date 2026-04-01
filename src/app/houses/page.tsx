"use client";

import { useRouter } from "next/navigation";
import { House, HOUSES } from "@/lib/types";
import { useHouse } from "@/lib/hooks";
import Header from "@/components/Header";

const HOUSE_SIGILS: Record<House, string> = {
  stark: "\uD83D\uDC3A",
  targaryen: "\uD83D\uDC09",
  lannister: "\uD83E\uDD81",
  baratheon: "\uD83E\uDD8C",
  greyjoy: "\uD83E\uDD91",
  tyrell: "\uD83C\uDF39",
  martell: "\u2600\uFE0F",
};

export default function HousesPage() {
  const { house, setHouse } = useHouse();
  const router = useRouter();

  const handleSelect = (h: House) => {
    setHouse(h);
    router.push("/");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header house={house} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-parchment">
            Choose Your Allegiance
          </h2>
          <p className="mt-2 text-sm text-foreground/40">
            Your house determines the colors and spirit of your planner
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(HOUSES) as House[]).map((key) => {
            const h = HOUSES[key];
            const selected = house === key;
            const sigil = HOUSE_SIGILS[key];

            return (
              <button
                key={key}
                onClick={() => handleSelect(key)}
                className="parchment-card ember-glow group relative rounded-xl p-6 text-left transition-all"
                style={{
                  borderColor: selected ? h.primary : undefined,
                  boxShadow: selected ? `0 0 20px ${h.primary}30` : undefined,
                }}
              >
                {selected && (
                  <div
                    className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
                    style={{ backgroundColor: h.primary, color: "#1a1a2e" }}
                  >
                    &#10003;
                  </div>
                )}

                <div className="mb-3 text-4xl">{sigil}</div>

                <h3
                  className="font-serif text-lg font-bold"
                  style={{ color: h.primary }}
                >
                  {h.name}
                </h3>

                <p className="mt-1 text-xs italic text-foreground/40">
                  &ldquo;{h.words}&rdquo;
                </p>

                <div className="mt-4 flex gap-2">
                  <div
                    className="h-3 w-8 rounded-full"
                    style={{ backgroundColor: h.primary }}
                  />
                  <div
                    className="h-3 w-8 rounded-full"
                    style={{ backgroundColor: h.secondary }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
