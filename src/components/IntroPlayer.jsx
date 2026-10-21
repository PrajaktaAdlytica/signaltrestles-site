import React,{forwardRef,useEffect} from 'react';
import {Player} from '@remotion/player';
import {IntroFilm} from '../video/IntroFilm';
export default forwardRef(function IntroPlayer({mobile,onPlaying,onTime,onFinished,onReady},ref){
 useEffect(()=>{const p=ref.current;if(!p)return;const play=()=>{onPlaying(true);onFinished(false)},pause=()=>onPlaying(false),end=()=>{onPlaying(false);onFinished(true);onTime(20)},frame=e=>{if(e.detail.frame%3===0)onTime(e.detail.frame/30)};p.addEventListener('play',play);p.addEventListener('pause',pause);p.addEventListener('ended',end);p.addEventListener('frameupdate',frame);onReady(true);return()=>{p.removeEventListener('play',play);p.removeEventListener('pause',pause);p.removeEventListener('ended',end);p.removeEventListener('frameupdate',frame)}},[ref,onPlaying,onTime,onFinished,onReady]);
 return <Player ref={ref} component={IntroFilm} durationInFrames={600} fps={30} compositionWidth={mobile?1080:1920} compositionHeight={mobile?1350:1080} controls={false} initiallyMuted={true} autoPlay={false} loop={false} moveToBeginningWhenEnded={false} clickToPlay={false} doubleClickToFullscreen={false} spaceKeyToPlayOrPause={false} style={{position:'absolute',inset:0,width:'100%',height:'100%'}} aria-label="The wider view — a silent twenty-second introduction"/>;
});
