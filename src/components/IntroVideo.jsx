import React,{useEffect,useRef,useState,lazy,Suspense} from 'react';
import {Icon} from './UI';
import './IntroVideo.css';
import {scrollToPosition} from '../motion/scrollBridge';
const IntroPlayer=lazy(()=>import('./IntroPlayer'));
function StillIntro(){return <><img className="intro-picture" src="/assets/intro/relief.png" alt="Fictional coastal community in ivory relief."/><div className="intro-still-wash"/><div className="intro-still-copy"><span>SIGNALTRESTLE / PUBLIC HEALTH</span><h3>See the wider<br/>context.</h3><p>From observations to a reviewable investigation.</p></div></>}
export function IntroVideo(){
 const player=useRef(null),section=useRef(null),wantsPlayback=useRef(true);
 const [mobile,setMobile]=useState(()=>matchMedia('(max-width:650px)').matches);
 const [reduce,setReduce]=useState(()=>matchMedia('(prefers-reduced-motion:reduce)').matches||localStorage.getItem('st-reduce-motion')==='true');
 const [requested,setRequested]=useState(false),[playing,setPlaying]=useState(false),[finished,setFinished]=useState(false),[time,setTime]=useState(0),[ready,setReady]=useState(false);
 const still=reduce&&!requested;
 useEffect(()=>{const size=matchMedia('(max-width:650px)'),motion=matchMedia('(prefers-reduced-motion:reduce)');const sync=()=>{setMobile(size.matches);const nextReduce=motion.matches||localStorage.getItem('st-reduce-motion')==='true';setReduce(nextReduce);if(nextReduce)setRequested(false)};size.addEventListener('change',sync);motion.addEventListener('change',sync);window.addEventListener('st-motion-change',sync);return()=>{size.removeEventListener('change',sync);motion.removeEventListener('change',sync);window.removeEventListener('st-motion-change',sync)}},[]);
 useEffect(()=>{
  if(still){setPlaying(false);return}
  const el=player.current;if(!el||!ready)return;
  let inView=false;
  const syncPlayback=()=>{
   if(inView&&!document.hidden&&wantsPlayback.current&&!finished)el.play();
   else el.pause();
  };
  const observer=new IntersectionObserver(([entry])=>{
   inView=entry.isIntersecting&&entry.intersectionRatio>=.2;
   syncPlayback();
  },{threshold:[0,.2]});
  observer.observe(section.current);
  document.addEventListener('visibilitychange',syncPlayback);
  return()=>{observer.disconnect();document.removeEventListener('visibilitychange',syncPlayback)};
 },[still,mobile,ready,finished]);
 // Give the closing frame a beat, then ease into the hero beneath its sticky navigation.
 useEffect(()=>{
  if(!finished||still||reduce||document.hidden)return;
  const hero=document.getElementById('home-story');
  const header=document.querySelector('.site-header');
  if(!hero||section.current.getBoundingClientRect().bottom<=0)return;
  let frame=0,timer=0,cancelled=false;
  const stop=()=>{cancelled=true;clearTimeout(timer);cancelAnimationFrame(frame)};
  const onKey=e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape','Tab'].includes(e.key))stop()};
  const onVisibility=()=>{if(document.hidden)stop()};
  window.addEventListener('wheel',stop,{passive:true});
  window.addEventListener('touchstart',stop,{passive:true});
  window.addEventListener('pointerdown',stop,{passive:true});
  window.addEventListener('keydown',onKey);
  document.addEventListener('visibilitychange',onVisibility);
  timer=window.setTimeout(()=>{
   const from=window.scrollY;
   const destination=hero.getBoundingClientRect().top+from-(header?.getBoundingClientRect().height||0);
   const start=performance.now();
   const tick=now=>{
    if(cancelled)return;
    const progress=Math.min(1,(now-start)/1700);
    const eased=progress*progress*progress*(progress*(progress*6-15)+10);
    scrollToPosition(from+(destination-from)*eased);
    if(progress<1)frame=requestAnimationFrame(tick);
    else document.getElementById('hero-title')?.focus({preventScroll:true});
   };
   frame=requestAnimationFrame(tick);
  },350);
  return()=>{stop();window.removeEventListener('wheel',stop);window.removeEventListener('touchstart',stop);window.removeEventListener('pointerdown',stop);window.removeEventListener('keydown',onKey);document.removeEventListener('visibilitychange',onVisibility)};
 },[finished,still,reduce]);
 const toggle=()=>{
  if(still){wantsPlayback.current=true;setTime(0);setFinished(false);setReady(false);setRequested(true);return}
  const el=player.current;if(!el)return;
  if(el.isPlaying()){wantsPlayback.current=false;el.pause()}
  else{wantsPlayback.current=true;if(finished){el.seekTo(0);setFinished(false)}el.play()}
 };
 const skip=()=>{wantsPlayback.current=false;player.current?.pause();document.getElementById('home-story')?.scrollIntoView({behavior:reduce?'auto':'smooth'});document.getElementById('hero-title')?.focus({preventScroll:true})};
 const light=still||time>13;
 return <section ref={section} className={`cinematic-intro ${light?'intro-light':''}`} aria-labelledby="intro-title">
 <h2 id="intro-title" className="sr-only">The wider view — a SignalTrestle introduction</h2>
 <p id="intro-description" className="sr-only">A fictional coastal community opens into its estuary, then becomes an ivory landscape. Before a signal, there is a place. Places connect. So should the evidence. See the wider context. From observations to a reviewable investigation. Generated imagery animated for this silent twenty-second film.</p>
 {still?<StillIntro/>:<Suspense fallback={<img className="intro-picture" src="/assets/intro/estuary.png" alt="A fictional coastal community at first light."/>}><IntroPlayer ref={player} mobile={mobile} onPlaying={setPlaying} onTime={setTime} onFinished={setFinished} onReady={setReady}/></Suspense>}
 <div className="intro-topline"><span>THE WIDER VIEW</span><span>A SIGNALTRESTLE FILM / 20 SEC</span></div>
 <div className="intro-controls"><button onClick={toggle} aria-label={still?'Play intro film':playing?'Pause intro film':finished?'Replay intro film':'Play intro film'}><Icon name={playing?'Pause':finished?'ArrowClockwise':'Play'} size={17}/><span>{still?'Play film':playing?'Pause':finished?'Replay':'Play'}</span></button><span className="intro-status">{still?'Motion reduced':'A fictional landscape, a real question.'}</span><button className="intro-continue" onClick={skip}>Continue to website <Icon name="ArrowDown" size={17}/></button></div>
 <progress className="intro-progress" max="20" value={still?20:time} aria-label="Intro film progress"/>
 </section>
}