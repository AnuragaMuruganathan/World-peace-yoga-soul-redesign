"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import type { CoursePage } from "@/data/coursePages";
import { contact } from "@/data/site";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** "$1,699" from a number or any string like "1699 USD", "$1,699" or "$1799 (2-sharing)". */
function money(n?: number, s?: string) {
  if (typeof n === "number" && Number.isFinite(n)) return usd.format(n);
  const m = s?.match(/\d[\d,]*(?:\.\d+)?/)?.[0];
  const v = m ? Number(m.replace(/,/g, "")) : NaN;
  return Number.isFinite(v) ? usd.format(v) : s;
}

export default function DatesTable({ dates }: { dates: CoursePage["dates"] }) {
  const [all, setAll] = useState(false);
  const shown = all ? dates : dates.slice(0, 6);
  if (!dates.length) {
    return <p className="rounded-2xl bg-white p-6 text-lg text-muted ring-1 ring-line">New batches are being scheduled. <a className="font-semibold text-pink-deep underline" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Message us<span className="sr-only"> on WhatsApp (opens in new tab)</span></a> for the next dates.</p>;
  }
  return (
    <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      <table className="w-full text-left">
        <caption className="sr-only">Upcoming course dates and fees</caption>
        <thead className="bg-teal-ink text-white">
          <tr className="text-base uppercase tracking-wider">
            <th scope="col" className="px-4 py-3.5 font-semibold md:px-6">Dates</th>
            <th scope="col" className="hidden px-4 py-3.5 font-semibold sm:table-cell">Shared</th>
            <th scope="col" className="hidden px-4 py-3.5 font-semibold sm:table-cell">Private</th>
            <th scope="col" className="px-4 py-3.5 text-right font-semibold md:px-6"><span className="sr-only">Book</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {shown.map((d) => {
            const shared = money(d.sharedUsd, d.shared);
            const priv = money(d.privateUsd, d.private);
            const range = `${d.start} – ${d.end}`;
            return (
            <tr key={d.start + d.end} className="transition-colors hover:bg-teal-mist/50">
              <td className="px-4 py-3.5 md:px-6">
                <span className="flex items-center gap-2.5 text-lg font-semibold text-teal-ink">
                  <CalendarDays className="hidden size-5 text-teal sm:block" aria-hidden />
                  <span>
                    <time dateTime={d.startDate}>{d.start}</time> – <time dateTime={d.endDate}>{d.end}</time>
                  </span>
                </span>
                <span className="mt-0.5 block text-base text-muted tabular-nums sm:hidden">
                  {[shared && `Shared ${shared}`, priv && `Private ${priv}`].filter(Boolean).join(" · ")}
                </span>
                {d.seats && <span className="mt-0.5 inline-block text-sm font-bold uppercase tracking-wider text-pink-deep">{d.seats}</span>}
              </td>
              <td className="hidden px-4 py-3.5 text-lg tabular-nums sm:table-cell">{shared ?? "—"}</td>
              <td className="hidden px-4 py-3.5 text-lg tabular-nums sm:table-cell">{priv ?? "—"}</td>
              <td className="px-4 py-3.5 text-right md:px-6">
                <a href={contact.apply} className="btn btn-pink min-h-11 px-4 py-1.5 text-base">
                  Book<span className="sr-only"> the {range} batch</span>
                </a>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
      {dates.length > 6 && (
        <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="flex min-h-11 w-full items-center justify-center gap-2 border-t border-line py-3.5 font-semibold uppercase tracking-wider text-teal-deep hover:bg-teal-mist/50">
          {all ? "Show Fewer Dates" : `Show All ${dates.length} Dates`}
          <ChevronDown className={`size-4 transition-transform ${all ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}
    </div>
  );
}
