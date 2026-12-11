"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Slide = { src: string; alt: string };

type Props = {
  slides: Slide[];
  aspect?: string;
  /** Thời gian tự chuyển ảnh (ms). Mặc định 4000 */
  interval?: number;
  priority?: boolean;
};

export default function Carousel({
  slides,
  aspect = "aspect-[4/3]",
  interval = 4000,
  priority = false,
}: Props) {
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  // Auto chạy liên tục, không dừng khi hover
  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(id);
  }, [slides.length, interval]);

  // Hỗ trợ phím ← →
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Thư viện hình ảnh"
    >
      <div className="overflow-hidden rounded-[2rem] ring-1 ring-gold/30 shadow-2xl">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              className={`relative ${aspect} w-full flex-shrink-0`}
              aria-hidden={i !== index}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
                priority={priority && i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Nút prev / next */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Ảnh trước"
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-black/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Ảnh sau"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2.5 text-white backdrop-blur transition hover:bg-black/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>

      {/* Dots */}
      <div className="mt-4 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Chuyển đến ảnh ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2.5 bg-white/40 hover:bg-white/60"
              }`}
          />
        ))}
      </div>
    </div>
  );
}