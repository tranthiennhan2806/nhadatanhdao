import type { Metadata } from "next";
import Link from "next/link";
import { POSTS, formatDate } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bài viết – Tuyển dụng & kiến thức bất động sản nhà phố",
  description:
    "Tin tuyển dụng, chương trình đào tạo, hướng dẫn ký gửi nhà phố và kinh nghiệm môi giới từ Nhà Đất Anh Đào.",
  alternates: { canonical: "/bai-viet" },
  openGraph: { url: `${SITE.url}/bai-viet`, title: "Bài viết | Nhà Đất Anh Đào" },
};

export default function PostsPage() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-serif text-4xl font-extrabold sm:text-5xl">
            Bài viết <span className="gold-text">Anh Đào</span>
          </h1>
          <p className="mt-3 max-w-2xl text-white/70">Tin tuyển dụng, quyền lợi cộng tác viên và hướng dẫn dành cho chủ nhà.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <article key={p.slug} className="flex flex-col rounded-2xl border border-gold/20 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-gold/15 px-3 py-1 font-bold text-gold-dark">{p.tag}</span>
                <time dateTime={p.date} className="text-ink/50">{formatDate(p.date)}</time>
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold leading-snug">
                <Link href={`/bai-viet/${p.slug}`} className="hover:text-gold-dark">{p.title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-ink/70">{p.excerpt}</p>
              <Link href={`/bai-viet/${p.slug}`} className="mt-5 text-sm font-bold text-gold-dark hover:underline">
                Đọc tiếp →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
