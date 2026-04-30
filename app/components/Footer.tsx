"use client";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#0f172a", color: "#f8fafc", padding: "6rem 0 3rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.2fr", gap: "4rem", marginBottom: "5rem" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.5rem" }}>
              <Image src="/images/logo.png" alt="Infinitygo" width={40} height={40} style={{ borderRadius: 8 }} />
              <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Infinitygo</span>
            </div>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              {t(
                "Your reliable travel partner in Bali. We provide tour organizer, villa & hotel reservation, and transportation for your best holiday experience.",
                "Mitra perjalanan terpercaya Anda di Bali. Kami menyediakan tour organizer, reservasi villa & hotel, serta transportasi untuk pengalaman liburan terbaik Anda."
              )}
            </p>
            <div style={{ display: "flex", gap: "1rem" }}>
              {["instagram", "facebook", "youtube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#94a3b8", transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--orange-500)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#94a3b8"; }}
                >
                  <span style={{ fontSize: "0.8rem", textTransform: "capitalize" }}>{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 700, marginBottom: "2rem" }}>{t("Quick Links", "Tautan Cepat")}</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {["home", "services", "places", "testimonials", "faq"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    onClick={(e) => handleNav(e, `#${link}`)}
                    style={{ color: "#94a3b8", textDecoration: "none", fontSize: "0.95rem", transition: "color 0.2s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--orange-500)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
                  >
                    {t(link.charAt(0).toUpperCase() + link.slice(1), 
                       link === "home" ? "Beranda" : 
                       link === "services" ? "Layanan" : 
                       link === "places" ? "Destinasi" : 
                       link === "testimonials" ? "Testimoni" : "Tanya Jawab")}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 700, marginBottom: "2rem" }}>{t("Contacts", "Kontak")}</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <li style={{ display: "flex", gap: "1rem", color: "#94a3b8", fontSize: "0.95rem" }}>
                <span>Bali, Indonesia</span>
              </li>
              <li style={{ display: "flex", gap: "1rem", color: "#94a3b8", fontSize: "0.95rem" }}>
                <span>081339711438</span>
              </li>
              <li style={{ display: "flex", gap: "1rem", color: "#94a3b8", fontSize: "0.95rem" }}>
                <span>hello@infinitygobali.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", fontWeight: 700, marginBottom: "2rem" }}>{t("Book Your Trip", "Pesan Perjalanan")}</h4>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "2rem" }}>
              {t("Ready to start your adventure? Contact us for specialized offers.", "Siap memulai petualangan? Hubungi kami untuk penawaran khusus.")}
            </p>
            <a
              href="https://wa.me/6281339711438"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block", textAlign: "center",
                background: "var(--orange-500)", color: "#fff", padding: "1rem",
                borderRadius: 12, textDecoration: "none", fontWeight: 700,
                boxShadow: "0 10px 20px rgba(249, 83, 11, 0.2)",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 15px 30px rgba(249, 83, 11, 0.4)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 20px rgba(249, 83, 11, 0.2)"; }}
            >
              {t("Book Now", "Pesan Sekarang")}
            </a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "2.5rem", textAlign: "center" }}>
          <p style={{ color: "#64748b", fontSize: "0.85rem" }}>
            &copy; {new Date().getFullYear()} Infinitygo Bali. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </footer>
  );
}
