"use client";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Gallery() {
  const { t } = useLanguage();

  const photos = [
    { src: "/images/uluwatu.jpg", alt: t("Uluwatu Temple", "Pura Uluwatu"), span: "wide" },
    { src: "/images/tegallalang.jpg", alt: t("Tegalalang Rice Terrace", "Sawah Terasering Tegalalang"), span: "normal" },
    { src: "/images/mountbatur.jpg", alt: t("Mount Batur", "Gunung Batur"), span: "normal" },
    { src: "/images/tirtaempul.jpg", alt: t("Tirta Empul", "Pura Tirta Empul"), span: "normal" },
    { src: "/images/monkeyforest.jpg", alt: t("Monkey Forest", "Hutan Monyet"), span: "normal" },
    { src: "/images/kelingkingbeach.jpg", alt: t("Kelingking Beach", "Pantai Kelingking"), span: "wide" },
  ];

  return (
    <section id="gallery" style={{ padding: "7rem 0", background: "#ffffff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <span style={{ display: "inline-block", background: "var(--orange-50)", color: "var(--orange-500)", padding: "0.35rem 1rem", borderRadius: 9999, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem", border: "1px solid var(--orange-100)" }}>
            {t("Gallery", "Galeri")}
          </span>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#111827", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
            {t("The Beauty of Bali Awaits You", "Keindahan Bali Menanti Anda")}
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }} className="gallery-grid">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`reveal delay-${(i % 4 + 1) * 100}`}
              style={{
                gridColumn: p.span === "wide" ? "span 2" : "span 1",
                borderRadius: 24,
                overflow: "hidden",
                position: "relative",
                height: 320,
                cursor: "pointer",
                boxShadow: "0 8px 30px rgba(0,0,0,0.05)",
              }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img");
                if (img) img.style.transform = "scale(1.08)";
                const overlay = e.currentTarget.querySelector(".gallery-overlay") as HTMLElement;
                if (overlay) overlay.style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector("img");
                if (img) img.style.transform = "scale(1)";
                const overlay = e.currentTarget.querySelector(".gallery-overlay") as HTMLElement;
                if (overlay) overlay.style.opacity = "0";
              }}
            >
              <Image src={p.src} alt={p.alt} fill style={{ objectFit: "cover", transition: "transform 0.6s ease" }} />
              <div className="gallery-overlay" style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)",
                opacity: 0, transition: "opacity 0.4s ease",
                display: "flex", alignItems: "flex-end", padding: "1.5rem",
              }}>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem" }}>{p.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          .gallery-grid > div[style*="span 2"] { grid-column: span 2 !important; }
        }
        @media (max-width: 480px) {
          .gallery-grid { grid-template-columns: 1fr !important; }
          .gallery-grid > div { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
