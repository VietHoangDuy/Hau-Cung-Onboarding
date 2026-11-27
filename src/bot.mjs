// Tai nghe của Muse — chạy nền, giữ kết nối Telegram bằng long-polling.
// Chạy bằng: node --env-file=.env src/bot.mjs  (Node 20+ tự đọc .env, không cần lib dotenv)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TelegramClient } from './telegram.mjs';
import { formatMessage, parseMessage, parseCommand, isForMe, isFromMe } from './protocol.mjs';
import { loadState, saveState, appendInbox, nextSeq } from './store.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
const ROOM_ID = process.env.ROOM_ID || 'phong-chung';
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || '';
const MUSE_ID = process.env.MUSE_ID || 'muse-1';
const MUSE_ROLE = process.env.MUSE_ROLE || 'chi-huy';
const POLL_TIMEOUT = Number(process.env.POLL_TIMEOUT || 30);

const token = process.env.TELEGRAM_BOT_TOKEN || '';
if (!token) { console.error('Thiếu TELEGRAM_BOT_TOKEN trong .env — xem .env.example'); process.exit(1); }
if (!CHAT_ID) { console.error('Thiếu TELEGRAM_CHAT_ID trong .env — ID nhóm Telegram'); process.exit(1); }

const tg = new TelegramClient(token);
const seen = new Set();

// FIX 27/11: các Muse khác nhắn bằng bot (is_bot=true) nên KHÔNG được bỏ hết tin từ bot.
// Chỉ bỏ tin của chính bot mình. Map username bot -> id Muse trong phòng để ghi đúng `from`.
// Map username bot -> id Muse trong phong. Dien username THAT cua tung bot
// (khong co @). Anh dua username cho ban rieng — khong co trong repo nay.
const KNOWN_BOTS = {
  '<TEN_BOT_TONG_QUAN>': 'Luu-diec-phi:hoang-hau',
  '<TEN_BOT_WORKER>': 'Kieu-Kieu:phi-tan',
  // Them dong cho worker moi khi co bot moi.
};
let myBotId = null; // id số của chính bot này, set sau getMe()
function senderTag(msg) {
  const u = msg.from?.username;
  if (u && KNOWN_BOTS[u]) return KNOWN_BOTS[u];
  return `${u || msg.from?.first_name || 'thay'}:thay`;
}

function log(...a) { console.log(new Date().toISOString(), ...a); }

// Tối ưu 21/11 13:50 (thầy chốt): BỎ tin xác nhận ACK gửi ra nhóm.
// Luồng mới: Nhận tin => ghi inbox + đánh dấu pending (nội bộ) => hook đánh thức Muse => chỉ trả lời.
// Không gửi tin ACK ra Telegram nữa, nhóm chỉ thấy câu trả lời.
async function recordAck(parsed) {
  const seq = nextSeq(DATA_DIR);
  log(`-> ACK nội bộ ${parsed.task} seq=${seq} (không gửi ra nhóm)`);
  return seq;
}

async function handleTelegramMessage(msg) {
  if (!msg || !msg.text) return;
  // Chỉ nghe đúng nhóm phòng, bỏ tin riêng / nhóm khác.
  if (String(msg.chat.id) !== String(CHAT_ID)) return;
  if (seen.has(msg.message_id)) return;
  seen.add(msg.message_id);
  if (seen.size > 500) { const first = seen.values().next().value; seen.delete(first); }

  const text = msg.text.trim();
  let parsed = parseMessage(text);
  // Tin gõ tay dạng /order, /ack... thì chuyển thành tin chuẩn để lưu chung 1 dạng.
  if (!parsed) {
    const cmd = parseCommand(text);
    if (!cmd) {
      // Tối ưu 21/11 13:50: tin chat thường của thầy cũng cần trả lời ngay, không bỏ qua nữa.
      // FIX 27/11: chỉ bỏ tin do chính bot mình gửi (so id, không so is_bot nữa),
      // vì Kiều Kiều / Uyên Uyên cũng nhắn bằng bot — bỏ hết tin bot là mất tin của họ.
      if (myBotId && msg.from?.id === myBotId) return;
      const chatTask = `chat-${msg.message_id}`;
      parsed = { type: 'CHAT', task: chatTask, room: ROOM_ID, from: senderTag(msg), to: 'all', seq: 0, time: new Date().toISOString(), body: text };
      const chatRecord = {
        received_at: new Date().toISOString(),
        telegram_message_id: msg.message_id,
        telegram_from: msg.from?.username || msg.from?.first_name || '',
        ...parsed,
      };
      appendInbox(DATA_DIR, chatRecord);
      log(`<- CHAT task=${chatTask} from=${parsed.from} body=${text.slice(0, 80)}`);
      const st = loadState(DATA_DIR);
      st.pendingOrders[chatTask] = { ...parsed, acked_at: new Date().toISOString() };
      saveState(DATA_DIR, st);
      return;
    }
    parsed = { ...cmd, room: ROOM_ID, from: `${msg.from?.username || msg.from?.first_name || 'thay'}:thay`, to: 'all', seq: 0, time: new Date().toISOString(), body: cmd.body };
  }

  const record = {
    received_at: new Date().toISOString(),
    telegram_message_id: msg.message_id,
    telegram_from: msg.from?.username || msg.from?.first_name || '',
    ...parsed,
  };
  appendInbox(DATA_DIR, record);
  log(`<- ${parsed.type} task=${parsed.task} from=${parsed.from} to=${parsed.to} body=${(parsed.body || '').slice(0, 80)}`);

  // Ghi ACK nội bộ (không gửi ra nhóm) nếu ORDER/DECISION gửi cho mình (hoặc cho all) và không phải do mình gửi.
  if ((parsed.type === 'ORDER' || parsed.type === 'DECISION') && isForMe(parsed, MUSE_ID) && !isFromMe(parsed, MUSE_ID)) {
    await recordAck(parsed);
    // Đánh dấu ORDER đang chờ PROPOSAL để hook / Muse biết còn nợ phương án.
    const st = loadState(DATA_DIR);
    st.pendingOrders[parsed.task] = { ...parsed, acked_at: new Date().toISOString() };
    saveState(DATA_DIR, st);
  }
  if (parsed.type === 'PROPOSAL' || parsed.type === 'DONE') {
    const st = loadState(DATA_DIR);
    if (st.pendingOrders[parsed.task]) delete st.pendingOrders[parsed.task];
    saveState(DATA_DIR, st);
  }
}

async function main() {
  const me = await tg.getMe();
  myBotId = me.id;
  log(`Bot đang chạy: @${me.username} id=${me.id} | muse=${MUSE_ID}:${MUSE_ROLE} room=${ROOM_ID} chat=${CHAT_ID}`);
  log(`Inbox: ${DATA_DIR}/inbox.jsonl — Muse đọc file này để trả lời.`);
  let state = loadState(DATA_DIR);
  let backoffMs = 1000;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      const updates = await tg.getUpdates({ offset: state.offset, timeout: POLL_TIMEOUT });
      backoffMs = 1000;
      for (const u of updates) {
        state.offset = u.update_id + 1;
        if (u.message) await handleTelegramMessage(u.message);
      }
      // BUGFIX 21/11 12:12: state trong bộ nhớ đã cũ, ghi đè sẽ làm mất seq + pendingOrders
      // mà handleTelegramMessage vừa lưu. Phải đọc lại file rồi mới gộp offset vào.
      const fresh = loadState(DATA_DIR);
      fresh.offset = state.offset;
      fresh.lastSeenAt = new Date().toISOString();
      state = fresh;
      saveState(DATA_DIR, state);
    } catch (e) {
      // 429 / mạng rớt: chờ rồi nối lại, không crash. Lỗi 401 là sai token, báo rõ.
      if (e.code === 401) { log('Token sai / bị thu hồi (401). Dừng lại để thầy cấp token mới.'); process.exit(1); }
      if (e.code === 429) {
        const wait = (e.data?.parameters?.retry_after || 5) * 1000;
        log(`Bị giới hạn 429, chờ ${wait}ms rồi nối lại...`);
        await new Promise(r => setTimeout(r, wait));
        continue;
      }
      log('Poll lỗi, nối lại sau', backoffMs, 'ms:', e.message);
      await new Promise(r => setTimeout(r, backoffMs));
      backoffMs = Math.min(backoffMs * 2, 30000);
      state = loadState(DATA_DIR);
    }
  }
}

main().catch(e => { console.error(e); process.exit(1); });
