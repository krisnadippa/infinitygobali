"use client";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: t("How does Infinitygo recommend destinations?", "Bagaimana Infinitygo merekomendasikan destinasi?"),
      answer: t(
        "Infinitygo uses an intelligent algorithm to suggest the best places based on your interests, whether they are cultural sites, beaches, or amazing food. Our smart engine creates a personalized list just for you.",
        "Infinitygo menggunakan algoritma cerdas untuk menyarankan tempat terbaik berdasarkan minat Anda, baik itu situs budaya, pantai, atau makanan luar biasa. Mesin cerdas kami membuat daftar khusus hanya untuk Anda."
      ),
    },
    {
      question: t("Do I need to turn on GPS?", "Apakah saya perlu menyalakan GPS?"),
      answer: t(
        "While it's not strictly required, turning on your GPS helps us provide location-based recommendations, such as places near you or optimizing your travel route.",
        "Meskipun tidak diwajibkan, menyalakan GPS membantu kami memberikan rekomendasi berbasis lokasi, seperti tempat-tempat di dekat Anda atau mengoptimalkan rute perjalanan Anda."
      ),
    },
    {
      question: t("What types of destinations are included?", "Apa saja jenis destinasi yang tersedia?"),
      answer: t(
        "We include a wide variety of destinations including iconic temples, breathtaking beaches, cultural villages, scenic nature spots, and highly-rated culinary experiences.",
        "Kami menyertakan berbagai macam destinasi termasuk pura ikonik, pantai yang menakjubkan, desa budaya, tempat alam yang indah, dan pengalaman kuliner berperingkat tinggi."
      ),
    },
    {
      question: t("Is the information accurate?", "Apakah informasinya akurat?"),
      answer: t(
        "Yes, our team constantly updates the platform with the latest information, including opening hours, entry fees, and real-time traveler reviews.",
        "Ya, tim kami terus memperbarui platform dengan informasi terbaru, termasuk jam buka, biaya masuk, dan ulasan wisatawan waktu nyata."
      ),
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" style={{ padding: "6rem 0", background: "#f9fafb" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>
            {t("Frequently Asked Questions", "Tanya Jawab Umum")}
          </h2>
          <p style={{ color: "#6b7280", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto" }}>
            {t(
              "Got questions? We've got answers to help you explore Bali with confidence.",
              "Ada pertanyaan? Kami punya jawaban untuk membantu Anda menjelajahi Bali dengan percaya diri."
            )}
          </p>
        </div>

        {/* Accordion */}
        <div className="reveal delay-100" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                style={{ 
                  background: "#ffffff", 
                  borderRadius: 16, 
                  border: `1px solid ${isOpen ? "var(--orange-500)" : "#e5e7eb"}`,
                  overflow: "hidden",
                  transition: "all 0.3s ease"
                }}
              >
                <button 
                  onClick={() => toggleFaq(index)}
                  style={{ 
                    width: "100%", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "space-between", 
                    padding: "1.5rem", 
                    background: "none", 
                    border: "none", 
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1f2937" }}>
                    {faq.question}
                  </span>
                  <div style={{ 
                    width: 32, height: 32, 
                    borderRadius: "50%", 
                    border: `1px solid ${isOpen ? "var(--orange-500)" : "#d1d5db"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: isOpen ? "var(--orange-500)" : "#9ca3af",
                    flexShrink: 0,
                    transition: "all 0.3s"
                  }}>
                    {isOpen ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    )}
                  </div>
                </button>
                
                {/* Answer Container */}
                <div style={{ 
                  maxHeight: isOpen ? 500 : 0, 
                  opacity: isOpen ? 1 : 0, 
                  overflow: "hidden", 
                  transition: "all 0.4s ease-in-out" 
                }}>
                  <div style={{ padding: "0 1.5rem 1.5rem 1.5rem", color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.7 }}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
