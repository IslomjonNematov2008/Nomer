export type PersonType = 'jismoniy' | 'yuridik';

export type PlateCategory = 'oltin' | 'kumush' | 'kozguli' | 'ketma-ket';

export type LotStatus = 'active' | 'won';

export interface BidEntry {
  id: string;
  bidderName: string;
  bidderPhoneMasked: string;
  amount: number;
  createdAt: number;
}

export interface WinnerInfo {
  fullName: string;
  phone: string;
  finalPrice: number;
  wonAt: number;
  certificateCode: string;
  winMethod: 'buyout' | 'auction';
}

export interface AuctionLot {
  id: string;
  lotNumber: string;
  region: string;
  regionName: string;
  personType: PersonType;
  firstLetter: string;
  digits: string;
  tailLetters: string;
  category: PlateCategory;
  startPrice: number;
  currentBid: number;
  step: number;
  buyNowPrice: number;
  endsAt: number;
  status: LotStatus;
  bids: BidEntry[];
  winner?: WinnerInfo;
}

export interface CustomPlateOrder {
  id: string;
  orderCode: string;
  region: string;
  regionName: string;
  personType: PersonType;
  firstLetter: string;
  digits: string;
  tailLetters: string;
  formattedPlate: string;
  estimatedPrice: number;
  fullName: string;
  phone: string;
  note?: string;
  createdAt: number;
  telegramDelivered: boolean;
}

export interface TelegramDeliveryResult {
  delivered: boolean;
  messageId?: number;
  error?: string;
}
