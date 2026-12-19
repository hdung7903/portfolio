# Kế hoạch phát triển portfolio

Mục tiêu: nhà tuyển dụng hoặc khách hàng xem trong một phút, tin được, và liên hệ được.
**Bạn** = việc cần thông tin hoặc tài khoản của chủ portfolio. **Code** = làm được ngay trong repo.

## Giai đoạn 1 — Cho chạy trọn vẹn

| Việc | Ai | Xong khi |
| --- | --- | --- |
| Nối form liên hệ với Telegram (`TELEGRAM_WEBHOOK_URL`) | Bạn | Gửi thử và nhận được tin |
| Bật tự deploy (`COOLIFY_DEPLOY_WEBHOOK`, `COOLIFY_TOKEN` trên GitHub) | Bạn | Merge vào `main` là web tự cập nhật |
| Đọc lại toàn bộ bản tiếng Việt, sửa giọng văn (`app/lib/vi.ts`) | Bạn | Đúng cách bạn nói |
| Kiểm chứng case study Trạm Học và các con số ("7+ năm lập trình", "<24h") | Bạn | Chỉ còn điều bạn chứng minh được |
| Cập nhật `public/cv.pdf` cho khớp với web | Bạn | Ngày tháng, dự án trùng nhau |

## Giai đoạn 2 — Nội dung (ảnh hưởng lớn nhất)

| Việc | Ai | Xong khi |
| --- | --- | --- |
| ~~Dựng demo TeeCraft trên Coolify, có dữ liệu mẫu~~ | Bạn | Xong: teeshop.hdung7903.id.vn |
| ~~Dựng demo ERP kèm tài khoản khách xem~~ | Bạn | Xong: erp.hdung7903.id.vn (4 tài khoản demo trên trang đăng nhập) |
| Ảnh chụp 3–5 màn hình thật cho mỗi dự án, thay hình vẽ CSS | Code (cần demo) | Không còn hình minh hoạ |
| Mỗi case study: phần bạn tự làm, một vấn đề khó, kết quả đo được | Bạn viết, Code đưa lên | Có ít nhất một con số thật mỗi dự án |
| Thay dải số liệu chung chung bằng thành tích cụ thể | Bạn + Code | Bỏ "∞", "100%" |
| Lời nhận xét từ khách hàng hoặc đồng đội (chỉ khi có thật) | Bạn | 2–3 trích dẫn có tên |

## Giai đoạn 3 — Kỹ thuật

| Việc | Ai | Xong khi |
| --- | --- | --- |
| URL riêng cho tiếng Việt (`/vi`), render từ server | Code | Google index được bản Việt, không nháy tiếng Anh khi tải |
| Ảnh chia sẻ (OG) riêng cho từng dự án | Code | Dán link vào Zalo/Facebook hiện đúng dự án |
| Thống kê truy cập bằng Umami tự host trên Coolify | Bạn + Code | Biết mục nào được xem, ai bấm liên hệ |
| Test Playwright chạy trong CI (form, đổi ngôn ngữ, cuộn) | Code | PR hỏng thì CI đỏ |
| Đo Lighthouse trên mobile và xử lý phần nặng nhất | Code | Performance và Accessibility từ 90 |
| Kiểm tra bàn phím và trình đọc màn hình | Code | Đi hết trang không cần chuột |

## Giai đoạn 4 — Mở rộng (khi ba phần trên đã xong)

- Mục ghi chép kỹ thuật bằng MDX: mỗi bài một vấn đề bạn đã giải quyết.
- Bật lại trợ lý AI (`CHAT_ENABLED` trong `app/lib/features.ts`), cần `GEMINI_API_KEY`.
- Chuyển CSS viết tay sang Tailwind + shadcn/ui, nếu muốn đồng bộ với dự án khác. Đây là viết lại giao diện, không làm web đẹp hơn.

## Thứ tự nên làm

1. Form liên hệ: khách bấm gửi mà không tới thì mọi phần khác vô ích.
2. Demo và ảnh thật của TeeCraft.
3. Case study có con số.
4. Thống kê truy cập, để các quyết định sau dựa trên dữ liệu.
