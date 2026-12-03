export const COMP: {id:string;width:number;height:number;fps:number;frames:number};
export const WAYPOINTS: number[][];
export const ROUTE: string;
export const METRICS: {label:string;value:string;unit:string;start:number}[];
export function trailFrame(frame:number): {
  scale:number;
  draw:number;
  start:number;
  finish:number;
  outlines:number[];
  title:{alpha:number;y:number;size:number};
  footer:number;
  metrics:{label:string;value:string;unit:string;alpha:number;y:number}[];
};
