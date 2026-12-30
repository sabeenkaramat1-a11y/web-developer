import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { ContactCTA, Reveal } from '@/components/portfolio/shared';
import { pageHead, siteFolders } from '@/lib/portfolio';

export const Route = createFileRoute('/site-checking')({ head: () => pageHead('Professional Site Checking', 'Website checking work by Sabeen Karamat, done in collaboration with freelancers.'), component: SiteChecking });

function SiteChecking() {
  const [open, setOpen] = useState(-1);
  const folder = siteFolders[open];
  return <><section className="page-intro section"><h1>Professional<br/><span className="gradient-text">site checking.</span></h1><p>I have checked and worked on websites in collaboration with freelancers.</p></section>
    <section className="section scan-list">{[['Layout & design','Alignment, spacing and consistency across pages.'],['Responsiveness','Comfort on mobile, tablet and desktop screens.'],['Code checking','Reviewing HTML, CSS and JavaScript for errors and clean structure.'],['Lighthouse performance','Loading speed and performance reports with Lighthouse.'],['Accessibility','Contrast, alt text, labels and keyboard use.'],['SEO basics','Page titles, descriptions and heading order.'],['Cross-browser','Behaviour in the major browsers.'],['Links & buttons','Every path leads where it should.'],['Forms & content','Clear text and forms that are easy to use.']].map(([t,d],i)=><Reveal key={t} className="scan-card"><span className="scan-num">{String(i+1).padStart(2,'0')}</span><div><h3>{t}</h3><p>{d}</p></div><b aria-hidden="true">✓</b></Reveal>)}</section>
    <section className="section">
      <div className="proof-head"><span>PROOF OF WORK</span><h2>Websites I have <span className="gradient-text">checked.</span></h2><p>Each folder holds screenshots from my site checking work, sorted by website type. Open a folder to view its proof.</p></div>
      <div className="folders">{siteFolders.map((f, i) => <button key={f.name} type="button" className={`folder ${open === i ? 'is-open' : ''}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span className="folder-icon" aria-hidden="true"><i /></span><span className="folder-name">{f.name}</span><small>{f.about}</small><em>{f.images.length ? `${f.images.length} proof images` : 'Proof images coming soon'}</em><span className="folder-cta">{open === i ? 'Close folder' : 'View proof →'}</span></button>)}</div>
      {folder && <div key={open} className="proof-panel">
        {folder.link && <a className="site-link" href={folder.link} target="_blank" rel="noreferrer">Visit {folder.name}: {folder.link} ↗</a>}
        <div className="proof-grid">{folder.images.length
          ? folder.images.map((p, i) => <figure key={p.src} className="proof-item" style={{ animationDelay: `${i * 0.07}s` }}><a href={p.src} target="_blank" rel="noreferrer"><img src={p.src} alt={`${folder.name}: ${p.caption}`} loading="lazy" /></a><figcaption>{p.caption}</figcaption></figure>)
          : [1, 2, 3, 4].map(n => <div key={n} className="proof-item proof-empty glass">{folder.name} {n}<small>Picture coming soon</small></div>)}</div></div>}
    </section>
    <ContactCTA /></>;
}
