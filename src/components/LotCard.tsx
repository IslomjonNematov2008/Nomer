import { Award, Clock, Gavel } from 'lucide-react';
import type { AuctionLot } from '../types/auction';
import {
  CATEGORY_LABELS,
  formatCountdown,
  formatSom,
} from '../utils/platePricing';
import { UzbekLicensePlate } from './UzbekLicensePlate';

interface LotCardProps {
  lot: AuctionLot;
  now: number;
  onSelect: (lot: AuctionLot) => void;
}

export function LotCard({ lot, now, onSelect }: LotCardProps) {
  const isWon = lot.status === 'won';
  const countdown = formatCountdown(lot.endsAt, now);

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]">
      {/* Studio Plate Visual Stage */}
      <div className="bg-[#F1F4F8] px-5 py-8 flex flex-col items-center justify-center border-b border-slate-200/80">
        <UzbekLicensePlate
          region={lot.region}
          personType={lot.personType}
          firstLetter={lot.firstLetter}
          digits={lot.digits}
          tailLetters={lot.tailLetters}
          size="md"
        />
      </div>

      {/* Card Details */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="text-xs text-slate-500 flex items-center flex-wrap gap-1.5">
            <span>{lot.regionName}</span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORY_LABELS[lot.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{lot.personType === 'yuridik' ? 'Yuridik' : 'Jismoniy'}</span>
          </p>

          <div className="mt-3 flex items-baseline justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">
                {isWon ? 'Yakuniy narx' : 'Joriy narx'}
              </p>
              <p className="mt-0.5 font-display text-lg font-bold text-slate-950 tabular-nums">
                {formatSom(lot.currentBid)}
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-500">
                {isWon ? 'Holati' : 'Qolgan vaqt'}
              </p>
              {isWon ? (
                <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Yutildi</span>
                </p>
              ) : (
                <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-sm font-semibold text-slate-800 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                  <span>{countdown}</span>
                </p>
              )}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span>{lot.lotNumber}</span>
            <span>
              {isWon && lot.winner
                ? `G'olib: ${lot.winner.fullName}`
                : `Tezkor sotib olish: ${formatSom(lot.buyNowPrice)}`}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelect(lot)}
          className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
            isWon
              ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 focus-visible:ring-slate-400'
              : 'bg-[#0F4C81] text-white hover:bg-[#0B3A63] focus-visible:ring-[#0F4C81]'
          }`}
        >
          {isWon ? (
            <>
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Natija va sertifikat</span>
            </>
          ) : (
            <>
              <Gavel className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Stavka qo‘yish / Yutib olish</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
