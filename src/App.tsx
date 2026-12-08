import { useCallback, useEffect, useMemo, useState } from 'react';
import { Award, Search, RotateCcw } from 'lucide-react';
import { CustomPlateConfigurator } from './components/CustomPlateConfigurator';
import { Header } from './components/Header';
import { LotCard } from './components/LotCard';
import { LotModal } from './components/LotModal';
import { UzbekLicensePlate } from './components/UzbekLicensePlate';
import type {
  AuctionLot,
  CustomPlateOrder,
  PlateCategory,
} from './types/auction';
import { REGIONS, formatSom } from './utils/platePricing';

type FilterTab = 'all' | PlateCategory | 'won';

const PROFILE_STORAGE_KEY = 'avtoraqam_user_profile_v1';

export default function App() {
  const [lots, setLots] = useState<AuctionLot[]>([]);
  const [customOrders, setCustomOrders] = useState<CustomPlateOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [savedName, setSavedName] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as { name?: string }).name || '';
    } catch {
      // ignore storage failure
    }
    return '';
  });

  const [savedPhone, setSavedPhone] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as { phone?: string }).phone || '';
    } catch {
      // ignore storage failure
    }
    return '';
  });

  const handleSaveProfile = useCallback((name: string, phone: string) => {
    setSavedName(name);
    setSavedPhone(phone);
    try {
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({ name, phone }),
      );
    } catch {
      // ignore storage failure
    }
  }, []);

  const loadLots = useCallback(async () => {
    try {
      setFetchError(null);
      const res = await fetch('/api/lots');
      if (!res.ok) {
        throw new Error("Auksion ma'lumotlarini yuklab bo'lmadi");
      }
      const data = (await res.json()) as {
        lots: AuctionLot[];
        customOrders?: CustomPlateOrder[];
      };
      setLots(data.lots);
      if (data.customOrders) {
        setCustomOrders(data.customOrders);
      }
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "Server bilan aloqa yo'q",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLots();
  }, [loadLots]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLotUpdated = useCallback((updated: AuctionLot) => {
    setLots((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
  }, []);

  const handleResetDemo = async () => {
    try {
      const res = await fetch('/api/lots/reset', { method: 'POST' });
      if (res.ok) {
        const data = (await res.json()) as { lots: AuctionLot[] };
        setLots(data.lots);
        setSelectedLotId(null);
      }
    } catch {
      // ignore
    }
  };

  const selectedLot = useMemo(
    () => lots.find((l) => l.id === selectedLotId) || null,
    [lots, selectedLotId],
  );

  const wonLots = useMemo(
    () => lots.filter((l) => l.status === 'won'),
    [lots],
  );

  const activeLotsCount = useMemo(
    () => lots.filter((l) => l.status === 'active').length,
    [lots],
  );

  const filteredLots = useMemo(() => {
    const query = searchQuery.trim().toUpperCase().replace(/\s+/g, '');
    return lots.filter((lot) => {
      if (activeTab === 'won') {
        if (lot.status !== 'won') return false;
      } else if (activeTab !== 'all') {
        if (lot.category !== activeTab) return false;
      }

      if (regionFilter !== 'all' && lot.region !== regionFilter) {
        return false;
      }

      if (query) {
        const plateText =
          `${lot.region}${lot.firstLetter}${lot.digits}${lot.tailLetters}${lot.lotNumber}`.toUpperCase();
        if (!plateText.includes(query)) return false;
      }
      return true;
    });
  }, [lots, activeTab, regionFilter, searchQuery]);

  const featuredLot = lots[0];

  const scrollToSelector = () => {
    const el = document.getElementById('tanlash');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Header
        wonCount={wonLots.length + customOrders.length}
        onJumpToSelector={scrollToSelector}
      />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#0F4C81] tracking-wide">
                  O‘zbekiston Respublikasi Avtoraqam Savdosi
                </p>
                <h1 className="mt-2.5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-tight text-slate-950 leading-[1.1] text-balance">
                  Davlat avtoraqamlarini elektron auksionda yutib oling
                </h1>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Oltin, kumush va ko‘zguli avtoraqamlarni hududlar kesimida
                  tanlang, real vaqt rejimida stavka qo‘ying yoki o‘z
                  kombinatsiyangizni yig‘ing. Har bir tanlangan va yutilgan
                  raqam avtomatik tarzda Telegram botingizga yuboriladi.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#auksion"
                    className="px-5 py-3 rounded-lg bg-[#0F4C81] hover:bg-[#0B3A63] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    Faol lotlarni ko‘rish
                  </a>
                  <button
                    type="button"
                    onClick={scrollToSelector}
                    className="px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    O‘z raqamimni tanlash
                  </button>
                </div>
              </div>

              {/* Right Visual Showcase */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-slate-950 min-h-[280px] lg:min-h-[380px] border border-slate-200">
                <img
                  src="/src/assets/images/hero_luxury_sedan_1796705275810.jpg"
                  alt="Zamonaviy avtosalondagi qora biznes-klass avtomobil"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-[270px] w-full">
                    <UzbekLicensePlate
                      region={featuredLot?.region || '01'}
                      personType={featuredLot?.personType || 'jismoniy'}
                      firstLetter={featuredLot?.firstLetter || 'A'}
                      digits={featuredLot?.digits || '777'}
                      tailLetters={featuredLot?.tailLetters || 'AA'}
                      size="sm"
                    />
                  </div>
                  {featuredLot && (
                    <div className="text-white">
                      <p className="text-xs text-slate-300">
                        Top lot · {featuredLot.regionName}
                      </p>
                      <p className="font-display text-lg font-bold tabular-nums">
                        {formatSom(featuredLot.currentBid)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Summary Strip below hero split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-slate-500">Faol auksion lotlari</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-950 tabular-nums">
                  {activeLotsCount} ta lot
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Qamrov hududlari</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-950 tabular-nums">
                  14 ta hudud
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Yutilgan raqamlar</p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-950 tabular-nums">
                  {wonLots.length + customOrders.length} ta
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Telegram integratsiya</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#0F4C81]">
                  Tezkor xabar
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Active Auction Catalog */}
        <section id="auksion" className="py-14 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                  Faol elektron auksion lotlari
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Istalgan avtoraqamni tanlab stavka qo‘ying yoki muddatdan
                  oldin yutib oling.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Raqam qidirish (777, AAA)..."
                    aria-label="Avtoraqam qidirish"
                    className="pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 w-56 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                  />
                </div>

                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  aria-label="Hudud bo'yicha saralash"
                  className="px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  <option value="all">Barcha hududlar</option>
                  {REGIONS.map((region) => (
                    <option key={region.code} value={region.code}>
                      {region.code} · {region.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Segmented Category Filter */}
            <div className="mb-8 flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit max-w-full overflow-x-auto">
              {(
                [
                  ['all', 'Barchasi'],
                  ['oltin', 'Oltin toifa'],
                  ['kumush', 'Kumush toifa'],
                  ['kozguli', "Ko'zguli"],
                  ['ketma-ket', 'Ketma-ket'],
                  ['won', `Yutilganlar (${wonLots.length})`],
                ] as [FilterTab, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === key
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-72 rounded-xl border border-slate-200 bg-white animate-pulse"
                  />
                ))}
              </div>
            ) : fetchError ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
                <p className="text-sm font-semibold text-slate-900">
                  {fetchError}
                </p>
                <button
                  type="button"
                  onClick={loadLots}
                  className="mt-4 px-4 py-2 rounded-lg bg-[#0F4C81] text-white text-sm font-semibold cursor-pointer"
                >
                  Qayta yuklash
                </button>
              </div>
            ) : filteredLots.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
                <p className="text-base font-semibold text-slate-900">
                  Ushbu filtr bo‘yicha avtoraqam topilmadi
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Boshqa hududni tanlang yoki qidiruv so‘zini tozalang.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('all');
                    setRegionFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLots.map((lot) => (
                  <LotCard
                    key={lot.id}
                    lot={lot}
                    now={now}
                    onSelect={(item) => setSelectedLotId(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: Custom Plate Builder */}
        <CustomPlateConfigurator
          savedName={savedName}
          savedPhone={savedPhone}
          onSaveProfile={handleSaveProfile}
          onOrderCreated={(order) =>
            setCustomOrders((prev) => [order, ...prev])
          }
        />

        {/* Section 3: Won Plates & How It Works */}
        <section
          id="yutilganlar"
          className="py-14 sm:py-16 border-t border-slate-200 bg-[#F8F9FA]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
            {/* Won & Selected Records */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-950">
                    Yutilgan va tanlangan raqamlar reestri
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Auksionda g‘olib chiqilgan lotlar va maxsus buyurtma
                    qilingan raqamlar ro‘yxati.
                  </p>
                </div>
                {wonLots.length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetDemo}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer self-start"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Lotlarni qayta boshlash</span>
                  </button>
                )}
              </div>

              {wonLots.length === 0 && customOrders.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
                  <Award className="w-7 h-7 text-slate-400 mx-auto" />
                  <p className="mt-2.5 text-sm font-semibold text-slate-900">
                    Hozircha yutilgan yoki tanlangan raqamlar yo‘q
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Yuqoridagi lotlardan birini yutib oling yoki o‘z raqamingizni
                    tanlab Telegramga yuboring.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wonLots.map((lot) => (
                    <div
                      key={lot.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <p className="text-xs text-emerald-700 font-semibold">
                          Auksion g‘olibi · {lot.winner?.certificateCode}
                        </p>
                        <p className="font-display text-lg font-bold text-slate-950 truncate">
                          {lot.region} |{' '}
                          {lot.personType === 'yuridik'
                            ? `${lot.digits} ${lot.tailLetters}`
                            : `${lot.firstLetter} ${lot.digits} ${lot.tailLetters}`}{' '}
                          | UZ
                        </p>
                        <p className="text-xs text-slate-600">
                          {lot.winner?.fullName} ·{' '}
                          <span className="font-semibold tabular-nums">
                            {formatSom(lot.currentBid)}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedLotId(lot.id)}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 shrink-0 cursor-pointer"
                      >
                        Sertifikat
                      </button>
                    </div>
                  ))}

                  {customOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <p className="text-xs text-[#0F4C81] font-semibold">
                          Tanlangan raqam · {order.orderCode}
                        </p>
                        <p className="font-display text-lg font-bold text-slate-950 truncate">
                          {order.formattedPlate}
                        </p>
                        <p className="text-xs text-slate-600">
                          {order.fullName} ·{' '}
                          <span className="font-semibold tabular-nums">
                            {formatSom(order.estimatedPrice)}
                          </span>
                        </p>
                      </div>
                      <span className="text-xs font-medium text-slate-500 shrink-0">
                        {order.telegramDelivered
                          ? 'Telegramga tushdi'
                          : 'Saqlandi'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Auction Rules */}
            <div
              id="qoidalar"
              className="pt-10 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  01. Avtoraqamni tanlash
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Faol lotlar orasidan o‘zingizga mos raqamni toping yoki maxsus
                  konstruktor orqali hudud, harf va 3 ta raqamni o‘zingiz
                  yig‘ing.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  02. Stavka va yutib olish
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Minimal qadam bilan narx taklif qiling yoki muddatdan oldin
                  sotib olish tugmasi orqali raqamni darhol o‘z nomingizga
                  yutib oling.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  03. Telegramga avtomatik uzatish
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Har bir stavka, yutilgan lot va maxsus tanlangan raqam darhol
                  server orqali Telegram bot va kanalingizga to‘liq ma&apos;lumot
                  bilan yuboriladi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} Avtoraqam Auksion. Barcha huquqlar
            himoyalangan.
          </span>
          <div className="flex items-center gap-5">
            <a href="#auksion" className="hover:text-slate-900">
              Lotlar
            </a>
            <a href="#tanlash" className="hover:text-slate-900">
              Konstruktor
            </a>
            <a href="#yutilganlar" className="hover:text-slate-900">
              Reestr
            </a>
          </div>
        </div>
      </footer>

      <LotModal
        lot={selectedLot}
        now={now}
        savedName={savedName}
        savedPhone={savedPhone}
        onSaveProfile={handleSaveProfile}
        onClose={() => setSelectedLotId(null)}
        onLotUpdated={handleLotUpdated}
      />
    </div>
  );
}
