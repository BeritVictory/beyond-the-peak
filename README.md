# BEYOND THE PEAK — Chinh phục giới hạn

> **Vượt giới hạn. Chạm tự do.**

Website kể chuyện tương tác về hành trình leo núi, khám phá thiên nhiên Việt Nam, rèn luyện bản lĩnh cá nhân và thực hành du lịch có trách nhiệm theo nguyên tắc **Leave No Trace**.

## Công nghệ sử dụng

- **Framework:** Next.js App Router (TypeScript)
- **Styling:** Tailwind CSS v4
- **Scroll & Motion:** GSAP + ScrollTrigger, Lenis Smooth Scrolling, Framer Motion (cho các vi tương tác độc lập)
- **Icons:** Lucide React
- **Fonts:** `Oswald` (tiêu đề hiển thị) & `Be Vietnam Pro` (nội dung tiếng Việt)

## Cài đặt & Chạy cục bộ

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy môi trường phát triển
npm run dev

# 3. Kiểm tra TypeScript & ESLint
npx tsc --noEmit
npm run lint

# 4. Đóng gói & chạy bản production
npm run build
npm run start
```

Mở trình duyệt tại `http://localhost:3000`.

## Chỉnh sửa nội dung

Tất cả dữ liệu được tách riêng trong `src/data/` để bạn dễ dàng cập nhật:

- `src/data/destinations.ts`: Thông tin 6 điểm đến (*Fansipan, Tà Chì Nhù, Lảo Thẩn, Núi Bà Đen, Bạch Mộc Lương Tử, Tà Năng – Phan Dũng*).
- `src/data/stories.ts`: Các bài viết chuyên mục (*Vì sao chúng ta leo núi?*, *Bước chân đầu tiên.*, v.v.). Bạn có thể thêm phần tử mới vào mảng `STORIES` để tạo trang bài viết tự động tại `/stories/[slug]`.
- `src/data/guide.ts`: 6 chuyên đề cẩm nang và danh sách kiểm tra trang bị (`EQUIPMENT_CHECKLIST`).
- `src/data/gallery.ts`: Danh sách ảnh và chú thích cho Thư viện ảnh & Lightbox.

## Thay thế ảnh & video cá nhân

1. Chép ảnh (`.webp`, `.avif`, `.jpg`) hoặc video (`.mp4`) của bạn vào `public/images/` (hoặc `public/videos/`).
2. Cập nhật đường dẫn trong `src/data/assets.ts` (hỗ trợ cả ảnh tĩnh lẫn `MEDIA_ASSETS.hero.video` cho Hero).
3. Cập nhật thông tin bản quyền tương ứng trong `ASSET_CREDITS.md`.

## Triển khai (Deployment)

Dự án tương thích trực tiếp với **Vercel** hoặc bất kỳ hạ tầng Node.js nào hỗ trợ Next.js App Router:

1. Đẩy mã nguồn lên GitHub/GitLab.
2. Kết nối repository vào Vercel, giữ nguyên lệnh build mặc định `npm run build`.
3. Kiểm tra các biến môi trường nếu có bổ sung sau này.
