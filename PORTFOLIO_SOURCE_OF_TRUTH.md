# Portfolio — Source of Truth & Maintenance Notes

> Tài liệu này là nguồn tham chiếu duy nhất khi tiếp tục chỉnh sửa portfolio. Đọc trước khi sửa để tránh nhầm phiên bản, nội dung, cấu trúc hoặc nơi deploy.

## 1. Website và repository
- Website live: https://vincent.io.vn/
- GitHub repository: https://github.com/SGThanh/CV-TR-N-AN-THANH
- Branch deploy: `main` (GitHub Pages)
- Domain: `vincent.io.vn`
- Hosting: GitHub Pages; không dùng Cloudflare proxy/CDN.
- Website dạng static HTML/CSS/JavaScript; không có bước build.
- HTTPS đã được xác nhận hoạt động và HTTP chuyển hướng sang HTTPS.

## 2. Source làm việc trên máy Windows
- Working source: `D:\THANH\CV\portfolio-tran-dan-thanh`
- File chính: `index.html`
- CSS: `css\style.css`
- JavaScript: `js\script.js`
- Assets: `assets\`
- CV PDF: `assets\CV-Tran-Dan-Thanh.pdf`
- Git clone tạm để sync/push: `D:\THANH\CV\github-sync-test`

Working source ở trên **không phải** bản clone Git. Khi sync, copy các file cần cập nhật vào clone, kiểm tra diff, commit và push. Không coi screenshot hay file backup là source chính.

## 3. Quy trình cập nhật online
1. Kiểm tra và chỉnh source tại working source.
2. Copy các file thay đổi sang clone Git.
3. Chạy `git status` và `git diff` để review.
4. Chỉ stage những file cần thiết; không đưa backup, screenshot hoặc dữ liệu nội bộ vào repository.
5. Commit với message mô tả thay đổi và push branch `main`.
6. Kiểm tra commit trên GitHub và website live sau khi Pages deploy.
7. Nếu website chưa cập nhật, kiểm tra Pages deployment và cache (Ctrl+F5); không khẳng định live đã cập nhật nếu chưa xác minh.

GitHub API integration từng trả lỗi 403. Git push qua Git trên máy Windows đã hoạt động, vì vậy ưu tiên phương thức Git local clone + push.

## 4. Nguyên tắc nội dung
- Tên hiển thị chính: **Trần Đan Thanh**. Vincent chỉ dùng trong phần giới thiệu ngắn nếu cần.
- Portfolio tiếng Việt, hướng tới nhà tuyển dụng tại Việt Nam.
- Phong cách: tối giản, tối, chuyên nghiệp; điểm nhấn xanh terminal nhẹ; không thêm hiệu ứng rườm rà.
- Không dùng chức danh “IT Manager”.
- Không tự suy diễn số liệu, kết quả, chức danh, thời gian hoặc kinh nghiệm. Khi chưa có thông tin, dùng placeholder `[CẦN BỔ SUNG: ...]` hoặc hỏi trước.
- Không công khai số điện thoại.
- Giữ email `thanh@vincent.io.vn` và LinkedIn khi phù hợp.
- Không công khai cấu hình mạng, IP, hostname, sơ đồ mạng, thông tin bảo mật hoặc dữ liệu nội bộ.
- BCP: diễn đạt là thực hiện theo kế hoạch của Singapore, không tuyên bố tự xây dựng kế hoạch nếu không được xác nhận.
- Case nâng cấp mạng: thể hiện quy trình khảo sát, xác định nhu cầu, BOQ, đánh giá/so sánh phương án, trình lãnh đạo và phối hợp triển khai; không tự thêm KPI.

## 5. Nội dung/điểm nổi bật đã được xác nhận để dùng
- 100+ người dùng được hỗ trợ tại UOB.
- 45 nhân viên trong hệ thống quản lý tài sản.
- 4 chứng chỉ Microsoft.
- 3 giải pháp nội bộ đã triển khai.
- IT Asset Management: onboarding/offboarding, lịch sử bàn giao, kiểm kê theo quý.
- ZERO IT Operations Portal và công cụ giám sát hạ tầng đã triển khai và sử dụng nội bộ.
- Case đề xuất nâng cấp mạng: phụ trách toàn bộ quy trình khảo sát, BOQ, so sánh phương án, trình duyệt và phối hợp triển khai.
- Mốc thời gian cần giữ chính xác: Đại học 2010–2014; Thanh Bình 2014–2016; nhà hàng món Huế 2016–2018; ZMVN từ 09/2026 đến hiện tại (khi chỉnh nội dung cần kiểm tra lại cách thể hiện).
- Tránh phóng đại phạm vi quản lý: có bằng chứng phối hợp 3 IT staff + 2 subcontractors, SLA, BOQ, SOP và BCP; không mặc định là direct reports.

## 6. Cấu trúc file quan trọng
- `index.html`: nội dung, metadata, SEO/structured data và markup.
- `css/style.css`: layout, responsive, hiệu ứng và giao diện.
- `js/script.js`: reveal/scroll, particle, portrait effects, intro và tương tác.
- `assets/`: ảnh, CV và tài nguyên.
- `favicon.svg`: favicon.
- `robots.txt` / `sitemap.xml`: crawler directives và sitemap.
- `hardware-panel/`: mini-app riêng; không sửa hoặc deploy lại nội dung này nếu không có yêu cầu.
- `archive/`: lưu bản cũ; không dùng làm source live.
- `404.html`: trang lỗi.

## 7. Checklist trước khi publish
- [ ] Kiểm tra desktop và mobile.
- [ ] Kiểm tra các section/animation không làm nội dung bị ẩn hoặc tạo khoảng trắng bất thường.
- [ ] Kiểm tra anchor/navigation và nút Liên hệ.
- [ ] Kiểm tra tải CV và PDF có đúng, không lỗi font/layout.
- [ ] Kiểm tra email, LinkedIn, URL canonical, Open Graph, favicon, sitemap và robots.
- [ ] Kiểm tra privacy: không có số điện thoại, IP, thiết bị/hostname, credentials hoặc thông tin nội bộ.
- [ ] Review diff, commit, push.
- [ ] Xác minh GitHub Pages deployment và website live.

## 8. Changelog sync
- 2026-11-29: Đồng bộ giao diện mới từ working source lên branch `main`; commit `cde8712`. Đã cập nhật `index.html`, `css/style.css`, `js/script.js` và thêm `assets/og-cover.jpg`.
- 2026-11-29: Tạo tài liệu source-of-truth này để làm chuẩn cho các lần chỉnh sửa tiếp theo.

