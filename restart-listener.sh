#!/bin/bash
# Khoi dong lai tai nghe Telegram Hậu Cung sau khi VM khoi dong lai.
# Chay: bash ~/workspace/hau-cung-telegram/restart-listener.sh
# Yeu cau: file .env (600) da co trong cung thu muc.
cd "$HOME/workspace/hau-cung-telegram" || exit 1
if pgrep -f "^/usr/bin/node .*src/bot.mjs" >/dev/null; then echo "listener already running"; exit 0; fi
nohup /usr/bin/node --env-file="$HOME/workspace/hau-cung-telegram/.env" src/bot.mjs >> "$HOME/workspace/hau-cung-telegram/data/listener.log" 2>&1 &
echo "started pid $!"
