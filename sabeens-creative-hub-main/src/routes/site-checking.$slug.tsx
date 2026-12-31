import { useEffect, useState } from 'react';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ContactCTA } from '@/components/portfolio/shared';
import { pageHead, siteFolders, slugify } from '@/lib/portfolio';

export const Route = createFileRoute('/site-checking/$slug')({
  loader: ({ params }) => { const folder = siteFolders.find(f => slugify(f.name) === params.slug); if (!folder) throw notFound(); return folder; },
  head: ({ loaderData }) => pageHead(loaderData ? `${loaderData.name} site check` : 'Folder not found', 'Screenshots from site checking work by Sabeen Karamat.'),
  component: Folder,
});

function Folder() {
  const folder = Route.useLoaderData();
  const [view, setView] = useState<number | null>(null);
  const total = folder.images.length;
  const move = (step: number) => setView(v => v === null ? v : (v + step + total) % total);
  const isOpen = view !== null;
  useEffect(() => {
    if (!isOpen) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setView(null); if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(-1); } };
    addEventListener('keydown', key); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [isOpen]);
  const shot = view === null ? null : folder.images[view];
  return <><section className="page-intro section"><Link to="/site-checking" className="text-link">← All folders</Link><h1>{folder.name} <span className="gradient-text">site check.</span></h1><p>{folder.about}</p>
      {folder.link && <a className="site-link" href={folder.link} target="_blank" rel="noreferrer">Visit website ↗</a>}</section>
    <section className="section"><div className="proof-grid">{folder.images.map((p, i) => <figure key={p.src} className="proof-item" style={{ animationDelay: `${i * 0.07}s` }}><button type="button" className="shot-btn" onClick={() => setView(i)}><img src={p.src} alt={`${folder.name}: ${p.caption}`} loading="lazy" /></button><figcaption>{p.caption}</figcaption></figure>)}</div></section>
    {shot && <div className="lightbox" role="dialog" aria-modal="true" aria-label={shot.caption} onClick={() => setView(null)}>
      <button type="button" className="lb-close" aria-label="Close" autoFocus onClick={() => setView(null)}>✕</button>
      <figure onClick={e => e.stopPropagation()}><img key={shot.src} src={shot.src} alt={shot.caption} /><figcaption>{shot.caption}</figcaption>
        <div className="lb-controls"><button type="button" onClick={() => move(-1)}>← Previous</button><span>{view! + 1} / {total}</span><button type="button" onClick={() => move(1)}>Next →</button></div></figure>
    </div>}
    <ContactCTA /></>;
}
