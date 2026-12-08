import type { PersonType, PlateCategory } from '../types/auction';

export interface RegionOption {
  code: string;
  name: string;
}

export const REGIONS: RegionOption[] = [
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

export const CATEGORY_LABELS: Record<PlateCategory, string> = {
  oltin: 'Oltin toifa',
  kumush: 'Kumush toifa',
  kozguli: "Ko'zguli",
  'ketma-ket': 'Ketma-ket',
};

export function formatSom(amount: number): string {
  return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
}

export function formatCountdown(endsAt: number, now: number): string {
  const diff = Math.max(0, Math.floor((endsAt - now) / 1000));
  const hours = Math.floor(diff / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function estimateCustomPlatePrice(
  region: string,
  personType: PersonType,
  firstLetter: string,
  digits: string,
  tailLetters: string,
): { price: number; tierLabel: string } {
  let base = 2400000;
  let tierLabel = 'Standart tanlov';

  const d0 = digits[0];
  const d1 = digits[1];
  const d2 = digits[2];

  const isTripleDigits = d0 === d1 && d1 === d2;
  const isLeadingDoubleZero = d0 === '0' && d1 === '0' && d2 !== '0';
  const isTrailingDoubleZero = d1 === '0' && d2 === '0' && d0 !== '0';
  const isMirrorDigits = d0 === d2 && d0 !== d1;
  const isSequential =
    Number(d1) === Number(d0) + 1 && Number(d2) === Number(d1) + 1;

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

  const combinedLetters =
    personType === 'yuridik' ? tailLetters : `${firstLetter}${tailLetters}`;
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
