import { TELEGRAM_CONFIG } from './config.js';

const REGIONS = [
  { code: '01', name: 'Toshkent shahri' },
  { code: '10', name: 'Toshkent viloyati' },
  { code: '20', name: 'Sirdaryo viloyati' },
  { code: '25', name: 'Jizzax viloyati' },
  { code: '30', name: 'Samarqand viloyati' },
  { code: '40', name: "Farg'ona viloyati" },
  { code: '50', name: 'Namangan viloyati' },
  { code: '60', name: 'Andijon viloyati' },
  { code: '70', name: 'Qashqadaryo viloyati' },
  { code: '75', name: 'Surxondaryo viloyati' },
  { code: '80', name: 'Buxoro viloyati' },
  { code: '85', name: 'Navoiy viloyati' },
  { code: '90', name: 'Xorazm viloyati' },
  { code: '95', name: "Qoraqalpog'iston Resp." },
];

const CATEGORY_LABELS = {
  oltin: 'Oltin toifa',
  kumush: 'Kumush toifa',
  kozguli: "Ko'zguli",
  'ketma-ket': 'Ketma-ket',
};

const STORAGE_KEYS = {
  lots: 'avtoraqam_html_lots_v1',
  orders: 'avtoraqam_html_orders_v1',
  profile: 'avtoraqam_html_profile_v1',
};

function createInitialLots() {
  const now = Date.now();
  return [
    {
      id: 'lot-01-a777aa',
      lotNumber: 'LOT-2026-0101',
      region: '01',
      regionName: 'Toshkent shahri',
      personType: 'jismoniy',
      firstLetter: 'A',
      digits: '777',
      tailLetters: 'AA',
      category: 'oltin',
      startPrice: 45000000,
      currentBid: 52000000,
      step: 1000000,
      buyNowPrice: 95000000,
      endsAt: now + 1000 * 60 * 14,
      status: 'active',
      bids: [
        {
          id: 'b-init-1',
          bidderName: 'Sardor R.',
          bidderPhoneMasked: '+998 *** ** 41',
          amount: 52000000,
          createdAt: now - 1000 * 60 * 5,
        },
      ],
    },
    {
      id: 'lot-01-z001zz',
      lotNumber: 'LOT-2026-0102',
      region: '01',
      regionName: 'Toshkent shahri',
      personType: 'jismoniy',
      firstLetter: 'Z',
      digits: '001',
      tailLetters: 'ZZ',
      category: 'oltin',
      startPrice: 55000000,
      currentBid: 61000000,
      step: 1500000,
      buyNowPrice: 110000000,
      endsAt: now + 1000 * 60 * 22,
      status: 'active',
      bids: [
        {
          id: 'b-init-2',
          bidderName: 'Jahongir M.',
          bidderPhoneMasked: '+998 *** ** 88',
          amount: 61000000,
          createdAt: now - 1000 * 60 * 8,
        },
      ],
    },
    {
      id: 'lot-01-777aaa',
      lotNumber: 'LOT-2026-0103',
      region: '01',
      regionName: 'Toshkent shahri',
      personType: 'yuridik',
      firstLetter: '',
      digits: '777',
      tailLetters: 'AAA',
      category: 'oltin',
      startPrice: 68000000,
      currentBid: 72000000,
      step: 2000000,
      buyNowPrice: 125000000,
      endsAt: now + 1000 * 60 * 35,
      status: 'active',
      bids: [
        {
          id: 'b-init-3',
          bidderName: 'Apex Logistics MChJ',
          bidderPhoneMasked: '+998 *** ** 10',
          amount: 72000000,
          createdAt: now - 1000 * 60 * 11,
        },
      ],
    },
    {
      id: 'lot-10-o707oo',
      lotNumber: 'LOT-2026-0104',
      region: '10',
      regionName: 'Toshkent viloyati',
      personType: 'jismoniy',
      firstLetter: 'O',
      digits: '707',
      tailLetters: 'OO',
      category: 'kozguli',
      startPrice: 24000000,
      currentBid: 27500000,
      step: 500000,
      buyNowPrice: 54000000,
      endsAt: now + 1000 * 95,
      status: 'active',
      bids: [
        {
          id: 'b-init-4',
          bidderName: 'Dilshod K.',
          bidderPhoneMasked: '+998 *** ** 29',
          amount: 27500000,
          createdAt: now - 1000 * 60 * 2,
        },
      ],
    },
    {
      id: 'lot-30-s555ss',
      lotNumber: 'LOT-2026-0105',
      region: '30',
      regionName: 'Samarqand viloyati',
      personType: 'jismoniy',
      firstLetter: 'S',
      digits: '555',
      tailLetters: 'SS',
      category: 'oltin',
      startPrice: 30000000,
      currentBid: 33000000,
      step: 1000000,
      buyNowPrice: 64000000,
      endsAt: now + 1000 * 60 * 18,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-40-f100ff',
      lotNumber: 'LOT-2026-0106',
      region: '40',
      regionName: "Farg'ona viloyati",
      personType: 'jismoniy',
      firstLetter: 'F',
      digits: '100',
      tailLetters: 'FF',
      category: 'kumush',
      startPrice: 15000000,
      currentBid: 17000000,
      step: 500000,
      buyNowPrice: 36000000,
      endsAt: now + 1000 * 60 * 28,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-60-a007aa',
      lotNumber: 'LOT-2026-0107',
      region: '60',
      regionName: 'Andijon viloyati',
      personType: 'jismoniy',
      firstLetter: 'A',
      digits: '007',
      tailLetters: 'AA',
      category: 'oltin',
      startPrice: 32000000,
      currentBid: 35000000,
      step: 1000000,
      buyNowPrice: 69000000,
      endsAt: now + 1000 * 60 * 9,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-80-b888bb',
      lotNumber: 'LOT-2026-0108',
      region: '80',
      regionName: 'Buxoro viloyati',
      personType: 'jismoniy',
      firstLetter: 'B',
      digits: '888',
      tailLetters: 'BB',
      category: 'oltin',
      startPrice: 29000000,
      currentBid: 31000000,
      step: 1000000,
      buyNowPrice: 58000000,
      endsAt: now + 1000 * 60 * 41,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-01-m123mm',
      lotNumber: 'LOT-2026-0109',
      region: '01',
      regionName: 'Toshkent shahri',
      personType: 'jismoniy',
      firstLetter: 'M',
      digits: '123',
      tailLetters: 'MM',
      category: 'ketma-ket',
      startPrice: 14000000,
      currentBid: 15500000,
      step: 500000,
      buyNowPrice: 32000000,
      endsAt: now + 1000 * 60 * 12,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-01-k909kk',
      lotNumber: 'LOT-2026-0110',
      region: '01',
      regionName: 'Toshkent shahri',
      personType: 'jismoniy',
      firstLetter: 'K',
      digits: '909',
      tailLetters: 'KK',
      category: 'kozguli',
      startPrice: 18000000,
      currentBid: 19500000,
      step: 500000,
      buyNowPrice: 39000000,
      endsAt: now + 1000 * 60 * 26,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-90-x333xx',
      lotNumber: 'LOT-2026-0111',
      region: '90',
      regionName: 'Xorazm viloyati',
      personType: 'jismoniy',
      firstLetter: 'X',
      digits: '333',
      tailLetters: 'XX',
      category: 'kumush',
      startPrice: 19000000,
      currentBid: 21000000,
      step: 500000,
      buyNowPrice: 44000000,
      endsAt: now + 1000 * 60 * 32,
      status: 'active',
      bids: [],
    },
    {
      id: 'lot-70-001ooo',
      lotNumber: 'LOT-2026-0112',
      region: '70',
      regionName: 'Qashqadaryo viloyati',
      personType: 'yuridik',
      firstLetter: '',
      digits: '001',
      tailLetters: 'OOO',
      category: 'oltin',
      startPrice: 36000000,
      currentBid: 38000000,
      step: 1000000,
      buyNowPrice: 74000000,
      endsAt: now + 1000 * 60 * 48,
      status: 'active',
      bids: [],
    },
  ];
}

// State
const state = {
  lots: loadStoredLots(),
  customOrders: loadStoredJSON(STORAGE_KEYS.orders, []),
  profile: loadStoredJSON(STORAGE_KEYS.profile, { name: '', phone: '' }),
  activeTab: 'all',
  regionFilter: 'all',
  searchQuery: '',
  selectedLotId: null,
  modalFeedback: null,
  customForm: {
    region: '01',
    personType: 'jismoniy',
    firstLetter: 'A',
    digits: '777',
    tailLetters: 'AA',
  },
};

function loadStoredJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadStoredLots() {
  const stored = loadStoredJSON(STORAGE_KEYS.lots, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  return createInitialLots();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEYS.lots, JSON.stringify(state.lots));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.customOrders));
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
  } catch {
    // ignore storage errors
  }
}

// Formatting & Escaping Helpers
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatSom(amount) {
  return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
}

function formatCountdown(endsAt) {
  const diff = Math.max(0, Math.floor((endsAt - Date.now()) / 1000));
  const hours = Math.floor(diff / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  if (hours > 0) {
    return (
      String(hours).padStart(2, '0') +
      ':' +
      String(minutes).padStart(2, '0') +
      ':' +
      String(seconds).padStart(2, '0')
    );
  }
  return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function formatPlateText(region, personType, firstLetter, digits, tailLetters) {
  if (personType === 'yuridik') {
    return `${region} | ${digits} ${tailLetters} | UZ`;
  }
  return `${region} | ${firstLetter} ${digits} ${tailLetters} | UZ`;
}

function maskPhone(phone) {
  const cleaned = phone.replace(/\s+/g, '');
  if (cleaned.length <= 6) return '***';
  return `${cleaned.slice(0, 4)} *** ** ${cleaned.slice(-2)}`;
}

function generateCertificateCode() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `UZ-AUC-${num}`;
}

function getRegionName(code) {
  const found = REGIONS.find((r) => r.code === code);
  return found ? found.name : 'Toshkent shahri';
}

function estimateCustomPlatePrice(region, personType, firstLetter, digits, tailLetters) {
  let base = 2400000;
  let tierLabel = 'Standart tanlov';

  const d0 = digits[0];
  const d1 = digits[1];
  const d2 = digits[2];

  const isTripleDigits = d0 === d1 && d1 === d2;
  const isLeadingDoubleZero = d0 === '0' && d1 === '0' && d2 !== '0';
  const isTrailingDoubleZero = d1 === '0' && d2 === '0' && d0 !== '0';
  const isMirrorDigits = d0 === d2 && d0 !== d1;
  const isSequential = Number(d1) === Number(d0) + 1 && Number(d2) === Number(d1) + 1;

  if (isTripleDigits) {
    base = digits === '777' || digits === '000' ? 42000000 : 28000000;
    tierLabel = 'Oltin toifa (uch bir xil raqam)';
  } else if (isLeadingDoubleZero) {
    base = digits === '001' || digits === '007' ? 35000000 : 18500000;
    tierLabel = 'Oltin toifa (00X)';
  } else if (isTrailingDoubleZero) {
    base = 12500000;
    tierLabel = 'Kumush toifa (X00)';
  } else if (isMirrorDigits) {
    base = 14000000;
    tierLabel = "Ko'zguli raqam";
  } else if (isSequential) {
    base = 11500000;
    tierLabel = 'Ketma-ket raqam';
  }

  const combinedLetters = personType === 'yuridik' ? tailLetters : `${firstLetter}${tailLetters}`;
  const uniqueLetters = new Set(combinedLetters.split(''));

  if (uniqueLetters.size === 1 && combinedLetters.length === 3) {
    base = Math.round(base * 1.45);
    tierLabel = `${tierLabel} · Bir xil harflar`;
  } else if (
    personType === 'jismoniy' &&
    tailLetters.length === 2 &&
    tailLetters[0] === tailLetters[1]
  ) {
    base = Math.round(base * 1.2);
  }

  if (region === '01') {
    base = Math.round(base * 1.2);
  }
  if (personType === 'yuridik') {
    base = Math.round(base * 1.15);
  }

  return { price: Math.round(base / 100000) * 100000, tierLabel };
}

// License Plate HTML Generator
function renderPlateMarkup(
  { region, personType, firstLetter, digits, tailLetters },
  size = 'md',
) {
  const safeRegion = escapeHtml(region || '01');
  const safeFirst = escapeHtml(firstLetter || 'A');
  const safeDigits = escapeHtml(digits || '777');
  const safeTail = escapeHtml(tailLetters || (personType === 'yuridik' ? 'AAA' : 'AA'));

  const centerMarkup =
    personType === 'yuridik'
      ? `<span class="uz-plate-digits tabular-nums">${safeDigits}</span>
         <span class="uz-plate-letter">${safeTail}</span>`
      : `<span class="uz-plate-letter">${safeFirst}</span>
         <span class="uz-plate-digits tabular-nums">${safeDigits}</span>
         <span class="uz-plate-letter">${safeTail}</span>`;

  return `
    <div class="uz-plate uz-plate--${size}" aria-label="Avtoraqam ${safeRegion} ${safeFirst} ${safeDigits} ${safeTail}">
      <span class="uz-plate-rivet uz-plate-rivet--left" aria-hidden="true"></span>
      <span class="uz-plate-rivet uz-plate-rivet--right" aria-hidden="true"></span>
      <div class="uz-plate-region tabular-nums">${safeRegion}</div>
      <div class="uz-plate-main">${centerMarkup}</div>
      <div class="uz-plate-uz">
        <svg viewBox="0 0 30 18" class="uz-flag-svg" aria-hidden="true">
          <rect width="30" height="5.5" y="0" fill="#0099B5"></rect>
          <rect width="30" height="0.8" y="5.5" fill="#CE1126"></rect>
          <rect width="30" height="5.4" y="6.3" fill="#FFFFFF"></rect>
          <rect width="30" height="0.8" y="11.7" fill="#CE1126"></rect>
          <rect width="30" height="5.5" y="12.5" fill="#1EB53A"></rect>
          <circle cx="4.5" cy="2.75" r="1.4" fill="#FFFFFF"></circle>
          <circle cx="5.2" cy="2.75" r="1.15" fill="#0099B5"></circle>
        </svg>
        <span class="uz-plate-uz-code">UZ</span>
      </div>
    </div>
  `;
}

// Telegram Bot Dispatch (Direct Fetch from pure JS)
async function sendToTelegram(htmlMessage) {
  const botToken = String(TELEGRAM_CONFIG.botToken || '').trim();
  const chatId = String(TELEGRAM_CONFIG.chatId || '').trim();

  if (!botToken || !chatId) {
    return {
      delivered: false,
      error: 'config.js faylida Telegram bot token yoki chat ID ko‘rsatilmagan.',
    };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlMessage,
          parse_mode: 'HTML',
        }),
      },
    );

    const data = await response.json();
    if (!response.ok || !data.ok) {
      return {
        delivered: false,
        error: data.description || `Telegram API xatosi (${response.status})`,
      };
    }

    return {
      delivered: true,
      messageId: data.result ? data.result.message_id : undefined,
    };
  } catch (err) {
    return {
      delivered: false,
      error: err instanceof Error ? err.message : 'Telegram serveriga ulanib bo‘lmadi',
    };
  }
}

// Settle Expired Lots
function settleExpiredLots() {
  const now = Date.now();
  let changed = false;
  for (const lot of state.lots) {
    if (lot.status === 'active' && lot.endsAt <= now) {
      if (lot.bids.length > 0) {
        const topBid = lot.bids[0];
        lot.status = 'won';
        lot.winner = {
          fullName: topBid.bidderName,
          phone: topBid.bidderPhoneMasked,
          finalPrice: topBid.amount,
          wonAt: now,
          certificateCode: generateCertificateCode(),
          winMethod: 'auction',
        };
      } else {
        lot.endsAt = now + 1000 * 60 * 20;
      }
      changed = true;
    }
  }
  if (changed) saveState();
}

// Render Functions
function renderHeroAndKPIs() {
  const featured = state.lots[0];
  const heroPlateSlot = document.getElementById('hero-featured-plate');
  const heroMeta = document.getElementById('hero-featured-meta');
  if (featured && heroPlateSlot && heroMeta) {
    heroPlateSlot.innerHTML = renderPlateMarkup(featured, 'sm');
    heroMeta.innerHTML = `
      <p class="hero-meta-label">Top lot · ${escapeHtml(featured.regionName)}</p>
      <p class="hero-meta-price tabular-nums">${escapeHtml(formatSom(featured.currentBid))}</p>
    `;
  }

  const activeCount = state.lots.filter((l) => l.status === 'active').length;
  const wonLotsCount = state.lots.filter((l) => l.status === 'won').length;
  const totalWonAndCustom = wonLotsCount + state.customOrders.length;

  const kpiActive = document.getElementById('kpi-active-count');
  const kpiWon = document.getElementById('kpi-won-count');
  const navWonLink = document.getElementById('nav-won-link');
  const tabWonBtn = document.getElementById('tab-won-btn');

  if (kpiActive) kpiActive.textContent = `${activeCount} ta lot`;
  if (kpiWon) kpiWon.textContent = `${totalWonAndCustom} ta`;
  if (navWonLink) {
    navWonLink.textContent =
      totalWonAndCustom > 0 ? `Yutilganlar (${totalWonAndCustom})` : 'Yutilganlar';
  }
  if (tabWonBtn) tabWonBtn.textContent = `Yutilganlar (${wonLotsCount})`;
}

function getFilteredLots() {
  const query = state.searchQuery.trim().toUpperCase().replace(/\s+/g, '');
  return state.lots.filter((lot) => {
    if (state.activeTab === 'won') {
      if (lot.status !== 'won') return false;
    } else if (state.activeTab !== 'all') {
      if (lot.category !== state.activeTab) return false;
    }

    if (state.regionFilter !== 'all' && lot.region !== state.regionFilter) {
      return false;
    }

    if (query) {
      const plateText =
        `${lot.region}${lot.firstLetter}${lot.digits}${lot.tailLetters}${lot.lotNumber}`.toUpperCase();
      if (!plateText.includes(query)) return false;
    }

    return true;
  });
}

function renderCatalog() {
  const grid = document.getElementById('lots-grid');
  if (!grid) return;

  const filtered = getFilteredLots();
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-title">Ushbu filtr bo‘yicha avtoraqam topilmadi</p>
        <p class="empty-state-desc">Boshqa hududni tanlang yoki qidiruv so‘zini tozalang.</p>
        <button type="button" class="btn btn-outline btn-sm" id="clear-filters-btn" style="margin-top: 16px;">
          Filtrlarni tozalash
        </button>
      </div>
    `;
    const clearBtn = document.getElementById('clear-filters-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.activeTab = 'all';
        state.regionFilter = 'all';
        state.searchQuery = '';
        const searchInput = document.getElementById('search-input');
        const regionSelect = document.getElementById('region-filter');
        if (searchInput) searchInput.value = '';
        if (regionSelect) regionSelect.value = 'all';
        syncCategoryTabs();
        renderCatalog();
      });
    }
    return;
  }

  grid.innerHTML = filtered
    .map((lot) => {
      const isWon = lot.status === 'won';
      const statusVal = isWon
        ? `<p class="lot-won-label">Yutildi</p>`
        : `<p class="lot-countdown tabular-nums" data-lot-timer="${escapeHtml(lot.id)}">${formatCountdown(lot.endsAt)}</p>`;
      const subRight =
        isWon && lot.winner
          ? `G'olib: ${escapeHtml(lot.winner.fullName)}`
          : `Tezkor sotib olish: ${escapeHtml(formatSom(lot.buyNowPrice))}`;

      return `
        <article class="lot-card">
          <div class="lot-plate-stage">
            ${renderPlateMarkup(lot, 'md')}
          </div>
          <div class="lot-body">
            <div>
              <p class="lot-meta-line">
                <span>${escapeHtml(lot.regionName)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(CATEGORY_LABELS[lot.category])}</span>
                <span aria-hidden="true">·</span>
                <span>${lot.personType === 'yuridik' ? 'Yuridik' : 'Jismoniy'}</span>
              </p>

              <div class="lot-price-row">
                <div>
                  <p class="kpi-label">${isWon ? 'Yakuniy narx' : 'Joriy narx'}</p>
                  <p class="lot-price tabular-nums">${escapeHtml(formatSom(lot.currentBid))}</p>
                </div>
                <div class="lot-status-col">
                  <p class="kpi-label">${isWon ? 'Holati' : 'Qolgan vaqt'}</p>
                  ${statusVal}
                </div>
              </div>

              <div class="lot-sub-row tabular-nums">
                <span>${escapeHtml(lot.lotNumber)}</span>
                <span>${subRight}</span>
              </div>
            </div>

            <button
              type="button"
              class="btn ${isWon ? 'btn-subtle' : 'btn-primary'} btn-block"
              data-open-lot="${escapeHtml(lot.id)}"
            >
              ${isWon ? 'Natija va sertifikat' : 'Stavka qo‘yish / Yutib olish'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function syncCategoryTabs() {
  const tabs = document.querySelectorAll('#category-tabs .tab-btn');
  tabs.forEach((btn) => {
    const key = btn.getAttribute('data-tab');
    btn.classList.toggle('is-active', key === state.activeTab);
  });
}

function renderCustomPreview() {
  const { region, personType, firstLetter, digits, tailLetters } = state.customForm;
  const normDigits = (digits || '').replace(/\D/g, '').slice(0, 3).padEnd(3, '0');
  const normFirst = (firstLetter || 'A').replace(/[^a-zA-Z]/g, '').slice(0, 1).toUpperCase() || 'A';
  const normTail =
    (tailLetters || '')
      .replace(/[^a-zA-Z]/g, '')
      .slice(0, personType === 'yuridik' ? 3 : 2)
      .toUpperCase() || (personType === 'yuridik' ? 'AAA' : 'AA');

  const previewEl = document.getElementById('custom-plate-preview');
  const regionLabel = document.getElementById('custom-preview-region-label');
  const typeLabel = document.getElementById('custom-preview-type-label');
  const tierLabelEl = document.getElementById('custom-tier-label');
  const priceEl = document.getElementById('custom-estimate-price');

  if (previewEl) {
    previewEl.innerHTML = renderPlateMarkup(
      {
        region,
        personType,
        firstLetter: normFirst,
        digits: normDigits,
        tailLetters: normTail,
      },
      'lg',
    );
  }
  if (regionLabel) {
    regionLabel.textContent = `Jonli ko‘rinish · ${getRegionName(region)}`;
  }
  if (typeLabel) {
    typeLabel.textContent = personType === 'yuridik' ? 'Yuridik' : 'Jismoniy';
  }

  const estimate = estimateCustomPlatePrice(
    region,
    personType,
    normFirst,
    normDigits,
    normTail,
  );
  if (tierLabelEl) tierLabelEl.textContent = estimate.tierLabel;
  if (priceEl) priceEl.textContent = formatSom(estimate.price);

  document.querySelectorAll('#digit-presets .preset-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-preset') === digits);
  });
}

function renderRegistry() {
  const container = document.getElementById('won-registry');
  const resetBtn = document.getElementById('reset-demo-btn');
  if (!container) return;

  const wonLots = state.lots.filter((l) => l.status === 'won');
  if (resetBtn) {
    resetBtn.classList.toggle('is-hidden', wonLots.length === 0);
  }

  if (wonLots.length === 0 && state.customOrders.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-title">Hozircha yutilgan yoki tanlangan raqamlar yo‘q</p>
        <p class="empty-state-desc">
          Yuqoridagi lotlardan birini yutib oling yoki o‘z raqamingizni tanlab Telegramga yuboring.
        </p>
      </div>
    `;
    return;
  }

  const wonCards = wonLots
    .map((lot) => {
      const plateStr = formatPlateText(
        lot.region,
        lot.personType,
        lot.firstLetter,
        lot.digits,
        lot.tailLetters,
      );
      return `
        <div class="registry-card">
          <div>
            <p class="registry-kicker registry-kicker--won">
              Auksion g‘olibi · ${escapeHtml(lot.winner ? lot.winner.certificateCode : '')}
            </p>
            <p class="registry-plate">${escapeHtml(plateStr)}</p>
            <p class="registry-meta tabular-nums">
              ${escapeHtml(lot.winner ? lot.winner.fullName : '')} · ${escapeHtml(formatSom(lot.currentBid))}
            </p>
          </div>
          <button
            type="button"
            class="btn btn-outline btn-sm"
            data-open-lot="${escapeHtml(lot.id)}"
          >
            Sertifikat
          </button>
        </div>
      `;
    })
    .join('');

  const customCards = state.customOrders
    .map((order) => {
      return `
        <div class="registry-card">
          <div>
            <p class="registry-kicker registry-kicker--custom">
              Tanlangan raqam · ${escapeHtml(order.orderCode)}
            </p>
            <p class="registry-plate">${escapeHtml(order.formattedPlate)}</p>
            <p class="registry-meta tabular-nums">
              ${escapeHtml(order.fullName)} · ${escapeHtml(formatSom(order.estimatedPrice))}
            </p>
          </div>
          <span class="kpi-label">
            ${order.telegramDelivered ? 'Telegramga tushdi' : 'Saqlandi'}
          </span>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `<div class="registry-grid">${wonCards}${customCards}</div>`;
}

// Modal Rendering & Actions
function openLotModal(lotId) {
  state.selectedLotId = lotId;
  state.modalFeedback = null;
  renderModal();
  const modal = document.getElementById('lot-modal');
  if (modal) modal.classList.remove('is-hidden');
}

function closeLotModal() {
  state.selectedLotId = null;
  state.modalFeedback = null;
  const modal = document.getElementById('lot-modal');
  if (modal) modal.classList.add('is-hidden');
}

function renderFeedbackHtml(feedback) {
  if (!feedback) return '';
  if (feedback.type === 'error') {
    return `
      <div class="feedback-box feedback-box--error">
        <p class="feedback-title">Xatolik</p>
        <p>${escapeHtml(feedback.message)}</p>
      </div>
    `;
  }
  const boxClass = feedback.telegram.delivered
    ? 'feedback-box--success'
    : 'feedback-box--warning';
  const telegramNote = feedback.telegram.delivered
    ? 'Ma’lumot Telegram bot va kanalingizga muvaffaqiyatli yuborildi.'
    : `Telegram xabari yuborilmadi: ${feedback.telegram.error || 'Bot kanalga admin qilinmagan bo‘lishi mumkin.'}`;
  return `
    <div class="feedback-box ${boxClass}">
      <p class="feedback-title">${escapeHtml(feedback.title)}</p>
      <p>${escapeHtml(telegramNote)}</p>
    </div>
  `;
}

function renderModal() {
  const lot = state.lots.find((l) => l.id === state.selectedLotId);
  if (!lot) return;

  const isWon = lot.status === 'won';
  const minNextBid = lot.currentBid + lot.step;

  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const plateContainer = document.getElementById('modal-plate-container');
  const currentBidEl = document.getElementById('modal-current-bid');
  const stepValEl = document.getElementById('modal-step-val');
  const timerLabelEl = document.getElementById('modal-timer-label');
  const timerValEl = document.getElementById('modal-timer-val');
  const bodyEl = document.getElementById('modal-body');

  if (titleEl) titleEl.textContent = `${lot.lotNumber} · ${lot.regionName}`;
  if (subtitleEl) {
    subtitleEl.textContent = `${CATEGORY_LABELS[lot.category]} · ${
      lot.personType === 'yuridik' ? 'Yuridik shaxs' : 'Jismoniy shaxs'
    }`;
  }
  if (plateContainer) plateContainer.innerHTML = renderPlateMarkup(lot, 'lg');
  if (currentBidEl) currentBidEl.textContent = formatSom(lot.currentBid);
  if (stepValEl) stepValEl.textContent = `+${formatSom(lot.step)}`;
  if (timerLabelEl) timerLabelEl.textContent = isWon ? 'Holati' : 'Qolgan vaqt';
  if (timerValEl) {
    timerValEl.textContent = isWon ? 'Yutildi' : formatCountdown(lot.endsAt);
    timerValEl.style.color = isWon ? 'var(--success)' : 'var(--accent)';
  }

  if (!bodyEl) return;

  const historyHtml =
    lot.bids.length === 0
      ? `<p class="kpi-label">Hali stavka qo‘yilmagan. Birinchi bo‘lib narx taklif qiling.</p>`
      : `<div class="bid-history-list">
          ${lot.bids
            .slice(0, 5)
            .map(
              (bid) => `
              <div class="bid-history-item">
                <div>
                  <strong>${escapeHtml(bid.bidderName)}</strong>
                  <span style="color: #94a3b8; margin-left: 6px;">${escapeHtml(bid.bidderPhoneMasked)}</span>
                </div>
                <div class="tabular-nums">
                  <strong>${escapeHtml(formatSom(bid.amount))}</strong>
                  <span style="color: #94a3b8; margin-left: 8px;">${new Date(bid.createdAt).toLocaleTimeString('uz-UZ')}</span>
                </div>
              </div>
            `,
            )
            .join('')}
        </div>`;

  if (isWon && lot.winner) {
    bodyEl.innerHTML = `
      ${renderFeedbackHtml(state.modalFeedback)}
      <div class="certificate-card">
        <div class="certificate-head">
          <span>G‘oliblik sertifikati</span>
          <span class="certificate-code">${escapeHtml(lot.winner.certificateCode)}</span>
        </div>
        <div class="certificate-grid">
          <div>
            <p class="kpi-label">G‘olib</p>
            <p><strong>${escapeHtml(lot.winner.fullName)}</strong></p>
          </div>
          <div>
            <p class="kpi-label">Yakuniy narx</p>
            <p class="tabular-nums"><strong>${escapeHtml(formatSom(lot.winner.finalPrice))}</strong></p>
          </div>
          <div>
            <p class="kpi-label">Yutish usuli</p>
            <p>${lot.winner.winMethod === 'buyout' ? 'Muddatdan oldin sotib olish' : 'Auksion savdosi'}</p>
          </div>
          <div>
            <p class="kpi-label">Rasmiylashtirilgan vaqt</p>
            <p class="tabular-nums">${new Date(lot.winner.wonAt).toLocaleTimeString('uz-UZ')}</p>
          </div>
        </div>
      </div>
      <div>
        <p class="bid-history-title">Stavkalar tarixi (${lot.bids.length})</p>
        ${historyHtml}
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = `
    ${renderFeedbackHtml(state.modalFeedback)}
    <form id="modal-bid-form" class="form-fields" novalidate>
      <div class="two-col-fields">
        <div class="field-group">
          <label for="modal-fullname" class="field-label">Ism va familiya</label>
          <input
            id="modal-fullname"
            type="text"
            required
            value="${escapeHtml(state.profile.name)}"
            placeholder="Masalan: Azizbek Karimov"
            class="input-control"
          />
        </div>
        <div class="field-group">
          <label for="modal-phone" class="field-label">Telefon raqami</label>
          <input
            id="modal-phone"
            type="tel"
            required
            value="${escapeHtml(state.profile.phone)}"
            placeholder="+998 90 123 45 67"
            class="input-control"
          />
        </div>
      </div>

      <div class="field-group">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <label for="modal-bid-amount" class="field-label">Sizning stavkangiz (so'm)</label>
          <span class="kpi-label tabular-nums">Min: ${escapeHtml(formatSom(minNextBid))}</span>
        </div>

        <div class="quick-steps-row">
          <button type="button" class="btn btn-subtle btn-sm tabular-nums" data-bid-step="${lot.step}">
            +${escapeHtml(formatSom(lot.step))}
          </button>
          <button type="button" class="btn btn-subtle btn-sm tabular-nums" data-bid-step="${lot.step * 2}">
            +${escapeHtml(formatSom(lot.step * 2))}
          </button>
          <button type="button" class="btn btn-subtle btn-sm tabular-nums" data-bid-step="5000000">
            +5 000 000 so'm
          </button>
        </div>

        <div class="bid-input-row">
          <input
            id="modal-bid-amount"
            type="number"
            min="${minNextBid}"
            step="100000"
            value="${minNextBid}"
            class="input-control tabular-nums"
          />
          <button type="submit" id="modal-bid-submit" class="btn btn-primary">
            Stavka qo‘yish
          </button>
        </div>
      </div>

      <div class="win-actions-row">
        <button type="button" id="modal-buyout-btn" class="btn btn-dark btn-sm">
          Hozir yutib olish (${escapeHtml(formatSom(lot.buyNowPrice))})
        </button>
        <button type="button" id="modal-settle-btn" class="btn btn-outline btn-sm">
          Joriy narxda yutish (${escapeHtml(formatSom(lot.currentBid))})
        </button>
      </div>
    </form>

    <div style="padding-top: 12px; border-top: 1px solid var(--border);">
      <p class="bid-history-title">Stavkalar tarixi (${lot.bids.length})</p>
      ${historyHtml}
    </div>
  `;

  bindModalEvents(lot);
}

function readModalProfile() {
  const nameEl = document.getElementById('modal-fullname');
  const phoneEl = document.getElementById('modal-phone');
  const fullName = nameEl ? nameEl.value.trim() : '';
  const phone = phoneEl ? phoneEl.value.trim() : '';

  if (fullName.length < 2) {
    state.modalFeedback = {
      type: 'error',
      message: 'Iltimos, ism va familiyangizni kiriting.',
    };
    renderModal();
    return null;
  }
  if (phone.length < 7) {
    state.modalFeedback = {
      type: 'error',
      message: 'Iltimos, telefon raqamingizni to‘g‘ri kiriting (+998 ...).',
    };
    renderModal();
    return null;
  }

  state.profile = { name: fullName, phone };
  const customName = document.getElementById('custom-fullname');
  const customPhone = document.getElementById('custom-phone');
  if (customName && !customName.value) customName.value = fullName;
  if (customPhone && !customPhone.value) customPhone.value = phone;
  saveState();

  return { fullName, phone };
}

function bindModalEvents(lot) {
  document.querySelectorAll('[data-bid-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const increment = Number(btn.getAttribute('data-bid-step')) || lot.step;
      const input = document.getElementById('modal-bid-amount');
      if (input) input.value = String(lot.currentBid + increment);
    });
  });

  const bidForm = document.getElementById('modal-bid-form');
  if (bidForm) {
    bidForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const profile = readModalProfile();
      if (!profile) return;

      const amountInput = document.getElementById('modal-bid-amount');
      const amount = Number(amountInput ? amountInput.value : 0);
      const minRequired = lot.currentBid + lot.step;

      if (!Number.isFinite(amount) || amount < minRequired) {
        state.modalFeedback = {
          type: 'error',
          message: `Minimal stavka ${formatSom(minRequired)} bo‘lishi kerak.`,
        };
        renderModal();
        return;
      }

      const submitBtn = document.getElementById('modal-bid-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Yuborilmoqda...';
      }

      const now = Date.now();
      lot.currentBid = Math.round(amount);
      lot.bids.unshift({
        id: `bid-${now}-${Math.floor(Math.random() * 1000)}`,
        bidderName: profile.fullName,
        bidderPhoneMasked: maskPhone(profile.phone),
        amount: lot.currentBid,
        createdAt: now,
      });
      if (lot.endsAt - now < 25000) {
        lot.endsAt = now + 25000;
      }
      saveState();

      const plateText = formatPlateText(
        lot.region,
        lot.personType,
        lot.firstLetter,
        lot.digits,
        lot.tailLetters,
      );

      const message = [
        `🔨 <b>YANGI STAVKA QO'YILDI</b>`,
        ``,
        `🚘 <b>Avtoraqam:</b> <code>${escapeHtml(plateText)}</code>`,
        `📍 <b>Hudud:</b> ${escapeHtml(lot.regionName)} (${escapeHtml(lot.region)})`,
        `🏷 <b>Lot raqami:</b> ${escapeHtml(lot.lotNumber)}`,
        `💰 <b>Taklif narxi:</b> <b>${escapeHtml(formatSom(lot.currentBid))}</b>`,
        `👤 <b>Ishtirokchi:</b> ${escapeHtml(profile.fullName)}`,
        `📞 <b>Telefon:</b> ${escapeHtml(profile.phone)}`,
        `🕒 <b>Vaqt:</b> ${new Date(now).toLocaleString('uz-UZ')}`,
      ].join('\n');

      const telegram = await sendToTelegram(message);
      state.modalFeedback = {
        type: 'result',
        title: `Stavkangiz (${formatSom(lot.currentBid)}) qabul qilindi.`,
        telegram,
      };
      renderHeroAndKPIs();
      renderCatalog();
      renderModal();
    });
  }

  const handleWinClick = async (winMethod) => {
    const profile = readModalProfile();
    if (!profile) return;

    const buyoutBtn = document.getElementById('modal-buyout-btn');
    const settleBtn = document.getElementById('modal-settle-btn');
    if (buyoutBtn) buyoutBtn.disabled = true;
    if (settleBtn) settleBtn.disabled = true;

    const now = Date.now();
    const finalPrice =
      winMethod === 'buyout'
        ? lot.buyNowPrice
        : Math.max(lot.currentBid, lot.startPrice);
    const certificateCode = generateCertificateCode();

    lot.currentBid = finalPrice;
    lot.status = 'won';
    lot.endsAt = now;
    lot.winner = {
      fullName: profile.fullName,
      phone: profile.phone,
      finalPrice,
      wonAt: now,
      certificateCode,
      winMethod,
    };
    lot.bids.unshift({
      id: `win-${now}`,
      bidderName: profile.fullName,
      bidderPhoneMasked: maskPhone(profile.phone),
      amount: finalPrice,
      createdAt: now,
    });
    saveState();

    const plateText = formatPlateText(
      lot.region,
      lot.personType,
      lot.firstLetter,
      lot.digits,
      lot.tailLetters,
    );

    const message = [
      `🏆 <b>AVTORAQAM YUTIB OLINDI!</b>`,
      ``,
      `🚘 <b>Yutilgan raqam:</b> <code>${escapeHtml(plateText)}</code>`,
      `📍 <b>Hudud:</b> ${escapeHtml(lot.regionName)} (${escapeHtml(lot.region)})`,
      `📜 <b>Sertifikat kodi:</b> <code>${escapeHtml(certificateCode)}</code>`,
      `💳 <b>Yakuniy narx:</b> <b>${escapeHtml(formatSom(finalPrice))}</b>`,
      `⚡ <b>Usul:</b> ${winMethod === 'buyout' ? "Muddatdan oldin sotib olish" : "Auksion g'olibi"}`,
      `👤 <b>G'olib:</b> ${escapeHtml(profile.fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(profile.phone)}`,
      `🕒 <b>Sana:</b> ${new Date(now).toLocaleString('uz-UZ')}`,
    ].join('\n');

    const telegram = await sendToTelegram(message);
    state.modalFeedback = {
      type: 'result',
      title: `Tabriklaymiz! Avtoraqam ${formatSom(finalPrice)} evaziga yutib olindi.`,
      telegram,
    };
    renderHeroAndKPIs();
    renderCatalog();
    renderRegistry();
    renderModal();
  };

  const buyoutBtn = document.getElementById('modal-buyout-btn');
  const settleBtn = document.getElementById('modal-settle-btn');
  if (buyoutBtn) buyoutBtn.addEventListener('click', () => handleWinClick('buyout'));
  if (settleBtn) settleBtn.addEventListener('click', () => handleWinClick('auction'));
}

// Initialize Regions, Forms & Event Listeners
function init() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Populate Region Selectors
  const regionFilterEl = document.getElementById('region-filter');
  const customRegionEl = document.getElementById('custom-region');
  for (const r of REGIONS) {
    if (regionFilterEl) {
      const opt = document.createElement('option');
      opt.value = r.code;
      opt.textContent = `${r.code} · ${r.name}`;
      regionFilterEl.appendChild(opt);
    }
    if (customRegionEl) {
      const opt = document.createElement('option');
      opt.value = r.code;
      opt.textContent = `${r.code} — ${r.name}`;
      customRegionEl.appendChild(opt);
    }
  }

  // Prefill Saved Profile
  const customNameEl = document.getElementById('custom-fullname');
  const customPhoneEl = document.getElementById('custom-phone');
  if (customNameEl && state.profile.name) customNameEl.value = state.profile.name;
  if (customPhoneEl && state.profile.phone) customPhoneEl.value = state.profile.phone;

  // Scroll CTA Buttons
  const scrollToSelector = () => {
    const el = document.getElementById('tanlash');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('header-select-btn')?.addEventListener('click', scrollToSelector);
  document.getElementById('hero-select-btn')?.addEventListener('click', scrollToSelector);

  // Catalog Filters
  document.getElementById('search-input')?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  regionFilterEl?.addEventListener('change', (e) => {
    state.regionFilter = e.target.value;
    renderCatalog();
  });

  document.getElementById('category-tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn) return;
    state.activeTab = btn.getAttribute('data-tab') || 'all';
    syncCategoryTabs();
    renderCatalog();
  });

  // Event Delegation for Lot Open Buttons (Catalog & Registry)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-lot]');
    if (!btn) return;
    const lotId = btn.getAttribute('data-open-lot');
    if (lotId) openLotModal(lotId);
  });

  // Modal Close
  document.getElementById('modal-close-btn')?.addEventListener('click', closeLotModal);
  document.getElementById('lot-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lot-modal') closeLotModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.selectedLotId) closeLotModal();
  });

  // Custom Plate Builder Listeners
  document.querySelectorAll('[data-person-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextType = btn.getAttribute('data-person-type');
      state.customForm.personType = nextType === 'yuridik' ? 'yuridik' : 'jismoniy';

      document.querySelectorAll('[data-person-type]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-person-type') === state.customForm.personType);
      });

      const firstGroup = document.getElementById('first-letter-group');
      const grid = document.getElementById('plate-inputs-grid');
      const tailLabel = document.getElementById('tail-letters-label');
      const tailInput = document.getElementById('custom-tail-letters');

      if (state.customForm.personType === 'yuridik') {
        firstGroup?.classList.add('is-hidden');
        grid?.classList.add('is-yuridik');
        if (tailLabel) tailLabel.textContent = '3 ta harf';
        if (tailInput) {
          tailInput.maxLength = 3;
          state.customForm.tailLetters = (state.customForm.firstLetter + state.customForm.tailLetters)
            .slice(0, 3)
            .padEnd(3, 'A');
          tailInput.value = state.customForm.tailLetters;
        }
      } else {
        firstGroup?.classList.remove('is-hidden');
        grid?.classList.remove('is-yuridik');
        if (tailLabel) tailLabel.textContent = '2 ta harf';
        if (tailInput) {
          tailInput.maxLength = 2;
          state.customForm.tailLetters = state.customForm.tailLetters.slice(0, 2).padEnd(2, 'A');
          tailInput.value = state.customForm.tailLetters;
        }
      }
      renderCustomPreview();
    });
  });

  customRegionEl?.addEventListener('change', (e) => {
    state.customForm.region = e.target.value;
    renderCustomPreview();
  });

  document.getElementById('custom-first-letter')?.addEventListener('input', (e) => {
    const clean = e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 1);
    e.target.value = clean;
    state.customForm.firstLetter = clean || 'A';
    renderCustomPreview();
  });

  document.getElementById('custom-digits')?.addEventListener('input', (e) => {
    const clean = e.target.value.replace(/\D/g, '').slice(0, 3);
    e.target.value = clean;
    state.customForm.digits = clean;
    renderCustomPreview();
  });

  document.getElementById('custom-tail-letters')?.addEventListener('input', (e) => {
    const maxLen = state.customForm.personType === 'yuridik' ? 3 : 2;
    const clean = e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, maxLen);
    e.target.value = clean;
    state.customForm.tailLetters = clean || (state.customForm.personType === 'yuridik' ? 'AAA' : 'AA');
    renderCustomPreview();
  });

  document.getElementById('digit-presets')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-preset]');
    if (!btn) return;
    const preset = btn.getAttribute('data-preset') || '777';
    state.customForm.digits = preset;
    const digitsInput = document.getElementById('custom-digits');
    if (digitsInput) digitsInput.value = preset;
    renderCustomPreview();
  });

  // Custom Form Submit -> Telegram
  document.getElementById('custom-plate-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedbackEl = document.getElementById('custom-form-feedback');
    const submitBtn = document.getElementById('custom-submit-btn');

    const fullName = (document.getElementById('custom-fullname')?.value || '').trim();
    const phone = (document.getElementById('custom-phone')?.value || '').trim();
    const note = (document.getElementById('custom-note')?.value || '').trim();

    const showFeedback = (variant, title, msg) => {
      if (!feedbackEl) return;
      feedbackEl.className = `feedback-box feedback-box--${variant}`;
      feedbackEl.innerHTML = `<p class="feedback-title">${escapeHtml(title)}</p><p>${escapeHtml(msg)}</p>`;
    };

    if (fullName.length < 2) {
      showFeedback('error', 'Xatolik', 'Iltimos, ism va familiyangizni kiriting.');
      return;
    }
    if (phone.length < 7) {
      showFeedback('error', 'Xatolik', 'Iltimos, telefon raqamingizni to‘liq kiriting.');
      return;
    }
    if (!/^\d{3}$/.test(state.customForm.digits)) {
      showFeedback('error', 'Xatolik', 'Raqam qismi aniq 3 ta sondan iborat bo‘lishi kerak (masalan: 777).');
      return;
    }

    state.profile = { name: fullName, phone };
    saveState();

    const { region, personType, firstLetter, digits, tailLetters } = state.customForm;
    const estimate = estimateCustomPlatePrice(region, personType, firstLetter, digits, tailLetters);
    const formattedPlate = formatPlateText(region, personType, firstLetter, digits, tailLetters);
    const orderCode = generateCertificateCode();
    const now = Date.now();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Telegramga yuborilmoqda...';
    }

    const message = [
      `🚘 <b>YANGI TANLANGAN AVTORAQAM!</b>`,
      ``,
      `🔢 <b>Tanlangan raqam:</b> <code>${escapeHtml(formattedPlate)}</code>`,
      `📍 <b>Hudud:</b> ${escapeHtml(getRegionName(region))} (${escapeHtml(region)})`,
      `📋 <b>Toifa:</b> ${personType === 'yuridik' ? 'Yuridik shaxs' : 'Jismoniy shaxs'}`,
      `💰 <b>Taxminiy qiymat:</b> <b>${escapeHtml(formatSom(estimate.price))}</b>`,
      `🆔 <b>Buyurtma kodi:</b> <code>${escapeHtml(orderCode)}</code>`,
      `👤 <b>Buyurtmachi:</b> ${escapeHtml(fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      note ? `📝 <b>Izoh:</b> ${escapeHtml(note)}` : '',
      `🕒 <b>Vaqt:</b> ${new Date(now).toLocaleString('uz-UZ')}`,
    ]
      .filter(Boolean)
      .join('\n');

    const telegram = await sendToTelegram(message);

    state.customOrders.unshift({
      id: `ord-${now}`,
      orderCode,
      formattedPlate,
      estimatedPrice: estimate.price,
      fullName,
      phone,
      createdAt: now,
      telegramDelivered: telegram.delivered,
    });
    saveState();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Raqamni tanlash va Telegramga yuborish';
    }

    const noteEl = document.getElementById('custom-note');
    if (noteEl) noteEl.value = '';

    if (telegram.delivered) {
      showFeedback(
        'success',
        `Tanlangan raqam: ${formattedPlate} (${orderCode})`,
        "Buyurtma Telegram bot va kanalingizga muvaffaqiyatli jo'natildi.",
      );
    } else {
      showFeedback(
        'warning',
        `Tanlangan raqam: ${formattedPlate} (${orderCode})`,
        `Buyurtma saqlandi, lekin Telegram API xatolik qaytardi: ${
          telegram.error || 'Bot huquqlarini tekshiring'
        }`,
      );
    }

    renderHeroAndKPIs();
    renderRegistry();
  });

  // Reset Demo
  document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
    state.lots = createInitialLots();
    state.customOrders = [];
    saveState();
    closeLotModal();
    renderHeroAndKPIs();
    renderCatalog();
    renderRegistry();
  });

  // Initial Renders
  settleExpiredLots();
  renderHeroAndKPIs();
  renderCatalog();
  renderCustomPreview();
  renderRegistry();

  // Live 1-Second Countdown Ticker
  window.setInterval(() => {
    settleExpiredLots();
    document.querySelectorAll('[data-lot-timer]').forEach((el) => {
      const lotId = el.getAttribute('data-lot-timer');
      const lot = state.lots.find((l) => l.id === lotId);
      if (!lot) return;
      if (lot.status === 'won') {
        renderHeroAndKPIs();
        renderCatalog();
        renderRegistry();
      } else {
        el.textContent = formatCountdown(lot.endsAt);
      }
    });

    if (state.selectedLotId) {
      const lot = state.lots.find((l) => l.id === state.selectedLotId);
      const modalTimer = document.getElementById('modal-timer-val');
      if (lot && modalTimer) {
        modalTimer.textContent =
          lot.status === 'won' ? 'Yutildi' : formatCountdown(lot.endsAt);
      }
    }
  }, 1000);
}

init();
