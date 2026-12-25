import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Gauge, QrCode, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/data/business";
import { BTN_OUTLINE_CLASSES } from "@/lib/styles";

export function TdsProtocolBlock({
  compact = false,
  variant = "dark",
}: {
  compact?: boolean;
  variant?: "dark" | "light";
}) {
  const isDark = variant === "dark";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-6 space-y-6">
        <div>
          <span
            className={
              isDark
                ? "inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA]/40 bg-[#83D7EA]/15 px-3 py-1 text-xs font-semibold text-[#83D7EA]"
                : "inline-flex items-center gap-1.5 rounded-full border border-[#83D7EA] bg-[#83D7EA]/25 px-3 py-1 text-xs font-semibold text-[#304B8E]"
            }
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Anti-Counterfeit &amp; Digital TDS Standard
          </span>
          <h2
            className={`mt-3 text-2xl sm:text-3xl font-bold ${
              isDark ? "text-white" : "text-[#304B8E]"
            }`}
          >
            Zero Duplicate Filters. Live Digital TDS Proof at Your Tap.
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-[#F0EFE0]/90" : "text-[#1E293B]"
            }`}
          >
            Mumbai&apos;s tap lines switch seasonally between 80 ppm BMC municipal
            supply and 450–900+ ppm summer tanker/borewell mixes. Guessing water
            purity by taste alone leaves families exposed.
          </p>
        </div>

        <div className="space-y-4">
          <div
            className={
              isDark
                ? "flex items-start gap-3.5 rounded-xl border border-[#83D7EA]/30 bg-white/10 p-4"
                : "flex items-start gap-3.5 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 p-4"
            }
          >
            <Gauge
              className={`h-5 w-5 shrink-0 mt-0.5 ${
                isDark ? "text-[#83D7EA]" : "text-[#4688BD]"
              }`}
              aria-hidden="true"
            />
            <div>
              <h3
                className={`text-sm sm:text-base font-semibold ${
                  isDark ? "text-white" : "text-[#304B8E]"
                }`}
              >
                Before-and-After Calibrated TDS Audit
              </h3>
              <p
                className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-[#F0EFE0]/90" : "text-[#1E293B]"
                }`}
              >
                We measure raw input tap TDS and post-membrane purified TDS
                using a pre-calibrated digital meter—tuning MTDS valves safely
                to 50–120 ppm before finalizing any invoice.
              </p>
            </div>
          </div>

          <div
            className={
              isDark
                ? "flex items-start gap-3.5 rounded-xl border border-[#83D7EA]/30 bg-white/10 p-4"
                : "flex items-start gap-3.5 rounded-xl border border-[#DCDAC8] bg-[#F0EFE0]/50 p-4"
            }
          >
            <QrCode
              className={`h-5 w-5 shrink-0 mt-0.5 ${
                isDark ? "text-[#83D7EA]" : "text-[#4688BD]"
              }`}
              aria-hidden="true"
            />
            <div>
              <h3
                className={`text-sm sm:text-base font-semibold ${
                  isDark ? "text-white" : "text-[#304B8E]"
                }`}
              >
                Customer-Scanned Serialized Cartridge QR Codes
              </h3>
              <p
                className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                  isDark ? "text-[#F0EFE0]/90" : "text-[#1E293B]"
                }`}
              >
                No duplicate carbon filters wrapped in generic plastic. You scan
                the factory-sealed cartridge QR code on your own phone to verify
                direct procurement before the wrapper is opened.
              </p>
            </div>
          </div>
        </div>

        <blockquote className="rounded-xl border border-[#DCDAC8] bg-white p-5">
          <p className="text-sm sm:text-base italic text-[#1E293B] leading-relaxed">
            &ldquo;{BUSINESS.leadership.quote}&rdquo;
          </p>
          <footer className="mt-3 flex items-center gap-2 text-xs sm:text-sm text-[#1E293B]">
            <CheckCircle2
              className="h-4 w-4 text-[#4688BD] shrink-0"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold text-[#304B8E]">
                {BUSINESS.leadership.author}
              </strong>
              , {BUSINESS.leadership.role}
            </span>
          </footer>
        </blockquote>

        {!compact ? (
          <div className="overflow-visible">
            <Link
              href="/standards"
              className={`min-h-[48px] gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold text-[#304B8E] ${BTN_OUTLINE_CLASSES} ${
                isDark
                  ? "border-[#83D7EA]/50 bg-white focus-visible:ring-offset-[#304B8E]"
                  : "border-[#DCDAC8] bg-white"
              }`}
            >
              Read our full Quality &amp; QR Verification Protocol
            </Link>
          </div>
        ) : null}
      </div>

      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-xl border border-[#DCDAC8] bg-white">
          <Image
            src="/images/qr-tds-protocol.jpg"
            alt="Factory-sealed serialized RO membrane cartridge with QR authenticity seal beside a calibrated digital TDS meter reading 042 ppm"
            width={1200}
            height={900}
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="w-full h-auto object-cover"
          />
          <div className="border-t border-[#DCDAC8] bg-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#304B8E]">
              Field Protocol: Sealed QR Pack + Live 042 ppm Verification
            </span>
            <span className="rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 font-semibold text-[#304B8E]">
              100% Serialized Parts
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
