'use client';

import dynamic from 'next/dynamic';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { chapters } from '@/lib/chapters';
import { Arrow, Close, GlobeIcon } from './Icons';
import { destinations, type DestinationId } from '@/lib/destinations';
import { universities } from '@/lib/universities';
import Soundscape from './Soundscape';
import JourneyDetails from './JourneyDetails';
import { studentStories } from '@/content/students';
import Image from 'next/image';
import { prepareJourney } from './scene-loading';
import type {RenderQuality} from '@/lib/render-policy';
import {chapterForProgress} from '@/lib/camera-path';

const World = dynamic(() => import('./World'), { ssr: false, loading: () => <div className="world-loading">Preparing your journey<span className="loading-line" /></div> });

class WorldBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Journey() {
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const [menu, setMenu] = useState(false);
  const [looping,setLooping]=useState(false);
  const [reset,setReset]=useState(0);
  const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
  const [panel, setPanel] = useState<string | null>(null);
  const [country, setCountry] = useState<DestinationId>('uk');
  const [turn, setTurn] = useState(0);
  const [university, setUniversity] = useState('bristol');
  const [story,setStory]=useState('');
  const selectStory=useCallback((id:string)=>{setStory(id);setPanel('stories');},[]);
  const selectUniversity = useCallback((id:string)=>{setUniversity(id);setPanel('university');},[]);
  const selectCountry = useCallback((id:DestinationId)=>{setCountry(id);setUniversity(universities.find(u=>u.country===id)?.id??'bristol');},[]);
  const closePanel = useCallback(() => setPanel(null), []);
  const [quality,setQuality]=useState<RenderQuality>('auto');
  const [simple, setSimple] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const cameraReports=useRef(false);
  const [load, setLoad] = useState(0);
  const [travelling,setTravelling]=useState(false);
  const [preloadThrough,setPreloadThrough]=useState(1);
  const [travelError,setTravelError]=useState('');
  const navigationRequest=useRef(0);
  const [supported, setSupported] = useState<boolean | null>(null);
  const worldFailure=useCallback(()=>{cameraReports.current=false;setSupported(false);},[]);
  const worldReady=useCallback(()=>{cameraReports.current=true;setReady(true);},[]);
  const restoredLocation=useRef(false);
  const lenis = useRef<Lenis | null>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const pendingFocus=useRef<number|null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const chapter = chapters[active];
  const destination = destinations.find(d=>d.id===country)!;
  useEffect(()=>{if(panel)lenis.current?.stop();return()=>{lenis.current?.start();};},[panel]);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update(); preference.addEventListener('change', update);
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    setSupported(!!gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.current = max > 0 ? Math.max(0,Math.min(1,scrollY / max)) : 0;
      if(!cameraReports.current||reduced||simple)setActive(chapterForProgress(progress.current));
    };
    const resize=()=>{const top=progress.current*(document.documentElement.scrollHeight-innerHeight);lenis.current?.resize();if(lenis.current)lenis.current.scrollTo(top,{immediate:true});else window.scrollTo({top,behavior:'instant'});scroll();};
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('resize', resize); scroll();
    if (!reduced && !simple) {
      const smooth = new Lenis({ autoRaf: true, duration: .85, smoothWheel: true, syncTouch: false });
      lenis.current = smooth;
    }
    return () => { removeEventListener('scroll', scroll); removeEventListener('resize', resize); lenis.current?.destroy(); lenis.current = null; };
  }, [reduced, simple]);

  const go = async (index: number) => {
    setMenu(false);
    const request=++navigationRequest.current;
    setTravelError('');
    if(!simple&&!reduced&&supported!==false){
      setTravelling(true);
      try{await prepareJourney(active,index);setPreloadThrough(old=>Math.max(old,Math.min(6,index+1)));await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));}catch{if(request===navigationRequest.current){setTravelling(false);setTravelError('This space could not load. Try again or use simple view.');}return;}
      if(request!==navigationRequest.current)return;
      setTravelling(false);
    }
    pendingFocus.current=index;
    lenis.current?.start();
    const top = (document.documentElement.scrollHeight - innerHeight) * index / Math.max(1, chapters.length - 1);
    if (lenis.current) lenis.current.scrollTo(top, { duration: 1.35 });
    else window.scrollTo({ top, behavior: reduced ? 'instant' : 'smooth' });
    history.replaceState(null, '', `#${chapters[index].id}`);
  };
  useEffect(()=>{if(pendingFocus.current===active){pendingFocus.current=null;requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}));}},[active]);
  const restart=()=>{
    if(looping)return;
    ++navigationRequest.current;setTravelling(false);
    if(reduced||simple){go(0);return;}
    setLooping(true);
    timers.current.push(setTimeout(()=>{lenis.current?.scrollTo(0,{immediate:true});window.scrollTo({top:0,behavior:'instant'});progress.current=0;pendingFocus.current=0;setActive(0);setReset(n=>n+1);history.replaceState(null,'','#headquarters');},600));
    timers.current.push(setTimeout(()=>setLooping(false),1400));
  };
  useEffect(()=>()=>{timers.current.forEach(clearTimeout);++navigationRequest.current;},[]);

  useEffect(() => {
    if(supported===null||restoredLocation.current)return;
    restoredLocation.current=true;
    const index = chapters.findIndex(c => c.id === location.hash.slice(1));
    if (index > 0) requestAnimationFrame(() => go(index));
    // Initial fragment is restored once, without fighting the scroll controller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supported,reduced,simple]);

  useEffect(() => {
    if (!menu) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis.current?.stop();
    menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenu(false); return; }
      if (e.key !== 'Tab') return;
      const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    addEventListener('keydown', trap);
    return () => { document.body.style.overflow = old; lenis.current?.start(); removeEventListener('keydown', trap); menuButton.current?.focus(); };
  }, [menu]);

  const fallback = simple || reduced || supported === false;
  return <>
    <a className="skip-link" href="#journey-content">Skip to journey content</a>
    <div className={`world-shell ${fallback ? 'is-simple' : ''}`} aria-hidden="true">
      {!fallback && supported && <WorldBoundary onFailure={worldFailure}><World preloadThrough={preloadThrough} onChapter={setActive} quality={quality} paused={menu||!!panel} progress={progress} active={active} onReady={worldReady} onProgress={setLoad} onSelect={setPanel} selected={country} onCountry={selectCountry} turn={turn} university={university} onUniversity={selectUniversity} onStory={selectStory} reset={reset} onReturn={restart} onFailure={worldFailure}/></WorldBoundary>}
      <div className="world-shade" />
      {fallback && <div className="quiet-architecture"><i/><i/><i/><i/><i/></div>}
    </div>
    <header className="site-header" inert={menu || !!panel}>
      <a className="brand" href="#headquarters" onClick={e => { e.preventDefault(); go(0); }} aria-label="AECS, back to the beginning"><Image className="brand-logo" src="/brand/aecs-logo.png" alt="Abroad Education Consultancy Services" width={49} height={54} priority/><span className="brand-name">AECS<span className="brand-dot">.</span></span><span className="brand-description">Abroad Education<br/>Consultancy Services</span></a>
      <div className="header-actions"><span className="journey-label"><span className="status-dot"/> A world of possibility</span><button className="header-consult" onClick={()=>setPanel('consultation')}>Let’s talk<Arrow diagonal/></button><button ref={menuButton} className="menu-trigger" aria-expanded={menu} aria-controls="journey-menu" onClick={() => setMenu(!menu)}><span>Explore</span><span className="menu-lines"><i/><i/></span></button></div>
    </header>

    <main id="journey-content" className="journey-scroll" inert={menu || !!panel} style={{ height: `${Math.max(1, chapters.length - 1) * 125 + 100}svh` }}>
      <div className="journey-stage">
        <div className="chapter-coordinate"><span>{String(active + 1).padStart(2, '0')}</span><span className="coordinate-line"/><span>{chapter.place}</span></div>
        <section className="chapter-copy" key={chapter.id} aria-labelledby="chapter-title">
          <h1 id="chapter-title" tabIndex={-1} ref={heading}>{chapter.title[0].split(" ").map((word,i)=><span className="title-word" key={i} style={{animationDelay:`${i*45}ms`}}>{word}{" "}</span>)}<br/><span className="title-second">{chapter.title[1]}</span></h1>
          <p className="chapter-description">{chapter.description}</p>
          {chapter.id === 'reception' && <div className="chapter-links">{[['about','About AECS'],['team','Our team'],['achievements','Achievements']].map(([id,label])=><button key={id} onClick={()=>setPanel(id)}>{label}<Arrow diagonal/></button>)}</div>}
          {chapter.id === 'destinations' && <><div className="country-picker" role="group" aria-label="Select a study destination">{destinations.map(d=><button key={d.id} aria-pressed={country===d.id} onClick={()=>selectCountry(d.id)}>{d.short}</button>)}</div><div className="globe-controls"><button onClick={()=>setTurn(v=>v+1)}>Rotate globe <span aria-hidden="true">↻</span></button><span>or drag to explore</span></div></>}
          {chapter.id === 'universities' && <><label className="university-select">Explore an institution<select value={university} onChange={e=>setUniversity(e.target.value)}>{universities.map(u=><option key={u.id} value={u.id}>{u.name}</option>)}</select></label><p className="research-note">Independent research. No partnership implied.</p></>}
          {chapter.id === 'consultation' && <div className="chapter-links"><button onClick={()=>setPanel('services')}>What to discuss<Arrow diagonal/></button><button onClick={()=>setPanel('team')}>Meet your counsellor<Arrow diagonal/></button></div>}
          {chapter.id === 'stories' && studentStories.length>0 && <div className="chapter-links">{studentStories.filter(s=>s.approved).map(s=><button key={s.id} onClick={()=>selectStory(s.id)}>{s.name}<Arrow diagonal/></button>)}</div>}
          <button className="primary-action" onClick={() => chapter.id==='destinations'?setPanel('destination'):chapter.id==='universities'?setPanel('university'):chapter.id==='consultation'?setPanel('consultation'):chapter.id==='stories'?setPanel('stories'):chapter.id==='contact'?setPanel('contact'):go(Math.min(active + 1, chapters.length - 1))}><span>{active === 0 ? 'Begin the journey' : chapter.id==='destinations'?`Explore ${destination.short}`:chapter.id==='universities'?'Explore study options':chapter.id==='consultation'?'Prepare a consultation':chapter.id==='stories'?(studentStories.length?'Read their stories':'About this gallery'):chapter.id==='contact'?'Start a conversation':'Continue exploring'}</span><Arrow /></button>
          {chapter.id==='contact'&&<button className="return-action" onClick={restart}>Return to the beginning<Arrow/></button>}
        </section>
        <div className="building-caption"><span className="caption-cross"/><div>{chapter.place}<small>A new perspective awaits</small></div></div>
        {!fallback && !ready && <div className="loading-status" role="status"><span>Entering your world</span><progress max="100" value={load} aria-label="Loading architectural world"/><button className="text-button" onClick={() => setSimple(true)}>Continue in simple mode</button></div>}
      </div>
    </main>

    <Soundscape active={active} country={country} reduced={reduced}/><footer className="journey-footer" inert={menu || !!panel}>
      <button className="scroll-hint" onClick={() => active===chapters.length-1?restart():go(active+1)}><span className="mouse-icon"><i/></span><span>{active===chapters.length-1?'Return to the beginning':'Scroll to discover'}</span></button>
      <nav className="chapter-track" aria-label="Journey chapters">{chapters.map((c,i) => <button key={c.id} className={i === active ? 'active' : ''} aria-label={`${i+1}. ${c.name}`} aria-current={i===active?'step':undefined} onClick={() => go(i)}><span className="track-dot"/><span className="track-label">{c.name}</span></button>)}</nav>
      <label className="quality-control">Rendering<select aria-label="Rendering quality" value={quality} disabled={fallback} onChange={e=>setQuality(e.target.value as RenderQuality)}><option value="auto">Adaptive</option><option value="high">Detailed</option><option value="low">Light</option></select></label><button className="mode-toggle" onClick={() => setSimple(!simple)} disabled={reduced||supported===false} aria-pressed={fallback}><GlobeIcon/><span>{fallback ? (reduced ? 'Reduced motion' : 'Simple view') : 'Immersive view'}</span></button>
    </footer>

    {menu && <div id="journey-menu" ref={menuRef} className="journey-menu" role="dialog" aria-modal="true" aria-labelledby="menu-title"><div className="menu-top"><span id="menu-title">Choose your next chapter.</span><button className="icon-button" onClick={() => setMenu(false)} aria-label="Close journey menu"><Close/></button></div><nav>{chapters.map((c,i) => <button key={c.id} onClick={() => go(i)}><span className="menu-number">{String(i+1).padStart(2,'0')}</span><span>{c.name}</span><Arrow diagonal/></button>)}</nav><p>One world. A thousand possibilities.</p></div>}
    {panel && <JourneyDetails panel={panel} country={country} university={university} story={story} onClose={closePanel} onPanel={setPanel} onGo={go}/>}
    {looping&&<div className="portal-return" aria-hidden="true"/>}
    {(travelling||travelError)&&<div className="travel-status" role={travelError?'alert':'status'}>{travelError||'Preparing your next space…'}</div>}
    <noscript><div className="noscript-notice">AECS — Abroad Education Consultancy Services. Enable JavaScript to explore the interactive architectural journey.</div></noscript>
  </>;
}
