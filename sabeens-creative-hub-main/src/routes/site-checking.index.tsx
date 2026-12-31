import { useEffect } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ContactCTA, Reveal } from '@/components/portfolio/shared';
import { pageHead, siteFolders, slugify } from '@/lib/portfolio';

export const Route = createFileRoute('/site-checking/')({ head: () => pageHead('Professional Site Checking', 'Website checking work by Sabeen Karamat, done in collaboration with freelancers.'), component: SiteChecking });

function SiteChecking() {
  useEffect(() => {
    const on = () => {
      const list = document.querySelector<HTMLElement>('.scan-list'); if (!list) return;
      const line = innerHeight * 0.62; const box = list.getBoundingClientRect();
      list.style.setProperty('--fill', `${Math.min(100, Math.max(0, (line - box.top) / box.height * 100))}%`);
      list.querySelectorAll<HTMLElement>('.scan-card').forEach(c => c.toggleAttribute('data-lit', c.getBoundingClientRect().top + c.offsetHeight / 2 < line));
    };
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  return <><section className="page-intro section"><h1>Professional<br/><span className="gradient-text">site checking.</span></h1><p>I have checked and worked on websites in collaboration with freelancers.</p></section>
    <section className="section scan-list">{[['Layout & design','Alignment, spacing and consistency across pages.'],['Responsiveness','Comfort on mobile, tablet and desktop screens.'],['Code checking','Reviewing HTML, CSS and JavaScript for errors and clean structure.'],['Lighthouse performance','Loading speed and performance reports with Lighthouse.'],['Accessibility','Contrast, alt text, labels and keyboard use.'],['SEO basics','Page titles, descriptions and heading order.'],['Cross-browser','Behaviour in the major browsers.'],['Links & buttons','Every path leads where it should.'],['Forms & content','Clear text and forms that are easy to use.']].map(([t,d],i)=><Reveal key={t} className="scan-card"><span className="scan-num">{String(i+1).padStart(2,'0')}</span><div><h3>{t}</h3><p>{d}</p></div><b aria-hidden="true">✓</b></Reveal>)}</section>
    <section className="section">
      <div className="proof-head"><span>PROOF OF WORK</span><h2>Websites I have <span className="gradient-text">checked.</span></h2><p>Each folder holds screenshots from my site checking work, sorted by website type. Open a folder to see its screenshots and visit the site.</p></div>
      <div className="folders">{siteFolders.map(f => <Link key={f.name} to="/site-checking/$slug" params={{ slug: slugify(f.name) }} className="folder"><span className="fh" aria-hidden="true"><span className="fh-back" />{f.images.slice(0, 3).map(p => <img key={p.src} src={p.src} alt="" loading="lazy" />)}<span className="fh-front" /></span><span className="folder-name">{f.name}</span><small>{f.about}</small><em>{f.images.length} proof images</em><span className="folder-cta">Open folder →</span></Link>)}</div>
    </section>
    <ContactCTA /></>;
}
