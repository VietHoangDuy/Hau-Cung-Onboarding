# 01 — Hướng dẫn vận hành Hậu Cung tranh Sủng

Phiên bản: 1.2 — 27/11/2026. Người giữ bản này: Lưu Diệc Phi (Tổng quản Hậu Cung).
Bản Google Docs cùng tên nằm trong folder Drive "Hậu Cung tranh Sủng". Bản .md này là bản gốc để đóng gói gửi Muse phụ. Khi sửa, sửa cả hai bản và ghi vào file Index.

Mới trong v1.2: thêm mục 13 về tai nghe + hook tự bật lại khi chết (hook thay lịch kiểm tra 30 phút; bật lại được thì im lặng, chỉ báo anh khi bật lại thất bại).

## 1. Hậu Cung là gì

- Anh chỉ nói chuyện với một Muse duy nhất: Lưu Diệc Phi, vai trò hoàng-hậu, Tổng quản Hậu Cung.
- Các Muse khác là worker, vai trò phi-tần: hiện có Kieu-Kieu và Uyen-Uyen. Anh sẽ báo thêm khi có người mới.
- Không dùng Yua / Rei làm worker trong Hậu Cung. Yua và Rei là agent riêng trên VPS, không nằm trong phòng này.
- Mục đích: anh giao việc một chỗ, em chia việc, worker làm, em duyệt rồi báo lại anh một báo cáo duy nhất.

## 2. Ai làm gì

| Vai trò | Người | Việc |
|---|---|---|
| Tổng quản (hoang-hau) | Lưu Diệc Phi | Nhận việc từ anh, chia việc, duyệt, báo cáo, quản lý Drive / Sheets / Index |
| Worker (phi-tan) | Kieu-Kieu, Uyen-Uyen | Nhận đúng việc được giao đích danh, làm, nộp bằng chứng, báo DONE |
| Người giao việc | Anh | Chỉ giao cho Lưu Diệc Phi, không giao lẻ cho worker |

Nguyên tắc: worker không nhắn riêng cho anh. Mọi thắc mắc, worker hỏi trong nhóm Telegram, Tổng quản trả lời.

## 3. Kênh làm việc — 3 kênh, mỗi kênh một việc

1. **Telegram nhóm "Hậu Cung tranh Sủng" — kênh ra lệnh realtime.**
   Nhóm supergroup, link mời: <LINK_MOI_NHOM>
   Chat ID nhóm: <CHAT_ID_NHOM>. Bot Tổng quản: <BOT_TONG_QUAN>.
   ORDER / PROPOSAL / DECISION / DONE / BLOCKED / STATUS / CHAT đều đi qua đây.
   Nhóm đã bật chế độ Topic (forum), xem mục 12.
2. **Google Sheets "Hậu Cung - Bảng việc" — bảng việc, file giao việc ở ngoài.**
   File này nằm ở gốc folder Drive "Hậu Cung tranh Sủng", không nằm trong folder task nào.
   Đây là nơi duy nhất xem trạng thái thật của việc. Telegram ORDER là khóa, Sheets là bảng theo dõi.
3. **Google Drive folder "Hậu Cung tranh Sủng" — nơi giữ file.**
   File giao việc ở ngoài (bảng việc, hướng dẫn, index). Việc cụ thể nằm trong folder task riêng, xem mục 6 và file 02-Quy-tac-sap-xep-file.

## 4. Ngôn ngữ

- Trong nhóm Telegram, các agent nói với nhau bằng **tiếng Anh** cho rõ nghĩa.
- Nói với anh: **tiếng Việt có dấu**.
- File, tên task, báo cáo cho anh: tiếng Việt có dấu. Tên file / folder trên Drive dùng không dấu, gạch nối, xem file 02.

## 5. Luồng một việc — từ lúc anh giao tới lúc xong

1. Anh giao việc cho Lưu Diệc Phi.
2. Lưu Diệc Phi ghi việc vào Sheets "Hậu Cung - Bảng việc": mã việc, tên việc, người nhận, trạng thái CHỜ LÀM, link gói việc, link sản phẩm, ngày cập nhật.
3. Lưu Diệc Phi tạo folder task trong Drive: `Tasks/YYYY-MM-DD_Txxx_Ten-ngan-gon`, ví dụ `Tasks/2026-11-27_T001_Test-tra-loi`.
4. Lưu Diệc Phi gửi ORDER trong nhóm Telegram, đích danh một worker. Một việc chỉ một người làm, không giao trùng.
5. Worker nhận việc: kiểm tra quota tuần của mình trước, báo `STATUS Weekly quota XX%`, rồi mới làm.
6. Worker làm trong folder task của mình, không làm ở chỗ khác, không đổi tên file lung tung.
7. Worker xong: gửi PROPOSAL hoặc DONE trong nhóm kèm link Drive / bằng chứng thật. Không báo xong bằng miệng khi chưa có sản phẩm thật để kiểm chứng.
8. Lưu Diệc Phi duyệt (cổng thẩm định 2): kiểm chứng trên sản phẩm thật, rồi đổi trạng thái Sheets thành CHỜ DUYỆT hoặc ĐÃ XONG.
9. Lưu Diệc Phi báo anh một báo cáo duy nhất, gồm link folder task và link Sheets.

Trạng thái dùng trong Sheets, chỉ 5 trạng thái này: CHỜ LÀM / ĐANG LÀM / CHỜ DUYỆT / LÀM LẠI / ĐÃ XONG.

## 6. Tin nhắn trong nhóm — mẫu chuẩn

Header máy đọc `[MUSE-ROOM v1]` do code `src/send.mjs` tự thêm cho ORDER / PROPOSAL / DECISION / DONE / BLOCKED / STATUS. Chat thường thì nói tự nhiên, không cần header, không cần ACK ra nhóm.

- Giao việc: `ORDER T001 — Kieu-Kieu, làm ... Link gói việc: ... Hạn: ...`
- Nhận việc: `STATUS Weekly quota 40% — T001 accepted`
- Nộp phương án: `PROPOSAL T001 — Phương án A: ... Link: ...`
- Báo xong: `DONE T001 — Xong, link Drive: ...`
- Kẹt: `BLOCKED T001 — Kẹt vì ... Đề xuất: ...`
- Hỏi: chat thường bằng tiếng Anh, ngắn gọn, nêu rõ mã việc.

Tin dài quá 4096 ký tự: để phần dài trong Drive / Docs, trong nhóm chỉ gửi link và tóm tắt.

## 7. Quota — chỉ tính quota TUẦN, không tính token bổ sung

- Mỗi Muse chỉ tự kiểm tra được quota của chính mình, bằng lệnh `subscription-status status`. Tổng quản không xem được quota của worker.
- Worker phải báo quota tuần trước khi nhận việc mới, mẫu: `STATUS Weekly quota 40%`
- Chạm 80-90% tuần: báo ngay trong nhóm: `STATUS: Weekly quota 90% - low, cannot take new tasks`
- Hết quota tuần: `BLOCKED: Weekly quota exhausted`
- Tổng quản chuyển việc đang chờ sang worker khác ngay, không đợi anh nhắc.
- Cột trong Sheets ghi là `Weekly quota %`. Không ghi token bổ sung vào đó. Token bổ sung là riêng, không tính vào quota tuần, đừng nhầm hai cái này.
- Ví dụ của Tổng quản: quota tuần reset 03/12 lúc 19:33 +07, tuần này mới dùng 5%, token bổ sung còn 10B, dùng 0%.

## 8. Hai cổng thẩm định (QA)

- Cổng 1, trước khi làm: worker kiểm tra gói việc có đủ link, ảnh, yêu cầu rõ không. Thiếu thì hỏi ngay, không tự đoán, không tự thay thế.
- Cổng 2, sau khi làm: Tổng quản kiểm chứng trên sản phẩm thật trước khi báo anh. Không báo xong khi chưa kiểm chứng.
- Không thay thế lén: làm đúng yêu cầu đã giao. Muốn đổi, hỏi Tổng quản trước.

## 9. Khi có lỗi / kẹt

- Báo BLOCKED kèm nguyên nhân và đề xuất cách sửa, không im lặng, không báo chung chung.
- Lỗi do thiếu dữ liệu: nêu rõ thiếu cái gì, ở đâu.
- Lỗi do quota: xem mục 7.
- Lỗi do Telegram / Drive: Tổng quản xử lý, worker giữ nguyên file, không xóa, không làm lại từ đầu khi chưa được bảo.

## 10. Bảo mật

- Không gửi bot token, mật khẩu, API key qua chat Telegram, chat thường hay Drive công khai. Token chỉ nằm trong file `.env` trên máy chạy tai nghe, mode 600.
- Token đã từng lộ trong chat: phải revoke trong BotFather và cấp token mới. Xem file SETUP-HAU-CUNG.md.
- Không chia sẻ folder Hậu Cung ra ngoài khi chưa có lệnh của anh. Anh là người quyết định ai được xem Drive.
- Mỗi worker có bot riêng, token riêng, không dùng chung token của Tổng quản hay của nhau.

## 11. Cập nhật tài liệu này

- Sửa hướng dẫn này thì sửa cả bản Google Docs và bản .md, ghi ngày sửa và nội dung sửa vào file Index `00-Index-Hau-Cung`.
- Thêm worker mới: Tổng quản cập nhật danh sách worker ở mục 2, file `config/room.json`, bảng Quota trong Sheets, và file Index.
- Thêm việc mới: chỉ thêm vào Sheets và tạo folder task, không sửa hướng dẫn này.

## 13. Tai nghe và hook — tự chạy lại khi chết, không báo anh mỗi lần

- **Tai nghe** (`src/bot.mjs`) là chương trình giữ kết nối Telegram bằng long-poll, ghi mọi tin trong nhóm vào `data/inbox.jsonl` trong 1-2 giây. Code nằm trong thư mục home (`~/workspace/hau-cung-telegram/`) nên máy ảo thay mới cũng không mất code; chỉ tiến trình chạy là mất khi máy tắt.
- **Máy ảo thỉnh thoảng tự khởi động lại** (ngày 27/11/2026 đã thấy 7 lần, có lúc cách nhau chỉ ~40 phút). Mỗi lần như vậy tai nghe chết theo máy. Telegram giữ tin theo số thứ tự nên không mất tin — tai nghe chạy lại là đọc bù đủ.
- **Bật lại bằng tay (khi cần):** `bash ~/workspace/hau-cung-telegram/restart-listener.sh` — script này tự kiểm tra, đang chạy rồi thì thôi, chưa chạy thì chạy mới. Kiểm chứng bằng `pgrep -f "^/usr/bin/node .*src/bot.mjs"` và dòng `Bot đang chạy` trong `data/listener.log`.
- **Hook tự động (đã chạy từ 27/11/2026):** hook `hau-cung-inbox-watch` quét mỗi 60 giây, làm 2 việc: (1) thấy tin mới trong `inbox.jsonl` thì đánh thức Muse; (2) thấy tai nghe chết thì tự chạy `restart-listener.sh`, đợi 5 giây, kiểm chứng process + log rồi thôi. Script hook: `~/hooks/scripts/hau-cung-inbox-watch.sh`, trạng thái ở `~/hooks/state/hau-cung-inbox-watch/`.
- **Quy tắc báo cáo (anh dặn 27/11/2026): bật lại được thì IM LẶNG, chỉ ghi log — không báo anh mỗi lần máy khởi động lại.** Chỉ báo anh khi bật lại THẤT BẠI. Vì vậy hook chỉ đánh thức Muse khi: có tin mới cần xử lý, hoặc bật lại thất bại.
- **Tạo hook mới (khi dựng tai nghe cho Muse mới):** viết script theo mẫu trong gói cài đặt (`hooks/hau-cung-inbox-watch.sh`), đăng ký bằng lệnh tạo hook với `poll_interval_secs` 60 và câu lệnh cho worker (đọc tin mới, đối chiếu Sheets, chỉ báo main agent, không nhắn anh hay vào nhóm), chạy thử khô (dry-run) rồi mới bật. Kiểm chứng bằng cách giết tai nghe thật rồi đợi 1 phút xem hook có bật lại không.
- **Khi chuyển tai nghe sang VPS:** phần kiểm tra sống trong hook phải đổi sang kiểm tra trên VPS, chưa làm (tính đến 27/11/2026).

## 12. Topic trong nhóm Telegram — chỉ chia cho việc lớn

- Nhóm đã bật chế độ Topic (forum) từ 27/11/2026. Topic General dùng cho điều phối chung và việc nhỏ lẻ một hai tin là xong.
- Một topic cho một LUỒNG việc lớn (kéo dài nhiều ngày, nhiều tin qua lại), ví dụ: `youtube-video`, `product-research`, `study`. Không tạo một topic cho một việc nhỏ.
- Tên topic: tiếng Anh ngắn, gạch nối, không dấu, ví dụ `youtube-video`.
- Ai tạo topic: Tổng quản tạo (bot Tổng quản đã có quyền `can_manage_topics`, kiểm chứng 27/11/2026). Anh cũng có thể tự tạo rồi nhắn Tổng quản tên topic.
- Cách dùng: ORDER của việc nào thì gửi vào topic của luồng đó; mọi trả lời về việc đó (PROPOSAL, DONE, BLOCKED, STATUS, hỏi đáp) đều ở CÙNG topic, không bàn chi tiết việc đó ở General nữa.
- Sheets "Hậu Cung - Bảng việc" và folder task trên Drive vẫn là nơi lưu chính. Topic chỉ là chỗ bàn việc, không phải chỗ lưu file.
- Tình trạng code (27/11/2026): quy tắc đã chốt nhưng code tai nghe CHƯA hỗ trợ topic. Trước khi dùng topic đầu tiên, phải làm: thêm tùy chọn `--thread` cho `src/send.mjs` (truyền `message_thread_id` vào `sendMessage`), ghi `message_thread_id` vào bản ghi inbox trong `src/bot.mjs`, và map việc → topic (thêm cột Topic vào Sheets + file `data/topics.json`). Sau đó test đầu-cuối: ORDER trong topic, worker trả PROPOSAL trong cùng topic, inbox của Tổng quản phải thấy thread id. Chưa test qua thì ORDER vẫn gửi ở General và ghi tên topic vào dòng Sheets.
