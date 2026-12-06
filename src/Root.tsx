import React from 'react';
import {Composition} from 'remotion';
import {Main, MainProps} from './scenes/Example';
import {FPS} from './lib/tokens';
import {Launch, LaunchProps} from './scenes/Launch';
import {Tutorial, TutorialProps} from './scenes/Tutorial';
import {geometry} from './lib/format.mjs';
import {TimelineLegacy} from './scenes/TimelineLegacy';
import {TimelineVideo,timelineDefaults,TimelineProps} from './scenes/TimelineVideo';
import {ClaudeVideo, TOTAL} from './scenes/ClaudeVideo';
import {Bai1Video, TOTAL as TOTAL1} from './scenes/Bai1Video';
import {Bai2Video, TOTAL as TOTAL2} from './scenes/Bai2Video';
import {Bai3Video, TOTAL as TOTAL3} from './scenes/Bai3Video';
import {Bai4Video, TOTAL as TOTAL4} from './scenes/Bai4Video';
import {Bai5Video, TOTAL as TOTAL5} from './scenes/Bai5Video';
import {Bai6Video, TOTAL as TOTAL6} from './scenes/Bai6Video';
import {Bai7Video, TOTAL as TOTAL7} from './scenes/Bai7Video';
import {Bai8Video, TOTAL as TOTAL8} from './scenes/Bai8Video';
import {Bai9Video, TOTAL as TOTAL9} from './scenes/Bai9Video';
import {Bai10Video, TOTAL as TOTAL10} from './scenes/Bai10Video';
import {Bai11Video, TOTAL as TOTAL11} from './scenes/Bai11Video';
import {Bai12Video, TOTAL as TOTAL12} from './scenes/Bai12Video';
import {Bai13Video, TOTAL as TOTAL13} from './scenes/Bai13Video';
import {Bai14Video, TOTAL as TOTAL14} from './scenes/Bai14Video';
import {Bai15Video, TOTAL as TOTAL15} from './scenes/Bai15Video';
import {Bai16Video, TOTAL as TOTAL16} from './scenes/Bai16Video';
import {Bai17Video, TOTAL as TOTAL17} from './scenes/Bai17Video';
import {Bai18Video, TOTAL as TOTAL18} from './scenes/Bai18Video';
import {Bai19Video, TOTAL as TOTAL19} from './scenes/Bai19Video';
import {Bai20Video, TOTAL as TOTAL20} from './scenes/Bai20Video';
import {Bai21Video, TOTAL as TOTAL21} from './scenes/Bai21Video';
import {Bai22Video, TOTAL as TOTAL22} from './scenes/Bai22Video';
import {Bai23Video, TOTAL as TOTAL23} from './scenes/Bai23Video';
import {Bai24Video, TOTAL as TOTAL24} from './scenes/Bai24Video';
import {Bai25Video, TOTAL as TOTAL25} from './scenes/Bai25Video';
import {Bai26Video, TOTAL as TOTAL26} from './scenes/Bai26Video';
import {Bai27Video, TOTAL as TOTAL27} from './scenes/Bai27Video';
import {Bai28Video, TOTAL as TOTAL28} from './scenes/Bai28Video';
import {Bai29Video, TOTAL as TOTAL29} from './scenes/Bai29Video';
import {Bai30Video, TOTAL as TOTAL30} from './scenes/Bai30Video';
import {Bai31Video, TOTAL as TOTAL31} from './scenes/Bai31Video';
import {Bai32Video, TOTAL as TOTAL32} from './scenes/Bai32Video';
import {Bai33Video, TOTAL as TOTAL33} from './scenes/Bai33Video';
import {Bai34Video, TOTAL as TOTAL34} from './scenes/Bai34Video';
import {Bai35Video, TOTAL as TOTAL35} from './scenes/Bai35Video';
import {Bai36Video, TOTAL as TOTAL36} from './scenes/Bai36Video';
import {Bai37Video, TOTAL as TOTAL37} from './scenes/Bai37Video';
import {Bai38Video, TOTAL as TOTAL38} from './scenes/Bai38Video';
import {Bai39Video, TOTAL as TOTAL39} from './scenes/Bai39Video';
import {Bai40Video, TOTAL as TOTAL40} from './scenes/Bai40Video';
import {Bai41Video, TOTAL as TOTAL41} from './scenes/Bai41Video';
import {Bai42Video, TOTAL as TOTAL42} from './scenes/Bai42Video';
import {Bai43Video, TOTAL as TOTAL43} from './scenes/Bai43Video';
import {Bai101Video, TOTAL as TOTAL101} from './scenes/Bai101Video';
import {Bai121Video, TOTAL as TOTAL121} from './scenes/Bai121Video';
import {Bai131Video, TOTAL as TOTAL131} from './scenes/Bai131Video';
import {Bai132Video, TOTAL as TOTAL132} from './scenes/Bai132Video';
import {Bai133Video, TOTAL as TOTAL133} from './scenes/Bai133Video';
import {Bai135Video, TOTAL as TOTAL135} from './scenes/Bai135Video';
import {Bai136Video, TOTAL as TOTAL136} from './scenes/Bai136Video';
import {Bai139Video, TOTAL as TOTAL139} from './scenes/Bai139Video';
import {Bai213Video, TOTAL as TOTAL213} from './scenes/Bai213Video';
import {Bai141Video, TOTAL as TOTAL141} from './scenes/Bai141Video';
import {Bai151Video, TOTAL as TOTAL151} from './scenes/Bai151Video';
import {Bai45Video, TOTAL as TOTAL45} from './scenes/Bai45Video';
import {Bai301Video, TOTAL as TOTAL301} from './scenes/Bai301Video';

// Each composition accepts format/platform props; metadata sets real dimensions, not a crop.
const meta = ({props}: {props: {format?: string; platform?: string; duration?: number;timeline?:{duration:number}}}) => {
  const g = geometry(props.format, props.platform);
  return {width:g.width,height:g.height,...(props.timeline?.duration || props.duration ? {durationInFrames:Math.round((props.timeline?.duration||props.duration||0)*FPS)} : {})};
};
const main = {handle:'@yourhandle',format:'16:9',platform:'wide',audio:undefined,mcDebug:false} satisfies MainProps;
const launch = {handle:'@yourhandle',product:'Your product',problem:'A real problem',feature1:'Verified feature one',feature2:'Verified feature two',cta:'Your CTA',format:'16:9',platform:'wide',mcDebug:false} satisfies LaunchProps;
const timelineMeta = ({props}:{props:TimelineProps}) => {const g=geometry(props.format,props.platform);return {width:g.width,height:g.height,durationInFrames:Math.round((props.timeline?.duration||30)*FPS)}};
const tutorial = {handle:'@yourhandle',title:'A clear tutorial',steps:[{title:'Open',caption:'Show the first step',from:0,to:20,x:.5,y:.3},{title:'Choose',caption:'Point at the right control',from:20,to:40,x:.7,y:.5},{title:'Finish',caption:'Show the result',from:40,to:60,x:.5,y:.7}],format:'9:16',platform:'tiktok',mcDebug:false} satisfies TutorialProps;
export const Root: React.FC = () => <>
  <Composition id="ClaudeAI" component={ClaudeVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai1" component={Bai1Video} durationInFrames={TOTAL1} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai2" component={Bai2Video} durationInFrames={TOTAL2} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai3" component={Bai3Video} durationInFrames={TOTAL3} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai4" component={Bai4Video} durationInFrames={TOTAL4} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai5" component={Bai5Video} durationInFrames={TOTAL5} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai6" component={Bai6Video} durationInFrames={TOTAL6} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai7" component={Bai7Video} durationInFrames={TOTAL7} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai8" component={Bai8Video} durationInFrames={TOTAL8} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai9" component={Bai9Video} durationInFrames={TOTAL9} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai10" component={Bai10Video} durationInFrames={TOTAL10} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai11" component={Bai11Video} durationInFrames={TOTAL11} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai12" component={Bai12Video} durationInFrames={TOTAL12} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai13" component={Bai13Video} durationInFrames={TOTAL13} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai14" component={Bai14Video} durationInFrames={TOTAL14} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai15" component={Bai15Video} durationInFrames={TOTAL15} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai16" component={Bai16Video} durationInFrames={TOTAL16} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai17" component={Bai17Video} durationInFrames={TOTAL17} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai18" component={Bai18Video} durationInFrames={TOTAL18} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai19" component={Bai19Video} durationInFrames={TOTAL19} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai20" component={Bai20Video} durationInFrames={TOTAL20} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai21" component={Bai21Video} durationInFrames={TOTAL21} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai22" component={Bai22Video} durationInFrames={TOTAL22} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai23" component={Bai23Video} durationInFrames={TOTAL23} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai24" component={Bai24Video} durationInFrames={TOTAL24} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai25" component={Bai25Video} durationInFrames={TOTAL25} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai26" component={Bai26Video} durationInFrames={TOTAL26} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai27" component={Bai27Video} durationInFrames={TOTAL27} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai28" component={Bai28Video} durationInFrames={TOTAL28} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai29" component={Bai29Video} durationInFrames={TOTAL29} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai30" component={Bai30Video} durationInFrames={TOTAL30} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai31" component={Bai31Video} durationInFrames={TOTAL31} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai32" component={Bai32Video} durationInFrames={TOTAL32} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai33" component={Bai33Video} durationInFrames={TOTAL33} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai34" component={Bai34Video} durationInFrames={TOTAL34} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai35" component={Bai35Video} durationInFrames={TOTAL35} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai36" component={Bai36Video} durationInFrames={TOTAL36} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai37" component={Bai37Video} durationInFrames={TOTAL37} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai38" component={Bai38Video} durationInFrames={TOTAL38} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai39" component={Bai39Video} durationInFrames={TOTAL39} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai40" component={Bai40Video} durationInFrames={TOTAL40} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai41" component={Bai41Video} durationInFrames={TOTAL41} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai42" component={Bai42Video} durationInFrames={TOTAL42} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai43" component={Bai43Video} durationInFrames={TOTAL43} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai101" component={Bai101Video} durationInFrames={TOTAL101} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai121" component={Bai121Video} durationInFrames={TOTAL121} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai131" component={Bai131Video} durationInFrames={TOTAL131} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai132" component={Bai132Video} durationInFrames={TOTAL132} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai133" component={Bai133Video} durationInFrames={TOTAL133} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai135" component={Bai135Video} durationInFrames={TOTAL135} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai136" component={Bai136Video} durationInFrames={TOTAL136} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai139" component={Bai139Video} durationInFrames={TOTAL139} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai213" component={Bai213Video} durationInFrames={TOTAL213} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai141" component={Bai141Video} durationInFrames={TOTAL141} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai151" component={Bai151Video} durationInFrames={TOTAL151} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai45" component={Bai45Video} durationInFrames={TOTAL45} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai301" component={Bai301Video} durationInFrames={TOTAL301} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="TimelineLaunch" component={(p:TimelineProps)=><TimelineVideo {...p} kind="launch"/>} durationInFrames={FPS*45} fps={FPS} width={1920} height={1080} defaultProps={{...launch,timeline:timelineDefaults.launch}} calculateMetadata={timelineMeta}/>
  <Composition id="TimelineTutorial" component={(p:TimelineProps)=><TimelineVideo {...p} kind="tutorial"/>} durationInFrames={FPS*30} fps={FPS} width={1080} height={1920} defaultProps={{...tutorial,timeline:timelineDefaults.tutorial}} calculateMetadata={timelineMeta}/>
  <Composition id="Main" component={(p:MainProps)=><TimelineLegacy {...p} kind="main"/>} durationInFrames={FPS*20} fps={FPS} width={1920} height={1080} defaultProps={main} calculateMetadata={meta}/>
  <Composition id="MainVertical" component={(p:MainProps)=><TimelineLegacy {...p} kind="main"/>} durationInFrames={FPS*20} fps={FPS} width={1080} height={1920} defaultProps={{...main,format:'9:16',platform:'tiktok'}} calculateMetadata={meta}/>
  <Composition id="ProductLaunch" component={(p:LaunchProps)=><TimelineLegacy {...p} kind="launch"/>} durationInFrames={FPS*45} fps={FPS} width={1920} height={1080} defaultProps={launch} calculateMetadata={meta}/>
  <Composition id="ScreenTutorial" component={(p:TutorialProps)=><TimelineLegacy {...p} kind="tutorial"/>} durationInFrames={FPS*60} fps={FPS} width={1080} height={1920} defaultProps={tutorial} calculateMetadata={meta}/>
</>;
