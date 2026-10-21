import React from 'react';
import {useVideoConfig} from 'remotion';
import {TransitionSeries,linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PlaceScene} from './intro/PlaceScene';
import {WiderScene} from './intro/WiderScene';
import {ContextScene} from './intro/ContextScene';
export function IntroFilm(){const {fps}=useVideoConfig();return <TransitionSeries>
 <TransitionSeries.Sequence name="A place" durationInFrames={7*fps} premountFor={fps}><PlaceScene/></TransitionSeries.Sequence>
 <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames:1.2*fps})}/>
 <TransitionSeries.Sequence name="The wider view" durationInFrames={10.2*fps} premountFor={fps}><WiderScene/></TransitionSeries.Sequence>
 <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames:1.2*fps})}/>
 <TransitionSeries.Sequence name="Context" durationInFrames={5.2*fps} premountFor={fps}><ContextScene/></TransitionSeries.Sequence>
 </TransitionSeries>}
