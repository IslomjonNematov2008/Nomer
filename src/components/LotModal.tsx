import { useEffect, useState, type FormEvent } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Gavel,
  Send,
  X,
  AlertCircle,
} from 'lucide-react';
import type { AuctionLot, TelegramDeliveryResult } from '../types/auction';
import {
  CATEGORY_LABELS,
  formatCountdown,
  formatSom,
} from '../utils/platePricing';
import { UzbekLicensePlate } from './UzbekLicensePlate';

interface LotModalProps {
  lot: AuctionLot | null;
  now: number;
  savedName: string;
  savedPhone: string;
  onSaveProfile: (name: string, phone: string) => void;
  onClose: () => void;
  onLotUpdated: (lot: AuctionLot) => void;
}

export function LotModal({
  lot,
  now,
  savedName,
  savedPhone,
  onSaveProfile,
  onClose,
  onLotUpdated,
}: LotModalProps) {
  const [fullName, setFullName] = useState(savedName);
  const [phone, setPhone] = useState(savedPhone);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [loadingAction, setLoadingAction] = useState<'bid' | 'buyout' | 'settle' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    title: string;
    telegram: TelegramDeliveryResult;
  } | null>(null);

  useEffect(() => {
    if (lot) {
      setBidAmount(lot.currentBid + lot.step);
      setErrorMsg(null);
      setFeedback(null);
    }
  }, [lot?.id]);

  useEffect(() => {
    setFullName(savedName);
    setPhone(savedPhone);
  }, [savedName, savedPhone]);

  useEffect(() => {
    if (!lot) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lot, onClose]);

  if (!lot) return null;

  const isWon = lot.status === 'won';
  const minNextBid = lot.currentBid + lot.step;

  const validateProfile = (): boolean => {
    if (fullName.trim().length < 2) {
      setErrorMsg('Iltimos, ism va familiyangizni kiriting.');
      return false;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Iltimos, telefon raqamingizni to‘g‘ri kiriting (+998 ...).');
      return false;
    }
    onSaveProfile(fullName.trim(), phone.trim());
    return true;
  };

  const handlePlaceBid = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFeedback(null);
    if (!validateProfile()) return;

    if (bidAmount < minNextBid) {
      setErrorMsg(`Minimal stavka ${formatSom(minNextBid)} bo‘lishi kerak.`);
      return;
    }

    setLoadingAction('bid');
    try {
      const res = await fetch(`/api/lots/${lot.id}/bid`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          amount: bidAmount,
        }),
      });
      const data = (await res.json()) as {
        lot?: AuctionLot;
        telegram?: TelegramDeliveryResult;
        error?: string;
      };
      if (!res.ok || !data.lot) {
        setErrorMsg(data.error || 'Stavka qo‘yishda xatolik yuz berdi.');
        return;
      }
      onLotUpdated(data.lot);
      setBidAmount(data.lot.currentBid + data.lot.step);
      setFeedback({
        title: `Stavkangiz (${formatSom(data.lot.currentBid)}) qabul qilindi.`,
        telegram: data.telegram || { delivered: false },
      });
    } catch {
      setErrorMsg('Server bilan aloqa o‘rnatib bo‘lmadi.');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleWin = async (winMethod: 'buyout' | 'auction') => {
    setErrorMsg(null);
    setFeedback(null);
    if (!validateProfile()) return;

    setLoadingAction(winMethod === 'buyout' ? 'buyout' : 'settle');
    try {
      const res = await fetch(`/api/lots/${lot.id}/win`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          winMethod,
        }),
      });
      const data = (await res.json()) as {
        lot?: AuctionLot;
        telegram?: TelegramDeliveryResult;
        error?: string;
      };
      if (!res.ok || !data.lot) {
        setErrorMsg(data.error || 'Auksionni yakunlashda xatolik yuz berdi.');
        return;
      }
      onLotUpdated(data.lot);
      setFeedback({
        title: `Tabriklaymiz! Avtoraqam ${formatSom(data.lot.currentBid)} evaziga sizga yutib berildi.`,
        telegram: data.telegram || { delivered: false },
      });
    } catch {
      setErrorMsg('Server bilan aloqa o‘rnatib bo‘lmadi.');
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lot-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-auto">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3
              id="lot-modal-title"
              className="font-display text-lg font-bold text-slate-950"
            >
              {lot.lotNumber} · {lot.regionName}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {CATEGORY_LABELS[lot.category]} ·{' '}
              {lot.personType === 'yuridik' ? 'Yuridik shaxs' : 'Jismoniy shaxs'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plate Stage */}
        <div className="bg-[#F1F4F8] px-6 py-7 flex flex-col items-center justify-center border-b border-slate-200">
          <UzbekLicensePlate
            region={lot.region}
            personType={lot.personType}
            firstLetter={lot.firstLetter}
            digits={lot.digits}
            tailLetters={lot.tailLetters}
            size="lg"
          />

          <div className="mt-5 w-full max-w-md grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-slate-500">Joriy narx</p>
              <p className="font-display text-base font-bold text-slate-950 tabular-nums mt-0.5">
                {formatSom(lot.currentBid)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Minimal qadam</p>
              <p className="font-display text-base font-semibold text-slate-800 tabular-nums mt-0.5">
                +{formatSom(lot.step)}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">
                {isWon ? 'Holati' : 'Qolgan vaqt'}
              </p>
              <p className="font-mono text-base font-semibold text-[#0F4C81] tabular-nums mt-0.5 flex items-center justify-center gap-1">
                {isWon ? (
                  <span className="text-emerald-700 font-sans">Yutildi</span>
                ) : (
                  <>
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{formatCountdown(lot.endsAt, now)}</span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
          {feedback && (
            <div
              className={`p-4 rounded-xl border text-sm ${
                feedback.telegram.delivered
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">{feedback.title}</p>
                  {feedback.telegram.delivered ? (
                    <p className="text-xs text-emerald-800 flex items-center gap-1.5">
                      <Send className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Ma&apos;lumot Telegram bot va kanalingizga muvaffaqiyatli yuborildi.
                      </span>
                    </p>
                  ) : (
                    <p className="text-xs text-amber-800">
                      Telegram xabari yuborilmadi:{' '}
                      {feedback.telegram.error || 'Bot kanalga admin qilinmagan bo‘lishi mumkin.'}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isWon && lot.winner ? (
            <div className="border border-emerald-200 bg-emerald-50/60 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-emerald-800 font-display font-bold text-base">
                  <Award className="w-5 h-5 shrink-0" />
                  <span>G&apos;oliblik sertifikati</span>
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-800">
                  {lot.winner.certificateCode}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2 border-t border-emerald-200/70">
                <div>
                  <p className="text-xs text-slate-500">G&apos;olib</p>
                  <p className="font-semibold text-slate-900">{lot.winner.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Yakuniy narx</p>
                  <p className="font-semibold text-slate-900 tabular-nums">
                    {formatSom(lot.winner.finalPrice)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Yutish usuli</p>
                  <p className="font-medium text-slate-800">
                    {lot.winner.winMethod === 'buyout'
                      ? 'Muddatdan oldin sotib olish'
                      : 'Auksion savdosi'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Rasmiylashtirilgan vaqt</p>
                  <p className="font-medium text-slate-800 tabular-nums">
                    {new Date(lot.winner.wonAt).toLocaleTimeString('uz-UZ')}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePlaceBid} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-fullname"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Ism va familiya
                  </label>
                  <input
                    id="modal-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masalan: Azizbek Karimov"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Telefon raqami
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="modal-bid"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Sizning stavkangiz (so&apos;m)
                  </label>
                  <span className="text-xs text-slate-500 tabular-nums">
                    Min: {formatSom(minNextBid)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-2.5">
                  <button
                    type="button"
                    onClick={() => setBidAmount(lot.currentBid + lot.step)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer tabular-nums"
                  >
                    +{formatSom(lot.step)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBidAmount(lot.currentBid + lot.step * 2)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer tabular-nums"
                  >
                    +{formatSom(lot.step * 2)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBidAmount(lot.currentBid + 5000000)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer tabular-nums"
                  >
                    +5 000 000 so&apos;m
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="modal-bid"
                    type="number"
                    min={minNextBid}
                    step={100000}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(Number(e.target.value))}
                    className="flex-1 px-3.5 py-2.5 text-sm font-mono font-semibold bg-white border border-slate-300 rounded-lg text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81]"
                  />
                  <button
                    type="submit"
                    disabled={loadingAction !== null}
                    className="px-5 py-2.5 rounded-lg bg-[#0F4C81] hover:bg-[#0B3A63] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Gavel className="w-4 h-4 shrink-0" />
                    <span>
                      {loadingAction === 'bid'
                        ? 'Yuborilmoqda...'
                        : 'Stavka qo‘yish'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={loadingAction !== null}
                  onClick={() => handleWin('buyout')}
                  className="py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4 shrink-0 text-amber-400" />
                  <span className="truncate">
                    {loadingAction === 'buyout'
                      ? 'Rasmiylashtirilmoqda...'
                      : `Hozir yutib olish (${formatSom(lot.buyNowPrice)})`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={loadingAction !== null}
                  onClick={() => handleWin('auction')}
                  className="py-2.5 px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-60 text-slate-900 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span className="truncate">
                    {loadingAction === 'settle'
                      ? 'Yakunlanmoqda...'
                      : `Joriy narxda yutish (${formatSom(lot.currentBid)})`}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Bid History */}
          <div className="pt-3 border-t border-slate-200">
            <h4 className="text-xs font-semibold text-slate-700 mb-2.5">
              Stavkalar tarixi ({lot.bids.length})
            </h4>
            {lot.bids.length === 0 ? (
              <p className="text-xs text-slate-500">
                Hali stavka qo‘yilmagan. Birinchi bo‘lib narx taklif qiling.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                {lot.bids.slice(0, 5).map((bid) => (
                  <div
                    key={bid.id}
                    className="px-3.5 py-2.5 bg-white flex items-center justify-between text-xs gap-3"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-slate-900 truncate">
                        {bid.bidderName}
                      </span>
                      <span className="text-slate-400 shrink-0">
                        {bid.bidderPhoneMasked}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      <span className="font-semibold text-slate-950">
                        {formatSom(bid.amount)}
                      </span>
                      <span className="text-slate-400">
                        {new Date(bid.createdAt).toLocaleTimeString('uz-UZ')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
