"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
    { src: "/images/1.jpg", alt: "Chứng chỉ hành nghề môi giới bất động sản" },
    { src: "/images/2.jpg", alt: "Chứng chỉ hành nghề môi giới bất động sản (mặt sau)" },
];

export default function CertCarousel() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    const go = useCallback((dir: 1 | -1) => {
        setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);
    }, []);

    // Auto chạy mỗi 3s, dừng khi hover/focus
    useEffect(() => {
        if (paused) return;
        const id = setInterval(() => go(1), 3000);
        return () => clearInterval(id);
    }, [paused, go]);

    return (
        <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Hình ảnh chứng chỉ hành nghề"
        >
            <figure className="overflow-hidden rounded-2xl ring-1 ring-gold/30 shadow-lg">
                <div className="relative aspect-[1280/973] w-full">
                    {SLIDES.map((s, i) => (
                        <Image
                            key={s.src}
                            src={s.src}
                            alt={s.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 480px"
                            className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"
                                }`}
                            priority={i === 0}
                        />
                    ))}
                </div>
            </figure>

            {/* Nút prev / next */}
            <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Ảnh trước"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
                type="button"
                onClick={() => go(1)}
                aria-label="Ảnh sau"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur transition hover:bg-black/60"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
            </button>

            {/* Dots */}
            <div className="mt-3 flex justify-center gap-2">
                {SLIDES.map((s, i) => (
                    <button
                        key={s.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Chuyển đến ảnh ${i + 1}`}
                        aria-current={i === index}
                        className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2.5 bg-ink/25 hover:bg-ink/40"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}