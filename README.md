# Nhà Đất Anh Đào – Tuyển dụng, đào tạo & ký gửi BĐS

Next.js 15 (App Router) • TypeScript • Tailwind CSS v4 • Discord Webhook

## Chạy thử

```bash
npm install
cp .env.example .env.local   # điền webhook Discord + domain
npm run dev                  # http://localhost:3000
```

## Tạo Discord Webhook

Discord → Server Settings → Integrations → Webhooks → New Webhook → chọn kênh → Copy Webhook URL.

- `DISCORD_WEBHOOK_RECRUIT`: kênh nhận ứng viên (form trang chủ)
- `DISCORD_WEBHOOK_CONSIGN`: kênh nhận ký gửi (nên để kênh **private** vì có CCCD, sổ hồng)

## Cấu trúc

- `/` Landing tuyển dụng + form ứng tuyển → `POST /api/apply`
- `/ky-gui` Form ký gửi BĐS (upload ảnh) → `POST /api/consign`
- `/bai-viet`, `/bai-viet/[slug]` Bài viết (nội dung ở `src/lib/posts.ts`)
- `src/lib/site.ts`: tên, SĐT, mô tả, keywords SEO
- `public/images/`: logo + ảnh đội ngũ (đã tối ưu)

## Thêm bài viết

Thêm một object vào mảng `POSTS` trong `src/lib/posts.ts`. Sitemap và SEO tự cập nhật.

## SEO đã có sẵn

Metadata/OG/Twitter, canonical, sitemap.xml, robots.txt, JSON-LD (Organization, WebSite, JobPosting, FAQPage, Article, BreadcrumbList, Service), HTML ngữ nghĩa, ảnh tối ưu, `lang="vi"`.

Sau khi deploy: đổi `NEXT_PUBLIC_SITE_URL`, thêm site vào Google Search Console, gửi `/sitemap.xml`.

## Lưu ý deploy

- Vercel giới hạn body request ~4.5MB: form ký gửi đã tự nén ảnh phía trình duyệt (tối đa 1800px) nên thường ổn.
- Rate limit hiện lưu trong bộ nhớ (1 instance). Nếu cần chặt hơn, dùng Upstash/Vercel KV.
- Ảnh CCCD/sổ hồng đi thẳng vào Discord, hãy giới hạn quyền xem kênh.
