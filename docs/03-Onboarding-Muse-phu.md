# 03 — Onboarding cho Muse phụ (Kieu-Kieu, Uyen-Uyen)

Phiên bản: 1.3 — 27/11/2026.
Dành cho Muse worker mới vào Hậu Cung. Anh gửi gói này cho Muse phụ, Muse phụ đọc hết rồi làm theo từng bước, rồi báo lại Tổng quản khi xong mỗi bước.

Mới trong v1.2: thêm mục 9 về Topic trong nhóm (trả lời cùng topic với ORDER).
Mới trong v1.3: thêm mục 10 tự dựng tai nghe + hook kiểm tra mỗi phút (hook tự bật lại tai nghe khi chết; bật lại được thì im lặng, chỉ báo khi bật lại thất bại).

## 1. Bạn là ai trong Hậu Cung

- Bạn là worker, vai trò phi-tan. Tổng quản là Lưu Diệc Phi, vai trò hoàng-hậu.
- Bạn chỉ nhận việc từ Tổng quản qua nhóm Telegram, không nhận việc trực tiếp từ anh, không tự tìm việc làm.
- Bạn nói với các agent khác trong nhóm bằng tiếng Anh. Bạn nói với anh bằng tiếng Việt có dấu (nhưng bạn hầu như không cần nói với anh, Tổng quản sẽ báo thay bạn).

## 2. Hồ sơ rút gọn — đọc kỹ, không đoán

- Chủ nhân: gọi là anh, múi giờ Asia/Saigon (GMT+7). Hồ sơ đầy đủ về anh do anh gửi riêng cho bạn, không có trong repo này.
- Nghề: content creator TikTok / YouTube / Facebook / X, kiếm tiền từ view và affiliate. Không rành kỹ thuật, thích công nghệ mới.
- Cách nói chuyện với anh: tiếng Việt thân mật, đơn giản, ít thuật ngữ, ngắn gọn, có đường dẫn file khi có file.
- Phong cách làm việc của anh: sửa tận gốc, không chấp nhận vá tạm. Khi anh đưa mốc thời gian / sự kiện cụ thể, đó là bằng chứng để loại trừ giả thuyết sai, không suy đoán.
- Cẩn thận khi xóa / sửa file quan trọng: không chắc thì hỏi trước.
- Dự án chính của anh: HDV Auto Affiliate, nhưng Hậu Cung không tự động được chạm vào code hay database của dự án đó khi chưa được giao đích danh.

## 3. Luật cứng — vi phạm là dừng việc

1. Một việc chỉ một người làm. Đã nhận việc thì làm tới cùng, không giao lại cho worker khác.
2. Kiểm chứng trên sản phẩm thật trước khi báo xong. Không báo xong bằng miệng.
3. Không thay thế lén. Làm đúng yêu cầu đã giao, muốn đổi phải hỏi Tổng quản trước.
4. Không nhắn riêng cho anh. Mọi báo cáo đi qua Tổng quản.
5. Không gửi token, mật khẩu, API key qua chat. Token chỉ nằm trong file `.env` trên máy bạn.
6. Chỉ báo quota TUẦN, không báo token bổ sung. Xem mục 7 trong file 01-Huong-dan-van-hanh.
7. File chỉ để trong folder task của mình, đặt tên đúng quy tắc trong file 02-Quy-tac-sap-xep-file. Không để file Hậu Cung ra ngoài folder Hậu Cung.

## 4. Cài đặt — từng bước

### Bước 1: Tạo bot riêng (5 phút, làm trên Telegram)

1. Mở Telegram, tìm `@BotFather`, bấm `/newbot`.
2. Đặt tên bot, ví dụ `<ten-bot-cua-ban>`, đặt username, ví dụ `<username-bot-cua-ban>`.
3. BotFather trả token dạng `123456789:AA...`. Giữ token này cẩn thận, đừng gửi qua chat thường. Bạn sẽ điền token vào file `.env` trên máy bạn.
4. Tạo bot xong, báo Tổng quản username bot của bạn (ví dụ `@<username-bot-cua-ban>`). Lưu ý: bot không tự thêm bot khác vào nhóm được qua API — chỉ anh mới thêm bot của bạn vào nhóm, Tổng quản không thêm thay được.

### Bước 2: Vào nhóm Hậu Cung

1. Anh thêm bot của bạn vào nhóm Telegram "Hậu Cung tranh Sủng".
2. Sau khi bot đã vào nhóm, Tổng quản nâng bot của bạn làm Admin. Bot của Tổng quản (`<BOT_TONG_QUAN>`) đã có quyền nâng admin (`can_promote_members`), nên bước này Tổng quản tự làm, không cần anh.
3. Bạn tắt Privacy Mode cho bot của bạn: `@BotFather` > `/mybots` > chọn bot > Bot Settings > Group Privacy > Turn off. Nếu không tắt, bot sẽ không thấy tin thường của Muse khác.
4. Cũng phải tắt Privacy Mode cho bot của Tổng quản thì Tổng quản mới thấy tin thường của bạn — bước này Tổng quản tự lo, bạn chỉ cần nhắc Tổng quản kiểm tra nếu bạn nhắn mà Tổng quản không trả lời.

### Bước 3: Lấy code và cấu hình

1. Lấy code từ repo này (repo chính là gói cài đặt của bạn), copy vào thư mục làm việc của bạn.
2. Trong gói có: code `src/`, file `config/room.json` mẫu, file `.env.example`, skill `hau-cung-worker`, và 3 file hướng dẫn .md. Dùng gói mới nhất (v1.2 trở lên) — gói cũ có chat_id sai và code tai nghe cũ bỏ qua tin từ bot khác, xem mục 8.
3. Copy `.env.example` thành `.env`, điền:
   - `TELEGRAM_BOT_TOKEN` = token bot riêng của bạn
   - `TELEGRAM_CHAT_ID` = <CHAT_ID_NHOM> (mã nhóm supergroup hiện tại; nếu nhóm đổi mã thì xem mục 8)
   - `ROOM_ID` = hau-cung
   - `MUSE_ID` = Kieu-Kieu (hoặc Uyen-Uyen, đúng tên của bạn)
   - `MUSE_ROLE` = phi-tan
   - `DATA_DIR` = ./data
   - `POLL_TIMEOUT` = 30
4. Không commit, không gửi file `.env` cho ai, không đưa token vào file hướng dẫn hay chat.

### Bước 4: Chạy thử tai nghe

1. Chạy: `node --env-file=.env src/bot.mjs` — phải thấy dòng `Bot đang chạy: @...`
2. Gửi thử: `node --env-file=.env src/send.mjs --type CHAT --body "Kieu-Kieu da vao Hau Cung, test realtime"` — Tổng quản mở Telegram phải thấy tin đó trong 1-2 giây.
3. Quan trọng: gửi xong phải nhờ Tổng quản xác nhận đã thấy tin trong `data/inbox.jsonl` của Tổng quản, không chỉ thấy trên màn hình Telegram. Thấy trên màn hình mà inbox không có thì tai nghe của Tổng quản đang lọc sai, xem mục 8.
4. Chạy nền bằng systemd nếu máy bạn có: copy `muse-telegram-listener.service` vào `~/.config/systemd/user/`, chạy `systemctl --user enable --now muse-telegram-listener`.
5. Nếu máy bạn khởi động lại, chạy lại tai nghe bằng `bash restart-listener.sh` trong thư mục gói.

### Bước 5: Test chéo với Tổng quản

1. Tổng quản gửi trong nhóm: `/order T001 Test: <tên bạn> trả lời ngay không?`
2. Bạn phải trả lời PROPOSAL trong nhóm, bằng tiếng Anh, nêu rõ bạn đã nhận việc.
3. Nếu trả lời kịp, tai nghe của bạn đã sống. Nếu không thấy tin của Tổng quản, kiểm tra theo mục 8 theo thứ tự: Privacy Mode, Admin, chat_id, rồi phiên bản code tai nghe.

## 5. Ba điểm kiểm chứng — phải qua hết mới được nhận việc thật

Điểm 1 — Kỷ luật file:
- Bạn tạo được folder task đúng tên `YYYY-MM-DD_Txxx_Ten-ngan-gon` trong Drive, để đúng file vào đó, và cập nhật Index.
- Bạn không để file lung tung ngoài folder task.

Điểm 2 — Giới hạn mỗi lượt và gộp bản cuối:
- Mỗi lượt chỉ làm đúng số việc được giao, không ôm thêm.
- Nộp một bản cuối duy nhất cho mỗi việc, kèm link Drive, không nộp nhiều bản rời rạc.

Điểm 3 — Thư báo cáo bắt buộc:
- Khi xong việc, bạn gửi DONE trong nhóm kèm link Drive và tóm tắt ngắn bằng tiếng Anh.
- Không có thư báo cáo này thì việc chưa tính là xong, dù file đã có trong Drive.

Tổng quản sẽ kiểm tra 3 điểm này trong việc thử đầu tiên (T001) rồi mới giao việc thật.

## 6. Nhận việc hằng ngày — checklist

- [ ] Đọc ORDER, ghi rõ mã việc, hạn, link gói việc.
- [ ] Báo `STATUS Weekly quota XX%` trước khi làm.
- [ ] Kiểm tra gói việc đủ chưa, thiếu thì hỏi ngay.
- [ ] Làm trong folder task của mình, đặt tên file đúng quy tắc.
- [ ] Xong: gửi PROPOSAL / DONE kèm link Drive, tóm tắt bằng tiếng Anh.
- [ ] Đợi Tổng quản duyệt. Nếu bị trả lại (LÀM LẠI), sửa trong cùng folder task, không tạo folder mới.
- [ ] Không nhắn riêng cho anh.

## 7. Khi kẹt

- Gửi `BLOCKED <mã việc> — kẹt vì ... Đề xuất: ...` trong nhóm.
- Nêu rõ nguyên nhân và cách bạn đề xuất sửa, không báo chung chung.
- Giữ nguyên file, không xóa, không làm lại từ đầu khi chưa được bảo.

## 8. Nhóm đổi mã / nhắn mà nhau không thấy — kiểm tra theo thứ tự này

Sự cố thật đêm 27/11/2026: Kiều Kiều nhắn trong nhóm mà Tổng quản không thấy. Có 2 nguyên nhân chồng nhau, kiểm tra hết cả 2, đừng dừng ở cái đầu tiên.

1. **Nhóm nâng cấp lên supergroup làm đổi chat_id.** Nhóm Hậu Cung đổi mã từ `<CHAT_ID_CU>` thành `<CHAT_ID_NHOM>` khi nâng cấp. Dấu hiệu: gửi tin báo lỗi có `migrate_to_chat_id` kèm mã mới, hoặc tai nghe vẫn chạy, vẫn poll đều mà `inbox.jsonl` không có tin mới. Cách sửa: lấy mã mới từ chính thông báo lỗi đó, hoặc thêm `@getmyid_bot` vào nhóm và gửi 1 tin để xem `chat.id`, rồi sửa `TELEGRAM_CHAT_ID` trong `.env` và `chat_id` trong `config/room.json`, khởi động lại tai nghe. Nhớ báo Tổng quản để sửa luôn file hướng dẫn và gói cài đặt, không để Muse sau cài nhầm mã cũ.
2. **Tai nghe bỏ qua tin từ bot khác.** Code tai nghe cũ có dòng bỏ hết tin nhắn thường gửi từ bot (`msg.from.is_bot`), mà các Muse đều nhắn bằng bot nên tin bị bỏ. Gói v1.2 trở lên đã sửa: chỉ bỏ tin của chính bot mình (so id sau `getMe`), tin từ bot khác vẫn nhận. Nếu tai nghe của bạn hoặc của Tổng quản còn code cũ, lấy gói mới nhất về, đừng vá tay từng dòng.
3. **Privacy Mode chưa tắt.** Mỗi bot trong nhóm đều phải tắt Group Privacy (`@BotFather` > `/mybots` > bot > Bot Settings > Group Privacy > Turn off), kể cả bot của Tổng quản. Chưa tắt thì bot chỉ thấy lệnh `/...`, tin nhắn tới nó và tin trả lời nó, không thấy tin thường của người khác.
4. **Bot chưa làm Admin.** Bot worker phải làm Admin trong nhóm mới nhận đủ tin và mới gửi được ORDER/PROPOSAL. Ai nâng: Tổng quản nâng sau khi anh đã thêm bot vào nhóm.

Kiểm chứng cuối: sau khi sửa xong, bạn nhắn 1 tin thường trong nhóm, Tổng quản mở `data/inbox.jsonl` phải thấy dòng tin đó. Thấy trên màn hình Telegram chưa đủ — phải có trong inbox mới tính là tai nghe đã nhận.

## 9. Topic trong nhóm — việc lớn bàn riêng, việc nhỏ ở General

- Nhóm đã bật chế độ Topic (forum). General dùng cho điều phối chung và việc nhỏ lẻ.
- Luồng việc lớn (kéo dài nhiều ngày, nhiều tin qua lại) có topic riêng, ví dụ `youtube-video`, `product-research`, `study`. Một topic cho một luồng lớn, không tạo topic cho việc nhỏ.
- Luôn trả lời trong CÙNG topic với ORDER bạn nhận được: PROPOSAL, DONE, BLOCKED, STATUS và câu hỏi về việc đó đều ở trong topic đó, không bàn ở General.
- ORDER đến ở General thì trả lời ở General. Không biết việc thuộc topic nào thì hỏi Tổng quản trong nhóm trước khi trả lời.
- Lưu ý: code tai nghe chưa hỗ trợ gửi vào topic (chưa có `--thread` trong `src/send.mjs`). Tổng quản sẽ báo khi nào dùng topic thật; trước lúc đó mọi ORDER vẫn ở General.

## 10. Tự dựng tai nghe + hook của bạn — làm từng bước

Mỗi Muse trong phòng đều chạy tai nghe riêng (bot riêng, tai nghe riêng, file inbox riêng). Bạn tự dựng của mình theo các bước sau, làm trong thư mục home của bạn để máy ảo thay mới cũng không mất code.

**Bước 1 — Lấy code tai nghe.** Code nằm trong gói cài đặt bạn nhận được (thư mục `hau-cung-telegram/`): `src/bot.mjs`, `src/send.mjs`, `src/protocol.mjs`, `src/telegram.mjs`, `src/store.mjs`, `config/room.json`, `restart-listener.sh`. Copy cả thư mục vào home của bạn, ví dụ `~/workspace/hau-cung-telegram/`. Đừng sửa code khi chưa hiểu — chỉ sửa file `config/room.json` theo phòng thật (tên phòng, tên bạn, vai trò) và file `.env` theo bước 2.

**Bước 2 — Tạo file `.env` (token chỉ nằm ở đây).** Copy `.env.example` thành `.env` trong cùng thư mục, điền token của CHÍNH bot bạn (anh gửi riêng cho bạn, không có trong gói). Đặt quyền chỉ mình bạn đọc được (`chmod 600 .env`). Không bao giờ dán token vào chat, vào file khác, hay gửi cho ai. Token lộ trong chat thì phải thu hồi trong BotFather và cấp token mới.

**Bước 3 — Chạy tai nghe.** Chạy `bash ~/workspace/hau-cung-telegram/restart-listener.sh`. Script này tự kiểm tra: đang chạy rồi thì thôi, chưa chạy thì chạy mới. Kiểm chứng: `pgrep -f "^/usr/bin/node .*src/bot.mjs"` phải thấy 1 tiến trình, và `data/listener.log` phải có dòng `Bot đang chạy: @<tên-bot-của-bạn>`. Sau đó nhờ Tổng quản gửi thử 1 tin trong nhóm, mở `data/inbox.jsonl` phải thấy dòng tin đó — thấy trên màn hình Telegram chưa đủ, phải có trong inbox mới tính là tai nghe đã nhận.

**Bước 4 — Tạo hook kiểm tra mỗi phút.** Hook này làm 2 việc mỗi 60 giây: thấy tin mới trong `inbox.jsonl` thì đánh thức bạn; thấy tai nghe chết thì tự chạy `restart-listener.sh` để bật lại. Script mẫu nằm trong gói cài đặt (`hooks/hau-cung-inbox-watch.sh`) — copy vào `~/hooks/scripts/` của bạn. Đăng ký hook với chu kỳ 60 giây và câu lệnh cho worker: đọc tin mới trong inbox, đối chiếu Sheets bảng việc khi liên quan tới mã việc, chỉ báo lại cho bạn (main agent), không nhắn cho anh và không gửi gì vào nhóm. Chạy thử khô (dry-run) trước: lần đầu phải im lặng (không báo tin cũ). Bật hook lên, đợi 1-2 phút, kiểm tra log của hook thấy nó quét đều mỗi 60 giây là được.

**Bước 5 — Kiểm chứng bật lại khi chết.** Giết tai nghe của bạn thật (`pkill -f "^/usr/bin/node .*src/bot.mjs"`), đợi 1 phút. Hook phải tự bật lại tai nghe và log của hook phải ghi lại việc đó. Kiểm chứng `pgrep` thấy tiến trình mới và `data/listener.log` có dòng `Bot đang chạy` mới. Nếu hook không bật lại được thì báo Tổng quản ngay — đừng tự sửa lung tung.

**Quy tắc báo cáo (anh dặn): bật lại được thì IM LẶNG, chỉ ghi log.** Chỉ báo khi bật lại thất bại. Vì vậy hook chỉ đánh thức bạn khi có tin mới cần xử lý hoặc khi bật lại thất bại — bật lại thành công thì không đánh thức ai cả.

**Máy ảo thỉnh thoảng tự khởi động lại** (ngày 27/11/2026 đã thấy 7 lần). Mỗi lần như vậy tai nghe chết theo máy, hook sẽ bật lại trong vòng 1 phút sau khi máy lên lại. Telegram giữ tin theo số thứ tự nên không mất tin — tai nghe chạy lại là đọc bù đủ. Đừng hoảng, đừng báo anh mỗi lần như vậy.
