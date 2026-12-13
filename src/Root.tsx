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
import {Bai153Video, TOTAL as TOTAL153} from './scenes/Bai153Video';
import {Bai45Video, TOTAL as TOTAL45} from './scenes/Bai45Video';
import {Bai301Video, TOTAL as TOTAL301} from './scenes/Bai301Video';
import {Bai302Video, TOTAL as TOTAL302} from './scenes/Bai302Video';
import {Bai303Video, TOTAL as TOTAL303} from './scenes/Bai303Video';
import {Bai304Video, TOTAL as TOTAL304} from './scenes/Bai304Video';
import {Bai305Video, TOTAL as TOTAL305} from './scenes/Bai305Video';
import {Bai306Video, TOTAL as TOTAL306} from './scenes/Bai306Video';
import {Bai307Video, TOTAL as TOTAL307} from './scenes/Bai307Video';
import {Bai308Video, TOTAL as TOTAL308} from './scenes/Bai308Video';
import {Bai309Video, TOTAL as TOTAL309} from './scenes/Bai309Video';
import {Bai310Video, TOTAL as TOTAL310} from './scenes/Bai310Video';
import {Bai311Video, TOTAL as TOTAL311} from './scenes/Bai311Video';
import {Bai312Video, TOTAL as TOTAL312} from './scenes/Bai312Video';
import {Bai313Video, TOTAL as TOTAL313} from './scenes/Bai313Video';
import {Bai314Video, TOTAL as TOTAL314} from './scenes/Bai314Video';
import {Bai315Video, TOTAL as TOTAL315} from './scenes/Bai315Video';
import {Bai316Video, TOTAL as TOTAL316} from './scenes/Bai316Video';
import {Bai317Video, TOTAL as TOTAL317} from './scenes/Bai317Video';
import {Bai318Video, TOTAL as TOTAL318} from './scenes/Bai318Video';
import {Bai401Video, TOTAL as TOTAL401} from './scenes/Bai401Video';
import {Bai402Video, TOTAL as TOTAL402} from './scenes/Bai402Video';
import {Bai403Video, TOTAL as TOTAL403} from './scenes/Bai403Video';
import {Bai404Video, TOTAL as TOTAL404} from './scenes/Bai404Video';
import {Bai405Video, TOTAL as TOTAL405} from './scenes/Bai405Video';
import {Bai406Video, TOTAL as TOTAL406} from './scenes/Bai406Video';
import {Bai407Video, TOTAL as TOTAL407} from './scenes/Bai407Video';
import {Bai408Video, TOTAL as TOTAL408} from './scenes/Bai408Video';
import {Bai409Video, TOTAL as TOTAL409} from './scenes/Bai409Video';
import {Bai410Video, TOTAL as TOTAL410} from './scenes/Bai410Video';
import {Bai411Video, TOTAL as TOTAL411} from './scenes/Bai411Video';
import {Bai412Video, TOTAL as TOTAL412} from './scenes/Bai412Video';
import {Bai413Video, TOTAL as TOTAL413} from './scenes/Bai413Video';
import {Bai414Video, TOTAL as TOTAL414} from './scenes/Bai414Video';
import {Bai415Video, TOTAL as TOTAL415} from './scenes/Bai415Video';
import {Bai416Video, TOTAL as TOTAL416} from './scenes/Bai416Video';
import {Bai417Video, TOTAL as TOTAL417} from './scenes/Bai417Video';
import {Bai418Video, TOTAL as TOTAL418} from './scenes/Bai418Video';
import {Bai419Video, TOTAL as TOTAL419} from './scenes/Bai419Video';
import {Bai420Video, TOTAL as TOTAL420} from './scenes/Bai420Video';
import {Bai421Video, TOTAL as TOTAL421} from './scenes/Bai421Video';
import {Bai422Video, TOTAL as TOTAL422} from './scenes/Bai422Video';
import {Bai423Video, TOTAL as TOTAL423} from './scenes/Bai423Video';
import {Bai424Video, TOTAL as TOTAL424} from './scenes/Bai424Video';
import {Bai425Video, TOTAL as TOTAL425} from './scenes/Bai425Video';
import {Bai426Video, TOTAL as TOTAL426} from './scenes/Bai426Video';
import {Bai201Video, TOTAL as TOTAL201} from './scenes/Bai201Video';
import {Bai202Video, TOTAL as TOTAL202} from './scenes/Bai202Video';
import {Bai203Video, TOTAL as TOTAL203} from './scenes/Bai203Video';
import {Bai204Video, TOTAL as TOTAL204} from './scenes/Bai204Video';
import {Bai205Video, TOTAL as TOTAL205} from './scenes/Bai205Video';
import {Bai206Video, TOTAL as TOTAL206} from './scenes/Bai206Video';
import {Bai207Video, TOTAL as TOTAL207} from './scenes/Bai207Video';
import {Bai208Video, TOTAL as TOTAL208} from './scenes/Bai208Video';
import {Bai209Video, TOTAL as TOTAL209} from './scenes/Bai209Video';
import {Bai210Video, TOTAL as TOTAL210} from './scenes/Bai210Video';
import {Bai211Video, TOTAL as TOTAL211} from './scenes/Bai211Video';
import {Bai212Video, TOTAL as TOTAL212} from './scenes/Bai212Video';
import {Bai214Video, TOTAL as TOTAL214} from './scenes/Bai214Video';
import {Bai215Video, TOTAL as TOTAL215} from './scenes/Bai215Video';
import {Bai216Video, TOTAL as TOTAL216} from './scenes/Bai216Video';
import {Bai217Video, TOTAL as TOTAL217} from './scenes/Bai217Video';
import {Bai218Video, TOTAL as TOTAL218} from './scenes/Bai218Video';
import {Bai219Video, TOTAL as TOTAL219} from './scenes/Bai219Video';
import {Bai220Video, TOTAL as TOTAL220} from './scenes/Bai220Video';
import {Bai221Video, TOTAL as TOTAL221} from './scenes/Bai221Video';
import {Bai222Video, TOTAL as TOTAL222} from './scenes/Bai222Video';
import {Bai223Video, TOTAL as TOTAL223} from './scenes/Bai223Video';
import {Bai224Video, TOTAL as TOTAL224} from './scenes/Bai224Video';
import {Bai225Video, TOTAL as TOTAL225} from './scenes/Bai225Video';
import {Bai226Video, TOTAL as TOTAL226} from './scenes/Bai226Video';
import {Bai227Video, TOTAL as TOTAL227} from './scenes/Bai227Video';
import {Bai228Video, TOTAL as TOTAL228} from './scenes/Bai228Video';
import {Bai229Video, TOTAL as TOTAL229} from './scenes/Bai229Video';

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
  <Composition id="Bai153" component={Bai153Video} durationInFrames={TOTAL153} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai45" component={Bai45Video} durationInFrames={TOTAL45} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai301" component={Bai301Video} durationInFrames={TOTAL301} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai302" component={Bai302Video} durationInFrames={TOTAL302} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai303" component={Bai303Video} durationInFrames={TOTAL303} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai304" component={Bai304Video} durationInFrames={TOTAL304} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai305" component={Bai305Video} durationInFrames={TOTAL305} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai306" component={Bai306Video} durationInFrames={TOTAL306} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai307" component={Bai307Video} durationInFrames={TOTAL307} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai308" component={Bai308Video} durationInFrames={TOTAL308} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai309" component={Bai309Video} durationInFrames={TOTAL309} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai310" component={Bai310Video} durationInFrames={TOTAL310} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai311" component={Bai311Video} durationInFrames={TOTAL311} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai312" component={Bai312Video} durationInFrames={TOTAL312} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai313" component={Bai313Video} durationInFrames={TOTAL313} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai314" component={Bai314Video} durationInFrames={TOTAL314} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai315" component={Bai315Video} durationInFrames={TOTAL315} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai316" component={Bai316Video} durationInFrames={TOTAL316} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai317" component={Bai317Video} durationInFrames={TOTAL317} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai318" component={Bai318Video} durationInFrames={TOTAL318} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai401" component={Bai401Video} durationInFrames={TOTAL401} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai402" component={Bai402Video} durationInFrames={TOTAL402} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai403" component={Bai403Video} durationInFrames={TOTAL403} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai404" component={Bai404Video} durationInFrames={TOTAL404} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai405" component={Bai405Video} durationInFrames={TOTAL405} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai406" component={Bai406Video} durationInFrames={TOTAL406} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai407" component={Bai407Video} durationInFrames={TOTAL407} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai408" component={Bai408Video} durationInFrames={TOTAL408} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai409" component={Bai409Video} durationInFrames={TOTAL409} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai410" component={Bai410Video} durationInFrames={TOTAL410} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai411" component={Bai411Video} durationInFrames={TOTAL411} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai412" component={Bai412Video} durationInFrames={TOTAL412} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai413" component={Bai413Video} durationInFrames={TOTAL413} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai414" component={Bai414Video} durationInFrames={TOTAL414} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai415" component={Bai415Video} durationInFrames={TOTAL415} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai416" component={Bai416Video} durationInFrames={TOTAL416} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai417" component={Bai417Video} durationInFrames={TOTAL417} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai418" component={Bai418Video} durationInFrames={TOTAL418} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai419" component={Bai419Video} durationInFrames={TOTAL419} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai420" component={Bai420Video} durationInFrames={TOTAL420} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai421" component={Bai421Video} durationInFrames={TOTAL421} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai422" component={Bai422Video} durationInFrames={TOTAL422} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai423" component={Bai423Video} durationInFrames={TOTAL423} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai424" component={Bai424Video} durationInFrames={TOTAL424} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai425" component={Bai425Video} durationInFrames={TOTAL425} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai426" component={Bai426Video} durationInFrames={TOTAL426} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai201" component={Bai201Video} durationInFrames={TOTAL201} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai202" component={Bai202Video} durationInFrames={TOTAL202} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai203" component={Bai203Video} durationInFrames={TOTAL203} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai204" component={Bai204Video} durationInFrames={TOTAL204} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai205" component={Bai205Video} durationInFrames={TOTAL205} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai206" component={Bai206Video} durationInFrames={TOTAL206} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai207" component={Bai207Video} durationInFrames={TOTAL207} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai208" component={Bai208Video} durationInFrames={TOTAL208} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai209" component={Bai209Video} durationInFrames={TOTAL209} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai210" component={Bai210Video} durationInFrames={TOTAL210} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai211" component={Bai211Video} durationInFrames={TOTAL211} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai212" component={Bai212Video} durationInFrames={TOTAL212} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai214" component={Bai214Video} durationInFrames={TOTAL214} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai215" component={Bai215Video} durationInFrames={TOTAL215} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai216" component={Bai216Video} durationInFrames={TOTAL216} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai217" component={Bai217Video} durationInFrames={TOTAL217} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai218" component={Bai218Video} durationInFrames={TOTAL218} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai219" component={Bai219Video} durationInFrames={TOTAL219} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai220" component={Bai220Video} durationInFrames={TOTAL220} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai221" component={Bai221Video} durationInFrames={TOTAL221} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai222" component={Bai222Video} durationInFrames={TOTAL222} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai223" component={Bai223Video} durationInFrames={TOTAL223} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai224" component={Bai224Video} durationInFrames={TOTAL224} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai225" component={Bai225Video} durationInFrames={TOTAL225} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai226" component={Bai226Video} durationInFrames={TOTAL226} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai227" component={Bai227Video} durationInFrames={TOTAL227} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai228" component={Bai228Video} durationInFrames={TOTAL228} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="Bai229" component={Bai229Video} durationInFrames={TOTAL229} fps={FPS} width={1920} height={1080} defaultProps={{mcDebug:false}}/>
  <Composition id="TimelineLaunch" component={(p:TimelineProps)=><TimelineVideo {...p} kind="launch"/>} durationInFrames={FPS*45} fps={FPS} width={1920} height={1080} defaultProps={{...launch,timeline:timelineDefaults.launch}} calculateMetadata={timelineMeta}/>
  <Composition id="TimelineTutorial" component={(p:TimelineProps)=><TimelineVideo {...p} kind="tutorial"/>} durationInFrames={FPS*30} fps={FPS} width={1080} height={1920} defaultProps={{...tutorial,timeline:timelineDefaults.tutorial}} calculateMetadata={timelineMeta}/>
  <Composition id="Main" component={(p:MainProps)=><TimelineLegacy {...p} kind="main"/>} durationInFrames={FPS*20} fps={FPS} width={1920} height={1080} defaultProps={main} calculateMetadata={meta}/>
  <Composition id="MainVertical" component={(p:MainProps)=><TimelineLegacy {...p} kind="main"/>} durationInFrames={FPS*20} fps={FPS} width={1080} height={1920} defaultProps={{...main,format:'9:16',platform:'tiktok'}} calculateMetadata={meta}/>
  <Composition id="ProductLaunch" component={(p:LaunchProps)=><TimelineLegacy {...p} kind="launch"/>} durationInFrames={FPS*45} fps={FPS} width={1920} height={1080} defaultProps={launch} calculateMetadata={meta}/>
  <Composition id="ScreenTutorial" component={(p:TutorialProps)=><TimelineLegacy {...p} kind="tutorial"/>} durationInFrames={FPS*60} fps={FPS} width={1080} height={1920} defaultProps={tutorial} calculateMetadata={meta}/>
</>;
