import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import {Landscape,FilmSurface,FilmType,clamp} from './Shared';
export function PlaceScene(){const f=useCurrentFrame(),{fps,width,height}=useVideoConfig(),portrait=height>width;return <FilmSurface>
 <Landscape file="estuary.png" position={portrait?'67% center':'center'} scale={interpolate(f,[0,7*fps],[1.075,1.015],clamp)} x={interpolate(f,[0,7*fps],[-12,0],clamp)}/>
 <AbsoluteFill style={{background:portrait?'linear-gradient(180deg,#102c2855,#102c2880 36%,#102c2800 80%)':'linear-gradient(90deg,#0e282b99 0%,#122f2b50 35%,transparent 72%)'}}/>
 <FilmType label="01 / A PLACE" lines={['Before a signal,','there is a place.']} start={.65} end={6.1}/>
 </FilmSurface>}
