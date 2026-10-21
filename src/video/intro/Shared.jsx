import React from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame,useVideoConfig,interpolate,Easing} from 'remotion';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/manrope';
export const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};
export const ease={...clamp,easing:Easing.bezier(.22,1,.36,1)};
export function Landscape({file,scale=1,x=0,opacity=1,position='center'}){return <Img src={staticFile(`assets/intro/${file}`)} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:position,scale,translate:`${x}px 0`,opacity}}/>}
export function FilmType({label,lines,copy,start=.8,end=6.1,dark=false,hold=false}){
 const f=useCurrentFrame(),{fps,width,height}=useVideoConfig(),portrait=height>width;
 return <div style={{position:'absolute',left:portrait?80:120,top:portrait?260:320,width:portrait?920:850,color:dark?'#183e36':'#fffdf3',opacity:interpolate(f,hold?[start*fps,(start+1)*fps]:[start*fps,(start+1)*fps,(end-.5)*fps,end*fps],hold?[0,1]:[0,1,1,0],clamp),translate:`0 ${interpolate(f,[start*fps,(start+1.2)*fps],[24,0],ease)}px`,fontFamily:'Manrope Variable'}}>
  <div style={{fontSize:portrait?23:16,letterSpacing:portrait?3:3.4,marginBottom:portrait?42:30,fontWeight:550}}>{label}</div>
  <h2 style={{fontFamily:'Newsreader Variable',fontWeight:400,fontSize:portrait?108:104,letterSpacing:-3.5,lineHeight:1.04,margin:0,textShadow:dark?'none':'0 2px 25px #122f2b20'}}>{lines.map(line=><React.Fragment key={line}>{line}<br/></React.Fragment>)}</h2>
  {copy&&<p style={{fontSize:portrait?31:25,lineHeight:1.6,maxWidth:portrait?780:650,marginTop:35,color:dark?'#52685c':'#e5ebe0'}}>{copy}</p>}
 </div>
}
export function FilmSurface({children}){return <AbsoluteFill style={{overflow:'hidden',background:'#f5f3eb'}}>{children}</AbsoluteFill>}
