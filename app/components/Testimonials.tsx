"use client";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      name: "Ethan Maxwell",
      role: t("American Tourist", "Wisatawan Amerika"),
      rating: 4.7,
      text: t(
        "Infinitygo helped me find places that perfectly match the exact vibe I was looking for. It felt like I had a personalized travel guide the whole time.",
        "Infinitygo membantu saya menemukan tempat yang sesuai dengan suasana yang saya cari. Rasanya seperti memiliki pemandu perjalanan pribadi."
      ),
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 2,
      name: "Sofia Martinez",
      role: t("Spanish Photographer", "Fotografer Spanyol"),
      rating: 4.9,
      text: t(
        "As a photographer, I am always looking for hidden gems. Infinitygo's recommendations were amazing. The accurate details helped a lot.",
        "Sebagai fotografer, saya selalu mencari permata tersembunyi. Rekomendasi Infinitygo luar biasa. Detail yang akurat sangat membantu."
      ),
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 3,
      name: "Olivia Chen",
      role: t("Food Blogger", "Blogger Makanan"),
      rating: 4.8,
      text: t(
        "My trip to Bali was incredible thanks to Infinitygo. I found some of the best culinary spots effortlessly. Highly recommend!",
        "Perjalanan saya ke Bali luar biasa berkat Infinitygo. Saya menemukan beberapa tempat kuliner terbaik dengan mudah. Sangat merekomendasikan!"
      ),
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      id: 4,
      name: "Amara Patel",
      role: t("Indian Travel Writer", "Penulis Perjalanan India"),
      rating: 4.9,
      text: t(
        "I loved the cultural spots they recommended. Infinitygo makes trip planning so intuitive and fun. I will use it for all my trips now.",
        "Saya menyukai tempat-tempat budaya yang mereka rekomendasikan. Infinitygo membuat perencanaan perjalanan sangat intuitif dan menyenangkan."
      ),
      avatar: "https://i.pravatar.cc/150?img=35",
    },
    {
      id: 5,
      name: "Liam O'Connor",
      role: t("Australian Surfer", "Peselancar Australia"),
      rating: 4.7,
      text: t(
        "The beach recommendations were spot on. Found some great waves and chill spots. The map feature is great for planning a route.",
        "Rekomendasi pantainya sangat tepat. Menemukan beberapa ombak besar dan tempat bersantai. Fitur peta sangat bagus untuk merencanakan rute."
      ),
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    {
      id: 6,
      name: "Hana Kim",
      role: t("Korean Tourist", "Wisatawan Korea"),
      rating: 4.9,
      text: t(
        "Beautiful places and easy to use app. I was able to find many nice cafes. They even show the busy hours which is very helpful.",
        "Tempat-tempat yang indah dan aplikasi yang mudah digunakan. Saya dapat menemukan banyak kafe yang bagus. Mereka bahkan menunjukkan jam sibuk yang sangat membantu."
      ),
      avatar: "https://i.pravatar.cc/150?img=43",
    },
  ];

  return (
    <section id="testimonials" style={{ padding: "6rem 0", background: "#ffffff" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(2rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>
            {t("What Travelers Are Saying", "Apa Kata Wisatawan")}
          </h2>
          <p style={{ color: "#6b7280", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto" }}>
            {t(
              "Read the stories of travelers who found the perfect spot for their next trip through Infinitygo.",
              "Baca kisah para wisatawan yang menemukan tempat sempurna untuk perjalanan mereka selanjutnya melalui Infinitygo."
            )}
          </p>
        </div>

        {/* Masonry-like Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`reveal delay-${(i % 3 + 1) * 100}`}
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: "1.75rem",
                border: "1px solid #f3f4f6",
                boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.06)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.03)"; }}
            >
              {/* Reviewer Info */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", position: "relative" }}>
                    <Image src={t.avatar} alt={t.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1f2937" }}>{t.name}</h4>
                    <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>{t.role}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--orange-500)" stroke="var(--orange-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  <span style={{ fontSize: "1rem", fontWeight: 700, color: "#1f2937" }}>{t.rating}</span>
                </div>
              </div>

              {/* Review Text */}
              <p style={{ color: "#4b5563", fontSize: "0.95rem", lineHeight: 1.6, fontStyle: "italic" }}>
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
