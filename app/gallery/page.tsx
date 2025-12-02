import React from 'react';

type Item = {
  public_id: string;
  secure_url: string;
  format: string;
  bytes: number;
};

async function fetchList(): Promise<Item[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/list`, { cache: 'no-store' });
  const data = await res.json();
  return data.files || [];
}

export default async function GalleryPage() {
  const files = await fetchList();

  return (
    <section>
      <h2>Galería</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
        {files.map((f) => (
          <div key={f.public_id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 8 }}>
            <img
              src={f.secure_url}
              alt={f.public_id}
              style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }}
            />
            <div style={{ fontSize: 12, wordBreak: 'break-all', marginTop: 6 }}>{f.secure_url}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <a href={f.secure_url} target="_blank" rel="noreferrer">Abrir</a>
              <a href={f.secure_url} download>Descargar</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}