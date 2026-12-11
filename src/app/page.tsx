import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ApplyForm from "@/components/ApplyForm";
import Carousel from "@/components/Carousel";
import JsonLd from "@/components/JsonLd";
import { POSTS, formatDate } from "@/lib/posts";
import { SITE } from "@/lib/site";
import CertCarousel from "@/components/CertCarousel";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: "/" },
};

const HERO_SLIDES = [
  { src: "/images/3.jpg", alt: "Anh Đào cùng đồng nghiệp tại buổi đào tạo" },
  { src: "/images/4.jpg", alt: "Đồng nghiệp chụp ảnh trong buổi đào tạo bất động sản" },
  { src: "/images/7.jpg", alt: "Gặp gỡ, chia sẻ kinh nghiệm cùng đội ngũ" },
  { src: "/images/9.jpg", alt: "Cả nhóm gặp mặt giao lưu" },
  { src: "/images/5.jpg", alt: "Trao đổi cùng đồng nghiệp và khách hàng" },
];

const TEAM_SLIDES = [
  { src: "/images/10.jpg", alt: "Buổi đào tạo Cẩm nang bán nhà siêu đỉnh với đông đảo học viên" },
  { src: "/images/11.jpg", alt: "Gala dinner gắn kết đội ngũ" },
  { src: "/images/6.jpg", alt: "Hướng dẫn trực tiếp hồ sơ cho thành viên mới" },
  { src: "/images/8.jpg", alt: "Gặp gỡ đồng nghiệp ngoài giờ làm việc" },
  { src: "/images/9.jpg", alt: "Giao lưu cùng đội ngũ" },
];

const VALUES = [
  { icon: "🤝", title: "Đội ngũ đồng hành", text: "Có người đi trước kèm cặp, cùng nhau hỗ trợ và phát triển." },
  { icon: "💰", title: "Thu nhập theo năng lực", text: "Hoa hồng theo kết quả giao dịch, minh bạch và trao đổi rõ khi liên hệ." },
  { icon: "🎓", title: "Đào tạo bài bản", text: "Từ kiến thức nền đến kỹ năng thực chiến, không cần kinh nghiệm." },
  { icon: "🏆", title: "Môi trường chuyên nghiệp", text: "Làm việc đúng quy trình, hỗ trợ pháp lý và hồ sơ giao dịch." },
];

const TRAINING = [
  "Kiến thức thị trường và sản phẩm nhà phố",
  "Pháp lý cơ bản: sổ hồng, quy hoạch, đặt cọc, công chứng",
  "Tìm khách, đăng tin và chăm sóc khách hàng",
  "Kỹ năng tư vấn, thương lượng và chốt giao dịch",
  "Thực hành dẫn khách xem nhà cùng người kèm cặp",
];

const BONUS = [
  "Tặng khóa học quay dựng video bằng TikTok",
  "Tặng khóa học chỉnh sửa video bằng TikTok",
  "Được chuyên gia đào tạo bài bản, cầm tay chỉ việc",
  "Ứng dụng ngay vào việc đăng tin, thu hút khách",
];

const PERKS = [
  "Không cần kinh nghiệm, được đào tạo từ đầu",
  "Thời gian làm việc linh động",
  "Hoa hồng theo kết quả giao dịch, minh bạch",
  "Được kèm cặp bởi người đi trước",
  "Hỗ trợ pháp lý và quy trình giao dịch",
  "Môi trường đoàn kết, thường xuyên giao lưu, chia sẻ",
  "Tặng khóa học quay dựng & chỉnh sửa video TikTok bởi chuyên gia",
];

const STEPS = [
  { n: "01", title: "Đăng ký", text: "Điền form ngắn gọn chỉ với vài thông tin." },
  { n: "02", title: "Được tư vấn", text: "Anh Đào liên hệ giải đáp và xếp lịch đào tạo." },
  { n: "03", title: "Đào tạo", text: "Học kiến thức, kỹ năng và khóa quay dựng TikTok." },
  { n: "04", title: "Ra giao dịch", text: "Thực hành cùng người kèm cặp, làm đúng quy trình." },
];

const FAQ = [
  { q: "Tôi chưa có kinh nghiệm bất động sản có làm được không?", a: "Được. Công việc không yêu cầu kinh nghiệm, bạn sẽ được đào tạo từ kiến thức nền đến kỹ năng thực chiến." },
  { q: "Thu nhập được tính như thế nào?", a: "Công việc tính theo hoa hồng giao dịch, không có lương cứng. Mức hoa hồng cụ thể sẽ được trao đổi rõ khi bạn liên hệ." },
  { q: "Lịch đào tạo như thế nào?", a: "Lịch đào tạo được sắp xếp linh động, online hoặc trực tiếp. Anh Đào sẽ liên hệ để chốt lịch phù hợp với bạn." },
  { q: "Thời gian làm việc có linh động không?", a: "Có. Bạn chủ động sắp xếp thời gian làm việc, chỉ cần tham gia các buổi đào tạo ban đầu." },
  { q: "Kết quả thực tế phụ thuộc vào điều gì?", a: "Thu nhập phụ thuộc vào sự nỗ lực và kết quả giao dịch của mỗi người, công ty không cam kết mức thu nhập cố định." },
  { q: "Có được tặng khóa học quay dựng TikTok không?", a: "Có. Tham gia cùng Anh Đào, bạn được tặng khóa học quay dựng và chỉnh sửa video bằng TikTok, do chuyên gia đào tạo bài bản, áp dụng ngay vào việc đăng tin và thu hút khách." },
];

const jobLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Sale / Cộng tác viên Bất động sản nhà phố",
  description:
    "<p>Nhà Đất Anh Đào tuyển Sale/Cộng tác viên bất động sản nhà phố. Không cần kinh nghiệm, được đào tạo bài bản, thời gian linh động, hoa hồng theo kết quả giao dịch. Tặng khóa học quay dựng và chỉnh sửa video bằng TikTok, được chuyên gia đào tạo bài bản.</p>",
  datePosted: "2026-12-11",
  validThrough: "2027-06-30T23:59",
  employmentType: ["CONTRACTOR", "PART_TIME", "FULL_TIME"],
  hiringOrganization: { "@type": "Organization", name: SITE.name, sameAs: SITE.url, logo: `${SITE.url}/images/logo.jpg` },
  jobLocation: {
    "@type": "Place",
    address: { "@type": "PostalAddress", addressRegion: "Thành phố Hồ Chí Minh", addressCountry: "VN" },
  },
  industry: "Bất động sản",
  directApply: true,
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[jobLd, faqLd]} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 opacity-30"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #c99a2e55, transparent 45%), radial-gradient(circle at 85% 80%, #b3222a55, transparent 40%)" }} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="inline-block rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-light">
              🔥 Đang tuyển dụng • Tặng khóa học TikTok
            </p>
            <h1 className="mt-5 font-serif text-4xl font-extrabold leading-[1.15] sm:text-5xl">
              Tuyển Sale Bất động sản Nhà phố –{" "}
              <span className="gold-text">Gia nhập cùng Nhà Đất Anh Đào, vững nghề từ đầu, thu nhập bùng nổ</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Nhà Đất Anh Đào tuyển dụng và đào tạo cộng tác viên bất động sản nhà phố và mảng nhà thuê. Không cần kinh nghiệm – được kèm cặp thực chiến – thời gian linh động.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-xl border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold-light">
              🎁 Tặng khóa học quay dựng & chỉnh sửa video TikTok – chuyên gia đào tạo bài bản
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ung-tuyen" className="btn-gold">🚀 Ứng tuyển ngay</a>
              <a href={`tel:${SITE.phone}`} className="btn-outline">📞 {SITE.phoneDisplay}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <li>✔ Không cần kinh nghiệm</li>
              <li>✔ Thời gian linh động</li>
              <li>✔ Đào tạo bài bản</li>
              <li>✔ Tặng khóa học TikTok</li>
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold/40 to-brand-red/30 blur-2xl" />
            <div className="relative"><Carousel slides={HERO_SLIDES} aspect="aspect-[4/3]" priority /></div>
          </div>
        </div>
      </section>

      {/* GIÁ TRỊ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="gia-tri">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Tại sao chọn Anh Đào</p>
          <h2 id="gia-tri" className="section-title mt-2">4 giá trị nổi bật</h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <article key={v.title} className="rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-2xl">{v.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ĐÀO TẠO + QUYỀN LỢI */}
      <section className="bg-ink text-white" aria-labelledby="dao-tao">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-light">Đào tạo</p>
            <h2 id="dao-tao" className="section-title mt-2">Học để <span className="gold-text">làm được ngay</span></h2>
            <ul className="mt-6 space-y-3">
              {TRAINING.map((t) => (
                <li key={t} className="flex gap-3 rounded-xl bg-white/5 p-4 text-sm text-white/85">
                  <span className="mt-0.5 text-gold-light">🎓</span><span>{t}</span>
                </li>
              ))}
            </ul>

            {/* QUÀ TẶNG KHÓA HỌC TIKTOK */}
            <div className="mt-6 rounded-2xl border border-gold/40 bg-gradient-to-br from-gold/15 to-brand-red/10 p-5">
              <p className="font-serif text-xl font-bold text-gold-light">🎁 Quà tặng: Khóa học TikTok</p>
              <p className="mt-1 text-sm text-white/75">
                Tặng khóa học quay dựng và chỉnh sửa video bằng TikTok, được chuyên gia đào tạo bài bản – áp dụng ngay vào việc đăng tin, thu hút khách.
              </p>
              <ul className="mt-3 space-y-2">
                {BONUS.map((b) => (
                  <li key={b} className="flex gap-3 text-sm text-white/85">
                    <span className="mt-0.5 text-gold-light">✔</span><span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold">✨ Quyền lợi khi tham gia</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {PERKS.map((p) => (
                <li key={p} className="flex gap-3 rounded-xl bg-white/5 p-4 text-sm text-white/85">
                  <span className="mt-0.5 text-gold-light">✔</span><span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-gold/30 bg-white/5 p-5">
              <p className="font-serif text-xl font-bold text-gold-light">Thu nhập theo kết quả</p>
              <p className="mt-1 text-sm text-white/70">Không có lương cứng. Hoa hồng tính theo giao dịch thực tế và được trao đổi rõ ràng khi liên hệ.</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUY TRÌNH */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="quy-trinh">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Lộ trình</p>
          <h2 id="quy-trinh" className="section-title mt-2">4 bước bắt đầu</h2>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="font-serif text-5xl font-extrabold text-gold/30">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ĐỘI NGŨ */}
      <section className="bg-sand" aria-labelledby="doi-ngu">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Hoạt động</p>
            <h2 id="doi-ngu" className="section-title mt-2">Đào tạo, giao lưu, gắn kết</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink/70">Những buổi đào tạo và gặp gỡ đội ngũ, nơi mọi người học hỏi và chia sẻ cùng nhau.</p>
          </div>
          <div className="mt-10"><Carousel slides={TEAM_SLIDES} aspect="aspect-[16/10]" interval={6000} /></div>
        </div>
      </section>

      {/* CHỨNG CHỈ */}
      <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2" aria-labelledby="chung-chi">
        <CertCarousel />
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-gold-dark">Uy tín</p>
          <h2 id="chung-chi" className="section-title mt-2">Có chứng chỉ hành nghề</h2>
          <p className="mt-4 text-ink/70">Chứng chỉ hành nghề môi giới bất động sản do Sở Xây dựng tỉnh Vĩnh Long cấp. Làm việc đúng quy định, thông tin rõ ràng.</p>
        </div>
      </section>

      {/* FORM */}
      <section id="ung-tuyen" className="bg-gradient-to-b from-ink to-ink-soft py-16 text-white" aria-labelledby="form-title">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24">
            <p className="text-sm font-bold uppercase tracking-widest text-gold-light">Ứng tuyển</p>
            <h2 id="form-title" className="section-title mt-2">
              Đừng chờ cơ hội đến, hãy <span className="gold-text">chủ động tạo nên cơ hội</span>
            </h2>
            <p className="mt-4 text-white/70">Chỉ mất 1 phút. Điền thông tin, Anh Đào sẽ liên hệ tư vấn và xếp lịch đào tạo cho bạn.</p>
            <p className="mt-3 text-sm font-semibold text-gold-light">🎁 Đăng ký hôm nay – nhận ngay khóa học quay dựng & chỉnh sửa TikTok từ chuyên gia.</p>
            <a href={`tel:${SITE.phone}`} className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-gold/40 bg-white/5 px-5 py-4">
              <span className="text-2xl">📞</span>
              <span>
                <span className="block text-xs text-white/60">Liên hệ ngay</span>
                <span className="block text-xl font-extrabold text-gold-light">{SITE.phoneDisplay}</span>
              </span>
            </a>
          </div>
          <div className="text-ink"><ApplyForm /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6" aria-labelledby="faq">
        <h2 id="faq" className="section-title text-center">Câu hỏi thường gặp</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold/20 bg-white p-5 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                <h3 className="text-base font-semibold">{f.q}</h3>
                <span className="text-xl text-gold-dark transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* BÀI VIẾT */}
      <section className="bg-sand" aria-labelledby="tin-moi">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="tin-moi" className="section-title">Bài viết mới</h2>
            <Link href="/bai-viet" className="text-sm font-bold text-gold-dark hover:underline">Xem tất cả →</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {POSTS.slice(0, 3).map((p) => (
              <article key={p.slug} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg">
                <span className="w-fit rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">{p.tag}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug"><Link href={`/bai-viet/${p.slug}`} className="hover:text-gold-dark">{p.title}</Link></h3>
                <p className="mt-2 flex-1 text-sm text-ink/70">{p.excerpt}</p>
                <time dateTime={p.date} className="mt-4 text-xs text-ink/50">{formatDate(p.date)}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}