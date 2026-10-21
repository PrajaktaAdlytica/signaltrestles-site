import React from 'react';
import {registerRoot,Composition,Folder} from 'remotion';
import {EvidenceFilm} from './Film';
import {IntroFilm} from './IntroFilm';
import {PlaceScene} from './intro/PlaceScene';
import {WiderScene} from './intro/WiderScene';
import {ContextScene} from './intro/ContextScene';
const Root=()=> <>
 <Composition id="SignalTrestle-Wider-View" component={IntroFilm} durationInFrames={600} fps={30} width={1920} height={1080}/>
 <Composition id="SignalTrestle-Wider-View-Mobile" component={IntroFilm} durationInFrames={600} fps={30} width={1080} height={1350}/>
 <Folder name="Intro-scenes"><Composition id="A-place" component={PlaceScene} durationInFrames={210} fps={30} width={1920} height={1080}/><Composition id="Wider-view" component={WiderScene} durationInFrames={306} fps={30} width={1920} height={1080}/><Composition id="Context" component={ContextScene} durationInFrames={156} fps={30} width={1920} height={1080}/></Folder>
 <Composition id="SignalTrestle-Brand-Film" component={EvidenceFilm} durationInFrames={360} fps={30} width={1280} height={720}/>
 </>;
registerRoot(Root);
