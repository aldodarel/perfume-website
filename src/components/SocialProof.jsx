import React from "react";

const reviews = [
  { name: "Aditya", text: "Aromanya beda — sering dipuji saat meeting.", stars: 5 },
  { name: "Rizal", text: "Tahan lama, worth it untuk harga premium.", stars: 5 },
  { name: "Fajar", text: "Punya karakter, jadi signature scent saya.", stars: 5 },
];

export default function SocialProof(){
  return (
    <section className="section">
      <h3 style={{marginTop:0}}>Social Proof — (Action & Trust)</h3>
      <div className="testimonials">
        {reviews.map(r => (
          <div key={r.name} className="testimonial">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <strong>{r.name}</strong>
              <div style={{color:'#d4a76a'}}>{'★'.repeat(r.stars)}</div>
            </div>
            <p className="small" style={{marginTop:8}}>{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
