import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Welcome() {
  const [open, setOpen] = useState(true);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const enter = () => {
    window.scrollTo(0, 0); setLeaving(true);
    setTimeout(() => { setOpen(false); window.dispatchEvent(new Event('portfolio-entered')); }, 1800);
  };
  useEffect(() => { const w = window as unknown as { __enter?: boolean }; if (w.__enter) { w.__enter = false; enter(); } }, []);
  if (!open) return null;
  return <div className={`welcome ${leaving ? 'w-out' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
    <div className="w-fx" aria-hidden="true"><b className="w-aurora" /><b className="w-grid" /><b className="w-orbit" /><b className="w-orbit two" />{Array.from({ length: 40 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${-(i % 9) * .5}s` }} />)}</div>
    <div className="welcome-content">
      <h1 id="welcome-title">Welcome to my <span className="gradient-text">Portfolio.</span></h1>
      <p>Web Developer · Professional Site Checker</p>
      <Button className="primary-cta" onClick={enter} autoFocus>ENTER PORTFOLIO <ArrowRight /></Button>
    </div>
  </div>;
}

const words = ['Frontend Developer', 'HTML · CSS · JavaScript', 'Professional Website Checker'];
export function Typewriter() {
  const [s, set] = useState({ w: 0, n: words[0]!.length, del: false });
  useEffect(() => {
    const full = s.n === words[s.w]!.length;
    const t = setTimeout(() => set(p => !p.del && full ? { ...p, del: true } : p.del && p.n === 0 ? { w: (p.w + 1) % words.length, n: 0, del: false } : { ...p, n: p.n + (p.del ? -1 : 1) }), !s.del && full ? 1500 : s.del ? 35 : 75);
    return () => clearTimeout(t);
  }, [s]);
  return <div className="typed" aria-label={words.join(', ')}><span aria-hidden="true">{words[s.w]!.slice(0, s.n)}</span></div>;
}

const tools = [['VS Code','Code editor'],['Git','Version control'],['GitHub','Code hosting'],['Vercel','Deployment'],['Hostinger','Hosting'],['ChatGPT','AI assistant'],['Claude','AI assistant'],['Google AI Studio','AI tools']];
export function ToolRing() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const r = ref.current?.getBoundingClientRect(); if (r) setP(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))); };
    on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on);
  }, []);
  const a = Math.round(p * (tools.length - 1));
  return <div ref={ref} className="ring-track"><div className="ring-stick">
    <h3 className="ring-title">Tools I work with</h3>
    <div className="ring"><div className="ring-dash" aria-hidden="true" style={{ rotate: `${p * 720}deg` }} />
      <div className="ball-arm" aria-hidden="true" style={{ rotate: `${a * 360 / tools.length}deg` }}><i /></div>
      <div className="ring-center"><strong key={a}>{tools[a]![0]}</strong><small>{tools[a]![1]}</small></div>
      <ul>{tools.map(([n], i) => <li key={n} className={i === a ? 'on' : ''} style={{ left: `${50 + 66 * Math.sin(i * 2 * Math.PI / tools.length)}%`, top: `${50 - 66 * Math.cos(i * 2 * Math.PI / tools.length)}%` }}>{n}</li>)}</ul>
    </div>
  </div></div>;
}

export function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  const play = () => { const v = ref.current; if (!v) return; v.muted = false; v.volume = 1; v.play().then(() => setBlocked(false)).catch(() => setBlocked(true)); };
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const start = () => { t = setTimeout(play, 300); };
    if (document.querySelector('.welcome')) addEventListener('portfolio-entered', start, { once: true }); else start();
    return () => { clearTimeout(t); removeEventListener('portfolio-entered', start); };
  }, []);
  return <div className="intro-video"><video ref={ref} src="/intro.mp4" playsInline controls preload="auto" />{blocked && <Button className="primary-cta" onClick={play}>▶ Play intro with sound</Button>}</div>;
}
