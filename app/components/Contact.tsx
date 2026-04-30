"use client";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    package: "General Inquiry",
    message: ""
  });

  const packages = [
    t("General Inquiry", "Pertanyaan Umum"),
    t("Uluwatu Temple & Kecak Dance", "Pura Uluwatu & Tari Kecak"),
    t("Tegalalang Rice Terrace", "Sawah Terasering Tegalalang"),
    t("Mount Batur Sunrise Trek", "Pendakian Matahari Terbit Gunung Batur"),
    t("Tirta Empul Holy Water Temple", "Pura Tirta Empul"),
    t("Ubud Monkey Forest", "Hutan Monyet Ubud"),
    t("Kelingking Beach - Nusa Penida", "Pantai Kelingking - Nusa Penida"),
    t("Villa & Hotel Reservation", "Reservasi Villa & Hotel"),
    t("Transportation", "Transportasi"),
    t("Pocket WiFi", "WiFi Portabel"),
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = t(
      `Hi Infinitygo! My name is ${formData.name}. I'm interested in ${formData.package}. \n\nMessage: ${formData.message}`,
      `Halo Infinitygo! Nama saya ${formData.name}. Saya tertarik dengan ${formData.package}. \n\nPesan: ${formData.message}`
    );
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/6281339711438?text=${encoded}`, "_blank");
  };

  return (
    <section id="contact" style={{ padding: "7rem 0", background: "#ffffff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ display: "inline-block", background: "var(--orange-50)", color: "var(--orange-500)", padding: "0.35rem 1rem", borderRadius: 9999, fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem", border: "1px solid var(--orange-100)" }}>
            {t("Contact Us", "Hubungi Kami")}
          </span>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)", fontWeight: 800, color: "#111827", lineHeight: 1.25, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            {t("Plan Your Dream Trip", "Rencanakan Perjalanan Impian Anda")}
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "4rem", alignItems: "start" }} className="contact-grid">
          {/* Form Side */}
          <div className="reveal" style={{ background: "#ffffff", borderRadius: 28, padding: "2.5rem", border: "1px solid #f3f4f6", boxShadow: "0 20px 40px rgba(0,0,0,0.03)" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.9rem", fontWeight: 700, color: "#374151" }}>{t("Full Name", "Nama Lengkap")}</label>
                <input 
                  type="text" 
                  required
                  placeholder={t("Your name", "Nama Anda")}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ padding: "1rem", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: "1rem", background: "#f9fafb", outline: "none", transition: "border-color 0.2s" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--orange-500)")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.9rem", fontWeight: 700, color: "#374151" }}>{t("Select Package", "Pilih Paket")}</label>
                <select 
                  value={formData.package}
                  onChange={(e) => setFormData({...formData, package: e.target.value})}
                  style={{ padding: "1rem", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: "1rem", background: "#f9fafb", outline: "none", appearance: "none" }}
                >
                  {packages.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.9rem", fontWeight: 700, color: "#374151" }}>{t("Message", "Pesan")}</label>
                <textarea 
                  required
                  rows={4}
                  placeholder={t("Tell us about your plans...", "Ceritakan rencana Anda...")}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  style={{ padding: "1rem", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: "1rem", background: "#f9fafb", outline: "none", resize: "none", transition: "border-color 0.2s" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--orange-500)")}
                  onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                />
              </div>

              <button 
                type="submit"
                style={{ 
                  background: "var(--orange-500)", 
                  color: "#fff", 
                  padding: "1rem", 
                  borderRadius: 14, 
                  border: "none", 
                  fontSize: "1rem", 
                  fontWeight: 700, 
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(249, 83, 11, 0.2)",
                  transition: "all 0.3s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--orange-600)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--orange-500)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                {t("Send to WhatsApp", "Kirim ke WhatsApp")}
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="reveal delay-200">
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#111827", marginBottom: "1.5rem" }}>{t("Office Location", "Lokasi Kantor")}</h3>
                <div style={{ borderRadius: 24, overflow: "hidden", border: "1px solid #f3f4f6", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", height: 300 }}>
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.9047872405527!2d115.1827383751855!3d-8.795015489907195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8c71888bd5788975%3A0xfcb0f6d4a2fe8715!2sInfinity%20Go%20-%20Bali%20Indonesia%20Tour%20%26%20Travel!5e0!3m2!1sid!2sid!4v1777524224659!5m2!1sid!2sid" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div style={{ background: "var(--orange-50)", borderRadius: 24, padding: "2rem", border: "1px solid var(--orange-100)" }}>
                <div style={{ display: "flex", gap: "1.25rem", marginBottom: "1.5rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--orange-500)", flexShrink: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <div style={{ color: "var(--orange-500)", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{t("Phone", "Telepon")}</div>
                    <div style={{ color: "#1f2937", fontSize: "1rem", fontWeight: 700 }}>081339711438</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1.25rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--orange-500)", flexShrink: 0 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <div style={{ color: "var(--orange-500)", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>Email</div>
                    <div style={{ color: "#1f2937", fontSize: "1rem", fontWeight: 700 }}>hello@infinitygobali.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
