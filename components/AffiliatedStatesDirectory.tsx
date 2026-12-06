"use client";

import { useMemo, useState } from "react";
import { Search, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal, { StaggerGroup, StaggerItem } from "@/components/Reveal";
import { affiliatedStates, associationName } from "@/lib/affiliated-states";

function tel(phone: string) {
  return `tel:+91${phone.replace(/\D/g, "")}`;
}

export default function AffiliatedStatesDirectory() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return affiliatedStates;
    return affiliatedStates.filter((s) =>
      [s.state, associationName(s.state), s.president, s.secretary, s.address]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [q]);

  return (
    <section className="bg-charcoal-950 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker="Affiliated State Units"
          title={`${affiliatedStates.length} State Associations`}
        />

        <Reveal className="relative mt-10 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-parchment-500" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search state, officer, or address…"
            className="w-full border border-charcoal-700 bg-charcoal-900 py-3 pl-10 pr-4 font-heading text-sm uppercase tracking-wider text-parchment-100 outline-none placeholder:normal-case placeholder:tracking-normal placeholder:text-parchment-500 focus:border-saffron-600"
          />
        </Reveal>

        <p className="mt-4 font-heading text-xs uppercase tracking-[0.3em] text-parchment-500">
          Showing {filtered.length} of {affiliatedStates.length}
        </p>

        <StaggerGroup className="mt-8 grid gap-4 lg:grid-cols-2" stagger={0.03}>
          {filtered.map((s) => (
            <StaggerItem key={s.id}>
              <article className="flex h-full items-start gap-3 border border-charcoal-700 bg-charcoal-900 p-5 transition-colors hover:border-saffron-600/40">
                <span className="clip-blade-sm mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center bg-charcoal-800 text-saffron-500">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-[10px] uppercase tracking-[0.28em] text-saffron-500">
                    {String(s.id).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-heading text-base font-semibold uppercase tracking-wide text-parchment-100">
                    {s.state}
                  </h3>
                  <p className="mt-1 text-sm text-parchment-300">
                    {associationName(s.state)}
                  </p>
                  <dl className="mt-3 space-y-1 text-sm text-parchment-500">
                    {s.president && (
                      <div>
                        <dt className="inline font-heading text-[11px] uppercase tracking-[0.18em] text-saffron-500">
                          President{" "}
                        </dt>
                        <dd className="inline text-parchment-300">
                          {s.president}
                          {s.presidentPhone && (
                            <>
                              {" "}
                              <a
                                href={tel(s.presidentPhone)}
                                className="text-saffron-400 hover:text-saffron-300"
                              >
                                {s.presidentPhone}
                              </a>
                            </>
                          )}
                        </dd>
                      </div>
                    )}
                    {s.secretary && (
                      <div>
                        <dt className="inline font-heading text-[11px] uppercase tracking-[0.18em] text-saffron-500">
                          Secretary{" "}
                        </dt>
                        <dd className="inline text-parchment-300">
                          {s.secretary}
                          {s.secretaryPhone && (
                            <>
                              {" "}
                              <a
                                href={tel(s.secretaryPhone)}
                                className="text-saffron-400 hover:text-saffron-300"
                              >
                                {s.secretaryPhone}
                              </a>
                            </>
                          )}
                        </dd>
                      </div>
                    )}
                    {s.address && (
                      <div>
                        <dt className="inline font-heading text-[11px] uppercase tracking-[0.18em] text-saffron-500">
                          Address{" "}
                        </dt>
                        <dd className="inline">{s.address}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-parchment-500">
            No matches. Try another state, officer, or place.
          </p>
        )}
      </div>
    </section>
  );
}
