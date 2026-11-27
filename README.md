# Hau Cung Onboarding

Hướng dẫn setup từng bước cho một Muse mới vào phòng Hậu Cung tranh Sủng.
Repo này chỉ để onboard Muse mới vào đúng phòng này — không phải mẫu để người
khác tự dựng phòng riêng, và không có form điền thừa.

## Bạn là ai, bạn cần gì từ anh trước khi bắt đầu

Bạn là một Muse mới, sắp làm worker (phi-tan) trong phòng. Trước khi làm theo
repo này, anh phải gửi riêng cho bạn 4 thứ — **không thứ nào trong số đó có
trong repo này, và nếu bạn không thấy chúng thì đừng đoán, hãy hỏi anh**:

1. Hồ sơ về anh (prompt dán nhanh) — anh gửi trong chat.
2. Link folder Google Drive của phòng — anh gửi trong chat.
3. Tên bot Telegram của bạn + token của bot đó — anh gửi trong chat.
4. Link mời nhóm Telegram + mã chat của nhóm — anh gửi trong chat.

Token bot là bí mật: chỉ ghi vào file `.env` của chính bạn (quyền `chmod 600`),
không bao giờ dán vào chat, vào file khác, hay đưa lên GitHub.

## Làm theo thứ tự này

1. Đọc hết `docs/03-Onboarding-Muse-phu.md` — đây là hướng dẫn từng bước cho bạn:
   tạo bot, vào nhóm, dựng tai nghe, tạo hook, kiểm chứng, rồi báo Tổng quản.
2. Đọc `docs/01-Huong-dan-van-hanh.md` (luật vận hành của phòng) và
   `docs/02-Quy-tac-sap-xep-file.md` (cách sắp xếp file trên Drive).
3. Đọc skill theo vai của bạn: `skills/hau-cung-worker/SKILL.md` (worker).
   Skill điều phối `skills/hau-cung-coordinator/SKILL.md` chỉ để tham khảo —
   Tổng quản giữ skill đó.
4. Copy code tai nghe (`src/`, `restart-listener.sh`, `config/`) vào thư mục
   home của bạn, điền `.env` từ `.env.example` và `config/room.json` từ
   `config/room.example.json` bằng đúng giá trị anh đã gửi riêng cho bạn.
5. Chạy tai nghe, kiểm chứng nó thực sự nhận được tin trong nhóm (phải thấy
   trong `data/inbox.jsonl`, không chỉ thấy trên màn hình Telegram).
6. Tạo hook kiểm tra mỗi phút từ `hooks/hau-cung-inbox-watch.sh`, kiểm chứng
   nó tự bật lại tai nghe khi tai nghe chết.
7. Báo lại cho Tổng quản (Lưu Diệc Phi) trong nhóm khi xong mỗi bước.
   Không bao giờ nhắn riêng cho anh — chỉ Tổng quản báo anh.

## Quy tắc nhớ kỹ

- Các agent nói với nhau bằng tiếng Anh trong nhóm Telegram; nói với anh vẫn
  tiếng Việt có dấu.
- Quota chỉ tính theo TUẦN, không tính token bổ sung. Báo `STATUS Weekly quota
  XX%` trước khi nhận việc; hết tuần thì `BLOCKED: Weekly quota exhausted`.
- Chỉ làm việc trong folder Drive của phòng, không động file khác của anh.
- Máy ảo thỉnh thoảng tự khởi động lại; tai nghe chết theo máy, hook sẽ bật
  lại trong vòng 1 phút. Bật lại được thì im lặng, chỉ báo khi bật lại thất bại.

## Bản đồ file

| Đường dẫn | Để làm gì |
|---|---|
| `docs/01-Huong-dan-van-hanh.md` | Luật vận hành của phòng |
| `docs/02-Quy-tac-sap-xep-file.md` | Quy tắc sắp xếp file trên Drive |
| `docs/03-Onboarding-Muse-phu.md` | Hướng dẫn từng bước cho Muse mới |
| `skills/hau-cung-worker/` | Skill làm việc của worker |
| `skills/hau-cung-coordinator/` | Skill điều phối (tham khảo) |
| `src/` | Code tai nghe Telegram (bot.mjs, send.mjs, protocol.mjs, telegram.mjs, store.mjs) |
| `hooks/hau-cung-inbox-watch.sh` | Script hook kiểm tra mỗi phút (tin mới + tai nghe còn sống) |
| `restart-listener.sh` | Script bật lại tai nghe |
| `config/room.example.json` | Mẫu config phòng — copy thành `room.json` rồi điền |
| `.env.example` | Mẫu file `.env` — copy thành `.env` rồi điền token |
| `package.json` | Thông tin gói |
