import { useLocation } from '@tanstack/react-router';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const on = () => setShow(scrollY > 500); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on); }, []);
  return show ? <button type="button" className="to-top" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑</button> : null;
}

const answers: [RegExp, string][] = [
  [/where|location|city|lahore|kahan/i, 'Sabeen is based in Kahna Nau, Lahore, Punjab, Pakistan.'],
  [/tim|avail|hour|when|active|kab/i, 'Sabeen is available every day from 5:00 AM to 11:00 PM, Pakistan Time.'],
  [/check|test|review|quality/i, 'Professional site checking is one of Sabeen’s strengths. She reviews code, Lighthouse performance, accessibility, SEO, layout, responsiveness, links and forms, and has worked on websites together with freelancers.'],
  [/skill|html|css|java|tech/i, 'Sabeen works with HTML5, CSS3 and JavaScript (ES6+), builds responsive layouts and does professional site checking.'],
  [/intern|experience|work/i, 'She has completed several frontend internships: Progree, Syntecxhub, HexSoftwares, Zayan Soft Tech and Horizon TeachX, and has worked on projects with freelancers.'],
  [/project|built|website|shop|commerce/i, 'Her work includes Hadi Sweets, Velora and Tempesta. Open the Projects page to see them all.'],
  [/stud|educat|degree|train/i, 'She is doing a BS in International Relations, completed ICS (Physics) in 2025 and trained in web development at Arfa Kareem Technology Incubator.'],
  [/tool|git|vercel|code|ai/i, 'Her tools include VS Code, Git, GitHub, Vercel, Hostinger, ChatGPT, Claude and Google AI Studio.'],
  [/contact|hire|email|whatsapp|price|cost|budget/i, 'Please use the form on the Contact page, or email sabeenkaramat1@gmail.com.'],
  [/who|about|sabeen|hi|hello|salam/i, 'Sabeen Karamat is a frontend developer and professional site checker from Pakistan.'],
];
const reply = (q: string) => answers.find(([r]) => r.test(q))?.[1] ?? 'I only know a little about Sabeen. Ask about her skills, internships, projects, education or contact.';

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState([{ me: false, t: 'Hi! Ask me about Sabeen.' }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [log, open]);
  const ask = (q: string) => { if (!q.trim()) return; setLog(l => [...l, { me: true, t: q }, { me: false, t: reply(q) }]); setText(''); };
  return <div className="chat">
    {open && <div className="chat-box" role="dialog" aria-label="Chat about Sabeen">
      <strong>Sabeen’s assistant</strong>
      <div className="chat-log" aria-live="polite">{log.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{m.t}</p>)}<div ref={end} /></div>
      <div className="chat-chips">{['Skills', 'Site checking', 'Timing', 'Projects', 'Contact'].map(c => <button type="button" key={c} onClick={() => ask(c)}>{c}</button>)}</div>
      <form onSubmit={(e: FormEvent) => { e.preventDefault(); ask(text); }}><input value={text} onChange={e => setText(e.target.value)} placeholder="Ask a question…" aria-label="Your question" /><button aria-label="Send"><Send size={16} /></button></form>
    </div>}
    <button type="button" className="chat-toggle" aria-label={open ? 'Close chat' : 'Open chat'} onClick={() => setOpen(!open)}>{open ? <X /> : <MessageCircle />}</button>
  </div>;
}

export function PageFx() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Project screenshots hosted on Lovable do not load elsewhere, so show a titled cover instead of a broken image.
    const fix = (el: EventTarget | null) => {
      if (!(el instanceof HTMLImageElement) || !el.src.includes('/__l5e/')) return;
      const title = (el.alt || 'Project').split(/[—:|,]/)[0]!.slice(0, 32).replace(/[<>&]/g, '');
      el.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#4c1d95"/><stop offset="1" stop-color="#0e7490"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="400" y="260" fill="#fff" font-family="Arial" font-size="38" text-anchor="middle">${title}</text></svg>`)}`;
    };
    const onError = (e: Event) => fix(e.target);
    addEventListener('error', onError, true);
    document.querySelectorAll('img').forEach(i => { if (i.complete && !i.naturalWidth) fix(i); });
    return () => removeEventListener('error', onError, true);
  }, [pathname]);
  useEffect(() => {
    const on = () => { const max = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty('--scrolled', String(max > 0 ? scrollY / max : 0)); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [pathname]);
  return <><div className="scroll-bar" aria-hidden="true" /><div key={pathname} className="page-sweep" aria-hidden="true" /></>;
}
