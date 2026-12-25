import { MUMBAI_RATE_CARD, type RateCardRow } from "@/data/services";

interface RateCardTableProps {
  rows?: RateCardRow[];
  caption?: string;
  headingId?: string;
}

export function RateCardTable({
  rows = MUMBAI_RATE_CARD,
  caption = "Aqua All Care Services transparent Mumbai RO repair, filter replacement, and spare-part rate card",
  headingId = "mumbai-rate-card-heading",
}: RateCardTableProps) {
  return (
    <div>
      <p className="sm:hidden mb-2 text-xs font-semibold text-[#4688BD]">
        Swipe to see full rates →
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={headingId}
        data-lenis-prevent-horizontal
        className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 focus-visible:outline-2 focus-visible:outline-[#4688BD]"
      >
        <div className="rounded-xl border border-[#DCDAC8] bg-white overflow-hidden min-w-[640px]">
          <table className="rate-table w-full text-left text-sm">
            <caption className="sr-only">{caption}</caption>
            <thead className="bg-[#F0EFE0]/60 border-b border-[#DCDAC8] text-xs font-bold uppercase tracking-wider text-[#304B8E]">
              <tr>
                <th scope="col" className="px-4 sm:px-5 py-3.5">
                  Service / Genuine Part
                </th>
                <th scope="col" className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                  Transparent Price
                </th>
                <th scope="col" className="px-4 sm:px-5 py-3.5 whitespace-nowrap">
                  Estimated Time
                </th>
                <th scope="col" className="px-4 sm:px-5 py-3.5">
                  Warranty &amp; Coverage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCDAC8]">
              {rows.map((row) => (
                <tr
                  key={row.serviceOrPart}
                  className="transition-colors hover:bg-[#F0EFE0]/35"
                >
                  <th scope="row" className="px-4 sm:px-5 py-4 text-sm font-semibold text-[#304B8E]">
                    <div>{row.serviceOrPart}</div>
                    <div className="mt-0.5 text-sm sm:text-xs font-normal text-[#1E293B]">
                      {row.notes}
                    </div>
                  </th>
                  <td className="px-4 sm:px-5 py-4 text-sm font-bold tabular-nums text-[#304B8E] whitespace-nowrap">
                    {row.priceDisplay}
                  </td>
                  <td className="px-4 sm:px-5 py-4 text-sm text-[#1E293B] whitespace-nowrap">
                    {row.estimatedTime}
                  </td>
                  <td className="px-4 sm:px-5 py-4 text-sm whitespace-nowrap">
                    <span className="inline-block rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 text-xs font-semibold text-[#304B8E]">
                      {row.warranty}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
