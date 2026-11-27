// Client Telegram Bot API mỏng — chỉ dùng fetch có sẵn của Node, không cài thêm lib.
// Hỗ trợ long-polling getUpdates (timeout 30s) để nhận tin trong ~1s mà không cần webhook/VPS.
const API = 'https://api.telegram.org';

export class TelegramClient {
  constructor(token) {
    if (!token) throw new Error('Thiếu TELEGRAM_BOT_TOKEN');
    this.token = token;
  }
  async call(method, body = {}) {
    const res = await fetch(`${API}/bot${this.token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!data.ok) {
      const err = new Error(`Telegram ${method} lỗi: ${data.description || res.status}`);
      err.code = data.error_code; err.data = data;
      throw err;
    }
    return data.result;
  }
  getMe() { return this.call('getMe'); }
  async getUpdates({ offset = 0, timeout = 30 } = {}) {
    return this.call('getUpdates', { offset, timeout, allowed_updates: ['message'] });
  }
  sendMessage(chatId, text) {
    // Telegram giới hạn 4096 ký tự / tin. Cắt gọn body dài, phần còn lại để ở Drive/file.
    const t = text.length > 4000 ? text.slice(0, 4000) + '\n…(đã cắt, xem file đầy đủ)' : text;
    return this.call('sendMessage', { chat_id: chatId, text: t });
  }
}
