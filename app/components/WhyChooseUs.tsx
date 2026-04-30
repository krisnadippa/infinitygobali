"use client";
import { useLanguage } from "../context/LanguageContext";

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const reasons = [
    {
      num: "1",
      title: t("Personalized Picks", "Pilihan Personal"),
      desc: t(
        "We curate the most beautiful destinations and match you with the places that align with your unique interests.",
        "Kami mengkurasi destinasi terindah dan mencocokkan Anda dengan tempat yang sesuai dengan minat unik Anda."
      ),
    },
    {
      num: "2",
      title: t("Smart and Simple", "Cerdas dan Sederhana"),
      desc: t(
        "With smart technology, we offer smart recommendations that are easy to explore and use.",
        "Dengan teknologi cerdas, kami menawarkan rekomendasi pintar yang mudah dijelajahi dan digunakan."
      ),
    },
    {
      num: "3",
      title: t("All in One Place", "Semua di Satu Tempat"),
      desc: t(
        "Discover, plan, and save your favorite places all within one platform designed to make your journey enjoyable.",
        "Temukan, rencanakan, dan simpan tempat favorit Anda semua dalam satu platform yang dirancang untuk membuat perjalanan Anda menyenangkan."
      ),
    },
  ];

  return (
    <section id="why-choose-us" style={{ padding: "6rem 0", background: "#f9fafb" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>
            {t("Travel Smarter with Infinitygo", "Perjalanan Lebih Cerdas dengan Infinitygo")}
          </h2>
          <p style={{ color: "#6b7280", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto" }}>
            {t(
              "Enjoy personalized recommendations to find the places that truly matter to you.",
              "Nikmati rekomendasi personal untuk menemukan tempat yang benar-benar berarti bagi Anda."
            )}
          </p>
        </div>

        {/* Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {reasons.map((r, i) => (
            <div
              key={r.num}
              className={`reveal delay-${(i + 1) * 100}`}
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: "2rem",
                border: "1px solid #f3f4f6",
                boxShadow: "0 10px 25px rgba(0,0,0,0.02)",
                transition: "transform 0.3s, box-shadow 0.3s",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.06)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.02)"; }}
            >
              {/* Number Badge */}
              <div style={{ 
                width: 48, height: 48, 
                borderRadius: "50%", 
                background: i === 0 ? "rgba(249, 83, 11, 0.1)" : "#f9fafb", 
                border: i === 0 ? "1px dashed var(--orange-500)" : "1px dashed #d1d5db",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "1.2rem", fontWeight: 700, 
                color: i === 0 ? "var(--orange-500)" : "#9ca3af",
                marginBottom: "1.5rem"
              }}>
                {r.num}
              </div>
              
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1f2937", marginBottom: "1rem" }}>
                {r.title}
              </h3>
              <p style={{ color: "#6b7280", fontSize: "0.95rem", lineHeight: 1.6 }}>
                {r.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
