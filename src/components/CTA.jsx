import React from "react";
const WA_NUMBER = "6287778086123";
const WA_MSG = encodeURIComponent("Saya mau pesan Men Parfume — tolong bantu proses order.");
export default function CTA(){
  const link = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
  return (
    <section className="section cta-center">
      <h2 style={{marginTop:0}}>Siap Beda dengan Aroma yang Berkarakter?</h2>
      <p className="small">Klik tombol di bawah — tim kami akan bantu pre-order dan menjawab pertanyaan.</p>
      <a className="btn" href={link} rel="noreferrer">Pesan via WhatsApp <i className="fa-brands fa-whatsapp"></i></a>
    </section>
  );
}
