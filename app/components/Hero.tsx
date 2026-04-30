"use client";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {/* Background Image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2038&auto=format&fit=crop" alt="Bali Gates of Heaven" fill style={{ objectFit: "cover", objectPosition: "center" }} priority />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)" }} />
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 1280, margin: "0 auto", padding: "0 2rem", paddingTop: 80, textAlign: "center" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
          
          {/* Headline */}
          <h1 className="animate-fade-up delay-100" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 800, color: "#ffffff", lineHeight: 1.1, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
            {t("Uncover the Bali That Matches You", "Temukan Bali yang Cocok Untukmu")}
          </h1>

          {/* Subheading */}
          <p className="animate-fade-up delay-200" style={{ color: "rgba(255,255,255,0.9)", fontSize: "clamp(1rem, 1.5vw, 1.15rem)", lineHeight: 1.6, maxWidth: 760, marginBottom: "3.5rem", fontWeight: 400 }}>
            {t(
              "From hidden gems to world-renowned spots, we curate tailored recommendations to match your travel preferences.",
              "Dari permata tersembunyi hingga tempat ternama, kami merancang rekomendasi khusus sesuai preferensi perjalanan Anda."
            )}
          </p>

          {/* Search Bar */}
          <div className="animate-fade-up delay-300" style={{ 
            display: "flex", 
            alignItems: "center", 
            background: "#ffffff", 
            borderRadius: 9999, 
            padding: "0.6rem", 
            width: "100%", 
            maxWidth: 800,
            boxShadow: "0 20px 40px rgba(0,0,0,0.2)"
          }}>
            {/* Location Input */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 1.5rem", gap: "0.75rem", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#1f2937", textTransform: "uppercase", letterSpacing: "0.05em" }}>{t("Location", "Lokasi")}</span>
                <span style={{ fontSize: "0.95rem", color: "#6b7280" }}>{t("Places in Bali...", "Tempat di Bali...")}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>

            {/* Divider */}
            <div style={{ width: 1, height: 40, background: "#e5e7eb" }} className="search-divider"></div>

            {/* Activity Input */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 1.5rem", gap: "0.75rem", cursor: "pointer" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#1f2937", textTransform: "uppercase", letterSpacing: "0.05em" }}>{t("Activity", "Aktivitas")}</span>
                <span style={{ fontSize: "0.95rem", color: "#6b7280" }}>{t("What to do?", "Mau ngapain?")}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>

            {/* Search Button */}
            <button style={{ 
              width: 52, 
              height: 52, 
              borderRadius: "50%", 
              background: "var(--orange-500)", 
              border: "none", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              cursor: "pointer",
              transition: "background 0.2s, transform 0.2s",
              flexShrink: 0
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--orange-600)"; e.currentTarget.style.transform = "scale(1.05)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--orange-500)"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .animate-fade-up.delay-300 { flex-direction: column; border-radius: 20px !important; padding: 1.5rem !important; }
          .animate-fade-up.delay-300 > div { padding: 0.5rem 0 !important; width: 100%; }
          .search-divider { display: none !important; }
          .animate-fade-up.delay-300 > button { width: 100% !important; border-radius: 12px !important; margin-top: 1rem; }
        }
      `}</style>
    </section>
  );
}
