'use client';

import React, { useState } from 'react';

export default function UploadPage() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [status, setStatus] = useState<string>('');
  const [results, setResults] = useState<any[]>([]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!files || !files.length) return;
    setStatus('Subiendo...');
    const fd = new FormData();
    Array.from(files).forEach((f) => fd.append('photos', f));

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Error');
      setResults(data.files);
      setStatus(`Subido: ${data.files.length} archivo(s)`);
    } catch {
      setStatus('Error al subir');
    }
  };

  return (
    <section>
      <h2>Subir fotos</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: '0.75rem', maxWidth: 560 }}>
        <input
          type="file"
          accept="image/*"
          multiple
          capture="environment"
          onChange={(e) => setFiles(e.target.files)}
        />

        {files && (
          <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            {Array.from(files).map((file, i) => (
              <div key={i} style={{ border: '1px solid #ccc', borderRadius: 8, padding: 8 }}>
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  style={{ width: 180, height: 140, objectFit: 'cover', borderRadius: 6 }}
                />
                <div style={{ fontSize: 12, marginTop: 6 }}>{file.name}</div>
              </div>
            ))}
          </div>
        )}

        <button type="submit">Subir</button>
        <div>{status}</div>
      </form>

      {results.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h3>Resultados</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
            {results.map((r) => (
              <div key={r.public_id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 8 }}>
                <img
                  src={r.secure_url}
                  alt={r.public_id}
                  style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6 }}
                />
                <div style={{ fontSize: 12, wordBreak: 'break-all', marginTop: 6 }}>{r.secure_url}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                  <a href={r.secure_url} target="_blank" rel="noreferrer">Abrir</a>
                  <button
                    onClick={async () => {
                      await navigator.clipboard.writeText(r.secure_url);
                      alert('Link copiado');
                    }}
                  >
                    Copiar link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}