import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import {Landscape,FilmSurface,FilmType,clamp,ease} from './Shared';
export function ContextScene(){const f=useCurrentFrame(),{fps,width,height}=useVideoConfig(),portrait=height>width;return <FilmSurface>
 <Landscape file="relief.png" position={portrait?'65% center':'center'} scale={interpolate(f,[0,4*fps],[1,1.015],clamp)}/>
 <AbsoluteFill style={{background:portrait?'linear-gradient(180deg,#f5f3ebdd,#f5f3ebdd 45%,#f5f3eb00 85%)':'linear-gradient(90deg,#f5f3ebfa 0%,#f5f3ebe8 28%,#f5f3eb22 68%,transparent)',opacity:interpolate(f,[0,1.6*fps],[0,1],ease)}}/>
 <AbsoluteFill style={{background:'linear-gradient(0deg,#f6f5ef 0%,#f6f5ef00 37%)',opacity:interpolate(f,[0,2.4*fps],[0,1],ease)}}/>
 <FilmType label="SIGNALTRESTLE / PUBLIC HEALTH" lines={['See the wider','context.']} copy="From observations to a reviewable investigation." start={.65} dark hold/>
 </FilmSurface>}
