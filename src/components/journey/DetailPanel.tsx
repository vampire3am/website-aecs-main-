'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { Close } from './Icons';

export default function DetailPanel({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const focusable = Array.from(ref.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input, select, textarea, [tabindex="0"]') ?? []).filter(el => el.offsetParent !== null);
      const first = focusable[0], last = focusable.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    addEventListener('keydown', key);
    return () => { document.body.style.overflow = old; removeEventListener('keydown', key); previous?.focus(); };
  }, [onClose]);
  useEffect(()=>{ref.current?.querySelector<HTMLButtonElement>('button')?.focus();},[title]);
  return <div className="panel-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div ref={ref} className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" data-lenis-prevent><div className="panel-heading"><h2 id="panel-title">{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close details"><Close/></button></div><div className="panel-body">{children}</div></div></div>;
}

export function ReceptionContent({ section }: { section: string }) {
  if (section === 'team') return <><p className="panel-lead">A good next step starts with the right conversation.</p><p>Counsellor profiles are not available yet. In the consultation room, you can prepare your goals and the questions you want to discuss.</p><p className="content-note">Names and qualifications will be published after AECS verifies them.</p></>;
  if (section === 'achievements') return <><p className="panel-lead">Real achievements deserve real stories.</p><p>Verified AECS awards, accreditations and student outcomes have not been added yet. This gallery will only feature approved records.</p></>;
  return <><p className="panel-lead">Abroad Education Consultancy Services.</p><p>This is a space to explore international education, bring your questions together, and prepare for a conversation about your future.</p><ol className="editorial-list"><li><span>Explore</span>Discover study destinations and their official resources.</li><li><span>Consider</span>Compare courses, entry requirements and the practical details.</li><li><span>Prepare</span>Create a personal brief for your counselling conversation.</li></ol></>;
}
