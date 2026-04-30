"use client";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { value: "500+", label: t("Happy Travellers", "Wisatawan Senang") },
    { value: "8+", label: t("Years Experience", "Tahun Pengalaman") },
    { value: "100+", label: t("Destinations", "Destinasi") },
    { value: "24/7", label: t("Support", "Dukungan") },
  ];

  return (
    <section id="about" style={{ padding: "7rem 0", background: "#ffffff", position: "relative", overflow: "hidden" }}>
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(249, 83, 11, 0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(249, 83, 11, 0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
        {/* Image side */}
        <div className="reveal" style={{ position: "relative" }}>
          <div style={{ borderRadius: 28, overflow: "hidden", position: "relative", height: 480, boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}>
            <Image src="/images/about.png" alt="Bali Temple" fill style={{ objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)" }} />
          </div>
          {/* Floating badge */}
          <div style={{ position: "absolute", bottom: -20, right: -20, background: "var(--orange-500)", borderRadius: 20, padding: "1.25rem 1.5rem", boxShadow: "0 16px 40px rgba(249, 83, 11, 0.3)", color: "#fff" }}>
            <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "2.5rem", fontWeight: 700, lineHeight: 1 }}>8+</div>
            <div style={{ fontSize: "0.8rem", fontWeight: 500, opacity: 0.9, marginTop: 4 }}>{t("Years Serving", "Tahun Melayani")}</div>
          </div>
        </div>

        {/* Content side */}
        <div className="reveal delay-200">
          <span style={{ display: "inline-block", background: "var(--orange-50)", color: "var(--orange-500)", padding: "0.35rem 1rem", borderRadius: 9999, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.25rem", border: "1px solid var(--orange-100)" }}>
            {t("About Us", "Tentang Kami")}
          </span>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#111827", lineHeight: 1.25, marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
            {t("Your Trusted Travel Partner in Bali", "Mitra Perjalanan Terpercaya Anda di Bali")}
          </h2>
          <p style={{ color: "#4b5563", fontSize: "1rem", lineHeight: 1.8, marginBottom: "1rem" }}>
            {t(
              "Infinitygo is here as a complete travel solution in Bali. With over 8 years of experience, we have served hundreds of domestic and international tourists with dedication and professionalism.",
              "Infinitygo hadir sebagai solusi perjalanan lengkap di Bali. Dengan pengalaman lebih dari 8 tahun, kami telah melayani ratusan wisatawan domestik dan mancanegara dengan penuh dedikasi dan profesionalisme."
            )}
          </p>
          <p style={{ color: "#4b5563", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            {t(
              "Our team consists of experienced professionals who understand every corner of Bali's beauty, ready to provide an authentic and memorable travel experience.",
              "Tim kami terdiri dari profesional berpengalaman yang memahami setiap sudut keindahan Bali, siap memberikan pengalaman perjalanan yang autentik dan berkesan."
            )}
          </p>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.25rem", marginBottom: "2.5rem" }}>
            {stats.map((s) => (
              <div key={s.label} style={{ background: "#ffffff", border: "1px solid #f3f4f6", borderRadius: 16, padding: "1.25rem", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
                <div style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "2rem", fontWeight: 800, color: "var(--orange-500)", lineHeight: 1 }}>{s.value}</div>
                <div style={{ color: "#6b7280", fontSize: "0.85rem", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/6281339711438"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              background: "var(--orange-500)",
              color: "#fff", padding: "0.85rem 2rem", borderRadius: 9999,
              textDecoration: "none", fontWeight: 700, fontSize: "0.95rem",
              boxShadow: "0 8px 32px rgba(249, 83, 11, 0.3)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(249, 83, 11, 0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(249, 83, 11, 0.3)"; }}
          >
            {t("Book Now", "Pesan Sekarang")}
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
