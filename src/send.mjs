// Gửi 1 tin từ Muse ra nhóm Telegram.
// Dùng: node --env-file=.env src/send.mjs --type ORDER --task T001 --to all --body "Làm lại ca nhựa v2"
// Hoặc: node --env-file=.env src/send.mjs --type PROPOSAL --task T001 --to muse-1 --body "Phương án A là..."
import { TelegramClient } from './telegram.mjs';
import { formatMessage, TYPES } from './protocol.mjs';
import { nextSeq, loadState, saveState } from './store.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');

function arg(name, def = '') {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

const type = (arg('type', 'CHAT') || 'CHAT').toUpperCase();
const task = arg('task', '-');
const to = arg('to', 'all');
const body = arg('body', '') || process.argv.slice(2).filter(a => !a.startsWith('--')).join(' ');

if (!TYPES.includes(type)) { console.error(`type phải là một trong: ${TYPES.join(', ')}`); process.exit(1); }
if (!body) { console.error('Thiếu --body "nội dung"'); process.exit(1); }
if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
  console.error('Thiếu TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID trong .env'); process.exit(1);
}

const seq = nextSeq(DATA_DIR);
const text = formatMessage({
  type, room: process.env.ROOM_ID || 'phong-chung', task,
  from: `${process.env.MUSE_ID || 'muse-1'}:${process.env.MUSE_ROLE || 'chi-huy'}`,
  to, seq, body,
});
const tg = new TelegramClient(process.env.TELEGRAM_BOT_TOKEN);
const sent = await tg.sendMessage(process.env.TELEGRAM_CHAT_ID, text);
console.log(`Đã gửi ${type} task=${task} to=${to} seq=${seq} telegram_msg=${sent.message_id}`);
// Bot không nhận lại tin do chính nó gửi qua getUpdates, nên tự xóa pending ở đây,
// không thì hook sẽ đánh thức lại mãi cho cùng 1 task đã trả lời rồi.
// Áp dụng cho PROPOSAL/DONE và cả trả lời CHAT thường (task chat-...).
if (type === 'PROPOSAL' || type === 'DONE' || type === 'CHAT' || task.startsWith('chat-')) {
  const st = loadState(DATA_DIR);
  if (st.pendingOrders && st.pendingOrders[task]) {
    delete st.pendingOrders[task];
    saveState(DATA_DIR, st);
    console.log(`Đã xóa pending ${task} (đã trả ${type})`);
  }
}
