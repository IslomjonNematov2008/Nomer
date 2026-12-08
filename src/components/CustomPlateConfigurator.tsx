import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import type {
  CustomPlateOrder,
  PersonType,
  TelegramDeliveryResult,
} from '../types/auction';
import {
  REGIONS,
  estimateCustomPlatePrice,
  formatSom,
} from '../utils/platePricing';
import { UzbekLicensePlate } from './UzbekLicensePlate';

interface CustomPlateConfiguratorProps {
  savedName: string;
  savedPhone: string;
  onSaveProfile: (name: string, phone: string) => void;
  onOrderCreated: (order: CustomPlateOrder) => void;
}

const DIGIT_PRESETS = ['777', '001', '707', '555', '007', '888', '100', '123'];

export function CustomPlateConfigurator({
  savedName,
  savedPhone,
  onSaveProfile,
  onOrderCreated,
}: CustomPlateConfiguratorProps) {
  const [region, setRegion] = useState('01');
  const [personType, setPersonType] = useState<PersonType>('jismoniy');
  const [firstLetter, setFirstLetter] = useState('A');
  const [digits, setDigits] = useState('777');
  const [tailLetters, setTailLetters] = useState('AA');
  const [fullName, setFullName] = useState(savedName);
  const [phone, setPhone] = useState(savedPhone);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<{
    order: CustomPlateOrder;
    telegram: TelegramDeliveryResult;
  } | null>(null);

  const normalizedDigits = digits.replace(/\D/g, '').slice(0, 3).padEnd(3, '0');
  const normalizedFirst =
    firstLetter.replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase() || 'A';
  const normalizedTail =
    tailLetters
      .replace(/[^a-zA-Z]/g, '')
      .slice(0, personType === 'yuridik' ? 3 : 2)
      .toUpperCase() || (personType === 'yuridik' ? 'AAA' : 'AA');

  const estimate = estimateCustomPlatePrice(
    region,
    personType,
    normalizedFirst,
    normalizedDigits,
    normalizedTail,
  );

  const handlePersonTypeChange = (nextType: PersonType) => {
    setPersonType(nextType);
    if (nextType === 'yuridik') {
      setTailLetters((prev) =>
        prev.length === 3 ? prev : `${normalizedFirst}${prev}`.slice(0, 3).padEnd(3, 'A'),
      );
    } else {
      setTailLetters((prev) => prev.slice(0, 2).padEnd(2, 'A'));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setCreatedOrder(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Iltimos, ism va familiyangizni kiriting.');
      return;
    }
    if (trimmedPhone.length < 7) {
      setErrorMsg('Iltimos, telefon raqamingizni to‘liq kiriting.');
      return;
    }
    if (!/^\d{3}$/.test(digits)) {
      setErrorMsg('Raqam qismi aniq 3 ta sondan iborat bo‘lishi kerak (masalan: 777).');
      return;
    }

    onSaveProfile(trimmedName, trimmedPhone);
    setSubmitting(true);

    try {
      const res = await fetch('/api/custom-plate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region,
          personType,
          firstLetter: normalizedFirst,
          digits,
          tailLetters: normalizedTail,
          fullName: trimmedName,
          phone: trimmedPhone,
          estimatedPrice: estimate.price,
          note: note.trim(),
        }),
      });
      const data = (await res.json()) as {
        order?: CustomPlateOrder;
        telegram?: TelegramDeliveryResult;
        error?: string;
      };
      if (!res.ok || !data.order) {
        setErrorMsg(data.error || 'So‘rovni yuborishda xatolik yuz berdi.');
        return;
      }
      setCreatedOrder({
        order: data.order,
        telegram: data.telegram || { delivered: false },
      });
      onOrderCreated(data.order);
      setNote('');
    } catch {
      setErrorMsg('Server bilan aloqa o‘rnatib bo‘lmadi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="tanlash" className="py-14 sm:py-16 border-t border-slate-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#0F4C81] tracking-wide">
            Maxsus buyurtma konstruktori
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-950 text-balance">
            O‘zingiz istagan avtoraqamni yig‘ing va Telegramga yuboring
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Hudud kodi, harf va raqamlar kombinatsiyasini tanlang. Tanlangan raqam
            darhol auksion operatorining Telegram botiga yetkaziladi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Preview & Craftsmanship Column */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F1F4F8] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-medium text-slate-500">
                  Jonli ko‘rinish · {REGIONS.find((r) => r.code === region)?.name}
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {personType === 'yuridik' ? 'Yuridik' : 'Jismoniy'}
                </span>
              </div>

              <div className="py-6 flex items-center justify-center">
                <UzbekLicensePlate
                  region={region}
                  personType={personType}
                  firstLetter={normalizedFirst}
                  digits={digits.padEnd(3, '0')}
                  tailLetters={normalizedTail}
                  size="lg"
                />
              </div>

              {/* Popular Digit Presets */}
              <div className="mt-4">
                <p className="text-xs text-slate-500 mb-2">
                  Mashhur raqam kombinatsiyalari:
                </p>
                <div className="flex flex-wrap gap-2">
                  {DIGIT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setDigits(preset)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors cursor-pointer tabular-nums ${
                        digits === preset
                          ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">{estimate.tierLabel}</p>
                <p className="mt-0.5 font-display text-2xl font-bold text-slate-950 tabular-nums">
                  {formatSom(estimate.price)}
                </p>
              </div>
              <div className="w-28 h-16 rounded-lg overflow-hidden border border-slate-200 bg-slate-900 shrink-0 hidden sm:block">
                <img
                  src="/src/assets/images/showroom_plate_craft_1796705275640.jpg"
                  alt="Avtomobil metall detallari"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              {/* Person Type Toggle */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => handlePersonTypeChange('jismoniy')}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    personType === 'jismoniy'
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  Jismoniy shaxs (A 777 AA)
                </button>
                <button
                  type="button"
                  onClick={() => handlePersonTypeChange('yuridik')}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    personType === 'yuridik'
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  Yuridik shaxs (777 AAA)
                </button>
              </div>

              {/* Plate Parts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label
                    htmlFor="custom-region"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Hudud
                  </label>
                  <select
                    id="custom-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  >
                    {REGIONS.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.code} — {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                {personType === 'jismoniy' && (
                  <div>
                    <label
                      htmlFor="custom-first-letter"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Bosh harf
                    </label>
                    <input
                      id="custom-first-letter"
                      type="text"
                      maxLength={1}
                      value={firstLetter}
                      onChange={(e) =>
                        setFirstLetter(
                          e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase(),
                        )
                      }
                      className="w-full px-3 py-2.5 text-sm font-display font-bold text-center uppercase bg-white border border-slate-300 rounded-lg text-slate-950 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                    />
                  </div>
                )}

                <div className={personType === 'yuridik' ? 'sm:col-span-2' : ''}>
                  <label
                    htmlFor="custom-digits"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    3 ta raqam
                  </label>
                  <input
                    id="custom-digits"
                    type="text"
                    inputMode="numeric"
                    maxLength={3}
                    value={digits}
                    onChange={(e) =>
                      setDigits(e.target.value.replace(/\D/g, '').slice(0, 3))
                    }
                    className="w-full px-3 py-2.5 text-sm font-mono font-bold text-center tracking-widest bg-white border border-slate-300 rounded-lg text-slate-950 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-tail"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    {personType === 'yuridik' ? '3 ta harf' : '2 ta harf'}
                  </label>
                  <input
                    id="custom-tail"
                    type="text"
                    maxLength={personType === 'yuridik' ? 3 : 2}
                    value={tailLetters}
                    onChange={(e) =>
                      setTailLetters(
                        e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase(),
                      )
                    }
                    className="w-full px-3 py-2.5 text-sm font-display font-bold text-center uppercase bg-white border border-slate-300 rounded-lg text-slate-950 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  />
                </div>
              </div>

              {/* Customer Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="custom-fullname"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Ism va familiyangiz
                  </label>
                  <input
                    id="custom-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masalan: Jasur Alimov"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-phone"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Telefon raqamingiz
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-note"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Qo‘shimcha izoh (ixtiyoriy)
                </label>
                <input
                  id="custom-note"
                  type="text"
                  maxLength={200}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Masalan: Tezroq rasmiylashtirish kerak"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {createdOrder && (
                <div
                  className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                    createdOrder.telegram.delivered
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Tanlangan raqam: {createdOrder.order.formattedPlate} (
                      {createdOrder.order.orderCode})
                    </span>
                  </div>
                  <p>
                    {createdOrder.telegram.delivered
                      ? "Buyurtma Telegram bot va kanalingizga muvaffaqiyatli jo'natildi."
                      : `Buyurtma saqlandi, lekin Telegram API xatolik qaytardi: ${
                          createdOrder.telegram.error || 'Bot huquqlarini tekshiring'
                        }`}
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-5 rounded-lg bg-[#0F4C81] hover:bg-[#0B3A63] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>
                {submitting
                  ? 'Telegramga yuborilmoqda...'
                  : 'Raqamni tanlash va Telegramga yuborish'}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
