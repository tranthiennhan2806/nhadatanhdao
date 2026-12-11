export const SITE = {
  name: "Nhà Đất Anh Đào",
  shortName: "Anh Đào",
  parent: "Nhà Đất Anh Đào",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nhadatanhdao.vn",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "0933934988",
  phoneDisplay: "0933.934.988",
  zalo: "https://zalo.me/0933934988",
  title: "Tuyển dụng & đào tạo Sale Bất động sản nhà phố | Nhà Đất Anh Đào",
  description:
    "Nhà Đất Anh Đào tuyển Sale/Cộng tác viên bất động sản nhà phố, không cần kinh nghiệm, được đào tạo bài bản và đồng hành thực chiến. Nhận ký gửi nhà phố bán và cho thuê.",
  keywords: [
    "tuyển dụng sale bất động sản",
    "đào tạo môi giới bất động sản",
    "tuyển cộng tác viên bất động sản",
    "việc làm bất động sản TPHCM",
    "môi giới nhà phố",
    "ký gửi nhà phố",
    "ký gửi bất động sản cho thuê",
    "tuyển dụng không cần kinh nghiệm",
    "Nhà Đất Anh Đào",
  ],
} as const;

export const NAV = [
  { href: "/", label: "Tuyển dụng & đào tạo" },
  { href: "/ky-gui", label: "Ký gửi BĐS" },
  { href: "/bai-viet", label: "Bài viết" },
] as const;
