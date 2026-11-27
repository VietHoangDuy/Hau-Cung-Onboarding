# 02 — Quy tắc sắp xếp file trong folder Hậu Cung

Phiên bản: 1.0 — 27/11/2026.
Folder Drive gốc: "Hậu Cung tranh Sủng". Chỉ làm việc trong folder này. Không tạo folder Hậu Cung khác, không để file Hậu Cung nằm rải rác ở gốc Drive.

## 1. Cấu trúc folder — cố định

```
Hậu Cung tranh Sủng/
  00-Index-Hau-Cung (Google Sheets) — file Index, tra cứu mọi thứ
  Hậu Cung - Bảng việc (Google Sheets) — file giao việc, ở ngoài, không nằm trong folder task
  01-Huong-dan-van-hanh-Hau-Cung (Google Docs)
  02-Quy-tac-sap-xep-file-Hau-Cung (Google Docs) — chính file này
  03-Onboarding-Muse-phu-Hau-Cung (Google Docs)
  Tasks/
    YYYY-MM-DD_Txxx_Ten-ngan-gon/
      00-Ghi-chu-task (Google Docs, nếu cần)
      <file sản phẩm của task đó>
  Goi-cai-dat-Muse-phu/
    hau-cung-worker-pack.zip — gói cài đặt cho Muse phụ
    skills/
      hau-cung-worker/
        SKILL.md
        skill.yaml
```

Không tạo thêm folder cấp 1 khi chưa có lệnh của Tổng quản. Việc mới chỉ tạo thêm folder trong `Tasks/`.

## 2. File giao việc ở ngoài — nghĩa là gì

- File giao việc là Sheets "Hậu Cung - Bảng việc". Nó nằm ở gốc folder Hậu Cung, ngoài mọi folder task.
- Không copy bảng việc vào trong từng folder task. Muốn xem việc nào, mở bảng việc ở ngoài, bấm link folder task trong đó.
- Mỗi việc trong bảng việc có một dòng, gồm: mã việc, tên việc, người nhận, trạng thái, Weekly quota %, link gói việc, link sản phẩm, cập nhật lúc.

## 3. Folder task — một việc, một folder, đặt tên theo ngày

- Tạo folder task ngay khi giao việc, trước khi gửi ORDER.
- Tên folder: `YYYY-MM-DD_Txxx_Ten-ngan-gon`
  - `YYYY-MM-DD` là ngày giao việc, ví dụ `2026-11-27`
  - `Txxx` là mã việc trong bảng việc, ví dụ `T001`
  - `Ten-ngan-gon` là tên ngắn, không dấu, gạch nối, ví dụ `Test-tra-loi`
  - Ví dụ đầy đủ: `Tasks/2026-11-27_T001_Test-tra-loi`
- Không đặt tên folder bằng tiếng Việt có dấu, không dùng khoảng trắng, không dùng ký tự đặc biệt.
- Trong folder task chỉ để file của đúng việc đó. Không để file việc khác vào đây.
- File sản phẩm trong folder task đặt tên: `Txxx_Ten-file`, ví dụ `T001_Bao-cao.docx`. File nháp thêm hậu tố `-nhap`, file chốt không thêm hậu tố.

## 4. Dùng Google Sheets và Google Docs, không dùng .md và Excel

- Trên Drive, dùng Google Sheets cho bảng, Google Docs cho văn bản hướng dẫn và báo cáo. Không tạo file .xlsx, không tạo file .md trên Drive.
- File .md chỉ dùng ở bản đóng gói local (trong máy Tổng quản và trong gói zip gửi Muse phụ), để Muse phụ cài đặt và đọc offline. Bản .md là bản sao của bản Docs, nội dung phải giống nhau.
- Khi sửa nội dung: sửa bản Google Docs / Sheets trước, rồi đồng bộ sang bản .md, rồi ghi vào Index. Không sửa một bản mà bỏ bản kia.

## 5. File Index — bắt buộc cập nhật mỗi lần thay đổi

- File Index là Sheets "00-Index-Hau-Cung" ở gốc folder Hậu Cung.
- Index có 2 tab:
  - Tab `Index`: liệt kê mọi file và folder cấp 1, gồm loại, tên, link, thuộc về đâu, trạng thái, cập nhật lúc, ghi chú.
  - Tab `Tasks`: liệt kê mọi folder task, gồm mã việc, tên việc, ngày giao, người nhận, trạng thái, link folder, link sản phẩm.
- Quy tắc: **mỗi khi thêm, đổi tên, di chuyển, xóa file hoặc folder, người làm phải cập nhật Index ngay trong cùng lần làm việc đó, không để dồn.**
- Không xóa file trong folder Hậu Cung khi chưa hỏi Tổng quản. Muốn bỏ file, đổi trạng thái trong Index thành "Đã bỏ — lý do", rồi mới cho vào thùng rác Drive nếu Tổng quản đồng ý.
- Không đổi tên file đã có link trong Sheets / Docs khi chưa cập nhật link đó trong Index và trong bảng việc.

## 6. Đặt tên file — quy tắc chung

- Tên file / folder trên Drive: không dấu, chữ thường hoặc chữ hoa đầu từ, dùng gạch nối `-`, không dùng khoảng trắng và không dùng ký tự ` / \ : * ? " < > |`.
- Tên file bắt đầu bằng số thứ tự khi là tài liệu cố định ở gốc, ví dụ `00-Index-Hau-Cung`, `01-Huong-dan-van-hanh-Hau-Cung`.
- Ngày trong tên file / folder: định dạng `YYYY-MM-DD`, ví dụ `2026-11-27`.
- Không tạo file trùng tên trong cùng một folder. Muốn làm bản mới, thêm ngày hoặc số phiên bản, ví dụ `Bao-cao-2026-11-27`.

## 7. Chia sẻ và quyền — cập nhật 27/11/2026

- Anh đã đổi folder Hậu Cung thành **ai có link cũng sửa được** (anyoneWithLink, writer, không cho tìm kiếm). Mục đích: Muse phụ sau này đọc / upload / sửa file được mà không cần nối connector.
- Vì ai có link cũng sửa/xóa được, giữ kín link folder Hậu Cung, đừng đăng công khai, đừng gửi cho người ngoài Hậu Cung.
- Worker chỉ được sửa file trong folder task của mình. Không sửa file ở gốc folder, không sửa bảng việc, không sửa Index.
- Tổng quản là người duy nhất sửa bảng việc, Index, hướng dẫn và quy tắc.

## 8. Dọn dẹp — không làm bừa Drive của anh

- Không xóa, không di chuyển file nào ngoài folder Hậu Cung.
- Không tạo file thử, file rác trong folder Hậu Cung. Muốn thử, thử trong folder task của việc thử đó, rồi ghi rõ trong Index.
- Folder task đã xong giữ nguyên, không xóa. Muốn lưu trữ, Tổng quản đổi trạng thái trong Index thành "Đã xong — lưu trữ", không di chuyển folder.
- Mỗi tuần, Tổng quản kiểm tra Index một lần: file nào thiếu link, folder nào trống, tên nào sai quy tắc thì sửa ngay và ghi vào Index.
