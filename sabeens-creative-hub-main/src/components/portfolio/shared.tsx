import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, Menu, X, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { education, internships, testimonials, type Project } from '@/lib/portfolio';
export function Reveal({children, className = ''}: {children: ReactNode; className?: string}) { const ref=useRef<HTMLDivElement>(null); useEffect(() => { const el=ref.current; if(!el)return; const observer=new IntersectionObserver(([entry]) => { if(entry?.isIntersecting) { el.classList.add('revealed'); observer.disconnect(); } },{threshold:.08}); observer.observe(el); return () => observer.disconnect(); },[]); return <div ref={ref} className={`reveal ${className}`}>{children}</div>; }
export function Header() { const [open,setOpen]=useState(false); const location=useLocation(); const [stuck,setStuck]=useState(false); useEffect(()=>{const on=()=>setStuck(v=>v?scrollY>20:scrollY>90);on();addEventListener('scroll',on,{passive:true});return()=>removeEventListener('scroll',on);},[]); useEffect(() => setOpen(false),[location.pathname]); useEffect(()=>{try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset['theme']=t;}catch{}},[]); return <header className={stuck?"site-header is-stuck":"site-header"}><Link to="/" className="wordmark" aria-label="Sabeen Karamat home"><img className="sk" src="/favicon.svg?v=2" alt="" width={40} height={40}/></Link><nav className={open?'nav-links is-open':'nav-links'} aria-label="Main navigation">{([['/','Home'],['/projects','Projects'],['/about','About'],['/site-checking','Site Checking'],['/resume','Resume']] as const).map(([path,label]) => <Link key={path} to={path} activeOptions={{exact:true}} activeProps={{className:'active'}}>{label}</Link>)}<Button asChild className="nav-contact"><Link to="/contact">Let’s Talk <ArrowUpRight /></Link></Button></nav><Button variant="outline" size="icon" className="theme-btn" aria-label="Change light or dark theme" onClick={()=>{const el=document.documentElement;const t=el.dataset['theme']==='light'?'dark':'light';el.dataset['theme']=t;try{localStorage.setItem('theme',t);}catch{}}}><span className="theme-icon" aria-hidden="true"><i>🌙</i><i>☀️</i></span></Button><Button variant="ghost" size="icon" className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open?<X/>:<Menu/>}</Button></header>; }
export function Footer() { return <footer className="site-footer"><Reveal><div className="footer-top"><Link to="/" className="wordmark"><img className="sk" src="/favicon.svg?v=2" alt="" width={40} height={40}/></Link><p>Thoughtfully designed. Built with curiosity.</p><a href="https://github.com/sabeenkaramat1-a11y" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/in/sabeen-karamat-86b329372/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Sabeen Karamat</span><span>Web Developer · Professional Site Checker</span><span>📍 Kahna Nau, Lahore, Punjab, Pakistan</span><a href="#top">Back to top ↑</a></div></Reveal></footer>; }
export function SectionLabel({children,number}: {children: ReactNode; number?: string}) { return <div className="eyebrow">{number && <span className="section-number">{number} /</span>}{children}</div>; }
export function ContactCTA() { return <section className="contact-cta section"><Reveal><SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel><div className="cta-row"><h2>Let’s make it<br/><span className="gradient-text">something great.</span></h2><Button asChild className="round-cta" aria-label="Let's work together"><Link to="/contact"><ArrowUpRight/></Link></Button></div><p>Good things start with a conversation.</p></Reveal></section>; }
export function Education() { return <div className="education-timeline">{education.map(item => <Reveal key={item.year} className="education-entry"><span className="timeline-dot"/><span className="education-year">{item.year}</span><div><h3>{item.title}</h3><p>{item.place}</p></div></Reveal>)}</div>; }
export function ProjectPreview({project}: {project: Project}) { return <div className="project-preview preview-shot"><div className="mock-browser"><div className="browser-top"><i/><i/><i/><span>{project.url.replace('https://','').replace(/\/$/,'')}</span><ExternalLink size={9}/></div><img className="shot-img" src={project.image} width={1440} height={900} alt={`Screenshot of the ${project.title} website`} loading="lazy"/></div></div>; }
export function ProjectCard({project,index}: {project: Project; index:number}) { return <Reveal className="project-card"><Link to="/projects/$slug" params={{slug:project.slug}} className="project-image-link"><ProjectPreview project={project}/><span className="project-open"><ArrowUpRight/></span></Link><div className="project-meta"><span>0{index+1} — {project.category}</span><span>{project.badge}</span></div><div className="project-title-row"><Link to="/projects/$slug" params={{slug:project.slug}}><h3>{project.title}</h3></Link><a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live site`}><ArrowUpRight size={20}/></a></div><p>{project.subtitle}</p><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div></Reveal>; }

function CompanyLogo({ name, url }: { name: string; url?: string | undefined }) {
  // Initials stay until the company's own site icon has really loaded. LinkedIn links would only give LinkedIn's icon.
  const [loaded, setLoaded] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  const host = url && !url.includes('linkedin.com') ? new URL(url).hostname : '';
  useEffect(() => { if (img.current?.complete && img.current.naturalWidth) setLoaded(true); }, []);
  return <span className="co-logo" aria-hidden="true">{loaded ? null : name.slice(0, 2).toUpperCase()}{host && <img ref={img} src={`https://www.google.com/s2/favicons?domain=${host}&sz=128`} alt="" style={loaded ? undefined : { display: 'none' }} onLoad={() => setLoaded(true)} />}</span>;
}
export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const on = () => {
      const rows = [...(ref.current?.children ?? [])];
      const gaps = rows.map(r => { const b = r.getBoundingClientRect(); return Math.abs(b.top + b.height / 2 - innerHeight * 0.52); });
      setActive(Math.max(0, gaps.indexOf(Math.min(...gaps))));
    };
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  return <ol ref={ref} className="co-list">{internships.map((c, i) => <li key={c.name} className={i === active ? 'on' : ''}>
    <h3 aria-label={c.name}>{[...c.name].map((ch, n) => <span key={n} aria-hidden="true" style={{ transitionDelay: `${n * 28}ms` }}>{ch === ' ' ? '\u00a0' : ch}</span>)}</h3>
    <CompanyLogo name={c.name} url={c.url} />
    <p>Frontend Development Intern. {c.note} {c.url && <a href={c.url} target="_blank" rel="noreferrer">Visit company <ArrowUpRight size={13} /></a>}</p>
  </li>)}</ol>;
}
export function ExperienceSection({className=''}: {className?: string}) { return <section className={`section section-line experience ${className}`}><div className="co-head"><h2>Internship experience.</h2><Link to="/site-checking" className="check-cta">See my site checking work <ArrowUpRight/></Link></div><Experience/></section>; }

export function Availability() {
  const [now, setNow] = useState<boolean | null>(null);
  useEffect(() => { const h = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Karachi' }).format(new Date())); setNow(h >= 5 && h < 23); }, []);
  return <div className="hours glass"><i className={now ? 'on' : ''} /><div><strong>5:00 AM – 11:00 PM</strong><small>Every day · Pakistan Time{now === null ? '' : now ? ' · Available now' : ' · Back at 5:00 AM'}</small></div></div>;
}
const clientCards = () => testimonials.map(t => [t.name, t.text]);
export function WhyMe() {
  return <section className="section section-line testimonials"><h2>Who I have <span className="gradient-text">worked with.</span></h2><p>Careful work, honest communication and websites that feel right.</p>
    <Deck cards={clientCards()} /><div><Availability /></div></section>;
}
export function ClientLove() {
  return <section className="section section-line testimonials"><h2>Clients and projects, <span className="gradient-text">real work.</span></h2><p>I listen carefully, check every detail and stay with a task until it feels right.</p>
    <Deck cards={clientCards()} />
    <div style={{ marginTop: 24 }}>
    <Button asChild className="primary-cta"><Link to="/contact">Start your project <ArrowUpRight /></Link></Button></div></section>;
}

function Deck({ cards }: { cards: string[][] }) {
  const [active, setActive] = useState(0);
  useEffect(() => { const t = setTimeout(() => setActive((active + 1) % cards.length), 3800); return () => clearTimeout(t); }, [active, cards.length]);
  return <><div className="t-deck">{cards.map(([t, d], i) => { const pos = (i - active + cards.length) % cards.length; return <article key={t} className="t-card" aria-hidden={pos !== 0} style={{ zIndex: cards.length - pos, transform: `translate(${pos * 18}px, ${pos * 14}px) rotate(${pos * 4}deg)`, opacity: pos > 2 ? 0 : 1 }}><h3>{t}</h3><p>{d}</p></article>; })}</div>
    <Button variant="outline" onClick={() => setActive((active + 1) % cards.length)}>Next</Button></>;
}
