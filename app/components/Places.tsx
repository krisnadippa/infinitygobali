"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Places() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: "All", label: t("All Packages", "Semua Paket") },
    { id: "Nature", label: t("Nature", "Alam") },
    { id: "Cultural", label: t("Cultural", "Budaya") },
    { id: "Adventure", label: t("Adventure", "Petualangan") },
    { id: "Beach", label: t("Beach", "Pantai") },
  ];

  const basePackages = [
    {
      id: 1,
      title: t("Uluwatu Temple & Kecak Dance", "Pura Uluwatu & Tari Kecak"),
      location: "South Bali",
      price: t("From Rp 550.000", "Mulai Rp 550.000"),
      image: "/images/uluwatu.jpg",
      category: "Cultural",
      desc: t("Watch the sunset over the Indian Ocean with a traditional Kecak dance performance.", "Saksikan matahari terbenam di atas Samudra Hindia dengan pertunjukan tari Kecak tradisional."),
    },
    {
      id: 2,
      title: t("Tegalalang Rice Terrace", "Sawah Terasering Tegalalang"),
      location: "Ubud",
      price: t("From Rp 400.000", "Mulai Rp 400.000"),
      image: "/images/tegallalang.jpg",
      category: "Nature",
      desc: t("Walk through the iconic lush green rice fields and experience the beauty of Ubud.", "Berjalan melalui sawah hijau yang ikonik dan rasakan keindahan Ubud."),
    },
    {
      id: 3,
      title: t("Mount Batur Sunrise Trek", "Pendakian Matahari Terbit Gunung Batur"),
      location: "Kintamani",
      price: t("From Rp 700.000", "Mulai Rp 700.000"),
      image: "/images/mountbatur.jpg",
      category: "Adventure",
      desc: t("An unforgettable early morning hike to witness the spectacular sunrise from the summit.", "Pendakian pagi yang tak terlupakan untuk menyaksikan matahari terbit yang spektakuler dari puncak."),
    },
    {
      id: 4,
      title: t("Tirta Empul Holy Water Temple", "Pura Tirta Empul"),
      location: "Tampaksiring",
      price: t("From Rp 300.000", "Mulai Rp 300.000"),
      image: "/images/tirtaempul.jpg",
      category: "Cultural",
      desc: t("Experience a traditional Balinese purification ritual in this sacred water temple.", "Rasakan ritual penyucian tradisional Bali di pura air suci ini."),
    },
    {
      id: 5,
      title: t("Ubud Monkey Forest", "Hutan Monyet Ubud"),
      location: "Ubud",
      price: t("From Rp 250.000", "Mulai Rp 250.000"),
      image: "/images/monkeyforest.jpg",
      category: "Nature",
      desc: t("Explore the sanctuary of long-tailed macaques in their natural jungle habitat.", "Jelajahi tempat perlindungan kera ekor panjang di habitat asli hutan mereka."),
    },
    {
      id: 6,
      title: t("Kelingking Beach - Nusa Penida", "Pantai Kelingking - Nusa Penida"),
      location: "Nusa Penida",
      price: t("From Rp 850.000", "Mulai Rp 850.000"),
      image: "/images/kelingkingbeach.jpg",
      category: "Beach",
      desc: t("Visit the famous T-Rex shaped cliff and pristine white sand beach of Nusa Penida.", "Kunjungi tebing berbentuk T-Rex yang terkenal dan pantai pasir putih bersih di Nusa Penida."),
    },
  ];

  const filteredPackages = activeCategory === "All" 
    ? basePackages 
    : basePackages.filter(p => p.category === activeCategory);

  return (
    <section id="places" style={{ padding: "7rem 0", background: "#ffffff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "4rem", gap: "2rem", flexWrap: "wrap" }}>
          <div style={{ maxWidth: 600 }}>
            <span style={{ display: "inline-block", background: "var(--orange-50)", color: "var(--orange-500)", padding: "0.35rem 1rem", borderRadius: 9999, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem", border: "1px solid var(--orange-100)" }}>
              {t("Discover Bali", "Jelajahi Bali")}
            </span>
            <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              {t("Explore Places You'll Love", "Temukan Tempat yang Anda Cintai")}
            </h2>
          </div>
          
          {/* Categories Filter */}
          <div 
            ref={scrollRef}
            className="no-scrollbar"
            style={{ 
              display: "flex", 
              gap: "0.75rem", 
              overflowX: "auto", 
              paddingBottom: "0.5rem",
              WebkitOverflowScrolling: "touch",
              maxWidth: "100%"
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: 9999,
                  border: "1px solid",
                  borderColor: activeCategory === cat.id ? "var(--orange-500)" : "#e5e7eb",
                  background: activeCategory === cat.id ? "var(--orange-500)" : "transparent",
                  color: activeCategory === cat.id ? "#fff" : "#6b7280",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: activeCategory === cat.id ? "0 4px 14px rgba(249,83,11,0.25)" : "none",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "2rem" }}>
          {filteredPackages.map((p, i) => (
            <div
              key={p.id}
              className={`reveal delay-${(i % 3 + 1) * 100}`}
              style={{
                background: "#ffffff",
                borderRadius: 32,
                overflow: "hidden",
                border: "1px solid #f3f4f6",
                boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
                transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-12px)"; e.currentTarget.style.boxShadow = "0 25px 50px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.03)"; }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: 280, overflow: "hidden" }}>
                <Image src={p.image} alt={p.title} fill style={{ objectFit: "cover", transition: "transform 0.8s" }} />
                <div style={{ position: "absolute", top: 20, right: 20, background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", padding: "0.5rem 1rem", borderRadius: 9999, fontSize: "0.85rem", fontWeight: 700, color: "var(--orange-500)" }}>
                  {p.price}
                </div>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "2rem 1.5rem 1.5rem", background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.9)", fontSize: "0.85rem" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {p.location}
                  </div>
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "1.75rem 1.5rem 2rem" }}>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#111827", marginBottom: "1rem", lineHeight: 1.3, letterSpacing: "-0.01em" }}>{p.title}</h3>
                <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "2rem", display: "-webkit-box", WebkitLineClamp: "3", WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1.5rem", borderTop: "1px solid #f3f4f6" }}>
                  <a
                    href={`https://wa.me/6281339711438?text=${encodeURIComponent(t(`Hi, I'm interested in the ${p.title} package.`, `Halo, saya tertarik dengan paket ${p.title}.`))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: "var(--orange-500)",
                      color: "#fff",
                      padding: "0.8rem 1.75rem",
                      borderRadius: 16,
                      textDecoration: "none",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      boxShadow: "0 8px 20px rgba(249,83,11,0.2)",
                      transition: "all 0.3s"
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "var(--orange-600)"; e.currentTarget.style.transform = "scale(1.02)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "var(--orange-500)"; e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    {t("Book Now", "Pesan Sekarang")}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
