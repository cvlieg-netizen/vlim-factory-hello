export const metadata = {
  title: "Fábrica de Apps VLIM",
  description: "App #0 — prueba de circuito del server 185",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, fontFamily: "-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
