import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TELEGRAM_CONFIG } from './telegram.config.ts';
import type {
  AuctionLot,
  CustomPlateOrder,
  PersonType,
  TelegramDeliveryResult,
} from './src/types/auction.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REGION_NAMES: Record<string, string> = {
  '01': 'Toshkent shahri',
  '10': 'Toshkent viloyati',
  '20': 'Sirdaryo viloyati',
  '25': 'Jizzax viloyati',
  '30': 'Samarqand viloyati',
  '40': "Farg'ona viloyati",
  '50': 'Namangan viloyati',
  '60': 'Andijon viloyati',
  '70': 'Qashqadaryo viloyati',
  '75': 'Surxondaryo viloyati',
  '80': 'Buxoro viloyati',
  '85': 'Navoiy viloyati',
  '90': 'Xorazm viloyati',
  '95': "Qoraqalpog'iston Resp.",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatSom(amount: number): string {
  return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
}

function formatPlateString(
  region: string,
  personType: PersonType,
  firstLetter: string,
  digits: string,
  tailLetters: string,
): string {
  if (personType === 'yuridik') {
    return `${region} | ${digits} ${tailLetters} | UZ`;
  }
  return `${region} | ${firstLetter} ${digits} ${tailLetters} | UZ`;
}

function maskPhone(phone: string): string {
  const cleaned = phone.replace(/\s+/g, '');
  if (cleaned.length <= 6) return '***';
  return `${cleaned.slice(0, 4)} *** ** ${cleaned.slice(-2)}`;
}

function generateCertificateCode(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `UZ-AUC-${num}`;
}

async function sendToTelegram(htmlMessage: string): Promise<TelegramDeliveryResult> {
  const botToken = TELEGRAM_CONFIG.botToken.trim();
  const chatId = TELEGRAM_CONFIG.chatId.trim();

  if (!botToken || !chatId) {
    return {
      delivered: false,
      error: 'Telegram bot token yoki chat ID sozlanmagan.',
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

    const data = (await response.json()) as {
      ok?: boolean;
      result?: { message_id?: number };
      description?: string;
    };

    if (!response.ok || !data.ok) {
      return {
        delivered: false,
        error: data.description || `Telegram API xatosi (${response.status})`,
      };
    }

    return {
      delivered: true,
      messageId: data.result?.message_id,
    };
  } catch (err) {
    return {
      delivered: false,
      error: err instanceof Error ? err.message : 'Telegram serveriga ulanib bo‘lmadi',
    };
  }
}

function createInitialLots(): AuctionLot[] {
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

let lots: AuctionLot[] = createInitialLots();
const customOrders: CustomPlateOrder[] = [];

function settleExpiredLots(): void {
  const now = Date.now();
  for (const lot of lots) {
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
        // Extend quiet lot automatically so catalog remains active
        lot.endsAt = now + 1000 * 60 * 20;
      }
    }
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/telegram/status', (_req, res) => {
    const token = TELEGRAM_CONFIG.botToken.trim();
    const chatId = TELEGRAM_CONFIG.chatId.trim();
    const maskedChat =
      chatId.length > 6
        ? `${chatId.slice(0, 4)}...${chatId.slice(-3)}`
        : chatId;
    res.json({
      configured: Boolean(token && chatId),
      chatIdMasked: maskedChat,
    });
  });

  app.get('/api/lots', (_req, res) => {
    settleExpiredLots();
    res.json({ lots, customOrders });
  });

  app.post('/api/lots/reset', (_req, res) => {
    lots = createInitialLots();
    res.json({ lots });
  });

  app.post('/api/lots/:id/bid', async (req, res) => {
    settleExpiredLots();
    const lot = lots.find((item) => item.id === req.params.id);
    if (!lot) {
      res.status(404).json({ error: 'Lot topilmadi.' });
      return;
    }
    if (lot.status !== 'active') {
      res.status(400).json({ error: 'Bu auksion allaqachon yakunlangan.' });
      return;
    }

    const body = req.body as {
      fullName?: unknown;
      phone?: unknown;
      amount?: unknown;
    };

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const amount = Number(body.amount);

    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({ error: 'Ism va familiyangizni to‘liq kiriting.' });
      return;
    }
    if (phone.length < 7 || phone.length > 25) {
      res.status(400).json({ error: 'Telefon raqamingizni to‘g‘ri kiriting.' });
      return;
    }
    const minRequired = lot.currentBid + lot.step;
    if (!Number.isFinite(amount) || amount < minRequired) {
      res.status(400).json({
        error: `Minimal stavka ${formatSom(minRequired)} bo‘lishi kerak.`,
      });
      return;
    }

    const now = Date.now();
    lot.currentBid = Math.round(amount);
    lot.bids.unshift({
      id: `bid-${now}-${Math.floor(Math.random() * 1000)}`,
      bidderName: fullName,
      bidderPhoneMasked: maskPhone(phone),
      amount: lot.currentBid,
      createdAt: now,
    });

    if (lot.endsAt - now < 25000) {
      lot.endsAt = now + 25000;
    }

    const formattedPlate = formatPlateString(
      lot.region,
      lot.personType,
      lot.firstLetter,
      lot.digits,
      lot.tailLetters,
    );

    const telegramText = [
      `🔨 <b>YANGI STAVKA QO'YILDI</b>`,
      ``,
      `🚘 <b>Avtoraqam:</b> <code>${escapeHtml(formattedPlate)}</code>`,
      `📍 <b>Hudud:</b> ${escapeHtml(lot.regionName)} (${escapeHtml(lot.region)})`,
      `🏷 <b>Lot raqami:</b> ${escapeHtml(lot.lotNumber)}`,
      `💰 <b>Taklif narxi:</b> <b>${escapeHtml(formatSom(lot.currentBid))}</b>`,
      `👤 <b>Ishtirokchi:</b> ${escapeHtml(fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `🕒 <b>Vaqt:</b> ${new Date(now).toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
    ].join('\n');

    const telegram = await sendToTelegram(telegramText);

    res.json({ lot, telegram });
  });

  app.post('/api/lots/:id/win', async (req, res) => {
    settleExpiredLots();
    const lot = lots.find((item) => item.id === req.params.id);
    if (!lot) {
      res.status(404).json({ error: 'Lot topilmadi.' });
      return;
    }
    if (lot.status === 'won' && lot.winner) {
      res.status(400).json({ error: 'Ushbu avtoraqam allaqachon yutib olingan.' });
      return;
    }

    const body = req.body as {
      fullName?: unknown;
      phone?: unknown;
      winMethod?: unknown;
    };

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const winMethod = body.winMethod === 'auction' ? 'auction' : 'buyout';

    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({ error: 'Ism va familiyangizni to‘liq kiriting.' });
      return;
    }
    if (phone.length < 7 || phone.length > 25) {
      res.status(400).json({ error: 'Telefon raqamingizni to‘g‘ri kiriting.' });
      return;
    }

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
      fullName,
      phone,
      finalPrice,
      wonAt: now,
      certificateCode,
      winMethod,
    };

    lot.bids.unshift({
      id: `win-${now}`,
      bidderName: fullName,
      bidderPhoneMasked: maskPhone(phone),
      amount: finalPrice,
      createdAt: now,
    });

    const formattedPlate = formatPlateString(
      lot.region,
      lot.personType,
      lot.firstLetter,
      lot.digits,
      lot.tailLetters,
    );

    const telegramText = [
      `🏆 <b>AVTORAQAM YUTIB OLINDI!</b>`,
      ``,
      `🚘 <b>Yutilgan raqam:</b> <code>${escapeHtml(formattedPlate)}</code>`,
      `📍 <b>Hudud:</b> ${escapeHtml(lot.regionName)} (${escapeHtml(lot.region)})`,
      `📜 <b>Sertifikat kodi:</b> <code>${escapeHtml(certificateCode)}</code>`,
      `💳 <b>Yakuniy narx:</b> <b>${escapeHtml(formatSom(finalPrice))}</b>`,
      `⚡ <b>Usul:</b> ${winMethod === 'buyout' ? "Muddatdan oldin sotib olish" : "Auksion g'olibi"}`,
      `👤 <b>G'olib:</b> ${escapeHtml(fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `🕒 <b>Sana:</b> ${new Date(now).toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
    ].join('\n');

    const telegram = await sendToTelegram(telegramText);

    res.json({ lot, telegram });
  });

  app.post('/api/custom-plate', async (req, res) => {
    const body = req.body as {
      region?: unknown;
      personType?: unknown;
      firstLetter?: unknown;
      digits?: unknown;
      tailLetters?: unknown;
      fullName?: unknown;
      phone?: unknown;
      estimatedPrice?: unknown;
      note?: unknown;
    };

    const region = typeof body.region === 'string' ? body.region.trim() : '';
    const personType: PersonType =
      body.personType === 'yuridik' ? 'yuridik' : 'jismoniy';
    const firstLetter =
      typeof body.firstLetter === 'string'
        ? body.firstLetter.trim().toUpperCase()
        : '';
    const digits = typeof body.digits === 'string' ? body.digits.trim() : '';
    const tailLetters =
      typeof body.tailLetters === 'string'
        ? body.tailLetters.trim().toUpperCase()
        : '';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const note = typeof body.note === 'string' ? body.note.trim().slice(0, 200) : '';
    const estimatedPrice = Number(body.estimatedPrice);

    if (!REGION_NAMES[region]) {
      res.status(400).json({ error: 'Hudud kodi noto‘g‘ri.' });
      return;
    }
    if (!/^\d{3}$/.test(digits)) {
      res.status(400).json({ error: 'Raqam qismi 3 ta sondan iborat bo‘lishi kerak.' });
      return;
    }
    if (personType === 'jismoniy') {
      if (!/^[A-Z]$/.test(firstLetter) || !/^[A-Z]{2}$/.test(tailLetters)) {
        res.status(400).json({
          error: 'Jismoniy shaxs raqami 1 ta bosh harf va 2 ta oxirgi harfdan iborat bo‘lishi kerak.',
        });
        return;
      }
    } else {
      if (!/^[A-Z]{3}$/.test(tailLetters)) {
        res.status(400).json({
          error: 'Yuridik shaxs raqami 3 ta harfdan iborat bo‘lishi kerak.',
        });
        return;
      }
    }
    if (fullName.length < 2 || fullName.length > 80) {
      res.status(400).json({ error: 'Ism va familiyangizni kiriting.' });
      return;
    }
    if (phone.length < 7 || phone.length > 25) {
      res.status(400).json({ error: 'Telefon raqamingizni kiriting.' });
      return;
    }
    if (!Number.isFinite(estimatedPrice) || estimatedPrice <= 0) {
      res.status(400).json({ error: 'Narx noto‘g‘ri hisoblandi.' });
      return;
    }

    const formattedPlate = formatPlateString(
      region,
      personType,
      firstLetter,
      digits,
      tailLetters,
    );
    const now = Date.now();
    const orderCode = generateCertificateCode();

    const telegramText = [
      `🚘 <b>YANGI TANLANGAN AVTORAQAM!</b>`,
      ``,
      `🔢 <b>Tanlangan raqam:</b> <code>${escapeHtml(formattedPlate)}</code>`,
      `📍 <b>Hudud:</b> ${escapeHtml(REGION_NAMES[region])} (${escapeHtml(region)})`,
      `📋 <b>Toifa:</b> ${personType === 'yuridik' ? 'Yuridik shaxs' : 'Jismoniy shaxs'}`,
      `💰 <b>Taxminiy qiymat:</b> <b>${escapeHtml(formatSom(Math.round(estimatedPrice)))}</b>`,
      `🆔 <b>Buyurtma kodi:</b> <code>${escapeHtml(orderCode)}</code>`,
      `👤 <b>Buyurtmachi:</b> ${escapeHtml(fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      note ? `📝 <b>Izoh:</b> ${escapeHtml(note)}` : '',
      `🕒 <b>Vaqt:</b> ${new Date(now).toLocaleString('uz-UZ', { timeZone: 'Asia/Tashkent' })}`,
    ]
      .filter(Boolean)
      .join('\n');

    const telegram = await sendToTelegram(telegramText);

    const order: CustomPlateOrder = {
      id: `ord-${now}`,
      orderCode,
      region,
      regionName: REGION_NAMES[region],
      personType,
      firstLetter,
      digits,
      tailLetters,
      formattedPlate,
      estimatedPrice: Math.round(estimatedPrice),
      fullName,
      phone,
      note: note || undefined,
      createdAt: now,
      telegramDelivered: telegram.delivered,
    };
    customOrders.unshift(order);

    res.json({ order, telegram });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Avtoraqam Auksion serveri http://localhost:${port} da ishga tushdi`);
  });
}

startServer();
