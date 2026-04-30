"use client";
import { useLanguage } from "../context/LanguageContext";

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      id: "tour",
      title: t("Tour Agent", "Agen Tur"),
      desc: t("Personalized tour packages with professional local guides.", "Paket tour personal dengan pemandu lokal profesional."),
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      id: "villa",
      title: t("Villa & Hotel Reservation", "Reservasi Villa & Hotel"),
      desc: t("Exclusive access to Bali's finest accommodations at best rates.", "Akses eksklusif ke akomodasi terbaik di Bali dengan harga terbaik."),
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      id: "transport",
      title: t("Transportation", "Transportasi"),
      desc: t("Private drivers and luxury car rentals for your comfort.", "Sopir pribadi dan penyewaan mobil mewah untuk kenyamanan Anda."),
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="10" width="22" height="8" rx="2" />
          <path d="M5 10V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      ),
    },
    {
      id: "wifi",
      title: t("Pocket WiFi", "WiFi Portabel"),
      desc: t("Stay connected anywhere in Bali with our high-speed pocket WiFi.", "Tetap terhubung di mana saja di Bali dengan WiFi portabel kecepatan tinggi kami."),
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.59 16.11a6 6 0 0 1 6.82 0" />
          <line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" style={{ padding: "7rem 0", background: "#fdfdfd" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <span style={{ display: "inline-block", background: "var(--orange-50)", color: "var(--orange-500)", padding: "0.35rem 1.25rem", borderRadius: 9999, fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.25rem", border: "1px solid var(--orange-100)" }}>
            {t("Our Services", "Layanan Kami")}
          </span>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
            {t("Everything You Need for the Perfect Trip", "Semua yang Anda Butuhkan untuk Perjalanan Sempurna")}
          </h2>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem", justifyContent: "center" }}>
          {services.map((s, i) => (
            <div
              key={s.id}
              className={`reveal delay-${(i + 1) * 100}`}
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: "2.5rem 2rem",
                textAlign: "center",
                border: "1px solid #f3f4f6",
                boxShadow: "0 10px 30px rgba(0,0,0,0.02)",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(249, 83, 11, 0.08)";
                e.currentTarget.style.borderColor = "var(--orange-100)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.02)";
                e.currentTarget.style.borderColor = "#f3f4f6";
              }}
            >
              <div style={{ 
                width: 80, height: 80, 
                borderRadius: 20, 
                background: "var(--orange-50)", 
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--orange-500)",
                marginBottom: "1.75rem",
                transition: "all 0.3s"
              }}>
                {s.icon}
              </div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1f2937", marginBottom: "1rem", lineHeight: 1.3 }}>
                {s.title}
              </h3>
              <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.6 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
