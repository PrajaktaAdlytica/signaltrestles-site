import {useLayoutEffect} from 'react';
import {useLocation} from 'react-router-dom';
import Lenis from 'lenis';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {SplitText} from 'gsap/SplitText';
import {setScroller} from '../motion/scrollBridge';
import 'lenis/dist/lenis.css';
import './ScrollExperience.css';

gsap.registerPlugin(ScrollTrigger,SplitText);
const panels='.reference-atlas,.page-hero-visual,.atlas-field-art,.resource-art,.solution-art,.module-art,.hero-still,.auth-art,.inquiry-art,.archive-panel,.visual-panel,.chart-card,.signal-explorer,.usecase-panel,.brand-film,.form-panel,.auth-form,.queue-table-wrap,.demo-tab-content,.demo-report-grid';
const controls='.form-panel,.auth-form,.queue-table-wrap,.demo-tab-content,.demo-report-grid';
const groups='.principles-band>.container,.step-list,.check-list,.module-rail,.source-links,.accordion,.resource-cards,.solution-cards,.gate-grid,.feature-rows,.editorial-list,.pilot-outline,.platform-modules,.brand-logo-grid,.swatches,.surface-grid,.asset-grid,.type-specimens,.spacing-list,.icon-grid,.component-lab,.footer-top';

export function ScrollExperience(){
 const {pathname}=useLocation();
 useLayoutEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let teardown=()=>{};
  const setup=()=>{
   teardown();
   if(media.matches||localStorage.getItem('st-reduce-motion')==='true')return;
   const lenis=new Lenis({autoRaf:false,lerp:.085,smoothWheel:true,syncTouch:false,anchors:{offset:-88},prevent:node=>node.closest?.('.mega-menu,[data-lenis-prevent]')});
   setScroller(lenis);lenis.on('scroll',ScrollTrigger.update);
   const tick=time=>lenis.raf(time*1000);
   gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
   const contexts=[],splits=[],owners=[],reveals=[],registered=new WeakSet();
   let disposed=false,scanFrame=0;
   const main=document.getElementById('main');
   const refresh=()=>{if(!disposed){lenis.resize();ScrollTrigger.refresh()}};
   const scan=()=>{
    if(disposed||!main)return;
    const roots=[...main.children,document.querySelector('.footer')].filter(Boolean);
    roots.forEach((section,index)=>{
     if(registered.has(section)||section.matches('.loading-state'))return;
     registered.add(section);
     // The investigation has its own scroll-driven five-step sequence.
     if(section.matches('.story-section')){section.dataset.scrollChoreography='investigation';owners.push(section);return}
     section.dataset.scrollChoreography='gsap';owners.push(section);
     const context=gsap.context(()=>{
      const claimed=new Set();
      const covered=el=>[...claimed].some(owner=>owner===el||owner.contains(el));
      const animate=(target,from,{stagger=0,targets=target,kind='copy',offset=0}={})=>{
       // Finish entrances in the lower third, before content reaches the reading area.
       const ranges={heading:[100,68],curtain:[100,72],row:[100,72],copy:[100,76],control:[100,82]};
       const [start,end]=ranges[kind];
       const finalState={opacity:1,x:0,y:0,yPercent:0,scale:1,clipPath:'none'};
       // Content already in view on navigation must never start concealed.
       if(target.getBoundingClientRect().top<innerHeight*.95){
        gsap.set(targets,finalState);
        return gsap.to(targets,{...finalState,duration:0});
       }
       gsap.set(targets,from);
       const tween=gsap.to(targets,{opacity:1,x:0,y:0,yPercent:0,scale:1,clipPath:'none',duration:kind==='heading'?.55:1,ease:'none',stagger,scrollTrigger:{trigger:target,start:`clamp(top ${start-offset}%)`,end:`clamp(top ${end}%)`,scrub:.3,invalidateOnRefresh:true}});
       reveals.push({target,tween});return tween;
      };
      // Reveal whole visuals without manipulating chart data or live form contents.
      section.querySelectorAll(panels).forEach((panel,i)=>{
       if(panel.parentElement.closest(panels))return;
       claimed.add(panel);
       const interactive=panel.matches(controls);
       panel.dataset.scrollReveal=interactive?'control':'curtain';
       animate(panel,interactive?{opacity:.4,y:28}:{opacity:.3,y:36},{kind:interactive?'control':'curtain'});
      });
      section.querySelectorAll(groups).forEach(group=>{
       if(covered(group))return;
       [...group.children].forEach((item,i)=>{
        if(covered(item)||[...claimed].some(owner=>item.contains(owner)))return;
        claimed.add(item);item.dataset.scrollReveal=i%2?'from-right':'from-left';
        animate(item,{x:(i%2?1:-1)*(innerWidth<650?20:48),y:20,opacity:.2},{kind:'row',offset:(i%4)*5});
       });
      });
      section.querySelectorAll('h1,h2').forEach(heading=>{
       if(covered(heading)||heading.closest('button,form,.demo-sidebar,.demo-topbar'))return;
       claimed.add(heading);
       const accessible=heading.cloneNode(true);accessible.querySelectorAll('br').forEach(br=>br.replaceWith(' '));
       const label=accessible.textContent.replace(/\s+/g,' ').trim();
       splits.push(SplitText.create(heading,{type:'words,lines',mask:'lines',autoSplit:true,aria:'auto',wordsClass:'scroll-word',linesClass:'scroll-line',onSplit:self=>{
        heading.setAttribute('aria-label',label);
        return animate(heading,{yPercent:125,opacity:0},{targets:self.words,stagger:.06,kind:'heading'});
       }}));
      });
      section.querySelectorAll('.eyebrow,p,h3,h4,.text-link,.button-row,.closing-inner>div:last-child,.field-tabs,.field-panel,.usecase-tabs,.notice,.stop-rule,.comparison-table,.brand-downloads,.footer-bottom,.queue-toolbar,.demo-page-heading').forEach((el,i)=>{
       if(covered(el)||el.closest('form,.demo-sidebar,.demo-topbar,.sr-only')||el.querySelector('h1 .scroll-word,h2 .scroll-word'))return;
       claimed.add(el);el.dataset.scrollReveal='rise';
       animate(el,{y:24,opacity:.2},{offset:(i%3)*3});
      });
     });
     contexts.push(context);
    });
    refresh();
   };
   scan();
   // Suspense routes (brand and demo) mount after the initial layout effect.
   const observer=new MutationObserver(()=>{
    cancelAnimationFrame(scanFrame);scanFrame=requestAnimationFrame(scan);
   });
   if(main)observer.observe(main,{childList:true});
   document.fonts.ready.then(refresh);window.addEventListener('load',refresh);
   const focus=e=>{
    if(!e.target.matches('a,button,input,select,textarea,[role="tab"]')||!e.target.matches(':focus-visible'))return;
    reveals.forEach(({target,tween})=>{if(target.contains(e.target)){tween.scrollTrigger?.disable(false);tween.progress(1).pause()}});
   };
   document.addEventListener('focusin',focus);
   teardown=()=>{
    disposed=true;observer.disconnect();cancelAnimationFrame(scanFrame);
    window.removeEventListener('load',refresh);document.removeEventListener('focusin',focus);
    splits.forEach(split=>split.revert());contexts.forEach(ctx=>ctx.revert());
    owners.forEach(el=>{delete el.dataset.scrollChoreography;el.querySelectorAll('[data-scroll-reveal]').forEach(child=>delete child.dataset.scrollReveal)});
    gsap.ticker.remove(tick);lenis.destroy();setScroller(null);
   };
  };
  setup();media.addEventListener('change',setup);window.addEventListener('st-motion-change',setup);
  return()=>{teardown();media.removeEventListener('change',setup);window.removeEventListener('st-motion-change',setup)};
 },[pathname]);
 return null;
}
