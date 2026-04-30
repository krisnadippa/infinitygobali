"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const links = [
    { label: t("Home", "Beranda"), href: "#home" },
    { label: t("Services", "Layanan"), href: "#services" },
    { label: t("Places", "Destinasi"), href: "#places" },
    { label: t("Testimonials", "Testimoni"), href: "#testimonials" },
    { label: t("FAQ", "Tanya Jawab"), href: "#faq" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(255, 255, 255, 0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.05)" : "none",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNav(e, "#home")} style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <Image src="/images/logo.png" alt="Infinitygo" width={40} height={40} style={{ borderRadius: 8, objectFit: "contain" }} />
          <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "1.3rem", fontWeight: 800, color: scrolled ? "#1f2937" : "#ffffff", letterSpacing: "-0.02em", transition: "color 0.3s" }}>
            Infinitygo
          </span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem" }} className="desktop-nav">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={(e) => handleNav(e, l.href)}
              style={{
                color: scrolled ? "#4b5563" : "rgba(255,255,255,0.9)",
                textDecoration: "none",
                fontSize: "0.95rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange-500)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = scrolled ? "#4b5563" : "rgba(255,255,255,0.9)")}
            >
              {l.label}
            </a>
          ))}
          
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginLeft: "0.5rem" }}>
            {/* Lang Switcher */}
            <button 
              onClick={() => setLang(lang === "en" ? "id" : "en")}
              style={{ 
                background: scrolled ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.1)",
                border: "none", color: scrolled ? "#1f2937" : "#fff",
                padding: "0.4rem 0.8rem", borderRadius: 6, cursor: "pointer",
                fontSize: "0.85rem", fontWeight: 700, display: "flex", alignItems: "center", gap: 6
              }}
            >
              {lang === "en" ? "EN" : "ID"}
            </button>

            <a
              href="https://wa.me/6281339711438"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "var(--orange-500)",
                color: "#fff",
                padding: "0.6rem 1.25rem",
                borderRadius: 8,
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 700,
                boxShadow: "0 4px 14px rgba(249,83,11,0.3)",
                transition: "transform 0.2s, box-shadow 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(249,83,11,0.4)"; e.currentTarget.style.background = "var(--orange-600)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(249,83,11,0.3)"; e.currentTarget.style.background = "var(--orange-500)"; }}
            >
              {t("Book Now", "Pesan Sekarang")}
            </a>
          </div>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 4 }}
          className="hamburger"
          aria-label="Toggle menu"
        >
          <div style={{ width: 24, height: 2, background: scrolled ? "#1f2937" : "#fff", marginBottom: 5, borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: scrolled ? "#1f2937" : "#fff", marginBottom: 5, borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
          <div style={{ width: 24, height: 2, background: scrolled ? "#1f2937" : "#fff", borderRadius: 2, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: "#ffffff", padding: "1rem 2rem 1.5rem", borderTop: "1px solid #f3f4f6", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={(e) => handleNav(e, l.href)}
              style={{ display: "block", color: "#4b5563", textDecoration: "none", padding: "0.75rem 0", fontSize: "1rem", fontWeight: 500, borderBottom: "1px solid #f3f4f6" }}>
              {l.label}
            </a>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.25rem" }}>
            <button 
              onClick={() => setLang(lang === "en" ? "id" : "en")}
              style={{ 
                background: "#f3f4f6", border: "none", color: "#1f2937",
                padding: "0.75rem", borderRadius: 8, fontWeight: 700, cursor: "pointer"
              }}
            >
              {lang === "en" ? "Switch to Indonesia" : "Switch to English"}
            </button>
            <a 
              href="https://wa.me/6281339711438" 
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block", textAlign: "center", background: "var(--orange-500)", color: "#fff", padding: "0.75rem 1.5rem", borderRadius: 8, textDecoration: "none", fontWeight: 700 }}>
              {t("Book Now", "Pesan Sekarang")}
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; flex-direction: column; }
        }
      `}</style>
    </header>
  );
}
