import {POW} from './sim.js';
// Özgün simgeler, -1..1 uzayında
const D={
 gudum(c){c.beginPath();c.arc(.12,-.12,.36,0,7);c.fill();c.lineWidth=.13;c.beginPath();c.arc(.12,-.12,.62,2.0,3.9);c.stroke();c.beginPath();c.moveTo(-.38,.3);c.lineTo(-.78,.72);c.moveTo(-.1,.48);c.lineTo(-.36,.8);c.moveTo(-.58,.02);c.lineTo(-.84,.26);c.stroke()},
 dalga(c){c.lineWidth=.15;for(const r of[.3,.56,.82]){c.beginPath();c.arc(0,0,r,-.75,.75);c.stroke();c.beginPath();c.arc(0,0,r,Math.PI-.75,Math.PI+.75);c.stroke()}c.beginPath();c.arc(0,0,.13,0,7);c.fill()},
 atis(c){for(const x of[-.52,0,.52]){c.beginPath();c.moveTo(x,-.78+Math.abs(x)*.5);c.lineTo(x+.19,-.2+Math.abs(x)*.5);c.lineTo(x+.11,.5);c.lineTo(x-.11,.5);c.lineTo(x-.19,-.2+Math.abs(x)*.5);c.fill()}},
 simsek(c){c.beginPath();c.moveTo(.2,-.86);c.lineTo(-.5,.12);c.lineTo(-.06,.12);c.lineTo(-.24,.86);c.lineTo(.52,-.2);c.lineTo(.06,-.2);c.closePath();c.fill()},
 mayin(c){c.beginPath();c.arc(0,0,.4,0,7);c.fill();c.lineWidth=.15;for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;c.beginPath();c.moveTo(Math.cos(a)*.4,Math.sin(a)*.4);c.lineTo(Math.cos(a)*.78,Math.sin(a)*.78);c.stroke()}},
 nitro(c){c.lineWidth=.2;c.lineJoin='miter';for(const y of[-.5,0,.5]){c.beginPath();c.moveTo(-.56,y+.32);c.lineTo(0,y-.14);c.lineTo(.56,y+.32);c.stroke()}},
 kalkan(c){c.lineWidth=.15;c.beginPath();c.moveTo(0,-.8);c.lineTo(.66,-.52);c.quadraticCurveTo(.66,.42,0,.84);c.quadraticCurveTo(-.66,.42,-.66,-.52);c.closePath();c.stroke();c.beginPath();c.moveTo(0,-.5);c.lineTo(.36,-.34);c.quadraticCurveTo(.36,.24,0,.5);c.closePath();c.fill()},
 tamir(c){c.beginPath();c.rect(-.2,-.72,.4,1.44);c.rect(-.72,-.2,1.44,.4);c.fill()}};
export function icon(c,k,x,y,r,col){c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=c.strokeStyle=col;c.lineCap='butt';D[k](c);c.restore()}
const cache={};
export function iconURL(k){if(!cache[k]){const e=document.createElement('canvas');e.width=e.height=96;icon(e.getContext('2d'),k,48,48,42,POW[k].col);cache[k]=e.toDataURL()}return cache[k]}
