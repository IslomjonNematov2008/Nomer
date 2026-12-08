/**
 * Telegram Bot va Kanal/Chat sozlamalari (faqat server tomonida ishlatiladi).
 *
 * O'zingizning bot tokeningiz va kanal/chat ID raqamingizni shu yerdan
 * to'g'ridan-to'g'ri o'zgartirishingiz yoki .env (Secrets) orqali berishingiz mumkin.
 */
export const TELEGRAM_CONFIG = {
  botToken:
    process.env.TELEGRAM_BOT_TOKEN ||
    '9105490561:AAEQptnotP-RTVUPm-kyRTgzuLzdn3J-0I4',
  chatId: process.env.TELEGRAM_CHAT_ID || '-1005844978900',
};
