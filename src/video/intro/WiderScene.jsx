import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import {Landscape,FilmSurface,FilmType,clamp,ease} from './Shared';
export function WiderScene(){const f=useCurrentFrame(),{fps,width,height}=useVideoConfig(),portrait=height>width;return <FilmSurface>
 <Landscape file="aerial.png" position={portrait?'65% center':'center'} scale={interpolate(f,[0,10.2*fps],[1.065,1],clamp)}/>
 <div style={{position:'absolute',inset:0,opacity:interpolate(f,[4.7*fps,8.5*fps],[0,1],ease)}}><Landscape file="relief.png" position={portrait?'65% center':'center'} scale={interpolate(f,[0,10.2*fps],[1.065,1],clamp)}/></div>
 <AbsoluteFill style={{background:portrait?'linear-gradient(180deg,#102c2855,#102c2880 38%,transparent 85%)':'linear-gradient(90deg,#102c28bb 0%,#102c2855 42%,transparent 75%)',opacity:interpolate(f,[4.3*fps,7.8*fps],[1,0],ease)}}/>
 <FilmType label="02 / THE WIDER VIEW" lines={['Places connect.','So should the evidence.']} start={1} end={4.8}/>
 </FilmSurface>}
