'use client';
import {useEffect,useRef,useState} from 'react';

class JourneyAudio {
 context=new AudioContext();master=this.context.createGain();bed=this.context.createGain();filter=this.context.createBiquadFilter();tones:OscillatorNode[]=[];
 constructor(){
  this.master.gain.value=0;this.master.connect(this.context.destination);this.bed.gain.value=.08;this.filter.type='lowpass';this.filter.frequency.value=450;this.bed.connect(this.filter);this.filter.connect(this.master);
  for(const frequency of [110,164.81,220.14]){const tone=this.context.createOscillator();tone.type='sine';tone.frequency.value=frequency;tone.connect(this.bed);tone.start();this.tones.push(tone);}
 }
 volume(value:number){const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t);this.master.gain.setTargetAtTime(value,t,.18);}
 chapter(index:number){const t=this.context.currentTime;this.filter.frequency.setTargetAtTime([500,650,1100,850,350,600,900][index],t,.7);this.tones.forEach((tone,i)=>tone.frequency.setTargetAtTime([110,164.81,220.14][i]*[1,1,1.5,1.125,.75,1,1.25][index],t,.85));}
 accent(strength=.2){if(this.context.state!=='running')return;const t=this.context.currentTime,o=this.context.createOscillator(),g=this.context.createGain(),pan=this.context.createStereoPanner();o.type='sine';o.frequency.setValueAtTime(440,t);o.frequency.exponentialRampToValueAtTime(220,t+.3);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(strength,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.45);pan.pan.value=.15;o.connect(g);g.connect(pan);pan.connect(this.master);o.start(t);o.stop(t+.5);o.onended=()=>{o.disconnect();g.disconnect();pan.disconnect();};}
 motion(speed:number){this.bed.gain.setTargetAtTime(.06+Math.min(speed,1)*.07,this.context.currentTime,.18);}
 close(){this.tones.forEach(t=>t.stop());void this.context.close();}
}
export default function Soundscape({active,country,reduced}:{active:number;country:string;reduced:boolean}){
 const engine=useRef<JourneyAudio|null>(null);const [remembered,setRemembered]=useState(false);const [enabled,setEnabled]=useState(false),[volume,setVolume]=useState(.3),[error,setError]=useState('');const enabledRef=useRef(false);
 useEffect(()=>{try{setRemembered(sessionStorage.getItem('aecs-sound')==='on');const stored=sessionStorage.getItem('aecs-volume');const saved=Number(stored);if(stored!==null&&saved>=0&&saved<=1)setVolume(saved);}catch{}return()=>engine.current?.close();},[]);
 useEffect(()=>{engine.current?.chapter(active);if(enabledRef.current&&!reduced)engine.current?.accent(.08);},[active,reduced]);
 useEffect(()=>{if(enabledRef.current)engine.current?.accent(.035);},[country]);
 useEffect(()=>{const motion=(event:Event)=>{if(enabledRef.current&&!reduced)engine.current?.motion((event as CustomEvent<number>).detail);};const quiet=()=>{const e=engine.current;if(!e)return;if(document.hidden){e.volume(0);void e.context.suspend();}else if(enabledRef.current){void e.context.resume();e.volume(volume);}};const click=(event:PointerEvent)=>{if(enabledRef.current&&(event.target as Element)?.closest?.('button,canvas'))engine.current?.accent(.025);};document.addEventListener('pointerdown',click);window.addEventListener('aecs-motion',motion);document.addEventListener('visibilitychange',quiet);return()=>{document.removeEventListener('pointerdown',click);window.removeEventListener('aecs-motion',motion);document.removeEventListener('visibilitychange',quiet);};},[volume,reduced]);
 const toggle=async()=>{try{if(!engine.current)engine.current=new JourneyAudio();const next=!enabled;if(next){await engine.current.context.resume();engine.current.chapter(active);}engine.current.volume(next?volume:0);enabledRef.current=next;setEnabled(next);setRemembered(false);try{sessionStorage.setItem('aecs-sound',next?'on':'off');}catch{}}catch{setError('Audio unavailable on this browser. The journey remains fully usable.');}};
 return <div className="sound-controls"><button type="button" aria-pressed={enabled} onClick={toggle}>{enabled?'Sound on':remembered?'Resume sound':'Sound off'}</button>{enabled&&<label>Volume<input aria-label="Sound volume" type="range" min="0" max="1" step=".01" value={volume} onChange={e=>{const value=Number(e.target.value);setVolume(value);engine.current?.volume(value);try{sessionStorage.setItem('aecs-volume',String(value));}catch{}}}/></label>}{error&&<span role="status">{error}</span>}</div>;
}
