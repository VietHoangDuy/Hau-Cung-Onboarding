#!/usr/bin/env bash
# Hook: moi 60 giay kiem tra 2 viec cua tai nghe Telegram Hau Cung:
#   1. Tai nghe (node src/bot.mjs) con song khong — chet thi tu bat lai.
#   2. File inbox.jsonl co dong moi khong — co thi danh thuc Muse.
# Thay the lich kiem tra 30 phut (cron hau-cung-listener-check, da xoa 27/11/2026).
# Trang thai (so dong inbox da xu ly) luu o ~/hooks/state/hau-cung-inbox-watch/last_lines.
# Bien moi truong tuy chon (de test):
#   HAU_CUNG_INBOX       duong dan file inbox.jsonl (mac dinh: file local cua tai nghe)
#   HAU_CUNG_HOOK_STATE  thu muc state (mac dinh: ~/hooks/state/hau-cung-inbox-watch)
#   HAU_CUNG_LISTENER_PATTERN  mau pgrep cua tai nghe (mac dinh: ^/usr/bin/node .*src/bot.mjs)
#   HAU_CUNG_RESTART_CMD lenh khoi dong lai (mac dinh: restart-listener.sh)
set -euo pipefail
source "$HATCH_HOOK_RUNTIME"

HC_DIR="$HOME/workspace/hau-cung-telegram"
INBOX="${HAU_CUNG_INBOX:-$HC_DIR/data/inbox.jsonl}"
LISTENER_LOG="${HAU_CUNG_LISTENER_LOG:-$HC_DIR/data/listener.log}"
STATE_DIR="${HAU_CUNG_HOOK_STATE:-$HOME/hooks/state/hau-cung-inbox-watch}"
STATE_FILE="$STATE_DIR/last_lines"
PATTERN="${HAU_CUNG_LISTENER_PATTERN:-^/usr/bin/node .*src/bot.mjs}"
RESTART_CMD="${HAU_CUNG_RESTART_CMD:-bash $HC_DIR/restart-listener.sh}"
mkdir -p "$STATE_DIR"

listener_alive() { pgrep -f "$PATTERN" >/dev/null 2>&1; }

# --- 1. Kiem tra tai nghe ---
listener_event="none"
if listener_alive; then
  listener_event="alive"
else
  log "listener dead, restarting" "{}"
  # restart-listener.sh dung $HOME nen dat HOME chac chan dung.
  restart_out=$($RESTART_CMD 2>&1 || true)
  sleep 5
  if listener_alive && tail -n 20 "$LISTENER_LOG" 2>/dev/null | grep -q "Bot đang chạy"; then
    listener_event="restarted-ok"
    restarted_at=$(date -u +%Y-%m-%dT%H:%M:%SZ)
    log "listener restarted" "{\"at\":\"$restarted_at\",\"out\":\"$restart_out\"}"
  else
    listener_event="restart-failed"
    log "listener restart failed" "{\"out\":\"$restart_out\"}"
  fi
fi

# --- 2. Kiem tra tin moi trong inbox ---
if [[ ! -f "$INBOX" ]]; then
  log "inbox file not found" "{\"path\":\"$INBOX\",\"listener\":\"$listener_event\"}"
  if [[ "$listener_event" == "restart-failed" ]]; then
    wake "hau-cung listener down" "{\"listener\":\"restart-failed\",\"inbox\":\"missing\"}"
  else
    # Bat lai duoc thi im lang (chi ghi log) — anh dan 27/11/2026: khong bao lai moi lan khoi dong lai.
    silent "inbox file not found"
  fi
  exit 0
fi

total=$(wc -l < "$INBOX" | tr -d ' ')
case "$total" in ''|*[!0-9]*) total=0;; esac

# Chay lan dau (chua co state): ghi nhan so dong hien tai, KHONG bao tin cu.
if [[ ! -f "$STATE_FILE" ]]; then
  echo "$total" > "$STATE_FILE"
  log "hook initialized" "{\"lines\":$total,\"listener\":\"$listener_event\"}"
  if [[ "$listener_event" == "restart-failed" ]]; then
    wake "hau-cung listener down" "{\"listener\":\"restart-failed\"}"
  else
    silent "hook initialized, not alerting on history"
  fi
  exit 0
fi

last=$(tr -d ' ' < "$STATE_FILE" || echo 0)
case "$last" in ''|*[!0-9]*) last=0;; esac

new_count=0
payload_items="[]"
if [[ "$total" -gt "$last" ]]; then
  new_count=$((total - last))
  new_lines=$(tail -n +"$((last + 1))" "$INBOX")
  payload_items=$(printf '%s' "$new_lines" | jq -c -s '[.[] | {type: (.type // "?"), task: (.task // "?"), from: (.from // .telegram_from // "?"), body: ((.body // "") | .[0:120])}]' 2>/dev/null || echo "[]")
  log "new inbox lines" "{\"count\":$new_count,\"listener\":\"$listener_event\"}"
fi
echo "$total" > "$STATE_FILE"

# --- Quyet dinh cuoi: chi 1 lenh silent/wake ---
# Anh dan 27/11/2026: bat lai duoc thi im lang (chi ghi log), chi wake khi bat lai THAT BAI
# hoac khi co tin moi can xu ly. Neu vua bat lai vua co tin moi thi wake vi tin moi (kem trang thai listener).
if [[ "$listener_event" == "restart-failed" ]]; then
  wake "hau-cung listener down" "{\"listener\":\"restart-failed\",\"new_messages\":$new_count,\"items\":$payload_items}"
elif [[ "$new_count" -gt 0 ]]; then
  wake "new hau-cung messages" "{\"count\":$new_count,\"listener\":\"$listener_event\",\"items\":$payload_items}"
elif [[ "$listener_event" == "restarted-ok" ]]; then
  silent "listener restarted ok"
else
  silent "no new inbox lines"
fi
