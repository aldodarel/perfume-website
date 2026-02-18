import React, { useEffect, useState } from "react";
import { getParfumes } from "../lib/contentful";

const WA_NUMBER = "6287778086123";

function waLinkFor(product) {
  const msg = encodeURIComponent(`Halo, saya mau beli *${product.name}* dari Men Parfume. Harga: ${product.price}`);
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

export default function ProductList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getParfumes()
      .then((res) => {
        if (mounted) setItems(res || []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  return (
    <section className="section">
      <h2>Varian Perfume</h2>
      {loading ? (
        <p className="small">Memuat produk...</p>
      ) : (
        <div className="products-grid">
          {items.length === 0 && <div className="small">Tidak ada produk ditemukan.</div>}
          {items.map((p, i) => (
            <article key={p.id} className="card">
              <img
                src={p.image || `/images/products/${slugify(p.name)}.jpg`}
                alt={p.name}
                data-attempt="0"
                onError={(e) => {
                  const el = e.currentTarget;
                  const id = p.id;
                  const nameKey = slugify(p.name);
                  const idx = i + 1;
                  const attempt = Number(el.dataset.attempt || 0);

                  // fallback order (tries multiple local filename strategies):
                  // 0 -> id.jpg
                  // 1 -> id.png
                  // 2 -> nameKey.jpg
                  // 3 -> nameKey.png
                  // 4 -> index.jpg
                  // 5 -> index.png
                  // final -> placeholder
                  switch (attempt) {
                    case 0:
                      el.src = `/images/products/${id}.jpg`;
                      el.dataset.attempt = "1";
                      return;
                    case 1:
                      el.src = `/images/products/${id}.png`;
                      el.dataset.attempt = "2";
                      return;
                    case 2:
                      el.src = `/images/products/${nameKey}.jpg`;
                      el.dataset.attempt = "3";
                      return;
                    case 3:
                      el.src = `/images/products/${nameKey}.png`;
                      el.dataset.attempt = "4";
                      return;
                    case 4:
                      el.src = `/images/products/${idx}.jpg`;
                      el.dataset.attempt = "5";
                      return;
                    case 5:
                      el.src = `/images/products/${idx}.png`;
                      el.dataset.attempt = "6";
                      return;
                    default:
                      el.onerror = null;
                      el.src = "/images/products/horas_perfume.png";
                  }
                }}
              />

              <div>
                <div className="meta">
                  <div>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div className="small" style={{ marginTop: 6 }}>
                      {p.category}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="price">Rp {p.price}</div>
                  </div>
                </div>
                <p className="small desc" style={{ marginTop: 10 }}>
                  {p.description?.slice(0, 120)}
                  {p.description && p.description.length > 120 ? "..." : ""}
                </p>
              </div>
              <div className="card-actions">
                <a className="btn" href={waLinkFor(p)} rel="noreferrer">
                  Beli <i className="fa-solid fa-cart-shopping"></i>
                </a>
                <button className="btn secondary">Detail</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
