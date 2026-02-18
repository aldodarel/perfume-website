import React from "react";

const bullets = [
  { icon: "fa-solid fa-award", title: "Karakter Kuat", text: "Aroma diracik untuk meninggalkan kesan profesional dan berkelas." },
  { icon: "fa-solid fa-clock", title: "Tahan Lama", text: "Formulasi premium untuk ketahanan sepanjang hari." },
  { icon: "fa-solid fa-handshake", title: "Unik & Berkelas", text: "Setiap varian punya karakter yang berbeda — bukan parfum biasa." },
];

export default function Why() {
  return (
    <section className="section">
      <h2 style={{marginTop:0}}>Kenapa Men Parfume? — (Interest)</h2>
      <div className="why-grid">
        {bullets.map((b) => (
          <div key={b.title} className="why-card">
            <i className={b.icon} />
            <h3 style={{margin:'8px 0'}}>{b.title}</h3>
            <p className="small">{b.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
