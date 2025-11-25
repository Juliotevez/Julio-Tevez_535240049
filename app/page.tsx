import React from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Home() {
  const studentInfo = {
    name: "Julio Tevez",
    nim: "535240049",
    topic: "HotGuysToys",
  };

  return (
    <div className="min-vh-100">
      <nav className="navbar navbar-expand-lg mb-4" style={{ backgroundColor: "var(--card-bg)", borderBottom: `1px solid var(--card-border)` }}>
        <div className="container d-flex justify-content-between align-items-center">
          <span className="navbar-brand fw-bold" style={{ color: "var(--text)" }}>
            HotGuysToys
          </span>
          <ThemeToggle />
        </div>
      </nav>

      <main className="container">
        <div className="row justify-content-center align-items-center">
          <div className="col-md-8 text-center mb-5">
            <div className="p-5 mb-4 card shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderRadius: "18px" }}>
              <h1 className="display-5 fw-bold mb-3" style={{ color: "var(--text)" }}>Welcome to HotGuysToys</h1>
              <p className="col-md-8 fs-4 mx-auto" style={{ color: "var(--text)" }}>
                Temukan koleksi mainan terbaik dari action figure, robot, hingga model kit premium.
              </p>

              <hr className="my-4" style={{ borderColor: "var(--card-border)" }} />

              <div className="card mx-auto shadow-sm" style={{ maxWidth: "400px", backgroundColor: "var(--card-bg)", borderRadius: "15px" }}>
                <div className="card-header" style={{ backgroundColor: "var(--btn-bg)", color: "var(--btn-text)", borderRadius: "15px 15px 0 0" }}>
                  Student Profile
                </div>

                <ul className="list-group list-group-flush text-start">
                  <li className="list-group-item" style={{ backgroundColor: "var(--card-bg)", color: "var(--text)", borderColor: "var(--card-border)" }}>
                    <strong>Nama:</strong> {studentInfo.name}
                  </li>
                  <li className="list-group-item" style={{ backgroundColor: "var(--card-bg)", color: "var(--text)", borderColor: "var(--card-border)" }}>
                    <strong>NIM:</strong> {studentInfo.nim}
                  </li>
                  <li className="list-group-item" style={{ backgroundColor: "var(--card-bg)", color: "var(--text)", borderColor: "var(--card-border)" }}>
                    <strong>Topik Project:</strong> HotGuysToys
                  </li>
                </ul>
              </div>

              <Link href="/collection" className="button mt-4">
                Mulai Belanja →
              </Link>
            </div>
          </div>

          <div className="col-12">
            <h3 className="mb-3 pb-2" style={{ color: "var(--text)", borderBottom: `1px solid var(--card-border)` }}>Featured Toys</h3>

            <div className="row g-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="col-md-4">
                  <div className="card h-100 p-3 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderRadius: "18px", border: `1px solid var(--card-border)` }}>
                    <div className="d-flex flex-column justify-content-center align-items-center mb-3" style={{ height: '200px' }}>
                      <h5 className="text-muted">Toy Image Placeholder {item}</h5>
                    </div>
                    <div className="card-body text-center" style={{ color: "var(--text)" }}>
                      <h5 className="card-title">Toy Sample {item}00</h5>
                      <p className="card-text">Mainan premium untuk kolektor sejati.</p>
                    </div>
                    <div className="card-footer" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
                      <a href="#" className="button w-100">Lihat Detail</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <footer className="mt-5 py-3 text-center" style={{ backgroundColor: "var(--card-bg)", borderTop: `1px solid var(--card-border)` }}>
        <p className="mb-0" style={{ color: "var(--text)" }}>&copy; 2024 HotGuysToys - Created by {studentInfo.name}</p>
      </footer>
    </div>
  );
}
