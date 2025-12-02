export const metadata = {
  title: 'Mis fotos',
  description: 'Sube, optimiza y comparte fotos con links públicos',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        <header style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>
          <nav style={{ display: 'flex', gap: '1rem' }}>
            <a href="/">Inicio</a>
            <a href="/upload">Subir fotos</a>
            <a href="/gallery">Galería</a>
          </nav>
        </header>
        <main style={{ padding: '1rem' }}>{children}</main>
      </body>
    </html>
  );
}