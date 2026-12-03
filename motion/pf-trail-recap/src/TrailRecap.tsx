import {AbsoluteFill, Img, staticFile, useCurrentFrame} from "remotion";
import {COMP, ROUTE, WAYPOINTS, trailFrame} from "./timing.mjs";

const green = "#C9FA93";
const milk = "#F7FAF1";
const soft = "#CAD8CC";
const outlines = [[-32,-13],[25,10],[51,28]];

export const TrailRecap = () => {
  const state = trailFrame(useCurrentFrame());
  const [startX,startY] = WAYPOINTS[0];
  const [endX,endY] = WAYPOINTS[3];
  return (
    <AbsoluteFill style={{backgroundColor:"#101A18",color:milk,fontFamily:"TrailGeist, Arial, sans-serif",overflow:"hidden"}}>
      <style>{`@font-face{font-family:TrailGeist;src:url("${staticFile("assets/GeistVF.woff2")}") format("woff2");font-weight:100 900;font-display:swap;}`}</style>
      <Img
        src={staticFile("assets/mountains.jpg")}
        alt=""
        style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 44%",
          transform:`scale(${state.scale})`,transformOrigin:"50% 41%"}}
      />
      <AbsoluteFill style={{background:"linear-gradient(180deg, rgba(12,24,22,0.10) 0%, rgba(12,24,22,0.03) 34%, rgba(8,17,15,0.59) 62%, rgba(8,15,13,0.94) 88%, #0A100E 100%)"}}/>
      <svg aria-hidden viewBox={`0 0 ${COMP.width} ${COMP.height}`} width={COMP.width} height={COMP.height}
        style={{position:"absolute",inset:0}} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {outlines.map(([dx,dy],i)=>(
          <path key={i} d={ROUTE} pathLength={1} transform={`translate(${dx} ${dy})`}
            stroke={green} strokeWidth={1.7}
            strokeDasharray="1 1" strokeDashoffset={1-state.outlines[i]}
            opacity={state.outlines[i]>0?[0.22,0.18,0.12][i]:0}/>
        ))}
        <path d={ROUTE} pathLength={1} stroke="#18251E" strokeWidth={11} strokeOpacity={.66}
          strokeDasharray="1 1" strokeDashoffset={1-state.draw} opacity={state.draw>0?1:0}/>
        <path d={ROUTE} pathLength={1} stroke={green} strokeWidth={5.5}
          strokeDasharray="1 1" strokeDashoffset={1-state.draw} opacity={state.draw>0?1:0}/>
        <circle cx={startX} cy={startY} r={6*state.start} fill={green}/>
        <circle cx={endX} cy={endY} r={15*state.finish} fill="#1B3228" stroke={green}
          strokeWidth={2.5} opacity={state.finish}/>
        <circle cx={endX} cy={endY} r={5.5*state.finish} fill={green}/>
      </svg>
      <div style={{position:"absolute",left:82,top:state.title.y,opacity:state.title.alpha}}>
        <h1 style={{margin:0,fontSize:state.title.size,fontWeight:780,
          lineHeight:.86,letterSpacing:"-.065em"}}>
          <span style={{display:"block"}}>Trail /</span>
          <span style={{display:"block"}}>complete.</span>
        </h1>
      </div>
      <div style={{position:"absolute",left:86,top:1037,right:85,display:"grid",
        gridTemplateColumns:"1fr 1fr",columnGap:50,rowGap:24}}>
        {state.metrics.map(metric=>(
          <div key={metric.label} style={{opacity:metric.alpha,transform:`translateY(${metric.y}px)`}}>
            <div style={{fontSize:22,letterSpacing:".12em",fontWeight:560,lineHeight:1.2,
              textTransform:"uppercase",color:soft}}>
              {metric.label}
            </div>
            <div style={{display:"flex",alignItems:"baseline",gap:10,fontVariantNumeric:"tabular-nums",
              fontSize:53,fontWeight:740,letterSpacing:"-.06em",lineHeight:1.02,whiteSpace:"nowrap"}}>
              {metric.value}
              {metric.unit && <span style={{fontSize:26,fontWeight:570,letterSpacing:"-.03em",color:green}}>
                {metric.unit}
              </span>}
            </div>
          </div>
        ))}
      </div>
      <div style={{position:"absolute",left:88,top:1303,color:soft,fontSize:16,fontWeight:550,
        letterSpacing:".14em",opacity:state.footer}}>
        FICTIONAL SAMPLE DATA
      </div>
    </AbsoluteFill>
  );
};
