export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(120% 120% at 50% 25%, #12294d 0%, #0b1a33 55%, #081124 100%)",
        color: "#f8fafc",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div style={{ fontSize: "0.85rem", letterSpacing: "3px", color: "#38b6ff", fontWeight: 700 }}>
        — FÁBRICA DE APPS VLIM
      </div>
      <h1 style={{ fontSize: "3.2rem", fontWeight: 800, margin: "1.2rem 0", maxWidth: 820, lineHeight: 1.1 }}>
        La fábrica <span style={{ color: "#38b6ff" }}>funciona</span>.
      </h1>
      <p style={{ color: "#94a8cc", maxWidth: 540, fontSize: "1.15rem", lineHeight: 1.5 }}>
        Esta app fue construida por un agente y desplegada sola en el server 185 vía Coolify.
        App&nbsp;#0 — prueba de circuito.
      </p>
      <div
        style={{
          marginTop: "2.5rem",
          padding: "0.7rem 1.6rem",
          borderRadius: "999px",
          background: "#38b6ff",
          color: "#061428",
          fontWeight: 700,
        }}
      >
        Git → Coolify → 185 ✓
      </div>
    </main>
  );
}
