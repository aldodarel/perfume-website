import React from "react";
export default function Footer(){
  return (
    <footer className="footer">
      <div style={{marginBottom:8}}>Men Parfume — Aroma Berkarakter untuk Pria</div>
      <div className="small">Hubungi: <a href="https://wa.me/6287778086123">0877-7808-6123 (WhatsApp)</a></div>
      <div style={{marginTop:8}} className="small">© {new Date().getFullYear()} Men Parfume — All rights reserved.</div>
    </footer>
  );
}
