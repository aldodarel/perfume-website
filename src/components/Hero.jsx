import React from "react";

const WA_NUMBER = "6287778086123"; // international for 087778086123
const WA_MESSAGE = encodeURIComponent("Halo, saya tertarik membeli Men Parfume — saya ingin info lebih lanjut dan cara order.");
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function Hero() {
  return (
    <header className="section header-hero">
      <div className="hero-inner">
        <div className="promo-badge">Wangi Berkarakter</div>
        <h1 className="hero-title">Men Perfume — Wangi yang Membuatmu Beda</h1>
        <p className="hero-sub">Dirancang untuk pria yang percaya diri — aroma khas, tahan lama, dan meninggalkan jejak. Temukan karakter parfume yang pas untukmu.</p>
        <a className="btn" href={WA_LINK} rel="noreferrer">
          Beli Sekarang <i className="fa-solid fa-arrow-right-long"></i>
        </a>
      </div>
      <div style={{ minWidth: 220 }}>
        <img
          alt="Men Parfume"
          src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=a0b7d5f2f6b6c2e2d6e9c4d6c9a3f7d1"
          style={{ width: 220, height: 260, objectFit: "cover", borderRadius: 12 }}
        />
      </div>
    </header>
  );
}
