// Lưu trữ local nhẹ cho mỗi Muse — không cần DB.
// inbox.jsonl: mỗi dòng 1 tin đã nhận (JSON), Muse đọc để suy nghĩ và trả lời.
// state.json: offset Telegram, seq cuối, tin ORDER nào chưa ACK / chưa có PROPOSAL.
import fs from 'node:fs';
import path from 'node:path';

export function ensureDir(dir) { fs.mkdirSync(dir, { recursive: true }); }

export function inboxPath(dataDir) { return path.join(dataDir, 'inbox.jsonl'); }
export function statePath(dataDir) { return path.join(dataDir, 'state.json'); }

export function loadState(dataDir) {
  ensureDir(dataDir);
  const p = statePath(dataDir);
  if (!fs.existsSync(p)) return { offset: 0, seq: 0, lastSeenAt: null, pendingOrders: {} };
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return { offset: 0, seq: 0, lastSeenAt: null, pendingOrders: {} }; }
}

export function saveState(dataDir, state) {
  ensureDir(dataDir);
  fs.writeFileSync(statePath(dataDir), JSON.stringify(state, null, 2));
}

export function appendInbox(dataDir, record) {
  ensureDir(dataDir);
  fs.appendFileSync(inboxPath(dataDir), JSON.stringify(record) + '\n');
}

export function readInbox(dataDir, limit = 50) {
  const p = inboxPath(dataDir);
  if (!fs.existsSync(p)) return [];
  const lines = fs.readFileSync(p, 'utf8').split('\n').filter(Boolean);
  return lines.slice(-limit).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

export function nextSeq(dataDir) {
  const s = loadState(dataDir);
  s.seq = (s.seq || 0) + 1;
  saveState(dataDir, s);
  return s.seq;
}
