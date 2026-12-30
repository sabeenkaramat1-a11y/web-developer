import { useEffect, useState } from 'react';
import portrait from '@/assets/portrait.asset.json';

export function PortraitReveal({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 2200); return () => clearTimeout(t); }, []);
  if (done) return null;
  return <div className="p-reveal" aria-hidden="true">
    <div className="p-reveal-photo"><img src={portrait.url} alt="" /></div>
    <p>{title}</p>
  </div>;
}
