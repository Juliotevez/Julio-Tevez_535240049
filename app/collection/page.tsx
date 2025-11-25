"use client";

import React from "react";
import ThemeToggle from "../ThemeToggle";

export default function CollectionPage() {
  const toys = [
    {
      id: 1,
      name: "penom",
      price: "Rp 450.000",
      category: "penom",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/e3b6724a-7e88-40c1-b9d4-44690211950f.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=fGZhGJhOUadCIveYt2XQMQ3bBdA%3D&x-signature-webp=cHuHw2VoKCuammkjZdoGN5TjYSA%3D"
    },
    {
      id: 2,
      name: "yg bikin malvel",
      price: "Rp 380.000",
      category: "malvel",
      img: "https://p19-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/311f7086-2cb5-44ba-8c18-288504a92ad6.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=cbIKquAYQGVsfrZAbZ99QKjQH2w%3D&x-signature-webp=0U17NuzS105mEPrXBYFWF0qb%2FAA%3D"
    },
    {
      id: 3,
      name: "ilonmen",
      price: "Rp 550.000",
      category: "Robot",
      img: "https://p19-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/24/60b0f825-73b9-4b81-8016-3ba96e99ac06.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=ibwjcRR1477pvS1ZadDA3661aDU%3D&x-signature-webp=SqkN8cuu39e8ir3ZyY9%2B07wU6n8%3D"
    },
    {
      id: 4,
      name: "elien",
      price: "Rp 300.000",
      category: "elien",
      img: "https://p19-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/24/80760204-8a90-47c4-a6c0-672161f0614f.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=EjbdaY4ZV2Tso6Ay1LsDsnHuXJk%3D&x-signature-webp=1ZL6%2F6MIxcymnE0VaHfltwoXThU%3D"
    },
    {
      id: 5,
      name: "spidelmen",
      price: "Rp 150.000",
      category: "spider",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/4af547a7-7a08-49c2-a049-4c33a9c38681.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=SLUhiW3UJVxHXc%2BGSVxXqorZCdY%3D&x-signature-webp=AIsx9i8lqWRnp393jfO9TNbTInI%3D"
    },
    {
      id: 6,
      name: "tenos",
      price: "Rp 280.000",
      category: "tenos",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/1f448104-6ad3-45b6-af8a-55a0e605fd91.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=YhGy00OLeOCeL4UR03CuRbLuoCA%3D&x-signature-webp=dZDWPcIOrTD41HIvNZzApOc%2BNJc%3D"
    },
    {
      id: 7,
      name: "thor",
      price: "Rp 230.000",
      category: "tor",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/91c0bb44-0764-4337-8f1c-fc10499a86c5.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=02%2FsRBYOnxhm%2FU%2FwBR8eoYoxwrw%3D&x-signature-webp=TmpydNZlMYlc96c2XtGJLUw7zgI%3D"
    },
    {
      id: 8,
      name: "spidelman es",
      price: "Rp 850.000",
      category: "spider",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/f85b0520-84f3-43d3-af23-2088f09941e5.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=V9PFFUOqUgvcbm%2FLY1OcLym3V%2BQ%3D&x-signature-webp=rZ8B8eLQbp1RPG4iWrtEfieYcKg%3D"
    },
    {
      id: 9,
      name: "ironman endgame",
      price: "Rp 180.000",
      category: "iron",
      img: "https://p16-images-sign-sg.tokopedia-static.net/tos-alisg-i-aphluv4xwc-sg/img/hDjmkQ/2020/8/25/5b5a4df9-c71f-4ac9-b1fc-f97ed999e829.jpg~tplv-aphluv4xwc-white-pad-v1:200:200.jpeg?lk3s=a74d0a5d&x-expires=1764094764&x-signature=9ZjsGOOQbXPFSG0qTvbSwxIkXJg%3D&x-signature-webp=O6dZuZmXJATR6pgsmxWhrtuaLOo%3D"
    },
  ];

  return (
    <div className="min-vh-100">
      <nav className="navbar mb-4" style={{ backgroundColor: "var(--card-bg)", borderBottom: `1px solid var(--card-border)` }}>
        <div className="container d-flex justify-content-between align-items-center">
          <a href="/" className="navbar-brand fw-bold" style={{ color: "var(--text)" }}>HotGuysToys</a>
          <ThemeToggle />
        </div>
      </nav>

      <main className="container">
        <div className="text-center mb-5">
          <h1 className="display-6 fw-bold" style={{ color: "var(--text)" }}>Koleksi Mainan Lengkap</h1>
          <p className="text-muted" style={{ color: "var(--text)" }}>Temukan mainan favoritmu hari ini!</p>
        </div>

        <div className="row g-4 px-2 px-md-4">
          {toys.map((toy) => (
            <div key={toy.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm" style={{ backgroundColor: "var(--card-bg)", border: `1px solid var(--card-border)`, borderRadius: "18px" }}>
                <div style={{ height: '260px', overflow: 'hidden', borderRadius: '18px 18px 0 0' }}>
                  <img
                    src={toy.img}
                    className="w-100 h-100 object-fit-cover"
                    alt={toy.name}
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="card-body" style={{ color: "var(--text)" }}>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">{toy.name}</h5>
                    <span className="badge" style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-text)" }}>{toy.category}</span>
                  </div>

                  <p className="fs-5 fw-bold" style={{ color: "var(--btn-bg)" }}>{toy.price}</p>
                  <p className="text-muted small">Detail mainan berkualitas untuk koleksi atau hadiah.</p>
                </div>

                <div className="card-footer" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
                  <a href={`/collection/${toy.id}`} className="button w-100">Lihat Detail</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-5 py-4 text-center" style={{ backgroundColor: "var(--card-bg)", borderTop: `1px solid var(--card-border)` }}>
        <small style={{ color: "var(--text)" }}>&copy; 2024 HotGuysToys Project</small>
      </footer>
    </div>
  );
}
