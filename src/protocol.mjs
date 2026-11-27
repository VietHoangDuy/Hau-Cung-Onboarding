// Giao thức phòng Muse qua Telegram — v1
// Một tin trong nhóm luôn có header để máy parse được, phần body để người/Muse đọc.
// Ví dụ tin ORDER:
// [MUSE-ROOM v1]
// type: ORDER
// room: phong-tra-da
// task: T001
// from: muse-1:chi-huy
// to: all
// seq: 12
// time: 2026-11-21T11:50:00+07:00
// body: Làm lại ca nhựa v2 theo ảnh gốc...

export const VERSION = 'v1';
export const TYPES = ['ORDER', 'ACK', 'PROPOSAL', 'DECISION', 'CHAT', 'STATUS', 'DONE', 'BLOCKED'];

export function formatMessage({ type, room, task = '-', from, to = 'all', seq = 0, body = '' }) {
  if (!TYPES.includes(type)) throw new Error(`type không hợp lệ: ${type}`);
  const time = new Date().toISOString();
  return [
    '[MUSE-ROOM v1]',
    `type: ${type}`,
    `room: ${room}`,
    `task: ${task}`,
    `from: ${from}`,
    `to: ${to}`,
    `seq: ${seq}`,
    `time: ${time}`,
    `body: ${body}`,
  ].join('\n');
}

export function parseMessage(text) {
  if (typeof text !== 'string' || !text.startsWith('[MUSE-ROOM')) return null;
  const lines = text.split('\n');
  const out = { raw: text };
  for (const line of lines.slice(1)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key === 'body') { out.body = val; continue; }
    out[key] = val;
  }
  // body có thể nhiều dòng: lấy từ sau "body: " tới hết
  const bodyIdx = text.indexOf('body: ');
  if (bodyIdx !== -1) out.body = text.slice(bodyIdx + 6);
  if (!out.type || !TYPES.includes(out.type)) return null;
  if (!out.room || !out.from) return null;
  out.seq = Number(out.seq || 0);
  return out;
}

// Lệnh ngắn cho thầy gõ tay trong nhóm, bot sẽ hiểu và chuyển thành tin chuẩn.
// /order T001 Làm lại ca nhựa v2
// /ack T001
// /proposal T001 Phương án A là...
// /done T001 Xong, link Drive...
// /status Đang làm...
export function parseCommand(text) {
  if (typeof text !== 'string' || !text.startsWith('/')) return null;
  const m = text.trim().match(/^\/(order|ack|proposal|decision|done|blocked|status|chat)\s*(\S+)?\s*([\s\S]*)?$/);
  if (!m) return null;
  const map = { order: 'ORDER', ack: 'ACK', proposal: 'PROPOSAL', decision: 'DECISION', done: 'DONE', blocked: 'BLOCKED', status: 'STATUS', chat: 'CHAT' };
  return { type: map[m[1]], task: m[2] || '-', body: (m[3] || '').trim() };
}

// Luật hồi đáp: ORDER phải được ACK trong 5s, PROPOSAL trong 60s.
// Listener tự ACK trong 5s, Muse (bộ não) gửi PROPOSAL sau khi suy nghĩ.
export const ACK_TIMEOUT_MS = 5000;
export const PROPOSAL_TIMEOUT_MS = 60000;

export function isForMe(parsed, myId) {
  if (!parsed) return false;
  if (parsed.to === 'all') return true;
  const targets = parsed.to.split(',').map(s => s.trim());
  return targets.includes(myId) || targets.includes('all');
}

export function isFromMe(parsed, myId) {
  if (!parsed) return false;
  return parsed.from.startsWith(myId + ':') || parsed.from === myId;
}
