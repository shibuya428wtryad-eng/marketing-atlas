import type {CSSProperties} from 'react';
export const hues=['#237aa1','#a47425','#27876a','#8261b1','#bd653f'];
const drawings:Record<string,React.ReactNode>={
 understanding:<><circle cx="10" cy="9" r="5"/><path d="m14 13 6 6M7 9h6M10 6v6"/></>,
 proposition:<><path d="m3 9 4-5h10l4 5-9 12zM3 9h18M8 9l4 12 4-12-4-5z"/></>,
 design:<><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></>,
 communication:<><path d="m3 10 12-4 4-3v16l-4-3-12-2zM6 15l2 6h3l-2-6M15 6v10M21 8l2-1M21 13h2"/></>,
 delivery:<><path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l10 5v4"/></>,
 map:<><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v5M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/></>,
 book:<><path d="M12 6C8 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2zM12 6v14"/></>,
 search:<><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></>,
 info:<><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v1"/></>,
 list:<><path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/></>,
 home:<><path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/></>,
 menu:<path d="M3 6h18M3 12h18M3 18h18"/>
};
export function Icon({name,size=20}:{name:string,size?:number}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{drawings[name]||drawings.book}</svg>}
export const tint=(i:number)=>({'--accent':hues[i]||'#456783'} as CSSProperties);
export function AtlasArt(){return <svg className="atlas-art" aria-hidden="true" viewBox="0 0 440 225"><defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="matrix(.95,.47,-.95,.47,100,0)"><path d="M22 0H0V22" fill="none" stroke="#79a8b8" strokeOpacity=".26" strokeWidth="1"/></pattern><linearGradient id="plate" x2="1" y2="1"><stop stopColor="#74c6bc"/><stop offset="1" stopColor="#246575"/></linearGradient></defs><rect width="440" height="225" fill="url(#grid)"/>{[0,1,2,3,4].map((i)=>{const x=222,y=148-i*20,w=132-i*11,h=w*.42; const pts=[[x,y-h],[x+w,y],[x,y+h],[x-w,y]];return <g key={i}><path d={`M${x-w} ${y}l${w} ${h} ${w} ${-h}v5l${-w} ${h} ${-w} ${-h}z`} fill="#205264" stroke="#62a5aa" strokeWidth="1"/><polygon points={pts.map(v=>v.join(',')).join(' ')} fill={i===4?'url(#plate)':'#306774'} stroke="#9ad3c8"/>{Array.from({length:8},(_,k)=>{const n=(k+1)/9;return <g key={k} opacity=".41" stroke="#c1e6d8" strokeWidth=".7"><path d={`M${x-w*n} ${y-h+h*n}l${w} ${h}M${x+w*n} ${y-h+h*n}l${-w} ${h}`}/></g>})}</g>})}<g stroke="#a7e1cf" fill="none"><path d="M223 65V27h42M311 100h43l15-9M104 151H73l-12 12" strokeDasharray="3 3"/>{[[223,65],[311,100],[104,151],[265,27],[369,91],[61,163]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.5" fill="#bde5cf"/>)}</g></svg>}
