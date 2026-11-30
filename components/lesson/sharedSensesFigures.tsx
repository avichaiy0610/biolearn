/* Original drawings for the three shared study units. Textbook inspection,
   computed models and review evidence: visual-lab/shared-gaps-d/. */
import type React from "react";
import { useId } from "react";
import { La, BLUE, GREEN, ORANGE, INK, MUTED } from "./biochemFigures";

const TEAL = "#187e86", PURPLE = "#7551a8", RED = "#b13d53";
const sky = "#eaf2fa", blush = "#fbe9e7";
type Child = { children: React.ReactNode };
// WebKit ignores SVG bidi isolates. Keep a separate text element per line,
// prefix Hebrew with RLM and bracket Latin/ion runs with LRM.
function bidi(s: string) {
  return "\u200f" + s.replace(/[\u200e\u200f\u2066-\u2069]/g, "").replace(/\d+(?:[.,]\d+)?[–-]\d+(?:[.,]\d+)?|[A-Za-z][A-Za-z0-9₀-₉⁰-ⁿ⁻⁺]*(?:[ /+≈×·−–-]*[A-Za-z0-9₀-₉⁰-ⁿ⁻⁺]+)*/g, v => "\u200e" + v + "\u200e");
}
function He({ x, y, children, color = INK, size = 24, bold = false }: { x: number; y: number; children: string; color?: string; size?: number; bold?: boolean }) {
  return <text x={x} y={y} direction="rtl" textAnchor="middle" fontSize={size} fill={color} fontWeight={bold ? 700 : 400} style={{ fontFamily: "var(--font-hebrew), Arial, sans-serif" }}>{bidi(children)}</text>;
}
function L({ x, y, children, color = INK, bold = false }: { x: number; y: number; children: string; color?: string; bold?: boolean }) { return <La x={x} y={y} size={24} color={color} bold={bold}>{children}</La>; }
function T({ x = 360, y = 36, children }: { x?: number; y?: number; children: string }) { return <He x={x} y={y} size={28} bold>{children}</He>; }
function S({ d, color = MUTED, w = 2, dash }: { d: string; color?: string; w?: number; dash?: string }) { return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />; }
function A({ d, end, color = INK, stop = false }: { d: string; end: [number, number, number]; color?: string; stop?: boolean }) {
  return <g><S d={d} color={color} w={2.6} /><path d={stop ? "M0 -8 V8" : "M-10 -5 L0 0 L-10 5Z"} transform={`translate(${end[0]} ${end[1]}) rotate(${end[2]})`} fill={stop ? "none" : color} stroke={color} strokeWidth={2} /></g>;
}
function Canvas({ h, label, children }: Child & { h: number; label: string }) {
  return <svg viewBox={`0 0 720 ${h}`} className="w-full h-auto" role="img" aria-label={label} style={{ display: "block", width: "100%", height: "auto", background: "#fff", borderRadius: 12, colorScheme: "light" }}><title>{label}</title>{children}</svg>;
}
function Shade({ id, light, dark }: { id: string; light: string; dark: string }) { return <linearGradient id={id} x1="0" y1="0" x2="1" y2=".65"><stop stopColor={dark} /><stop offset=".42" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>; }
function Dot({ x, y, r = 7, color = TEAL }: { x: number; y: number; r?: number; color?: string }) { return <circle cx={x} cy={y} r={r} fill={color} />; }
function Bilayer({ x, y, n, vertical = false }: { x: number; y: number; n: number; vertical?: boolean }) {
  return <g transform={`translate(${x} ${y})${vertical ? " rotate(90)" : ""}`}>
    <rect x={-4} y={0} width={n * 12} height={25} fill="#fff3cd" />
    {Array.from({ length: n }, (_, i) => <g key={i}><S d={`M${i * 12 - 2} 5 l-2 7 m6 -7 l2 7 M${i * 12 - 2} 20 l-2 -7 m6 7 l2 -7`} color="#c3a562" w={1} /><circle cx={i * 12} cy={2} r={3.4} fill="#e6cf8f" stroke="#bda268" /><circle cx={i * 12} cy={23} r={3.4} fill="#e6cf8f" stroke="#bda268" /></g>)}
  </g>;
}
function Protein({ x, y, color = PURPLE, closed = false }: { x: number; y: number; color?: string; closed?: boolean }) {
  return <g transform={`translate(${x} ${y})`}><path d="M-18 -24 Q-30 -12 -15 -5 V15 Q-26 30 -9 32 L-4 20 V-13 Q-2 -29 -18 -24Z" fill={color} stroke="#52647e" strokeWidth={1.5} /><path d="M18 -24 Q30 -12 15 -5 V15 Q26 30 9 32 L4 20 V-13 Q2 -29 18 -24Z" fill={color} stroke="#52647e" strokeWidth={1.5} />{closed && <S d="M-5 3 H5" color={RED} w={4} />}</g>;
}
function curve(f: (x: number) => number, sx: (x: number) => number, sy: (y: number) => number, a = 0, b = 1) {
  return Array.from({ length: 241 }, (_, i) => { const t = a + (b - a) * i / 240; return `${i ? "L" : "M"}${sx(t).toFixed(2)} ${sy(f(t)).toFixed(2)}`; }).join(" ");
}

function GIOverview() {
  const id = useId().replace(/:/g, "");
  return <Canvas h={790} label="איברי העיכול במבט קדמי, הפרשות והורמונים במקורם">
    <defs><Shade id={id + "t"} light="#fff4e9" dark="#e8cdbc" /><Shade id={id + "l"} light="#cb8b69" dark="#87513f" /><Shade id={id + "s"} light="#f7c9b6" dark="#c77877" /></defs>
    <T>מערכת העיכול: איברים והפרשות</T>
    <path d="M309 68 Q277 62 278 103 L272 115 L280 126 L280 155 L310 157 L313 178 Q256 183 235 217 L225 327 L242 371 L245 628 Q262 697 295 704 L322 673 L348 704 Q395 694 409 629 L413 371 L434 327 L424 217 Q403 183 345 178 L340 147 Q365 127 358 97 Q353 62 320 65Z" fill={`url(#${id}t)`} stroke="#d8bbac" strokeWidth={2} />
    <path d="M279 123 Q303 117 317 136 L321 206 L326 257" fill="none" stroke="#bc7772" strokeWidth={14} />
    <S d="M280 123 Q304 121 312 138 L316 204 L321 259" color="#fbd4bf" w={5} />
    <path d="M249 278 Q258 246 316 253 L351 268 Q323 313 247 313Z" fill={`url(#${id}l)`} stroke="#805342" strokeWidth={2.5} />
    <path d="M328 255 C351 228 379 253 383 278 C396 315 366 345 342 330 Q326 317 329 300 Q344 299 341 279Z" fill={`url(#${id}s)`} stroke="#ab6864" strokeWidth={2.5} />
    <S d="M350 268 Q375 289 357 312 M342 274 Q366 291 348 312" color="#bb8074" />
    <path d="M337 326 Q300 327 300 349 Q299 374 327 371" fill="none" stroke="#ce9378" strokeWidth={17} /><path d="M327 339 Q360 327 390 338 L379 350 Q352 353 327 349Z" fill="#f1d68f" stroke="#b79850" strokeWidth={2} />
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${333 + 10 * i} 339 l5 7 -7 1`} fill="none" stroke="#c5aa64" />)}
    <path d="M282 305 Q269 317 278 329 Q289 328 289 315Z" fill="#7d9e57" stroke="#51733d" strokeWidth={2} /><S d="M285 315 L301 335 L320 344 M304 304 V337" color="#6d8b44" w={3} />
    <path d="M259 526 L255 402 Q254 379 275 380 L375 380 Q395 379 395 401 L395 531 Q396 557 365 564 Q345 569 350 591 L329 612 V651" fill="none" stroke="#b47170" strokeWidth={24} strokeLinecap="round" />
    <path d="M259 526 L255 402 Q254 379 275 380 L375 380 Q395 379 395 401 L395 531 Q396 557 365 564 Q345 569 350 591 L329 612 V651" fill="none" stroke="#e6af9f" strokeWidth={17} strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => <S key={i} d={`M246 ${410 + i * 19} h17 M387 ${410 + i * 19} h16 M${279 + i * 16} 371 v18`} color="#b88076" />)}
    <path d="M326 371 Q365 390 359 414 Q356 429 288 422 Q275 425 288 439 L359 447 Q376 460 354 473 L290 468 Q276 471 290 487 L358 497 Q373 511 353 524 L295 518 Q277 519 290 537 Q306 553 273 530 L262 522" fill="none" stroke="#bd8b6e" strokeWidth={14} strokeLinecap="round" />
    <path d="M326 371 Q365 390 359 414 Q356 429 288 422 Q275 425 288 439 L359 447 Q376 460 354 473 L290 468 Q276 471 290 487 L358 497 Q373 511 353 524 L295 518 Q277 519 290 537 Q306 553 273 530 L262 522" fill="none" stroke="#f4c4a3" strokeWidth={9} strokeLinecap="round" />
    <ellipse cx={304} cy={143} rx={12} ry={9} fill="#d9bbd8" /><ellipse cx={295} cy={116} rx={8} ry={12} fill="#d9bbd8" />
    <He x={120} y={93} bold>פה ובלוטות הרוק</He><He x={120} y={125}>רוק · עמילאז</He><S d="M221 111 H271" />
    <He x={531} y={161}>ושט</He><S d="M328 168 H477" />
    <He x={112} y={256} bold>כבד</He><He x={112} y={287}>יצירת מרה</He><S d="M188 278 H246" />
    <He x={550} y={244} bold>קיבה</He><L x={550} y={277}>HCl</L><He x={550} y={309}>פפסינוגן · גורם פנימי</He><He x={550} y={342} color={PURPLE}>גסטרין: אנטרום הקיבה</He><S d="M388 280 H437" />
    <He x={109} y={352}>כיס המרה</He><He x={109} y={383}>אגירת מרה</He><S d="M186 344 H268" />
    <He x={550} y={406} bold>לבלב</He><He x={550} y={437}>אנזימים + HCO₃⁻</He><S d="M390 344 H424 V397 H475" />
    <He x={110} y={452} bold>תריסריון</He><He x={110} y={484} color={PURPLE}>סקרטין · CCK · GIP</He><S d="M199 439 H222 V352 H291" />
    <He x={542} y={497}>מעי צם</He><S d="M365 449 H424 V489 H479" />
    <He x={542} y={557}>מעי עקום</He><S d="M359 520 H427 V549 H474" />
    <He x={109} y={583}>מעי גס</He><S d="M183 575 H224 V518 H242" />
    <He x={530} y={648}>חלחולת</He><S d="M343 634 H467" />
    <He x={360} y={746} color={PURPLE}>סגול: הורמונים המופרשים לדם במקור המצוין</He>
    <He x={360} y={779} color={MUTED}>מבט קדמי; אורכי המעי והפרופורציות הותאמו להמחשה</He>
  </Canvas>;
}

function ParietalAcid() {
  const id = useId().replace(/:/g, "");
  return <Canvas h={818} label="תא פריאטלי: הפרשת חומצה, הגל הבסיסי ובקרה תרופתית">
    <defs><Shade id={id} light="#f7f4dd" dark="#d9e4c1" /></defs>
    <T>תא פריאטלי: ייצור חומצה ובקרה</T>
    <rect x={29} y={82} width={129} height={423} rx={34} fill={blush} />
    <path d="M201 85 H510 Q554 85 554 135 V186 Q505 174 505 211 Q505 242 554 232 V298 Q496 285 496 323 Q496 358 554 345 V414 Q512 401 512 438 Q512 462 554 458 V542 Q554 565 530 565 H226 Q201 565 201 540Z" fill={`url(#${id})`} stroke="#8b9d77" strokeWidth={3} />
    <path d="M566 86 H681 V509 H566 V451 Q524 455 524 435 Q524 413 566 426 V333 Q508 346 508 323 Q508 299 566 311 V221 Q517 231 517 210 Q517 189 566 199Z" fill="#fff3e7" />
    <He x={91} y={116} color={RED} bold>דם</He><He x={369} y={119} bold>תא פריאטלי</He><He x={620} y={118} bold>חלל</He><He x={620} y={150}>תעלית</He>
    <L x={344} y={175}>CO₂ + H₂O</L><A d="M344 186 V211" end={[344, 211, 90]} color={TEAL} />
    <L x={344} y={245} color={TEAL}>carbonic anhydrase</L>
    <L x={344} y={290}>H⁺ + HCO₃⁻</L>
    <Protein x={200} y={357} color="#8caaca" />
    <A d="M313 306 V343 H231" end={[231, 343, 180]} color={BLUE} /><A d="M174 343 H129" end={[129, 343, 180]} color={BLUE} />
    <L x={91} y={321} color={BLUE}>HCO₃⁻</L><L x={92} y={404} color={TEAL}>Cl⁻</L>
    <A d="M127 374 H175" end={[175, 374, 0]} color={TEAL} /><A d="M232 374 H274" end={[274, 374, 0]} color={TEAL} />
    <He x={90} y={451} color={BLUE}>הגל הבסיסי</He>
    <L x={319} y={453}>HCO₃⁻/Cl⁻</L><He x={319} y={485}>מחליף בצד הדם</He>
    <Protein x={552} y={211} color="#d69c7b" />
    <A d="M420 288 H484 V194 H521" end={[521, 194, 0]} color={ORANGE} /><A d="M581 194 H633" end={[633, 194, 0]} color={ORANGE} />
    <L x={649} y={185} color={ORANGE}>H⁺</L><A d="M633 227 H582" end={[582, 227, 180]} color={PURPLE} /><L x={649} y={261} color={PURPLE}>K⁺</L>
    <L x={397} y={332}>H⁺/K⁺-ATPase</L><L x={405} y={368} color={ORANGE}>ATP → ADP + Pi</L>
    <Protein x={553} y={433} color="#8daac8" /><A d="M459 431 H522" end={[522, 431, 0]} color={TEAL} /><A d="M584 431 H636" end={[636, 431, 0]} color={TEAL} /><L x={646} y={471} color={TEAL}>Cl⁻</L><He x={439} y={408}>תעלת Cl⁻</He>
    <L x={620} y={548} color={RED}>Omeprazole</L><A d="M478 519 H696 V209 H581" end={[581, 209, 180]} color={RED} stop />
    {[266, 374, 482].map((x, i) => <g key={x}><Protein x={x} y={565} color={i === 2 ? "#c9a4cb" : "#91b4c8"} /><A d={`M${x} 540 V504`} end={[x, 504, -90]} color={TEAL} /></g>)}
    <L x={224} y={625}>M3</L><L x={327} y={625}>CCK2</L><L x={529} y={625}>H2</L>
    <He x={119} y={693}>אצטילכולין</He><A d="M119 663 V646 H266 V603" end={[266, 603, -90]} color={TEAL} />
    <He x={358} y={705}>גסטרין</He><A d="M358 675 V646 H374 V603" end={[374, 603, -90]} color={TEAL} />
    <ellipse cx={594} cy={692} rx={74} ry={46} fill="#e4d5e8" stroke={PURPLE} strokeWidth={2} /><Dot x={625} y={695} r={11} color="#b99cc5" />
    <L x={592} y={688}>ECL</L><He x={593} y={721}>היסטמין</He>
    <A d="M549 653 V646 H482 V603" end={[482, 603, -90]} color={TEAL} />
    <L x={584} y={793} color={RED}>Famotidine</L><A d="M675 779 H700 V597 H510" end={[510, 597, 180]} color={RED} stop />
    <He x={270} y={766} color={MUTED}>שלושה קולטנים בצד הבסיסי־צידי</He><He x={269} y={800} color={TEAL}>הפעלתם מגבירה הפרשת חומצה</He>
  </Canvas>;
}

function FatAbsorption() {
  const id = useId().replace(/:/g, "");
  return <Canvas h={795} label="חמישה שלבי עיכול שומן וספיגתו לכילומיקרון ולכלי הלימפה">
    <defs><Shade id={id} light="#ffe0ac" dark="#d5a363" /><Shade id={id + "c"} light="#fff3df" dark="#edd0ad" /></defs>
    <T>מהשומן במזון אל הלימפה</T>
    <rect x={24} y={66} width={672} height={293} rx={18} fill="#f5f9fc" />
    <He x={589} y={100} bold>חלל המעי</He>
    <circle cx={109} cy={150} r={48} fill={`url(#${id})`} stroke="#bc944c" strokeWidth={2} />
    <He x={110} y={231} bold>1 · תחלוב</He><He x={111} y={265} color={GREEN}>מלחי מרה</He>
    <A d="M168 150 H209" end={[209, 150, 0]} />
    {[[-17, -17], [21, -11], [0, 23]].map(([x, y], i) => <g key={i}><circle cx={255 + x} cy={150 + y} r={20} fill={`url(#${id})`} stroke="#c6a351" />{[0, 1, 2, 3, 4].map(j => <Dot key={j} x={255 + x + 22 * Math.cos(j * 1.256)} y={150 + y + 22 * Math.sin(j * 1.256)} r={3} color={GREEN} />)}</g>)}
    <He x={330} y={231} bold>2 · ליפאז לבלבי</He><L x={331} y={265}>colipase</L><S d="M320 191 L285 169" color={PURPLE} />
    <A d="M304 149 H355" end={[355, 149, 0]} />
    {[0, 1, 2].map(i => <g key={i}><circle cx={405 + i * 32} cy={140 + i % 2 * 35} r={14} fill="#f2ca7e" />{Array.from({ length: 8 }, (_, j) => <Dot key={j} x={405 + i * 32 + 16 * Math.cos(j * Math.PI / 4)} y={140 + i % 2 * 35 + 16 * Math.sin(j * Math.PI / 4)} color={GREEN} r={3} />)}</g>)}
    <He x={572} y={231} bold>3 · מיצלות מעורבות</He><He x={569} y={265}>תוצרים ומלחי מרה</He>
    <rect x={25} y={290} width={670} height={68} fill="#dceefa" />
    <He x={233} y={330}>שכבת המים הלא־מעורבבת</He>
    <A d="M460 191 H447 V281" end={[447, 281, 90]} color={ORANGE} />
    <circle cx={447} cy={310} r={13} fill="#f2ca7e" />
    {Array.from({ length: 8 }, (_, j) => <Dot key={j} x={447 + 16 * Math.cos(j * Math.PI / 4)} y={310 + 16 * Math.sin(j * Math.PI / 4)} color={GREEN} r={3} />)}
    <A d="M471 310 H494 V343" end={[494, 343, 90]} color={ORANGE} />
    <S d="M500 338 l7 -4 7 4 7 -4 M500 349 l7 -4 7 4 7 -4" color={ORANGE} w={2} />
    <path d="M161 390 H611 V647 Q611 667 592 667 H181 Q161 667 161 648Z" fill={`url(#${id}c)`} stroke="#b89479" strokeWidth={2.5} />
    {Array.from({ length: 29 }, (_, i) => <path key={i} d={`M${168 + 15 * i} 391 v-28 q5 -8 10 0 v28`} fill="#f4cf9c" stroke="#ba9565" strokeWidth={1.2} />)}
    <He x={353} y={425} bold>4 · תא אפיתל סופג</He>
    <A d="M494 345 V393" end={[494, 393, 90]} color={ORANGE} />
    <He x={346} y={465}>חומצות שומן ומונוגליצרידים</He>
    <A d="M480 479 V516" end={[480, 516, 90]} color={ORANGE} />
    {[0, 1, 2].map(i => <path key={i} d={`M226 ${504 + i * 17} Q257 ${490 + i * 17} 288 ${504 + i * 17} T350 ${504 + i * 17}`} fill="none" stroke="#bb8f7d" strokeWidth={7} />)}
    <L x={191} y={539}>ER</L><He x={352} y={584}>בנייה מחדש של טריגליצרידים</He>
    <circle cx={517} cy={537} r={28} fill={`url(#${id})`} stroke={PURPLE} strokeWidth={3} />
    <A d="M367 531 H477" end={[477, 531, 0]} color={ORANGE} />
    <L x={530} y={621} color={PURPLE}>apoB-48</L><S d="M525 568 V592" color={PURPLE} />
    <A d="M517 642 V694" end={[517, 694, 90]} color={ORANGE} />
    <path d="M409 717 Q457 688 579 714 L660 706 V757 L574 763 Q463 739 408 762Z" fill="#d2edda" stroke="#619870" strokeWidth={2} /><Dot x={517} y={728} r={16} color="#d9b369" />
    <He x={476} y={786} color={GREEN}>5 · אקסוציטוזה אל כלי הלימפה</He>
    <He x={352} y={623}>כילומיקרון</He>
    <rect x={96} y={699} width={249} height={29} rx={14} fill="#f8dfe1" stroke={RED} strokeWidth={2} />
    {[135, 205, 281].map(x => <ellipse key={x} cx={x} cy={714} rx={13} ry={7} fill="#cb7e8b" />)}
    <He x={173} y={762} color={RED}>לא אל נים הדם</He>
    <A d="M582 310 H672 V595 H638" end={[638, 595, 180]} color={GREEN} />
    <He x={85} y={435} color={GREEN}>מלחי מרה</He><He x={83} y={468} color={GREEN}>נשארים</He><He x={83} y={501} color={GREEN}>בחלל</He>
    <He x={354} y={80} color={MUTED}>טיפות קטנות</He>
    <He x={360} y={111} color={MUTED}>יותר שטח פנים</He>
    <He x={95} y={560} color={GREEN}>במעי העקום:</He><He x={95} y={592} color={GREEN}>ספיגה חזרה</He><He x={95} y={624} color={GREEN}>לכבד</He>
    <A d="M638 595 V682 H8 V610" end={[35, 610, -90]} color={GREEN} />
  </Canvas>;
}

function RetinaLayers() {
  const id = useId().replace(/:/g, "");
  return <Canvas h={775} label="שכבות הרשתית: כיוון האור מול כיוון האות, עם הגומה המרכזית">
    <defs><Shade id={id} light="#f3d6a0" dark="#c9a46a" /><Shade id={id + "p"} light="#a9d2df" dark="#719eb9" /></defs>
    <T>הרשתית: האור נכנס מהצד הזגוגיתי</T>
    <rect x={205} y={106} width={309} height={419} rx={12} fill="#fff6df" />
    <rect x={205} y={462} width={309} height={64} fill="#7d655c" />
    {Array.from({ length: 13 }, (_, i) => <g key={i}><S d={`M${207 + i * 24} 466 V522`} color="#c1a292" /><circle cx={217 + i * 24} cy={504} r={5} fill="#5f4d4b" /></g>)}
    {[245, 333, 425, 482].map((x, i) => <g key={x}>
      <path d={`M${x} 180 V139 Q${x} 124 ${x + 20} 124 H511`} fill="none" stroke={ORANGE} strokeWidth={3} />
      <path d={`M${x - 16} 171 Q${x} 149 ${x + 16} 171 Q${x + 17} 190 ${x} 195 Q${x - 17} 190 ${x - 16} 171Z`} fill={`url(#${id})`} stroke="#af8d57" strokeWidth={1.5} />
      <Dot x={x} y={175} r={5} color="#ab7f4d" />
      <S d={`M${x} 196 V212 m0 -4 l-20 13 m20 -13 l20 13 M${x} 224 V315 m0 -82 l-15 -11 m15 11 l15 -11 M${x} 315 l-17 13 m17 -13 l17 13`} color={TEAL} w={3} />
      <ellipse cx={x} cy={268} rx={11} ry={22} fill="#a4c9c6" stroke={TEAL} strokeWidth={1.5} /><Dot x={x} y={269} r={4} />
      <S d={`M${x} 335 V369`} color={BLUE} w={3} /><ellipse cx={x} cy={364} rx={10} ry={16} fill="#bed8e6" stroke="#789eb6" />
      {i % 2 ? <path d={`M${x - 11} 453 L${x - 8} 407 L${x} 387 L${x + 8} 407 L${x + 11} 453Z`} fill="#d4a5ad" stroke={RED} strokeWidth={1.6} /> : <rect x={x - 9} y={387} width={18} height={69} rx={7} fill={`url(#${id}p)`} stroke="#658ba8" strokeWidth={1.6} />}
      {Array.from({ length: 8 }, (_, j) => <S key={j} d={`M${x - 6} ${413 + j * 5} H${x + 6}`} color={i % 2 ? "#b17c8c" : "#7199b0"} w={1} />)}
    </g>)}
    <S d="M230 228 Q273 207 316 228 T405 228 T497 228" color={PURPLE} w={3} /><ellipse cx={298} cy={228} rx={18} ry={12} fill="#c7b1d9" stroke={PURPLE} strokeWidth={2} />
    <S d="M221 330 Q270 306 317 330 T413 330 T501 330" color={RED} w={3} /><ellipse cx={388} cy={330} rx={18} ry={12} fill="#dfa8b3" stroke={RED} strokeWidth={2} />
    <He x={359} y={85} color={MUTED}>זגוגית</He>
    <A d="M178 146 V447" end={[178, 447, 90]} color={ORANGE} /><He x={107} y={289} color={ORANGE}>כיוון האור</He>
    <A d="M538 448 V150" end={[538, 150, -90]} color={TEAL} /><He x={625} y={289} color={TEAL}>כיוון האות</He>
    <He x={103} y={166}>תאי גנגליון</He><S d="M174 175 H226" />
    <He x={100} y={233} color={PURPLE}>אמקריניים</He><S d="M174 227 H273" />
    <He x={627} y={234}>דו־קוטביים</He><S d="M497 261 H552 V227 H561" />
    <He x={103} y={340} color={RED}>תאים אופקיים</He><S d="M178 333 H214" />
    <He x={95} y={408}>קנים</He><S d="M131 401 H231" />
    <He x={628} y={407}>קונוסים</He><S d="M494 412 H564" />
    <He x={360} y={563}>אפיתל פיגמנטי — גב הרשתית</He>
    <A d="M518 124 H614" end={[614, 124, 0]} color={ORANGE} /><He x={621} y={88}>לעצב הראייה</He>
    <rect x={142} y={590} width={437} height={150} rx={14} fill={sky} />
    <path d="M161 622 Q262 615 314 677 Q360 716 404 677 Q456 615 560 622 V730 H161Z" fill="#f0d8aa" stroke="#c2a16e" strokeWidth={2} />
    <path d="M161 651 Q263 644 315 696 Q359 725 406 696 Q459 644 560 651" fill="none" stroke="#caa8b2" strokeWidth={7} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${317 + i * 8} 729 l4 -20 4 20Z`} fill={RED} />)}
    <He x={360} y={618} bold>הגומה המרכזית</He><A d="M360 631 V681" end={[360, 681, 90]} color={ORANGE} />
    <He x={360} y={769} color={MUTED}>השכבות מוסטות הצידה; במרכז קונוסים צפופים</He>
  </Canvas>;
}

function Phototransduction() {
  const id = useId().replace(/:/g, "");
  return <Canvas h={792} label="התמרת אור בקנה: השוואת חושך ואור, מהדיסק אל שחרור גלוטמט">
    <defs><Shade id={id} light="#e3edf6" dark="#b9ccdc" /></defs>
    <T>התמרת אור בקנה: סגירת זרם החושך</T>
    {[false, true].map((light, i) => { const x = 26 + i * 352, c = light ? ORANGE : BLUE; return <g key={i}>
      <rect x={x} y={60} width={316} height={712} rx={20} fill={light ? "#fffbef" : "#f0f5fb"} />
      <T x={x + 158} y={96}>{light ? "אור" : "חושך"}</T>
      <path d={`M${x + 32} 300 V142 Q${x + 32} 124 ${x + 50} 124 H${x + 266} Q${x + 284} 124 ${x + 284} 142 V300`} fill={`url(#${id})`} stroke="#8ba0b3" strokeWidth={3} />
      <rect x={x + 66} y={192} width={189} height={31} rx={15} fill="#e4d2b0" stroke="#b99863" strokeWidth={2} />
      <Bilayer x={x + 76} y={196} n={14} />
      <He x={x + 159} y={166}>דיסק</He>
      <Protein x={x + 91} y={218} color={light ? "#d8a55d" : "#a7a1c5"} />
      <He x={x + 157} y={279} color={c}>רודופסין</He>
      <Bilayer x={x + 34} y={307} n={21} />
      <Protein x={x + 155} y={320} closed={light} />
      <He x={x + 158} y={387}>CNG בממברנת התא</He>
      {light ? <g><A d={`M${x + 94} 113 V182`} end={[x + 94, 182, 90]} color={ORANGE} /><He x={x + 217} y={117} color={ORANGE}>פוטון</He>
        <L x={x + 156} y={427}>11-cis → all-trans</L><He x={x + 157} y={459}>רטינל ברודופסין</He>
        <A d={`M${x + 46} 472 V552`} end={[x + 46, 552, 90]} color={ORANGE} />
        <He x={x + 176} y={496}>טרנסדוצין</He><A d={`M${x + 176} 503 V514`} end={[x + 176, 514, 90]} color={ORANGE} /><L x={x + 176} y={543}>PDE6 → cGMP ↓</L><He x={x + 157} y={574}>התעלות נסגרות</He><He x={x + 157} y={607}>היפרפולריזציה</He>
      </g> : <g><A d={`M${x + 155} 285 V354`} end={[x + 155, 354, 90]} color={BLUE} /><L x={x + 235} y={359} color={BLUE}>Na⁺/Ca²⁺</L>
        <He x={x + 157} y={430} color={BLUE}>זרם החושך נכנס</He><L x={x + 157} y={481}>cGMP ↑</L><He x={x + 157} y={522}>התעלות פתוחות</He><He x={x + 157} y={578}>דה־פולריזציה</He>
      </g>}
      <L x={x + 157} y={642} color={c}>{light ? "≈ −70 mV" : "≈ −40 mV"}</L>
      <path d={`M${x + 126} 654 V663 Q${x + 93} 684 ${x + 105} 712 H${x + 210} Q${x + 220} 684 ${x + 188} 663 V654`} fill="#ccbecf" stroke="#9a839e" strokeWidth={2} />
      {Array.from({ length: light ? 2 : 9 }, (_, j) => <Dot key={j} x={x + 112 + j * (light ? 81 : 11)} y={725 + j % 2 * 6} r={3.5} color={PURPLE} />)}
      <He x={x + 157} y={762} color={PURPLE}>{light ? "פחות גלוטמט" : "שחרור גלוטמט רב"}</He>
    </g>; })}
  </Canvas>;
}

function CochleaTonotopy() {
  const id = useId().replace(/:/g, "");
  // Normalised longitudinal position; illustrative logarithmic place map and
  // asymmetric Gaussian travelling-wave envelopes, not measured audiograms.
  const sx = (u: number) => 126 + 519 * u;
  const envelope = (u: number, peak: number) => .83 * Math.exp(-Math.pow((u - peak) / (u < peak ? .16 : .045), 2));
  return <Canvas h={806} label="שבלול פרוש: מדורים, טונוטופיה, מעטפות גל מחושבות ואיבר קורטי">
    <defs><Shade id={id} light="#d9edf5" dark="#9dbdce" /></defs>
    <T>השבלול הפרוש: כל תדר מגיע לשיא במקום אחר</T>
    <path d="M114 113 H643 Q689 113 689 206 Q689 297 643 297 H114Z" fill={`url(#${id})`} stroke="#91adbf" strokeWidth={3} />
    <path d="M122 175 H646 V231 H122Z" fill="#f8ebbc" stroke="#c2a76b" strokeWidth={2} />
    <He x={383} y={151}>הסולם הווסטיבולרי</He><He x={384} y={208}>הסולם האמצעי</He><He x={383} y={278}>הסולם הטימפני</He>
    <ellipse cx={113} cy={141} rx={12} ry={23} fill="#dec7ab" stroke="#977858" strokeWidth={2} /><ellipse cx={113} cy={268} rx={12} ry={23} fill="#dec7ab" stroke="#977858" strokeWidth={2} />
    <He x={56} y={88}>סגלגל</He><S d="M67 97 L100 126" /><He x={55} y={320}>עגול</He><S d="M66 295 L99 281" />
    <A d="M139 113 H617" end={[617, 113, 0]} color={TEAL} /><A d="M618 296 H139" end={[139, 296, 180]} color={TEAL} />
    <He x={386} y={345} bold>הקרום הבזילרי</He>
    <path d="M126 368 L645 352 V417 L126 383Z" fill="#b5dbd6" stroke={TEAL} strokeWidth={2} />
    {Array.from({ length: 36 }, (_, i) => { const x = 130 + i * 14; return <S key={i} d={`M${x} ${368 - i * .43} L${x + 9} ${383 + i * .91}`} color="#76a9a5" w={1} />; })}
    <He x={185} y={452}>בסיס: צר ונוקשה</He><He x={553} y={452}>קודקוד: רחב וגמיש</He>
    {[0, 1 / 3, 2 / 3, 1].map(u => <L key={u} x={u === 0 ? 147 : u === 1 ? 625 : sx(u)} y={488}>{`${Math.round(20000 * Math.pow(.001, u)).toLocaleString("en-US")} Hz`}</L>)}
    <S d="M126 506 H645" color="#b5c4cf" />
    {[[.16, BLUE], [.48, PURPLE], [.84, ORANGE]].map(([p, col], i) => <g key={i}>
      <S d={curve(u => envelope(u, Number(p)), sx, v => 560 - 49 * v)} color={String(col)} w={3} />
    </g>)}
    <He x={154} y={602} color={BLUE}>גבוה</He><He x={375} y={602} color={PURPLE}>בינוני</He><He x={604} y={602} color={ORANGE}>נמוך</He>
    <rect x={57} y={624} width={606} height={166} rx={17} fill={sky} />
    <He x={179} y={656} bold>איבר קורטי</He><He x={483} y={656}>אנדולימפה: K⁺ רב</He>
    <path d="M252 681 Q346 666 507 681 L533 700 Q367 692 252 698Z" fill="#a5c8cb" stroke="#6c999f" strokeWidth={2} />
    <S d="M244 755 H553" color="#ac8377" w={4} />
    {[283, 402, 446, 490].map((x, i) => <g key={x}><path d={`M${x - 11} 752 Q${x - 18} 716 ${x - 9} 709 H${x + 9} Q${x + 17} 716 ${x + 11} 752Z`} fill={i ? "#d3a5b7" : "#dcb883"} stroke={i ? "#99748d" : "#b28b54"} strokeWidth={2} />{[0, 1, 2].map(j => <S key={j} d={`M${x - 8 + j * 7} 711 v-${12 + j * 3}`} color={TEAL} w={2} />)}</g>)}
    <He x={147} y={722}>תא פנימי</He><S d="M214 716 H267" /><He x={145} y={775}>קרום טקטוריאלי</He><S d="M206 749 V688 H244" />
    <He x={581} y={724}>חיצוניים</He><S d="M507 729 H529" /><He x={434} y={785}>שלוש שורות חיצוניות</He>
  </Canvas>;
}

function OlfactoryConvergence() {
  const colors = [BLUE, GREEN, ORANGE, PURPLE];
  const receptors = [0, 2, 1, 3, 0, 1, 2, 3, 1, 0, 3, 2];
  return <Canvas h={784} label="התכנסות קולטני ריח מאותו סוג לפקעית משותפת וקידוד קומבינטורי">
    <T>ריח: מהאפיתל למפת הפקעיות</T>
    <path d="M78 250 Q45 142 139 113 Q312 62 576 111 Q675 130 650 250Z" fill="#fff0c8" stroke="#c5a45f" strokeWidth={2.5} />
    <He x={360} y={78} bold>פקעת הריח</He>
    {colors.map((c, i) => { const x = 153 + i * 139; return <g key={c}>
      <circle cx={x} cy={221} r={32} fill="#fffaf0" stroke={c} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, j) => <S key={j} d={`M${x - 20 + j * 7} 239 Q${x + 25 - j * 4} 201 ${x - 10 + j * 5} 215 T${x + 15} 235`} color={c} w={1.5} />)}
      <path d={`M${x} 191 V172 l-11 -15 11 -15 11 15 -11 15 M${x} 142 V123`} fill="#dce7ee" stroke={c} strokeWidth={2} />
    </g>; })}
    <He x={360} y={143}>תאי מיטרל</He>
    <rect x={59} y={348} width={602} height={35} rx={8} fill="#e5ddd2" stroke="#b5a89b" strokeWidth={1.5} />
    {receptors.map((r, j) => { const x = 81 + j * 50, target = 153 + r * 139; return <g key={j}>
      <path d={`M${x} 477 V413 C${x} 335 ${target} 335 ${target} 254`} fill="none" stroke={colors[r]} strokeWidth={2.5} />
    </g>; })}
    <rect x={59} y={428} width={602} height={127} fill="#f3e8e5" />
    {Array.from({ length: 24 }, (_, j) => <path key={j} d={`M${65 + j * 25} 433 q8 -8 17 0 v118 h-17Z`} fill="#e7c8c1" stroke="#caa6a0" strokeWidth={1} />)}
    {receptors.map((r, j) => { const x = 81 + j * 50; return <g key={j}>
      <path d={`M${x} 429 V472 Q${x - 11} 477 ${x - 9} 493 Q${x} 509 ${x + 9} 493 Q${x + 11} 478 ${x} 472 M${x} 504 V558 m0 0 l-16 13 m16 -13 l17 14 m-17 -14 l-5 21 m5 -21 l7 22`} fill="none" stroke={colors[r]} strokeWidth={3} />
      <ellipse cx={x} cy={488} rx={7} ry={13} fill={colors[r]} />
    </g>; })}
    <He x={673} y={307}>לוחית</He><He x={673} y={339}>הכברה</He>
    <He x={360} y={619}>אפיתל הריח: תאים מאותו סוג מפוזרים ברקמה</He>
    <rect x={69} y={642} width={582} height={124} rx={14} fill="#f4f7fa" />
    <He x={174} y={679} bold>קידוד קומבינטורי</He>
    {colors.map((c, i) => <g key={c}><L x={355 + i * 76} y={673}>{String(i + 1)}</L><Dot x={355 + i * 76} y={701} r={10} color={[0, 2].includes(i) ? c : "#d9e0e6"} /><Dot x={355 + i * 76} y={740} r={10} color={[1, 2, 3].includes(i) ? c : "#d9e0e6"} /></g>)}
    <He x={175} y={711}>חומר ריח A</He><He x={175} y={750}>חומר ריח B</He>
  </Canvas>;
}

// Solve G'(t) = G(t)/(travel+t) by bisection. Gmax=10, k=.35.
function optimum(travel: number) {
  let lo = 0, hi = 30;
  for (let i = 0; i < 90; i++) { const t = (lo + hi) / 2, z = Math.exp(-.35 * t); if (.35 * z * (travel + t) > 1 - z) lo = t; else hi = t; }
  return (lo + hi) / 2;
}
function MVT() {
  const gain = (t: number) => 10 * (1 - Math.exp(-.35 * t));
  const x = (t: number) => 294 + t * 29, y = (g: number) => 512 - g * 32;
  const cases = [[2, BLUE], [6, ORANGE]] as const;
  return <Canvas h={725} label="משפט הערך השולי: משיקים מחושבים מזמני מעבר שונים לעקומת רווח פוחת">
    <T>משפט הערך השולי: מתי לעזוב כתם?</T>
    <He x={360} y={85}>רווח מצטבר בכתם — תשואה פוחתת</He>
    <rect x={105} y={128} width={189} height={384} fill="#f1f5f9" />
    <S d="M105 512 H662 M294 512 V144" color={INK} />
    <He x={162} y={163} color={MUTED}>זמן מעבר</He><He x={472} y={163} color={MUTED}>שהייה בכתם</He>
    <S d={curve(gain, x, y, 0, 12)} color={TEAL} w={3.5} />
    {cases.map(([travel, color], i) => { const t = optimum(travel), slope = gain(t) / (travel + t); return <g key={travel}>
      <S d={curve(u => slope * (u + travel), x, y, -travel, t + .7)} color={color} w={2.5} />
      <S d={`M${x(t)} ${y(gain(t)) + 10} V502`} color={color} dash="5 5" />
      <Dot x={x(t)} y={y(gain(t))} r={6} color={color} /><Dot x={x(-travel)} y={512} r={5} color={color} />
      <L x={x(-travel)} y={548} color={color}>{String(-travel)}</L><L x={x(t)} y={548 + i * 36} color={color}>{t.toFixed(2)}</L>
    </g>; })}
    <L x={294} y={548}>0</L><L x={642} y={548}>12</L>
    <He x={470} y={620}>זמן שהייה אופטימלי</He><He x={360} y={664} color={BLUE}>מעבר קצר: עוזבים מוקדם יותר</He><He x={360} y={703} color={ORANGE}>מעבר ארוך: נשארים יותר בכתם</He>
    <L x={81} y={190}>10</L><L x={81} y={516}>0</L>
    <L x={446} y={122} color={TEAL}>G(t) = 10(1 − e^(−0.35t))</L>
  </Canvas>;
}

function HawkDove() {
  const x = (p: number) => 416 + 252 * p, y = (e: number) => 377 - e * 44;
  // Row player's expected payoffs for the exact lesson example V=4, C=10.
  const hawk = (p: number) => p * (4 - 10) / 2 + (1 - p) * 4;
  const dove = (p: number) => (1 - p) * 4 / 2;
  return <Canvas h={648} label="משחק הנץ והיונה: מטריצת תשלומים ועקומות כשירות מחושבות עם שיווי משקל בשכיחות 0.4">
    <T>נץ ויונה: הברירה תלויה בשכיחות</T>
    <L x={360} y={80}>V = 4, C = 10</L>
    <He x={184} y={126} bold>תשלום לשחקן שבשורה</He><He x={536} y={126} bold>תשלום ממוצע</He>
    <rect x={28} y={156} width={328} height={316} rx={12} fill="#f4f7fa" />
    <S d="M108 204 H343 M108 322 H343 M108 449 H343 M108 204 V449 M244 204 V449" color="#a6b6c5" />
    <He x={174} y={187}>מול נץ</He><He x={295} y={187}>מול יונה</He>
    <He x={67} y={272} color={RED}>נץ</He><He x={67} y={398} color={BLUE}>יונה</He>
    <L x={177} y={259}>(V−C)/2</L><L x={177} y={297} color={RED}>−3</L><L x={295} y={259}>V</L><L x={295} y={297} color={RED}>4</L>
    <L x={177} y={387}>0</L><L x={295} y={369}>V/2</L><L x={295} y={410} color={BLUE}>2</L>
    <S d="M416 183 V504 H674" color={INK} /><S d="M416 377 H674" color="#b5c4cf" />
    {[4, 2, 0, -2].map(v => <g key={v}><L x={388} y={y(v) + 8}>{String(v)}</L><S d={`M410 ${y(v)} H416`} /></g>)}
    <S d={curve(hawk, x, y)} color={RED} w={3} /><S d={curve(dove, x, y)} color={BLUE} w={3} />
    <Dot x={x(.4)} y={y(1.2)} color={TEAL} r={6} /><S d={`M${x(.4)} ${y(1.2) + 11} V504`} color={TEAL} dash="5 5" />
    <He x={637} y={191} color={RED}>נץ</He><He x={633} y={287} color={BLUE}>יונה</He>
    <L x={416} y={546}>0</L><L x={x(.4)} y={546} color={TEAL}>0.4</L><L x={668} y={546}>1</L>
    <A d="M435 504 H494" end={[494, 504, 0]} color={TEAL} /><A d="M649 504 H539" end={[539, 504, 180]} color={TEAL} />
    <He x={548} y={590}>שכיחות הנצים p</He>
    <L x={183} y={535} color={TEAL}>p = V/C = 0.4</L><He x={184} y={577}>בשיווי משקל: 1.2 לשניהם</He>
    <He x={360} y={634} color={MUTED}>החצים מראים את כיוון הברירה חזרה לשיווי המשקל</He>
  </Canvas>;
}

export const SHARED_SENSES_FIGURES: Record<string, { el: () => React.ReactElement; captionHe: string }> = {
  "sh-gi-overview": { el: GIOverview, captionHe: "צינור העיכול והאיברים הנלווים במבט קדמי, עם ההפרשות העיקריות וההורמונים ליד מקורם. המעי הדק כולל תריסריון, מעי צם ומעי עקום; הפרופורציות והפיתולים מותאמים להמחשה. סכמטי." },
  "sh-parietal-acid": { el: ParietalAcid, captionHe: "בתא הפריאטלי נוצרים פרוטונים וביקרבונט: הפרוטונים מופרשים לחלל והביקרבונט יוצא לדם בגל הבסיסי. שלושה קולטנים מגבירים הפרשה, ותרופות מעכבות את משאבת הפרוטונים או את קולטן H2. סכמטי." },
  "sh-fat-absorption": { el: FatAbsorption, captionHe: "מלחי מרה וליפאז מאפשרים העברת תוצרי עיכול שומן אל גבול המברשת; המיצלה עצמה אינה נכנסת לתא. חומצות השומן נארזות מחדש בכילומיקרונים היוצאים לכלי הלימפה, ומלחי המרה נספגים בהמשך במעי העקום וחוזרים לכבד. סכמטי." },
  "sh-retina-layers": { el: RetinaLayers, captionHe: "האור חוצה את הרשתית מצד הזגוגית אל קולטני האור הסמוכים לאפיתל הפיגמנטי; מסלול האות העיקרי מתקדם בכיוון ההפוך אל תאי הגנגליון ועצב הראייה. בגומה המרכזית השכבות מוסטות הצידה ומרכז הגומה מכיל קונוסים צפופים. סכמטי." },
  "sh-phototransduction": { el: Phototransduction, captionHe: "בחושך cGMP משאיר את תעלות CNG פתוחות ואת הקנה מדופולר יחסית. באור הפעלת רודופסין, טרנסדוצין ו־PDE6 מפחיתה cGMP, סוגרת את התעלות ומפחיתה שחרור גלוטמט; פוטנציאלי הממברנה מקורבים. סכמטי." },
  "sh-cochlea-tonotopy": { el: CochleaTonotopy, captionHe: "בסיס הקרום הבזילרי צר ונוקשה ומגיב לתדרים גבוהים, ואילו הקודקוד רחב וגמיש ומגיב לנמוכים. מעטפות הגל ומפת התדר הלוגריתמית מחושבות להמחשה בלבד, והגדלת איבר קורטי מראה תא פנימי ותאים משלוש השורות החיצוניות. נתונים להמחשה." },
  "sh-olfactory-convergence": { el: OlfactoryConvergence, captionHe: "תאי ריח המבטאים אותו סוג קולטן מפוזרים באפיתל, ואקסוניהם מתכנסים לפקעית משותפת בפקעת הריח. הדוגמה מדגישה שחומרי ריח שונים מפעילים צירופים שונים וחופפים של סוגי קולטנים; מוצגת פקעית מייצגת לכל סוג. סכמטי." },
  "sh-mvt": { el: MVT, captionHe: "בעקומת רווח מצטבר עם תשואה פוחתת, המשיק מנקודת זמן המעבר קובע את זמן השהייה המיטבי. המשיקים חושבו לעקומה המוצגת ולזמני מעבר של 2 ו־6 יחידות זמן: מעבר ארוך יותר מנבא שהייה ארוכה יותר. נתונים להמחשה." },
  "sh-hawk-dove": { el: HawkDove, captionHe: "התשלומים הממוצעים חושבו ממטריצת הנץ והיונה עבור V = 4 ו־C = 10. העקומות נפגשות בשכיחות נצים של 0.4, שבה התשלום לשתי האסטרטגיות הוא 1.2; משני הצדדים הברירה פועלת לכיוון שיווי המשקל. נתונים להמחשה." },
};
