export const COMP = {
  id: "pf-trail-recap",
  width: 1080,
  height: 1350,
  fps: 60,
  frames: 324,
};

export const WAYPOINTS = [[150,850],[340,520],[620,680],[850,260]];

// Every interior waypoint is the end of one cubic and start of the next.
export const ROUTE = "M150 850 C194 758 216 577 340 520 C435 477 516 760 620 680 C732 594 771 388 850 260";

export const METRICS = [
  {label:"Distance", value:"12.4", unit:"km", start:120},
  {label:"Time", value:"1:24:36", unit:"", start:129},
  {label:"Elevation", value:"680", unit:"m", start:138},
  {label:"Pace", value:"6:49", unit:"/km", start:147},
];

const clamp = (value) => Math.max(0,Math.min(1,value));
const lerp = (a,b,p) => a+(b-a)*p;
const glide = (p) => 1-(1-p)**3;
const settle = (p) => p*p*(3-2*p);
const range = (frame,start,end) => clamp((frame-start)/(end-start));

export function trailFrame(frame) {
  const titleShift=settle(range(frame,91,127));
  const titleEntry=glide(range(frame,34,64));
  const draw=settle(range(frame,12,168));
  const count=glide(range(frame,120,202));
  return {
    scale:lerp(1.13,1.03,glide(range(frame,0,271))),
    draw,
    start:glide(range(frame,8,26)),
    finish:glide(range(frame,152,177)),
    outlines:[0,1,2].map(i=>settle(range(frame,21+i*13,171+i*12))),
    title:{alpha:titleEntry,y:lerp(914,870,titleShift)+lerp(22,0,titleEntry),size:lerp(124,80,titleShift)},
    footer:settle(range(frame,110,161)),
    metrics:METRICS.map(({label,value,unit,start},i)=>{
      const p=glide(range(frame,start,start+18));
      return {label,value:i===0?(12.4*count).toFixed(1):value,unit,alpha:p,y:lerp(16,0,p)};
    }),
  };
}
