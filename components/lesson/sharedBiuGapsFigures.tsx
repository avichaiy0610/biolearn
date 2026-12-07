/* Original textbook-informed drawings. Sources and verification: visual-lab/shared-gaps-m/. */
import type React from "react";
import { BLUE, INK, MUTED, ORANGE } from "./biochemFigures";

const TEAL="#0f766e", GREEN="#39723d", PURPLE="#7952a3", RED="#b03f4f", GOLD="#9c762c", PAPER="#fbfcfe";
type Tx={x:number;y:number;children:string|number;size?:number;color?:string;bold?:boolean;italic?:boolean};
const latin=/\d+(?:[.,]\d+)?(?:\s?[–-]\s?\d+(?:[.,]\d+)?)?%?|[A-Za-z][A-Za-z0-9₀-₉²³⁺⁻ζαβγΔ′']*(?:[ /+→×()·-]*[A-Za-z0-9₀-₉²³⁺⁻ζαβγΔ′')]+)*\)?/g;
function He({x,y,children,size=18,color=INK,bold}:Tx){const s=String(children).replace(/[\u200e\u200f\u2066-\u2069]/g,"");return <text x={x} y={y} textAnchor="middle" direction="rtl" fontSize={size} fill={color} fontWeight={bold?700:400} fontFamily="Arial,sans-serif">{"\u200f"+s.replace(latin,m=>"\u200e"+m+"\u200e")}</text>;}
function La({x,y,children,size=18,color=INK,bold,italic}:Tx){return <text x={x} y={y} textAnchor="middle" direction="ltr" fontSize={size} fill={color} fontWeight={bold?700:400} fontStyle={italic?"italic":undefined} fontFamily="Arial,sans-serif">{"\u200e"+children+"\u200e"}</text>;}
function S({d,c=MUTED,w=1.6,dash=false}:{d:string;c?:string;w?:number;dash?:boolean}){return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash?"5 5":undefined}/>;}
function A({d,x,y,a=0,c=TEAL}:{d:string;x:number;y:number;a?:number;c?:string}){return <g><S d={d} c={c} w={2.4}/><path d="M-8 -4 L0 0 L-8 4Z" fill={c} transform={`translate(${x} ${y}) rotate(${a})`}/></g>;}
function Defs({id}:{id:string}){return <defs>{[["blue","#f0f8ff","#93b6d3"],["green","#f1f8df","#8eb87d"],["teal","#e7f8ef","#71b8ab"],["purple","#f6edff","#b19bcf"],["gold","#fff7d5","#d9b76c"],["pink","#fff1ec","#dba096"],["metal","#edf2f7","#7b92a7"]].map(([n,a,b])=><radialGradient key={n} id={`${id}-${n}`} cx="30%" cy="20%" r="90%"><stop stopColor={a}/><stop offset=".42" stopColor={a}/><stop offset="1" stopColor={b}/></radialGradient>)}</defs>;}
function Responsive({name,h,mh,draw}:{name:string;h:number;mh:number;draw:(m:boolean,id:string)=>React.ReactNode}){const key="sbg"+Array.from(name).reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,17).toString().replace("-","n");return <div className="sbgf" dir="ltr"><style>{`.sbgf{width:100%;min-width:0;background:${PAPER};border-radius:12px}.sbgf .sbgf-m{display:none}@media(max-width:600px){.sbgf .sbgf-d{display:none}.sbgf .sbgf-m{display:block}}`}</style>{[false,true].map(m=><div key={String(m)} className={m?"sbgf-m":"sbgf-d"}><svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${m?420:900} ${m?mh:h}`} role="img" aria-label={name} style={{display:"block",width:"100%",height:"auto",background:PAPER,borderRadius:12}}><title>{name}</title><Defs id={key+(m?"m":"d")}/>{draw(m,key+(m?"m":"d"))}</svg></div>)}</div>;}
function Title({m,children}:{m:boolean;children:string}){return <He x={m?210:450} y={36} size={25} bold>{children}</He>;}
function Cell({x,y,id,tone="blue",r=24,bud=false}:{x:number;y:number;id:string;tone?:string;r?:number;bud?:boolean}){return <g>{bud&&<ellipse cx={x+r*.8} cy={y-r*.65} rx={r*.55} ry={r*.5} fill={`url(#${id}-${tone})`} stroke={tone==="purple"?PURPLE:TEAL} strokeWidth={1.5}/>}<ellipse cx={x} cy={y} rx={r} ry={r*.9} fill={`url(#${id}-${tone})`} stroke={tone==="purple"?PURPLE:TEAL} strokeWidth={1.5}/><ellipse cx={x-r*.15} cy={y+r*.12} rx={r*.36} ry={r*.32} fill="#ad9ac4"/><path d={`M${x-r*.65} ${y-r*.2} q0 ${-r*.35} ${r*.42} ${-r*.4}`} fill="none" stroke="white" strokeWidth={2} opacity={.7}/></g>;}
function Protein({x,y,id,tone="teal",s=1}:{x:number;y:number;id:string;tone?:string;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-41 -8 C-54 -34 -23 -49 -4 -31 C21 -50 52 -28 37 -5 C59 18 25 48 3 30 C-21 47 -53 22 -41 -8Z" fill={`url(#${id}-${tone})`} stroke={tone==="purple"?PURPLE:TEAL} strokeWidth={1.8}/></g>;}
function Chrom({x,y,len,base,tip}:{x:number;y:number;len:number;base:string;tip:string}){return <g><rect x={x} y={y} width={len} height={21} rx={10} fill={base}/><rect x={x+len-35} y={y} width={35} height={21} rx={9} fill={tip}/><ellipse cx={x+len*.36} cy={y+10.5} rx={4.5} ry={12} fill="#788aa0"/><S d={`M${x+9} ${y+4} H${x+len*.3}`} c="#ffffff" w={2}/></g>;}
function Kinase({x,y,id,blocked=false}:{x:number;y:number;id:string;blocked?:boolean}){return <g transform={`translate(${x} ${y})`}><path d="M-73 -18 C-95 -63 -37 -83 -4 -54 C34 -72 73 -49 64 -14 L15 -14 L15 13 L69 13 C82 62 21 82 -9 52 C-55 77 -95 40 -73 -18Z" fill={`url(#${id}-teal)`} stroke={TEAL} strokeWidth={2}/><path d="M-65 -15 Q-54 -42 -28 -36 M-55 27 Q-36 50 -16 38" fill="none" stroke="#a2d2c8" strokeWidth={6}/>{blocked?<path d="M12 -9 H56 V9 H12 L-2 0Z" fill={PURPLE} stroke="#5d3d86" strokeWidth={1.5}/>:<rect x={18} y={-10} width={39} height={20} rx={5} fill="#e9be5e"/>}</g>;}

function Bcr(){return <Responsive name="טרנסלוקציה ופעולת BCR-ABL1" h={660} mh={1130} draw={(m,id)=>{const by=m?545:85;return <><Title m={m}>מטרנסלוקציה לקינאז פעיל</Title><g transform={`translate(${m?0:10} 75)`}><He x={210} y={0} bold>כרומוזומים 9 ו־22</He><Chrom x={35} y={49} len={235} base="#9dbfda" tip="#81a9ce"/><La x={324} y={66} color={BLUE}>ABL1 · 9</La><Chrom x={105} y={111} len={125} base="#dfb173" tip="#df947e"/><La x={312} y={128} color={ORANGE}>BCR · 22</La><S d="M242 43 V77 M198 104 V139" c={RED} dash/><A d="M165 155 V215" x={165} y={215} a={90}/><La x={285} y={193} bold>t(9;22)</La><He x={210} y={246}>טרנסלוקציה הדדית</He><Chrom x={35} y={277} len={252} base="#9dbfda" tip="#df947e"/><La x={335} y={294}>der(9)</La><Chrom x={105} y={337} len={110} base="#dfb173" tip="#81a9ce"/><La x={303} y={354} bold>Philadelphia</La><La x={210} y={407} bold>BCR-ABL1</La><He x={210} y={437}>גן איחוי בכרומוזום 22 הנגזר</He></g><g transform={`translate(${m?0:450} ${by})`}><La x={210} y={0} bold size={23}>BCR-ABL1</La><He x={210} y={29}>טירוזין קינאז ללא הבקרה הרגילה</He><Kinase x={125} y={137} id={id}/><La x={292} y={110} color={GOLD}>ATP</La><S d="M259 118 H198 V137 H187" c={GOLD}/><A d="M209 166 H352" x={352} y={166}/><He x={289} y={211}>איתות לחלוקה</He><He x={289} y={238}>ולהישרדות</He><He x={210} y={283} bold>לאחר קשירת imatinib</He><Kinase x={125} y={379} id={id} blocked/><La x={296} y={351} color={PURPLE}>imatinib</La><S d="M270 361 H198 V379 H186" c={PURPLE}/><S d="M213 414 H351 M351 402 V426" c={RED} w={2.5}/><He x={289} y={458}>ייצוב קינאז לא פעיל</He><He x={210} y={492} color={MUTED}>כיס ATP בתחום הקינאז של ABL</He></g><He x={m?210:450} y={m?1097:629} color={MUTED}>מקטעים וצורות חלבון אינם בקנה מידה</He></>;}}/>;}

// Dedicated full-redraw helpers; all coordinates are original.
function GcB({x,y,id,r=27,down=false}:{x:number;y:number;id:string;r?:number;down?:boolean}){
 return <g><Cell x={x} y={y} id={id} r={r}/><path d={`M${x-r*.61} ${y-r*.25} Q${x-r*.5} ${y-r*.7} ${x+r*.12} ${y-r*.53} Q${x+r*.7} ${y-r*.3} ${x+r*.43} ${y+r*.25} Q${x+r*.1} ${y+r*.6} ${x-r*.48} ${y+r*.39}Z`} fill="#a296bb"/><circle cx={x-r*.20} cy={y-r*.16} r={r*.11} fill="#cfc4dc"/>{[-.8,0,.8].map((a,i)=><g key={i} transform={`translate(${x+Math.sin(a)*r} ${y+(down?1:-1)*Math.cos(a)*r*.9}) rotate(${down?180-a*60:a*60})`}><S d="M0 2 V-7 M0 -7 L-5 -12 M0 -7 L5 -12" c={BLUE} w={2}/></g>)}</g>;
}
function Centroblast({x,y,id,r=27}:{x:number;y:number;id:string;r?:number}){
 return <g><Cell x={x} y={y} id={id} r={r}/><path d={`M${x-r*.7} ${y-r*.25} C${x-r*.5} ${y-r*.8} ${x+r*.55} ${y-r*.77} ${x+r*.65} ${y-r*.1} Q${x+r*.65} ${y+r*.65} ${x-r*.4} ${y+r*.5}Z`} fill="#a593bf"/>{[[-.25,-.25],[.29,.12],[-.15,.29]].map(([a,b],i)=><circle key={i} cx={x+a*r} cy={y+b*r} r={r*.12} fill="#ded4e7"/>)}</g>;
}
function Fdc({x,y,id}:{x:number;y:number;id:string}){
 return <g transform={`translate(${x} ${y})`}><path d="M-12 -9 C-29 -20 -51 -17 -73 -40 Q-62 -23 -54 -10 Q-74 -4 -91 -5 Q-68 3 -48 6 Q-52 21 -67 35 Q-45 30 -28 16 Q-27 35 -19 48 L-3 23 Q6 40 18 44 L16 16 Q40 20 60 35 L36 8 Q62 0 82 -9 L40 -12 Q56 -30 61 -41 L25 -22 Q6 -9 1 -15 L-8 -50 L-15 -46 L-8 -16Z" fill={`url(#${id}-gold)`} stroke={GOLD} strokeWidth={1.7}/><ellipse cx={-4} cy={5} rx={16} ry={12} fill="#bd9e63"/>{[[-8,-46],[-65,-33],[-44,-20],[42,-29],[61,-14],[48,21],[-53,25]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={5} fill={RED} stroke="#fff7ed" strokeWidth={1}/>)}</g>;
}
function GcDark({x,y,id,m}:{x:number;y:number;id:string;m:boolean}){
 const w=m?360:300;
 return <g transform={`translate(${x} ${y})`}><He x={w/2} y={0} size={23} bold>האזור הכהה</He><La x={w/2} y={30} color={BLUE}>centroblasts</La>{[[w/2-48,102],[w/2+16,91],[w/2+58,136]].map(([a,b],i)=><Centroblast key={i} x={a} y={b} id={id} r={i===1?32:25}/>)}<path d={`M${w/2-8} 89 Q${w/2+2} 100 ${w/2-5} 115`} stroke="#756092" strokeWidth={4} fill="none"/><He x={w/2} y={205} bold>חלוקה מהירה</He><He x={w/2} y={240}>AID · מוטציות סומטיות</He><He x={w/2} y={273} color={MUTED}>שינוי באזור המשתנה של BCR</He></g>;
}
function GcLight({x,y,id,m}:{x:number;y:number;id:string;m:boolean}){
 const c=m?165:130,t=m?300:280;
 return <g transform={`translate(${x} ${y})`}><He x={m?180:170} y={0} size={23} bold>האזור הבהיר</He><La x={m?180:170} y={30} color={TEAL}>centrocytes</La><GcB x={c} y={128} id={id} down/><Fdc x={c} y={207} id={id}/><Cell x={t} y={128} id={id} tone="purple" r={25}/><ellipse cx={t} cy={128} rx={16} ry={17} fill="#9b86b5"/><La x={t} y={89} color={PURPLE} bold>Tfh</La><A d={`M${t-30} 128 H${c+35}`} x={c+35} y={128} a={180} c={PURPLE}/><La x={(c+t)/2} y={60} color={PURPLE}>CD40L / IL-21</La><He x={m?180:170} y={281}>FDC · אנטיגן על פני התא</He><He x={m?180:170} y={314}>קליטת אנטיגן והצגת פפטיד ל־Tfh</He><He x={m?180:170} y={344} bold>זיקה גבוהה · עזרה והישרדות</He><La x={35} y={168} color={BLUE}>BCR</La><S d={`M56 174 H${c-44} L${c-12} 160`} c={BLUE}/><A d={`M${c+12} 163 Q${c+70} 178 ${c+73} 211`} x={c+73} y={211} a={80} c={RED}/><g transform={`translate(${c+105} 225)`}><path d="M-13 -17 L-4 -23 L3 -11 L-4 -1 L-17 -5Z M9 -15 L25 -8 L20 5 L7 3Z M-9 9 L2 7 L8 21 L-7 25 L-17 15Z" fill="#cb9cab"/>{[[0,-26],[27,13],[-25,2]].map(([a,b],i)=><circle key={i} cx={a} cy={b} r={4} fill="#b97d91"/>)}</g><He x={m?180:170} y={377} color={RED}>זיקה נמוכה · פחות עזרה</He><He x={m?180:170} y={407} color={RED}>כישלון בברירה · אפופטוזיס</He></g>;
}
function Plasma({x,y,id}:{x:number;y:number;id:string}){
 return <g><ellipse cx={x} cy={y} rx={29} ry={35} fill={`url(#${id}-purple)`} stroke={PURPLE} strokeWidth={1.7}/><ellipse cx={x-10} cy={y+12} rx={12} ry={14} fill="#886899"/>{[0,1,2].map(i=><S key={i} d={`M${x-15} ${y-17+i*9} Q${x+9} ${y-27+i*9} ${x+20} ${y-10+i*9}`} c="#a88ab9"/>)}</g>;
}
function Germinal(){return <Responsive name="מחזור הברירה במרכז הנבטי ותאים דומים בלימפומות" h={870} mh={1710} draw={(m,id)=>m?<>
 <Title m={m}>המרכז הנבטי: שינוי וברירה</Title>
 <GcB x={65} y={110} id={id} r={24}/><He x={254} y={104} bold>תא B נאיבי</He><He x={254} y={136}>הפעלה באנטיגן ובעזרת T</He><A d="M65 151 V181 H198 V218" x={198} y={218} a={90}/>
 <path d="M35 240 Q210 207 390 240 V535 Q225 575 35 535Z" fill="#e7edf9"/>
 <GcDark x={35} y={258} id={id} m/>
 <A d="M210 555 V635" x={210} y={635} a={90}/><He x={305} y={600}>מעבר לברירה</He>
 <path d="M35 656 Q210 621 390 656 V1093 Q210 1125 35 1093Z" fill="#e9f4e9"/>
 <GcLight x={30} y={685} id={id} m/>
 <A d="M101 1073 H18 V375 H57" x={57} y={375}/><He x={205} y={1170} color={TEAL} bold>תאים נבחרים: חזרה או התמיינות</He>
 <S d="M345 1119 H391 V1200 H105 M105 1200 H315" c={TEAL} w={2.4}/><A d="M105 1200 V1250" x={105} y={1250} a={90}/><A d="M315 1200 V1250" x={315} y={1250} a={90}/>
 <GcB x={105} y={1292} id={id} r={24}/><Plasma x={315} y={1292} id={id}/><He x={105} y={1352} bold>תא B זיכרון</He><He x={315} y={1352} bold>תא פלזמה</He>
 <He x={210} y={1418} size={21} bold>דמיון לתאים בשלבי ההתמיינות</He>
 <He x={210} y={1460}>Burkitt · centroblasts באזור הכהה</He><He x={210} y={1497}>לימפומה פוליקולרית ו־GCB-DLBCL</He><He x={210} y={1527}>דומות לתאי המרכז הנבטי</He><He x={210} y={1570}>ABC-DLBCL · ביציאה לכיוון פלזמה</He>
 <He x={210} y={1622} color={MUTED}>בלימפומה פוליקולרית: פגיעה מוקדמת</He><He x={210} y={1652} color={MUTED}>במח העצם · RAG / V(D)J</He>
 </>:<>
 <Title m={m}>המרכז הנבטי: מחזור של שינוי וברירה</Title>
 <GcB x={105} y={104} id={id} r={25}/><He x={300} y={101} bold>תא B נאיבי</He><He x={300} y={132}>הפעלה באנטיגן ובעזרת T</He><A d="M105 146 V161 H180 V217" x={180} y={217} a={90}/>
 <path d="M45 232 Q180 180 359 230 V597 Q175 640 45 575Z" fill="#e7edf9"/><path d="M359 230 Q550 174 735 237 V628 Q550 708 359 650Z" fill="#e9f4e9"/>
 <GcDark x={50} y={252} id={id} m={false}/><GcLight x={379} y={252} id={id} m={false}/>
 <A d="M312 365 H464" x={464} y={365}/><He x={388} y={340}>מעבר לברירה</He>
 <A d="M453 664 Q330 706 218 585" x={218} y={585} a={218}/><He x={270} y={698} color={TEAL}>חזרה לסבב נוסף</He>
 <A d="M509 347 V323 H813 V275" x={813} y={275} a={270}/><A d="M813 323 V454" x={813} y={454} a={90}/><Plasma x={813} y={235} id={id}/><GcB x={813} y={496} id={id} r={25}/><He x={813} y={174} bold>תא פלזמה</He><He x={813} y={553} bold>תא B זיכרון</He>
 <He x={450} y={730} size={21} bold>דמיון לתאים בשלבי ההתמיינות</He>
 <He x={180} y={774}>Burkitt · האזור הכהה</He><He x={466} y={774}>לימפומה פוליקולרית ו־GCB-DLBCL</He><He x={790} y={774}>ABC-DLBCL</He>
 <He x={180} y={805}>דמוי centroblasts</He><He x={466} y={805}>דומות לתאי המרכז הנבטי</He><He x={790} y={805}>ביציאה לכיוון פלזמה</He>
 <He x={450} y={850} color={MUTED}>בלימפומה פוליקולרית: פגיעה ראשונה לרוב במח העצם · RAG / V(D)J</He>
 </>}/>;}


export const pulseModel={currentUA:20,phaseUS:200,chargeNC:20*200/1000,netNC:0};
function InterfaceHalf({x,y,id,far=false,m=false}:{x:number;y:number;id:string;far?:boolean;m?:boolean}){const w=m?180:380,mid=w*.4;return <g transform={`translate(${x} ${y})`}><He x={w/2} y={0} size={21} bold>{far?"העברה Faradaic":"העברה קיבולית"}</He><rect x={5} y={45} width={mid} height={140} rx={10} fill={`url(#${id}-metal)`}/><rect x={mid+5} y={45} width={w-mid-10} height={140} rx={10} fill="#edf6fb"/><S d={`M${mid+5} 45 V185`} c="#7f9bb0" w={2}/>{[0,1,2,3].map(i=><g key={i}><La x={mid-15} y={69+i*32} color={BLUE}>−</La>{!far&&<La x={mid+26} y={69+i*32} color={ORANGE}>+</La>}</g>)}{far?<><A d={`M${mid-1} 111 H${w-26}`} x={w-26} y={111} c={PURPLE}/><circle cx={w-28} cy={79} r={10} fill="#d7cae7"/><circle cx={w-28} cy={150} r={10} fill="#b4a0cd"/></>:<S d={`M${mid+47} 60 V170`} c="#abc3d6" dash/>}<He x={mid/2} y={217}>מתכת</He><He x={(mid+w)/2} y={217}>רקמה</He><He x={w/2} y={253}>{far?"חמצון–חיזור בממשק":"שכבה חשמלית כפולה"}</He><He x={w/2} y={283}>{far?"מעבר אלקטרונים בתגובה":"ללא מעבר אלקטרונים"}</He></g>;}
function Electrode(){return <Responsive name="העברת מטען ופולס דו פאזי" h={685} mh={950} draw={(m,id)=>{const py=m?480:422,px=m?62:162,pw=m?305:580,zero=py+80,amp=m?62:66,tx=(t:number)=>px+t/600*pw,iy=(i:number)=>zero-i/pulseModel.currentUA*amp;const I=pulseModel.currentUA,T=pulseModel.phaseUS;const pts=[[0,0],[50,0],[50,-I],[50+T,-I],[50+T,I],[50+2*T,I],[50+2*T,0],[600,0]],d=pts.map(([t,i],k)=>`${k?"L":"M"}${tx(t)} ${iy(i)}`).join(' ');return <><Title m={m}>מטען בממשק אלקטרודה–רקמה</Title><InterfaceHalf x={m?15:35} y={88} id={id} m={m}/><InterfaceHalf x={m?225:485} y={88} id={id} far m={m}/><He x={m?210:450} y={m?428:391} bold>פולס דו־פאזי מאוזן מטען</He><S d={`M${px} ${py-14} V${py+amp*2+15} M${px-8} ${zero} H${px+pw+8}`} c={MUTED}/><rect x={tx(50)} y={zero} width={tx(250)-tx(50)} height={amp} fill="#dbeaf7"/><rect x={tx(250)} y={zero-amp} width={tx(450)-tx(250)} height={amp} fill="#eee3f4"/><S d={d} c={BLUE} w={2.8}/><La x={px-28} y={zero+6}>0</La><La x={px-28} y={zero-amp+6}>20</La><La x={px-28} y={zero+amp+6}>−20</La><La x={m?105:88} y={py-26}>I (µA)</La><La x={m?326:808} y={zero+34}>t (µs)</La>{[0,200,400].map(t=><La key={t} x={tx(t)} y={py+amp*2+47}>{t}</La>)}<La x={m?210:450} y={m?760:626} bold>{`Q = I·Δt = ±${pulseModel.chargeNC} nC; ΣQ = ${pulseModel.netNC}`}</La><He x={m?210:450} y={m?800:657} color={RED}>איזון מטען אינו מבטיח בטיחות לכל פאזה</He>{m&&<><He x={210} y={845}>20 µA · 200 µs בכל פאזה</He><He x={210} y={880} color={MUTED}>ערכים וסדר הפאזות להמחשה</He></>}</>;}}/>;}

function ImplantHardware({x,y,id}:{x:number;y:number;id:string}){
 return <g transform={`translate(${x} ${y})`}>
 <He x={205} y={0} size={22} bold>מצליל לאות חשמלי</He>
 <path d="M73 72 C46 53 24 83 36 124 C43 149 57 142 59 121 C58 104 71 99 78 110" fill={`url(#${id}-pink)`} stroke="#b68479" strokeWidth={2}/>
 <path d="M35 73 Q20 62 17 86 L17 126 Q18 144 31 141 L34 96 Q35 85 45 89" fill={`url(#${id}-metal)`} stroke="#72899c" strokeWidth={2}/><circle cx={24} cy={82} r={3} fill={INK}/>
 <S d="M23 129 Q6 166 75 164 Q122 162 134 115" c="#72899c" w={3}/>
 <ellipse cx={146} cy={94} rx={28} ry={35} fill={`url(#${id}-metal)`} stroke="#72899c" strokeWidth={2}/><ellipse cx={146} cy={94} rx={16} ry={23} fill="#a9b9c5"/>
 <rect x={197} y={54} width={19} height={99} rx={8} fill={`url(#${id}-pink)`}/><S d="M202 54 V153" c="#b68479"/>
 <rect x={239} y={66} width={47} height={70} rx={16} fill={`url(#${id}-metal)`} stroke="#72899c" strokeWidth={2}/><ellipse cx={261} cy={88} rx={13} ry={13} fill="#b9c8d1"/>
 <A d="M178 94 H231" x={231} y={94} c={BLUE}/><S d="M184 75 Q193 82 184 89 M184 101 Q193 108 184 115" c={BLUE}/>
 <He x={113} y={37}>מיקרופון מאחורי האוזן</He><S d="M24 47 V72"/>
 <He x={61} y={203} bold>מעבד דיבור</He><He x={61} y={234}>פיצול לתחומי תדר</He><S d="M28 152 V178"/>
 <He x={169} y={265}>סליל משדר ומגנט</He><S d="M146 131 V242"/>
 <He x={331} y={176} bold>מקלט־ממריץ</He><He x={331} y={206}>מתחת לעור</He><S d="M281 130 L311 151"/>
 <He x={294} y={37}>קישור RF דרך העור</He><S d="M208 45 V57"/>
 <S d="M262 138 V267" c={TEAL} w={4}/>
 </g>;
}
function CochleaLocator({x,y,id}:{x:number;y:number;id:string}){
 const pts=Array.from({length:150},(_,i)=>{const t=i/149*4.2*Math.PI,r=69-i/149*60;return [Math.cos(t)*r,Math.sin(t)*r*.77];}),d=pts.map(([a,b],i)=>`${i?'L':'M'}${a} ${b}`).join(' ');
 return <g transform={`translate(${x} ${y})`}><path d={d} fill="none" stroke="#ba8f87" strokeWidth={24} strokeLinecap="round"/><path d={d} fill="none" stroke={`url(#${id}-pink)`} strokeWidth={20} strokeLinecap="round"/><path d={pts.slice(0,91).map(([a,b],i)=>`${i?'L':'M'}${a} ${b+3}`).join(' ')} fill="none" stroke={TEAL} strokeWidth={3} strokeLinecap="round"/><path d="M-15 1 L-95 30 L-93 51 L-9 18Z" fill={`url(#${id}-gold)`} stroke={GOLD} strokeWidth={1.3}/></g>;
}
function CochlearCutaway({x,y,id,m}:{x:number;y:number;id:string;m:boolean}){
 const w=m?360:720,h=m?270:240,by=h*.40,ay=h*.63,gy=h+35;
 const contacts=Array.from({length:8},(_,i)=>({x:55+i*(w-132)/7,y:ay-8*Math.sin(i/7*Math.PI)}));
 return <g transform={`translate(${x} ${y})`}>
 <path d={`M15 33 Q${w*.5} -10 ${w-22} 37 Q${w+12} ${h*.45} ${w-7} ${h-24} Q${w*.45} ${h+30} 10 ${h-8}Z`} fill={`url(#${id}-pink)`} stroke="#b9887e" strokeWidth={2}/>
 <path d={`M27 45 Q${w*.52} 6 ${w-28} 49 L${w-22} ${by} Q${w*.5} ${by-15} 27 ${by+4}Z`} fill="#e7f3fa"/>
 <path d={`M27 ${by+5} Q${w*.5} ${by-17} ${w-22} ${by} L${w-19} ${h-33} Q${w*.52} ${h+6} 27 ${h-23}Z`} fill="#fff5dc"/>
 <path d={`M27 ${by-23} Q${w*.55} ${by-54} ${w-22} ${by-24} L${w-22} ${by} Q${w*.5} ${by-15} 27 ${by+4}Z`} fill="#eadcf2" stroke="#ad94c0" strokeWidth={1.1}/>
 <S d={`M27 ${by+4} Q${w*.5} ${by-15} ${w-22} ${by}`} c={PURPLE} w={3}/>
 {[.22,.36,.50,.64,.78].map((f,i)=><g key={i} transform={`translate(${w*f} ${by-9})`}><path d="M-7 0 L-6 -18 Q0 -27 6 -18 L7 0Z" fill="#b2a6bd"/><S d="M-4 -20 V-28 M0 -22 V-30 M4 -20 V-28" c="#897293" w={1}/></g>)}
 <ellipse cx={18} cy={ay+6} rx={12} ry={19} fill="#a97872" stroke="#865d60" strokeWidth={1.8}/>
 <path d={`M-12 ${ay+9} Q25 ${ay+10} 55 ${ay} Q${w*.52} ${ay-18} ${w-64} ${ay-3}`} fill="none" stroke="#156b64" strokeWidth={10} strokeLinecap="round"/>
 <path d={`M-12 ${ay+7} Q25 ${ay+8} 55 ${ay-2} Q${w*.52} ${ay-20} ${w-64} ${ay-5}`} fill="none" stroke="#56afa3" strokeWidth={4} strokeLinecap="round"/>
 {contacts.map((p,i)=><g key={i}><ellipse cx={p.x} cy={p.y} rx={5} ry={6} fill="#f7d687" stroke={GOLD} strokeWidth={1.3}/>{i%2===0&&<path d={`M${p.x-8} ${p.y-12} Q${p.x-16} ${p.y} ${p.x-8} ${p.y+12}`} fill="none" stroke="#bf984c" strokeWidth={1.3}/>}</g>)}
 <path d={`M27 ${h-18} Q${w*.5} ${h+4} ${w-24} ${h-31} L${w-24} ${h+58} Q${w*.5} ${h+85} 27 ${h+65}Z`} fill="#eadbc9"/>
 {contacts.filter((_,i)=>i%2===0).map((p,i)=>{const sx=p.x+10;return <g key={i}><S d={`M${p.x+4} ${p.y+14} Q${sx+15} ${h-7} ${sx} ${gy}`} c={GOLD} w={2}/><ellipse cx={sx} cy={gy} rx={10} ry={8} fill={`url(#${id}-gold)`} stroke={GOLD} strokeWidth={1.3}/><S d={`M${sx+10} ${gy} Q${w*.73} ${h+78} ${w+8} ${h+53}`} c={GOLD} w={2}/></g>;})}
 <path d={`M${w-5} ${h+42} L${w+25} ${h+39} L${w+25} ${h+63} L${w-5} ${h+66}Z`} fill={`url(#${id}-gold)`}/>
 </g>;
}
function Cochlear(){return <Responsive name="שתל שבלול: חומרה, חתך scala tympani ונוירוני הגנגליון הספירלי" h={920} mh={1570} draw={(m,id)=>{const x=m?25:90,y=m?830:430,w=m?360:720,h=m?270:240,by=y+h*.4,ay=y+h*.63;return <>
 <Title m={m}>שתל שבלול: מצליל לעצב</Title>
 <ImplantHardware x={m?5:20} y={m?91:95} id={id}/>
 <CochleaLocator x={m?235:702} y={m?487:185} id={id}/>
 <He x={m?210:681} y={m?403:83} bold>השבלול ומערך האלקטרודות</He>
 <He x={m?210:662} y={m?607:315}>פרישה להמחשת החתך</He>
 <S d={m?"M235 555 V570 H395 V806":"M702 248 V270 H837 V404"} dash c="#b2978f"/>
 <S d={m?`M267 358 H12 V${ay+9} H13`:`M282 362 V388 H38 V${ay+9} H78`} c={TEAL} w={4}/>
 <He x={m?210:450} y={m?683:379} size={22} bold>המערך ב־scala tympani</He>
 <He x={m?105:173} y={m?754:410} color={ORANGE} bold>בסיס · תדר גבוה</He><He x={m?310:737} y={m?789:410} color={BLUE} bold>קצה · תדר נמוך</He>
 <CochlearCutaway x={x} y={y} id={id} m={m}/>
 <La x={x+w*.5} y={y+53} color={BLUE}>scala vestibuli</La>
 <La x={x+w*.66} y={ay-26} color={TEAL}>scala tympani</La><He x={x+w*.23} y={ay-26} color={GOLD}>מגעים</He><S d={`M${x+w*.23} ${ay-18} L${x+55+2*(w-132)/7} ${ay-8}`} c={GOLD}/>
 {m?<>
 <He x={210} y={1258} bold>הממברנה הבזילרית</He><S d={`M386 ${by} H408 V1238 H325`} c={PURPLE}/>
 <He x={210} y={1300}>כניסה דרך החלון העגול</He><S d={`M41 ${ay+26} H18 V1282 H80`} c="#a97872"/>
 <He x={210} y={1353} bold>גופי תאי הגנגליון הספירלי</He><He x={210} y={1383}>בתוך ה־modiolus</He><S d="M87 1168 V1325" c={GOLD}/>
 <He x={210} y={1432}>האקסונים יוצרים את העצב השמיעתי</He><S d="M409 1151 V1412 H377" c={GOLD}/>
 <He x={210} y={1494} color={MUTED}>המגעים מגרים נוירונים שנותרו</He><He x={210} y={1528} color={MUTED}>קיצור האורך ומספר המגעים להמחשה</He>
 </>:<>
 <He x={305} y={738} bold>הממברנה הבזילרית</He><S d={`M${x+202} ${by+2} H69 V717 H179`} c={PURPLE}/>
 <He x={714} y={748}>כניסה דרך החלון העגול</He><S d={`M${x+18} ${ay+28} H55 V777 H808 V757`} c="#a97872"/>
 <He x={285} y={809} bold>גופי תאי הגנגליון הספירלי ב־modiolus</He><S d="M491 706 V782 H430" c={GOLD}/>
 <He x={700} y={809}>האקסונים · העצב השמיעתי</He><S d="M839 725 V789 H826" c={GOLD}/>
 <He x={450} y={858}>המערך מתחת לממברנה; הגירוי מפעיל נוירונים שנותרו</He><He x={450} y={894} color={MUTED}>השבלול מוצג פרוש; קיצור האורך ומספר המגעים להמחשה</He>
 </>}
 </>;}}/>;}


function Ascus({x,y,id,genotypes}:{x:number;y:number;id:string;genotypes:string[]}){return <g transform={`translate(${x} ${y})`}><rect x={-48} y={-112} width={96} height={224} rx={48} fill="#f2eee1" stroke="#baa677" strokeWidth={1.7}/>{genotypes.map((g,i)=><g key={i}><ellipse cx={0} cy={-78+i*52} rx={35} ry={22} fill={`url(#${id}-${g==="AB"||g==="ab"?"blue":"pink"})`} stroke={g==="AB"||g==="ab"?BLUE:ORANGE} strokeWidth={1.2}/><La x={0} y={-72+i*52} bold>{g}</La></g>)}</g>;}
function Tetrads(){return <Responsive name="הזדווגות שמרים ושלושת סוגי הטטרדות" h={755} mh={1120} draw={(m,id)=>{const row=m?660:430;return <><Title m={m}>ממיוזה אחת — ארבעה נבגים</Title><La x={m?210:450} y={72} italic>Saccharomyces cerevisiae</La><g transform={`translate(${m?0:10} 118)`}><Cell x={70} y={55} id={id} bud/><Cell x={157} y={55} id={id} tone="purple" bud/><La x={70} y={108}>MATa</La><La x={157} y={108}>MATα</La><La x={114} y={61}>×</La><A d={m?"M201 55 H265":"M211 55 H316"} x={m?265:316} y={55}/><Cell x={m?317:368} y={55} id={id} r={34}/><La x={m?317:368} y={115}>a/α</La><He x={m?317:368} y={145}>דיפלואיד</He><He x={114} y={145}>הכלאת AB × ab</He>{m?<><A d="M317 163 V240 H210" x={210} y={240} a={180}/><He x={210} y={204}>מיוזה וספורולציה</He><g transform="translate(148 257)"><ellipse cx={34} cy={27} rx={72} ry={62} fill="#f2eee1" stroke="#baa677" strokeWidth={1.7}/>{[[0,0],[68,0],[0,55],[68,55]].map(([x,y],i)=><Cell key={i} x={x} y={y} id={id} r={20}/>)}</g><He x={210} y={368}>שק עם ארבעה נבגים הפלואידיים</He></>:<><A d="M425 55 H610" x={610} y={55}/><He x={521} y={25}>מיוזה וספורולציה</He><ellipse cx={712} cy={55} rx={80} ry={61} fill="#f2eee1" stroke="#baa677"/>{[[-30,-22],[28,-22],[-30,23],[28,23]].map(([x,y],i)=><Cell key={i} x={712+x} y={55+y} id={id} r={21}/>)}<He x={712} y={145}>ארבעה נבגים הפלואידיים</He></>}</g>{[["PD",["AB","AB","ab","ab"]],["NPD",["Ab","Ab","aB","aB"]],["TT",["AB","ab","Ab","aB"]]].map(([name,gs],i)=>{const x=m?72+i*138:165+i*285;return <g key={String(name)}><La x={x} y={row-140} size={23} bold>{String(name)}</La><Ascus x={x} y={row} id={id} genotypes={gs as string[]}/><He x={x} y={row+149}>{i===0?"שילובים הוריים":i===1?"רקומביננטיים":"ארבעת הסוגים"}</He></g>;})}<He x={m?210:450} y={m?849:628} bold>עודף גדול של PD על NPD תומך בתאחיזה</He><La x={m?210:450} y={m?893:670}>RF = (NPD + TT/2)/N</La><La x={m?210:450} y={m?940:710}>Perkins: 100×(TT/2 + 3NPD)/N</La>{m&&<><He x={210} y={981}>N הוא מספר הטטרדות</He><He x={210} y={1020}>בכל לוקוס מתקבל בדרך כלל יחס 2:2</He><He x={210} y={1063} color={MUTED}>האיור מציג הרכב, לא שכיחות במדגם</He></>}</>;}}/>;}

export const sgaModel={query:0.8,array:[0.9,0.75,0.85],observed:[0.72,0.2,0]};
function Plate({x,y,id,values,s=1}:{x:number;y:number;id:string;values:number[];s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-64} y={-49} width={128} height={98} rx={12} fill="#eaf0eb" stroke="#a6baae" strokeWidth={1.4}/><rect x={-58} y={-43} width={116} height={86} rx={8} fill="#f7f5e7"/>{Array.from({length:12},(_,i)=>{const v=values[i%values.length],r=10*Math.sqrt(v);return v>0?<circle key={i} cx={-42+i%4*28} cy={-26+Math.floor(i/4)*26} r={r} fill={`url(#${id}-${v<.3?"pink":"gold"})`} stroke={v<.3?RED:GOLD} strokeWidth={.7}/>:<circle key={i} cx={-42+i%4*28} cy={-26+Math.floor(i/4)*26} r={8} fill="none" stroke="#cbbfa7" strokeDasharray="2 3"/>;})}</g>;}
function Sga(){return <Responsive name="סריקת SGA ואינטראקציות גנטיות" h={790} mh={1450} draw={(m,id)=>{const p=m?[[105,152],[315,152],[315,375],[105,375],[105,595]]:[[93,179],[283,179],[473,179],[663,179],[810,179]],expected=sgaModel.array.map(w=>w*sgaModel.query);return <><Title m={m}>ממוטנטים מסומנים לצמיחת כפולים</Title>{p.map(([x,y],i)=><g key={i}><He x={x} y={y-67} bold>{["הכלאה","בחירת דיפלואידים","ספורולציה","בחירת MATa","שתי המחיקות"][i]}</He>{i===0?<><Cell x={x-19} y={y} id={id} r={22}/><Cell x={x+24} y={y} id={id} r={22} tone="purple"/></>:i===1?<Cell x={x} y={y} id={id} r={35}/>:i===2?<g>{[[-22,-20],[22,-20],[-22,20],[22,20]].map(([a,b],k)=><Cell key={k} x={x+a} y={y+b} id={id} r={18}/>)}</g>:<Plate x={x} y={y} id={id} values={i===3?[.9,.8,.9]:sgaModel.observed} s={.75}/>}<He x={x} y={y+75}>{["query × אוסף","שתי עמידויות","מיוזה","סמן תזונתי","מדידת צמיחה"][i]}</He></g>)}{m?<><A d="M155 152 H265" x={265} y={152}/><A d="M315 248 V275" x={315} y={275} a={90}/><A d="M264 375 H157" x={157} y={375} a={180}/><A d="M105 470 V495" x={105} y={495} a={90}/></>:<>{[0,1,2,3].map(i=><A key={i} d={`M${p[i][0]+54} 179 H${p[i+1][0]-54}`} x={p[i+1][0]-54} y={179}/>)}</>}<g transform={`translate(0 ${m?725:302})`}><La x={m?210:450} y={0} size={m?18:20}>MATα qΔ::natMX × MATa xΔ::kanMX</La><He x={m?210:450} y={35}>סלקציה לצאצאי MATa · סילוק הורים ודיפלואידים</He><La x={m?210:450} y={70}>STE2pr–SpHIS5 · qΔ xΔ</La><He x={m?210:450} y={118} bold>צמיחה צפויה לעומת נצפית</He><La x={m?210:450} y={152}>Wexpected = WA×WB</La>{[0,1,2].map(i=>{const x=m?74+i*136:185+i*260;return <g key={i}><circle cx={x} cy={230} r={40*Math.sqrt(expected[i])} fill={`url(#${id}-gold)`} stroke={GOLD} strokeWidth={1.5}/>{sgaModel.observed[i]>0?<circle cx={x} cy={326} r={40*Math.sqrt(sgaModel.observed[i])} fill={`url(#${id}-${i?"pink":"gold"})`} stroke={i?RED:GOLD} strokeWidth={1.5}/>:<circle cx={x} cy={326} r={29} fill="none" stroke={RED} strokeDasharray="4 5"/>}<La x={x} y={287}>{`${expected[i].toFixed(2)} / ${sgaModel.observed[i].toFixed(2)}`}</La><He x={x} y={385}>{["לפי הצפוי","פגיעה בצמיחה","קטלני"][i]}</He></g>;})}<He x={m?210:450} y={m?439:423} color={MUTED}>למעלה: צפוי · למטה: נצפה · השטח יחסי ל־W</He></g>{!m&&<La x={450} y={765}>natMX: nourseothricin · kanMX: G418</La>}{m&&<><La x={210} y={1250}>WA = 0.8; WB = 0.9, 0.75, 0.85</La><He x={210} y={1290}>כל מוטנט יחיד חי בדוגמה</He><He x={210} y={1330}>המיקום במערך נשמר לאורך הסריקה</He><La x={210} y={1370}>natMX: nourseothricin</La><La x={210} y={1407}>kanMX: G418</La></>}</>;}}/>;}

function Head({x,y,id,s=1}:{x:number;y:number;id:string;s?:number}){return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-35 88 Q-32 135 -38 250 L38 250 Q32 135 35 88Z" fill={`url(#${id}-green)`} stroke={GREEN} strokeWidth={2}/><S d="M-35 139 H35 M-35 188 H35 M0 91 V249" c="#91ad78" w={1.2}/><path d="M-120 20 C-139 -131 -55 -173 31 -157 C121 -145 149 -61 117 23 Q0 65 -120 20Z" fill={`url(#${id}-gold)`} stroke="#9c924f" strokeWidth={2.8}/><path d="M-110 4 C-125 -116 -48 -157 29 -145 C110 -132 135 -56 107 7 Q0 40 -110 4Z" fill="#fff1b6" stroke="#d9bb77" strokeWidth={1.3}/>{[[-66,-70],[-16,-102],[45,-83],[72,-40],[-54,-25],[14,-49]].map(([a,b],i)=><g key={i}><Protein x={a} y={b} id={id} tone="purple" s={.18}/><circle cx={a+16} cy={b+14} r={4} fill="#d3aa42" opacity={.7}/></g>)}{Array.from({length:7},(_,i)=>{const a=-105+i*30;return <g key={i}><path d={`M${a} 18 Q${a+15} 5 ${a+30} 18 V53 Q${a+15} 70 ${a} 53Z`} fill={`url(#${id}-green)`} stroke={GREEN} strokeWidth={1.2}/><ellipse cx={a+15} cy={40} rx={6} ry={8} fill="#a3aa71"/></g>;})}<ellipse cy={83} rx={52} ry={18} fill={`url(#${id}-green)`} stroke={GREEN} strokeWidth={1.5}/></g>;}
function Trichome(){return <Responsive name="חתך בטריכומה בלוטית של קנאביס" h={690} mh={1050} draw={(m,id)=>{const cx=m?210:431,cy=m?390:302;return <><Title m={m}>טריכומה בלוטית בעלת גבעול</Title><La x={m?210:450} y={73} italic>Cannabis sativa</La><g transform={`translate(${m?0:30} ${m?95:110})`}><path d="M20 91 Q53 12 132 3 Q141 71 92 113 Q59 133 20 91Z" fill={`url(#${id}-green)`} stroke={GREEN}/><S d="M25 95 Q70 74 123 14" c={GREEN}/>{[[60,59],[90,43],[99,78]].map(([x,y],i)=><g key={i}><S d={`M${x} ${y} l-4 -13`} c={GREEN}/><circle cx={x-4} cy={y-17} r={6} fill="#d8c17d" stroke={GOLD}/></g>)}<He x={m?230:79} y={m?47:152}>חפה בתפרחת נקבית</He></g><Head x={cx} y={cy} id={id} s={m?1:1.12}/>{m?<><He x={210} y={217} bold>קוטיקולה</He><S d="M264 226 L296 283" c={GOLD}/><He x={315} y={563} bold>תאי הפרשה</He><He x={315} y={592}>בראש הבלוטי</He><S d="M151 459 V531 H287" c={GREEN}/><He x={210} y={699}>גבעול</He><S d="M254 677 L246 620" c={GREEN}/><La x={210} y={755} color={PURPLE} bold>THCA synthase</La><He x={210} y={790}>מופרש לחלל האגירה</He><S d="M318 733 H374 V327 H284" c={PURPLE}/><He x={210} y={858} bold>חלל אגירה מתחת לקוטיקולה</He><He x={210} y={893}>שרף וחומצות קנבינואידיות</He><He x={210} y={953}>החלל מופרד מהציטופלזמה</He><He x={210} y={995} color={MUTED}>חתך מוגדל · ללא קנה מידה</He></>:<><He x={721} y={156} bold>קוטיקולה</He><S d="M653 165 H568 L527 195" c={GOLD}/><He x={730} y={250} bold>חלל אגירה תת־קוטיקולרי</He><He x={730} y={281}>שרף וחומצות קנבינואידיות</He><S d="M617 288 H562" c={GOLD}/><La x={151} y={345} bold color={PURPLE}>THCA synthase</La><He x={151} y={377}>מופרש לחלל האגירה</He><S d="M228 331 H270 L333 262" c={PURPLE}/><He x={734} y={386} bold>תאי הפרשה</He><S d="M654 377 H558 L526 351" c={GREEN}/><He x={734} y={470}>גבעול</He><S d="M680 460 H481" c={GREEN}/><He x={450} y={637} color={MUTED}>חלל האגירה מופרד מהציטופלזמה · חתך מוגדל ללא קנה מידה</He></>}</>;}}/>;}

function Metabolite({x,y,id,label,w=120,tone="teal"}:{x:number;y:number;id:string;label:string;w?:number;tone?:string}){
 const c=tone==="gold"?GOLD:tone==="purple"?PURPLE:tone==="pink"?RED:TEAL;
 return <g><rect x={x-w/2+2} y={y-22} width={w} height={52} rx={17} fill="#dbe2e9" opacity={.55}/><rect x={x-w/2} y={y-26} width={w} height={52} rx={17} fill={`url(#${id}-${tone})`} stroke={c} strokeWidth={1.5}/><La x={x} y={y+7} size={21} color={c} bold>{label}</La></g>;
}
function Pathway(){return <Responsive name="ביוסינתזת קנבינואידים, דקרבוקסילציה וחמצון THC" h={860} mh={1460} draw={(m,id)=>{const branches=[{acid:"THCA",enzyme:"THCA synthase",neutral:"THC"},{acid:"CBDA",enzyme:"CBDA synthase",neutral:"CBD"},{acid:"CBCA",enzyme:"CBCA synthase",neutral:"CBC"}];return <>
 <Title m={m}>ממוצא משותף לשלושה ענפים</Title>
 {m?<>
 <He x={210} y={84} color={GOLD}>מקור פוליקטידי</He>
 <Metabolite x={210} y={132} id={id} w={255} label="hexanoyl-CoA" tone="gold"/><La x={210} y={183} size={23}>+</La><Metabolite x={210} y={226} id={id} w={255} label="3 malonyl-CoA" tone="gold"/>
 <A d="M65 226 H27 V410 H90" x={90} y={410}/>
 <La x={236} y={297} color={PURPLE}>olivetol synthase · type III PKS</La><He x={236} y={328}>הארכת השרשרת</He><La x={236} y={362} color={PURPLE}>olivetolic acid cyclase · OAC</La><He x={236} y={391}>סגירת טבעת</He>
 <Metabolite x={210} y={435} id={id} label="olivetolic acid" w={220} tone="gold"/>
 <Metabolite x={338} y={514} id={id} label="GPP" w={98} tone="gold"/>
 <A d="M210 466 V597" x={210} y={597} a={90}/><S d="M338 545 V570 H210" c={TEAL} w={2.4}/>
 <La x={132} y={518} color={TEAL}>CBGA synthase</La><He x={116} y={551}>prenyltransferase</He><He x={111} y={581}>ממברנלי</He>
 <Metabolite x={210} y={634} id={id} label="CBGA" w={140}/>
 <S d="M210 666 V697 M70 697 H350" c={TEAL} w={2.4}/>
 {branches.map((b,i)=>{const x=70+i*140;return <g key={b.acid}><A d={`M${x} 697 H${x-57} V845 H${x} V856`} x={x} y={856} a={90}/><La x={x} y={763} color={PURPLE}>{b.acid}</La><La x={x} y={795} color={PURPLE}>synthase</La><Metabolite x={x} y={895} id={id} label={b.acid} w={105} tone="purple"/><A d={`M${x} 929 V946 H${[15,280,405][i]} V1055 H${x} V1077`} x={x} y={1077} a={90} c={ORANGE}/><Metabolite x={x} y={1116} id={id} label={b.neutral} w={105} tone="gold"/></g>;})}
 <He x={155} y={975} bold>חימום</He><He x={155} y={1008}>דקרבוקסילציה</He><La x={155} y={1041} color={ORANGE}>−CO₂</La>
 <A d="M70 1151 V1323" x={70} y={1323} a={90} c={RED}/><Metabolite x={70} y={1363} id={id} label="CBN" w={105} tone="pink"/>
 <He x={257} y={1223} color={RED} bold>חמצון של THC</He><He x={257} y={1259}>אוויר · אור · זמן</He><He x={257} y={1295}>תהליך לא אנזימטי</He>
 <He x={210} y={1430} color={MUTED}>החצים אינם מציינים קצב או תפוקה</He>
 </>:<>
 <He x={165} y={85} color={GOLD}>מקור פוליקטידי</He><Metabolite x={165} y={132} id={id} label="hexanoyl-CoA" w={230} tone="gold"/><La x={165} y={179} size={23}>+</La><Metabolite x={165} y={221} id={id} label="3 malonyl-CoA" w={230} tone="gold"/>
 <A d="M43 221 H22 V349 H44" x={44} y={349}/>
 <La x={202} y={280} color={PURPLE}>olivetol synthase · type III PKS</La><La x={202} y={311} color={PURPLE}>olivetolic acid cyclase · OAC</La>
 <Metabolite x={165} y={359} id={id} label="olivetolic acid" w={220} tone="gold"/>
 <Metabolite x={409} y={132} id={id} label="GPP" w={110} tone="gold"/>
 <S d="M409 166 V199 H364 V324" c={TEAL} w={2.4}/><A d="M284 359 H337" x={337} y={359}/><A d="M364 324 V325" x={364} y={325} a={90}/>
 <Metabolite x={409} y={359} id={id} label="CBGA" w={125}/>
 <La x={219} y={436} color={TEAL}>CBGA synthase</La><He x={219} y={469}>prenyltransferase ממברנלי</He><S d="M300 408 L325 371" c={TEAL}/>
 <S d="M478 359 H501 V191 M501 359 V659" c={TEAL} w={2.4}/>
 {branches.map((b,i)=>{const y=[191,459,659][i];return <g key={b.acid}><A d={`M501 ${y} H558`} x={558} y={y}/><La x={619} y={y-54} color={PURPLE}>{b.enzyme}</La><Metabolite x={619} y={y} id={id} label={b.acid} w={107} tone="purple"/><A d={`M681 ${y} H748`} x={748} y={y} c={ORANGE}/><Metabolite x={816} y={y} id={id} label={b.neutral} w={114} tone="gold"/><La x={715} y={y-17} color={ORANGE}>−CO₂</La><He x={735} y={y+62}>חימום</He></g>;})}
 <A d="M816 225 V324" x={816} y={324} a={90} c={RED}/><Metabolite x={816} y={361} id={id} label="CBN" w={114} tone="pink"/>
 <He x={647} y={293} color={RED} bold>חמצון</He><He x={647} y={324}>אוויר · אור · זמן</He><He x={647} y={355}>תהליך לא אנזימטי</He>
 <He x={206} y={564} bold>שלושה אנזימי סיום מקבילים</He><He x={206} y={602}>ברקמה טרייה מצטברות בעיקר</He><He x={206} y={633}>הצורות החומציות</He>
 <He x={450} y={784}>בחימום מתרחשת דקרבוקסילציה בשלושת הענפים</He><He x={450} y={826} color={MUTED}>צורות המטבוליטים מפושטות · החצים אינם מציינים קצב או תפוקה</He>
 </>}
 </>;}}/>;}


export const SHARED_BIU_GAPS_FIGURES:Record<string,{el:()=>React.ReactElement;captionHe:string}>={
 "sh-bcr-abl":{el:Bcr,captionHe:"טרנסלוקציה הדדית בין כרומוזומים 9 ו־22 יוצרת את גן האיחוי BCR-ABL1 בכרומוזום Philadelphia ואת הקינאז הפעיל ללא הבקרה הרגילה. imatinib נקשר לכיס ATP ומייצב קינאז לא פעיל; צורות החלבון וממדי המקטעים מפושטים. סכמטי."},
 "sh-germinal-center":{el:Germinal,captionHe:"לאחר הפעלה, תאי B עוברים חלוקה ומוטציות באזור הכהה וברירה בעזרת FDC ותאי Tfh באזור הבהיר, וחוזרים לסבב נוסף או יוצאים לתאי פלזמה ולתאי זיכרון. הדמיון ללימפומות מתייחס לשלב ההתמיינות; הפגיעה הראשונה בלימפומה פוליקולרית נוצרת לרוב קודם לכן במח העצם. סכמטי."},
 "sh-electrode-interface":{el:Electrode,captionHe:"בהעברה קיבולית מצטברים מטענים בשכבה כפולה, ובהעברה Faradaic מתרחשות תגובות חמצון–חיזור בממשק. הפולס חושב לפי 20 µA למשך 200 µs בכל פאזה, עם פאזה שלילית תחילה לצורך האיור: המטענים הם ‎−4 ו־‎+4 nC, ואיזון נטו אינו מבטיח בטיחות. נתונים להמחשה."},
 "sh-cochlear-implant":{el:Cochlear,captionHe:"המיקרופון והמעבד מעבירים מידע דרך סליל משדר למקלט־ממריץ שמתחת לעור, וממנו למערך במדרגת התוף, מתחת לממברנה הבזילרית. החתך הפרוש מראה מגעים שמגרים נוירונים של הגנגליון הספירלי, שגופי התא שלהם בציר השבלול והאקסונים שלהם יוצרים את העצב השמיעתי; הבסיס מייצג תדרים גבוהים והקצה תדרים נמוכים. סכמטי."},
 "sh-tetrad-types":{el:Tetrads,captionHe:"הכלאת הפלואידים ומיוזה בדיפלואיד a/α מאפשרות לבחון את כל ארבעת תוצריה של אותה מיוזה. בהכלאת AB עם ab, הטטרדות PD, NPD ו־TT נבדלות בצירופי האללים; הנוסחאות מתייחסות למספרי הטטרדות במדגם, ואינן סופרות כל אירוע שחלוף. סכמטי."},
 "sh-sga":{el:Sga,captionHe:"בסריקת SGA שומרים את זהות הזנים לאורך הכלאה וסלקציות עד לבחירת ההפלואידים עם שתי המחיקות. בדוגמה חושב כושר צפוי במודל כופלי עם WA=0.8 ו־WB=0.9, 0.75, 0.85; שטח כל מושבה יחסי לכושר, והערכים הנצפים הונחו להדגמת היעדר אינטראקציה, פגיעה בצמיחה וקטלניות. נתונים להמחשה."},
 "sh-trichome":{el:Trichome,captionHe:"בטריכומה הבלוטית בעלת הגבעול נמצאים תאי הפרשה וחלל אגירה מתחת לקוטיקולה, שבו נאגרים שרף וחומצות קנבינואידיות. מיקום THCA synthase בחלל האגירה מתאים לניסוי של Sirikantaramas ועמיתים משנת 2005; זהו חתך מוגדל ללא קנה מידה. סכמטי."},
 "sh-cannabinoid-pathway":{el:Pathway,captionHe:"המסלול מחבר חומרי מוצא פוליקטידיים ומקור טרפני ל־CBGA, וממנו מתפצלים שלושה ענפים אנזימטיים ליצירת חומצות קנבינואידיות. חימום גורם לדקרבוקסילציה ל־THC, ל־CBD ול־CBC, ואילו חמצון לא אנזימטי יכול להפוך THC ל־CBN. סכמטי."},
};
