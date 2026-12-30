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
  return <><section className="page-intro section"><Link to="/site-checking" className="text-link">← All folders</Link><h1>{folder.name} <span className="gradient-text">site check.</span></h1><p>{folder.about}</p>
      {folder.link && <a className="site-link" href={folder.link} target="_blank" rel="noreferrer">Visit website ↗</a>}</section>
    <section className="section"><div className="proof-grid">{folder.images.map((p, i) => <figure key={p.src} className="proof-item" style={{ animationDelay: `${i * 0.07}s` }}><a href={p.src} target="_blank" rel="noreferrer"><img src={p.src} alt={`${folder.name}: ${p.caption}`} loading="lazy" /></a><figcaption>{p.caption}</figcaption></figure>)}</div></section>
    <ContactCTA /></>;
}
