import assert from "node:assert/strict";
import {test} from "node:test";
import {COMP, METRICS, WAYPOINTS, ROUTE, trailFrame} from "./timing.mjs";

test("uses the requested composition, route points and endpoints",()=>{
  assert.deepEqual(COMP,{id:"pf-trail-recap",width:1080,height:1350,fps:60,frames:324});
  const joins=ROUTE.match(/[MC][^MC]+/g).map(command=>command.slice(1).trim().split(/\s+/).slice(-2).map(Number));
  assert.deepEqual(joins,WAYPOINTS);
  assert.equal(trailFrame(0).draw,0);
  assert.equal(trailFrame(168).draw,1);
  assert.equal(trailFrame(0).scale,1.13);
  assert.equal(trailFrame(323).scale,1.03);
});

test("reveal window and final title state",()=>{
  assert.equal(trailFrame(119).metrics.every(metric=>metric.alpha===0),true);
  assert.equal(trailFrame(165).metrics.every(metric=>metric.alpha===1),true);
  assert.equal(trailFrame(65).title.size,124);
  assert.equal(trailFrame(323).title.size,80);
  assert(trailFrame(65).title.y>trailFrame(323).title.y);
  assert.equal(trailFrame(323).outlines.filter(value=>value===1).length,3);
});

test("only the distance changes and the result has a settled hold",()=>{
  for (let frame=0;frame<324;frame++) {
    const state=trailFrame(frame);
    assert.deepEqual(state.metrics.slice(1).map(m=>m.value),METRICS.slice(1).map(m=>m.value));
    assert(Number(state.metrics[0].value)>=0 && Number(state.metrics[0].value)<=12.4);
  }
  assert.equal(trailFrame(323).metrics[0].value,"12.4");
  assert.deepEqual(trailFrame(283),trailFrame(323));
});
