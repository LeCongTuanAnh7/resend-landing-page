# Resend Landing Page Clone (React + Vite + SCSS Modules + BEM)

## Thành viên nhóm
- **Lê Công Tuấn Anh** — MSSV: `125000005` ([@LeCongTuanAnh7](https://github.com/LeCongTuanAnh7))
- **Vũ Thành Uy** — MSSV: `125000680` ([@UyHiHung](https://github.com/UyHiHung))

Dự án dựng lại trang landing page của **Resend (`resend.com`)** theo đúng kiến trúc quản lý cấu trúc giao diện web hiện đại:

## 1. Công nghệ & Kiến trúc (Architecture)
- **Framework**: React 18 + Vite
- **Styling**: **SCSS Modules (`*.module.scss`)** kết hợp **BEM (`block__element--modifier`)**
- **Design Tokens**: Tập trung toàn bộ màu sắc, gradient, typography, spacing, border radius, breakpoints, z-index và shadow tại [`src/styles/_variables.scss`](src/styles/_variables.scss)
- **Responsive Mixins**: Định nghĩa tại [`src/styles/_mixins.scss`](src/styles/_mixins.scss) (`@include mobile`, `@include tablet`, `@include tablet-down`, `@include desktop`) đảm bảo hiển thị chuẩn trên **Điện thoại, Máy tính bảng và Máy tính**.

## 2. Cấu trúc Component theo từng khu vực (Section-based Components)
Mỗi khu vực trên trang là một folder component độc lập gồm `<Name>.jsx`, `<Name>.module.scss` và `index.js`:

1. `Navbar` — Thanh điều hướng cố định, dropdown menu và menu responsive cho mobile.
2. `Hero` — Tiêu đề serif, nút CTA kính mờ, nút copy agent prompt và khối lập phương 3D tương tác theo chuột.
3. `LogoCloud` — Lưới logo 12 doanh nghiệp đối tác (responsive 2 / 3 / 6 cột).
4. `IntegrateSection` — Bộ chọn 13 SDKs + framework sub-tabs và khung code có nút Copy.
5. `DeveloperExperience` — Bento 2 cột: `Test mode` (gửi thử tạo log trực tiếp) và `Modular webhooks` (dòng thời gian sự kiện email).
6. `McpSection` — Điều khiển email qua MCP với terminal Claude Code và bảng Emails (Sending / Receiving).
7. `VisualEditor` — Trình soạn thảo email trực quan có đổi theme và nút gửi thử.
8. `GoBeyondEditing` — Quản lý danh bạ (Contacts tabs) và thống kê Broadcast analytics.
9. `ReactEmailSection` — IDE 3 khung tương tác (chọn file `.tsx`, chuyển đổi Desktop/Mobile và Light/Dark).
10. `DeliverabilityGrid` — Lưới 9 tính năng đảm bảo gửi vào hộp thư chính (responsive 1 / 2 / 3 cột).
11. `FeaturedTestimonial` — Trích dẫn nổi bật từ CEO Vercel.
12. `DashboardShowcase` — Khung điều khiển 3 tab (`Intuitive analytics`, `Full visibility`, `Domain authentication`).
13. `TestimonialsMarquee` — Dải đánh giá khách hàng chạy mượt (tạm dừng khi rê chuột).
14. `FinalCta` — Lời kêu gọi cuối trang + watermark `Resend`.
15. `Footer` — Thông tin liên hệ, trạng thái hệ thống và 5 cột liên kết.
16. `AuthModal` — Hộp thoại đăng ký / đăng nhập demo.

## 3. Quy trình Git & Pull Request
Mỗi cụm khu vực được phát triển trên nhánh riêng và merge thông qua Pull Request:
- **PR #1** (`feat/navbar-hero-logos`): `Navbar`, `Hero`, `LogoCloud`, `AuthModal`
- **PR #2** (`feat/developer-experience-sections`): `IntegrateSection`, `DeveloperExperience`, `McpSection`
- **PR #3** (`feat/editor-react-email-sections`): `VisualEditor`, `GoBeyondEditing`, `ReactEmailSection`
- **PR #4** (`feat/deliverability-dashboard-footer`): `DeliverabilityGrid`, `FeaturedTestimonial`, `DashboardShowcase`, `TestimonialsMarquee`, `FinalCta`, `Footer`, `README.md`

## 4. Chạy dự án trên máy (Local Development)
```bash
npm install
npm run dev
npm run build
```
