/* Original schematic experimental results for Technion 134082 practice.
   Visual references inspected: Alberts, The Cell 7e, PDF pp. 529 (Fig. 8–17,
   dark immunoblot bands and exterior marker labels), 548 (Fig. 8–37,
   aligned sample lanes and primer arrows). Values come from the practice items
   and the owner's explicit panel specification, never from the reference images.
   Mobile panels repeat the marker when splitting a gel; all share one log scale.
   No registration or question content is changed here. */
import type React from "react";
import { BLUE, GREEN, INK, MUTED, ORANGE } from "./biochemFigures";

const PAPER = "#fbfcfe", PURPLE = "#7c3aed";
type Tx = { x: number; y: number; children: string | number; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end" };
const LATIN = /\d+(?:[.,]\d+)?\s?[–-]\s?\d+(?:[.,]\d+)?|[A-Za-z][A-Za-z0-9₀-₉²³⁰-ⁿ']*(?:[ /+→×()·-]*[A-Za-z0-9₀-₉²³⁰-ⁿ')]+)*\)?/g;
function He({ x, y, children, size = 18, color = INK, bold, anchor = "middle" }: Tx) {
  const s = String(children).replace(/[\u200e\u200f\u2066-\u2069]/g, "");
  return <text x={x} y={y} direction="rtl" textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} style={{ fontFamily: "var(--font-hebrew), Arial, sans-serif" }}>{"\u200f" + s.replace(LATIN, m => "\u200e" + m + "\u200e")}</text>;
}
function La({ x, y, children, size = 18, color = INK, bold, anchor = "middle" }: Tx) {
  return <text x={x} y={y} direction="ltr" textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} style={{ fontFamily: "Arial, sans-serif" }}>{"\u200e" + children + "\u200e"}</text>;
}
function S({ d, c = INK, w = 2, dash = false }: { d: string; c?: string; w?: number; dash?: boolean }) {
  return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? "8 6" : undefined} />;
}
const css = `.pmf{width:100%;min-width:0;background:${PAPER};color:${INK};border-radius:12px}.pmf .pmf-mobile{display:none}@media(max-width:599.98px){.pmf .pmf-desktop{display:none}.pmf .pmf-mobile{display:block}}`;
function Responsive({ draw }: { draw: (mobile: boolean) => React.ReactNode }) {
  return <div className="pmf"><style>{css}</style><div className="pmf-desktop">{draw(false)}</div><div className="pmf-mobile">{draw(true)}</div></div>;
}
function Svg({ w, h, title, children }: { w: number; h: number; title: string; children: React.ReactNode }) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ width: "100%", height: "auto", display: "block", background: PAPER, borderRadius: 12 }}><title>{title}</title>{children}</svg>;
}
function Heading({ w, children, y = 34 }: { w: number; children: string; y?: number }) {
  return <He x={w / 2} y={y} size={22} bold>{children}</He>;
}

type Band = { size: number; intensity?: number; thickness?: number; spread?: number };
type Lane = { label: string[]; bands: Band[]; annotate?: boolean; smear?: [number, number, number] };
type GelProps = {
  id: string; x: number; y: number; w: number; h: number;
  lanes: Lane[]; markers: number[]; min: number; max: number;
  dark?: boolean; mobile?: boolean; unit?: string; longLabel?: boolean;
};
// Electrophoretic migration is linear in log(size), including every marker.
function migration(size: number, min: number, max: number, y: number, h: number) {
  return y + 32 + Math.log(max / size) / Math.log(max / min) * (h - 64);
}
function Gel({ id, x, y, w, h, lanes, markers, min, max, dark = true, mobile = false, unit = "bp", longLabel = false }: GelProps) {
  const f = mobile ? 18 : 16;
  const pitch = w / lanes.length, bandWidth = Math.min(60, pitch * .48);
  const bandColor = dark ? "#ffd5ad" : "#26303b";
  const pos = (size: number) => migration(size, min, max, y, h);
  return <g>
    <defs>
      <linearGradient id={`${id}-bed`} x1="0" y1="0" x2="1" y2="0"><stop stopColor={dark ? "#121c32" : "#e4e8ec"} /><stop offset=".5" stopColor={dark ? "#202b45" : "#f6f7f8"} /><stop offset="1" stopColor={dark ? "#121c32" : "#e4e8ec"} /></linearGradient>
      <filter id={`${id}-soft`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="1.1" /></filter>
      <linearGradient id={`${id}-smear`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={bandColor} stopOpacity="0" /><stop offset=".3" stopColor={bandColor} stopOpacity=".15" /><stop offset=".7" stopColor={bandColor} stopOpacity=".24" /><stop offset="1" stopColor={bandColor} stopOpacity="0" /></linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} rx={12} fill={`url(#${id}-bed)`} />
    <La x={x - 16} y={y - 14} size={f} anchor="end" color={MUTED}>{unit}</La>
    {lanes.map((lane, i) => {
      const cx = x + pitch * (i + .5);
      return <g key={i}>
        {lane.label.map((line, j) => /[֐-׿]/.test(line) ? <He key={j} x={cx} y={y - 22 - (lane.label.length - 1 - j) * 25} size={f} bold>{line}</He> : <La key={j} x={cx} y={y - 22 - (lane.label.length - 1 - j) * 25} size={f} bold>{line}</La>)}
        <rect x={cx - bandWidth * .66} y={y + 10} width={bandWidth * 1.32} height={h - 20} rx={14} fill={dark ? "#8594ba" : "#8995a0"} opacity={dark ? .065 : .055} />
        <rect x={cx - bandWidth / 2} y={y + 8} width={bandWidth} height={6} rx={2} fill={dark ? "#080e20" : "#ced4da"} />
        {lane.smear && <rect x={cx - bandWidth / 2} y={pos(lane.smear[1])} width={bandWidth} height={pos(lane.smear[0]) - pos(lane.smear[1])} rx={8} fill={`url(#${id}-smear)`} opacity={lane.smear[2]} />}
        {lane.bands.map((b, j) => {
          const by = pos(b.size), bh = b.thickness ?? 7, opacity = b.intensity ?? .85;
          return <g key={j}>
            <rect x={cx - bandWidth / 2 - 1} y={by - bh / 2 - (b.spread ?? 1)} width={bandWidth + 2} height={bh + 2 * (b.spread ?? 1)} rx={3} fill={bandColor} opacity={opacity * .45} filter={`url(#${id}-soft)`} />
            <rect x={cx - bandWidth / 2} y={by - bh / 2} width={bandWidth} height={bh} rx={3} fill={bandColor} opacity={opacity} />
            {lane.annotate && <La x={cx + bandWidth / 2 + 14} y={by + 6} size={f} color={dark ? "#ffe7d0" : INK} anchor="start">{b.size}</La>}
          </g>;
        })}
      </g>;
    })}
    {markers.map(size => <La key={size} x={x - 16} y={pos(size) + 6} size={f} anchor="end" color={MUTED}>{size}</La>)}
    {longLabel && <La x={x - 16} y={pos(25) + 6} size={f} anchor="end" color={MUTED}>20+</La>}
  </g>;
}
const BP_MARKERS = [100, 200, 300, 400, 500, 600, 700, 800];
function markerLane(sizes: number[]): Lane {
  return { label: ["M"], bands: sizes.map(size => ({ size, intensity: .65, thickness: 4 })) };
}

function MnaseGel() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840;
    return <Svg w={w} h={620} title="תוצאות עיכול כרומטין ב-MNase"><Heading w={w}>עיכול כרומטין ב-MNase</Heading>
      <Gel id={`pmf-mnase-${m}`} x={m ? 72 : 145} y={123} w={m ? 328 : 590} h={455} mobile={m} markers={BP_MARKERS} min={90} max={900} lanes={[
        markerLane(BP_MARKERS),
        { label: ["עיכול קצר"], bands: [180, 360, 540, 720].map((size, i) => ({ size, intensity: .95 - i * .2, thickness: 10 - i * 1.5 })), smear: [110, 800, .55] },
        { label: ["עיכול ארוך"], bands: [{ size: 147, intensity: 1, thickness: 11 }] },
      ]} />
    </Svg>;
  }} />;
}
function MnaseH1() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840;
    const samples: Lane[] = [
      { label: ["טיפוס בר", "עיכול קצר"], bands: [180, 360, 540].map(size => ({ size, thickness: 6 })), annotate: true },
      { label: ["ללא H1", "עיכול קצר"], bands: [165, 330, 495].map(size => ({ size, thickness: 6 })), annotate: true },
    ];
    return <Svg w={w} h={m ? 1300 : 710} title="עיכול קצר של כרומטין מטיפוס בר ומשמר ללא H1"><Heading w={w}>עיכול כרומטין ב-MNase</Heading>
      {m ? samples.map((lane, i) => <Gel key={i} id={`pmf-h1-m-${i}`} x={76} y={145 + i * 625} w={320} h={510} lanes={[markerLane(BP_MARKERS), lane]} markers={BP_MARKERS} min={90} max={900} mobile />) :
        <Gel id="pmf-h1-d" x={140} y={148} w={550} h={520} lanes={[markerLane(BP_MARKERS), ...samples]} markers={BP_MARKERS} min={90} max={900} />}
    </Svg>;
  }} />;
}

function RepCurves() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840, left = m ? 65 : 90, right = m ? 275 : 640, top = 112, bottom = 440;
    const x = (t: number) => left + t / 80 * (right - left), y = (v: number) => bottom - v / 100 * (bottom - top);
    const curve = (points: number[][]) => points.map(([t, v], i) => `${i ? "L" : "M"}${x(t)} ${y(v)}`).join(" ");
    return <Svg w={w} h={m ? 565 : 540} title="סינתזת DNA אחרי מעבר ל-42°C בטיפוס בר ובשלושה מוטנטים">
      <Heading w={w}>סינתזת DNA לאחר המעבר</Heading><He x={m ? 190 : 220} y={77} size={m ? 18 : 20}>DNA שסונתז (יחסי)</He>
      {[20, 40, 60, 80, 100].map(v => <S key={v} d={`M${left} ${y(v)} H${right}`} c="#e3e8ef" w={1} />)}
      <S d={`M${left} ${top - 8} V${bottom} H${right + 8}`} />
      {[0, 20, 40, 60, 80, 100].map(v => <g key={v}><S d={`M${left - 6} ${y(v)} H${left}`} /><La x={left - 14} y={y(v) + 6} anchor="end">{v}</La></g>)}
      {[0, 20, 40, 60, 80].map(t => <g key={t}><S d={`M${x(t)} ${bottom} v6`} /><La x={x(t)} y={bottom + 28}>{t}</La></g>)}
      <S d={curve([[0, 0], [20, 23], [40, 48], [60, 74], [80, 100]])} c={BLUE} w={3.5} />
      <S d={curve([[0, 0], [20, 21], [40, 44], [60, 69], [80, 94]])} c={PURPLE} w={3} dash />
      <S d={curve([[0, 0], [20, 22], [40, 45], [60, 45], [80, 45]])} c={ORANGE} w={3.5} />
      <S d={curve([[0, 2], [80, 2]])} c={GREEN} w={3.5} />
      <He x={m ? 350 : 740} y={y(100) - 4} color={BLUE} bold>טיפוס בר</He>
      <He x={m ? 350 : 740} y={y(94) + 19} color={PURPLE} bold>מוטנט 1</He>
      <He x={m ? 350 : 740} y={y(45) + 6} color={ORANGE} bold>מוטנט 2</He>
      <He x={m ? 350 : 740} y={y(2) + 6} color={GREEN} bold>מוטנט 3</He>
      {m ? <><He x={210} y={508}>זמן אחרי המעבר ל-42°C</He><He x={210} y={537}>(דקות)</He></> : <He x={380} y={507} size={20}>זמן אחרי המעבר ל-42°C (דקות)</He>}
    </Svg>;
  }} />;
}

function RepFragments() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840, sizes = [.5, 1, 2, 5, 10];
    const marker = markerLane([...sizes, 25]);
    const fragments: Band[] = [{ size: 1.25, intensity: .5, thickness: 15, spread: 10 }, { size: 1.7, intensity: .35, thickness: 12, spread: 8 }];
    const lanes: Lane[] = [
      { label: ["טיפוס בר", "פולס"], bands: [...fragments, { size: 25, thickness: 11 }], smear: [.9, 2.2, 1] },
      { label: ["טיפוס בר", "אחרי צ'ייס"], bands: [{ size: 25, thickness: 13 }] },
      { label: ["מוטנט 1", "פולס"], bands: fragments, smear: [.9, 2.2, 1] },
      { label: ["מוטנט 1", "אחרי צ'ייס"], bands: fragments, smear: [.9, 2.2, 1] },
    ];
    return <Svg w={w} h={m ? 1170 : 670} title="DNA חדש בג׳ל מפרק בסיסי לאחר פולס וצ׳ייס">
      <Heading w={w}>{"DNA חדש בג'ל מפרק (בסיסי)"}</Heading>
      {m ? <><He x={210} y={68}>פולס של 30 שניות בתימידין מסומן;</He><He x={210} y={96}>{"צ'ייס של 10 דקות"}</He></> : <He x={420} y={73} size={18}>{"פולס של 30 שניות בתימידין מסומן; צ'ייס של 10 דקות"}</He>}
      {m ? [0, 1].map(i => <Gel key={i} id={`pmf-frag-m-${i}`} x={80} y={232 + i * 510} w={320} h={390} markers={sizes} lanes={[marker, ...lanes.slice(i * 2, i * 2 + 2)]} min={.4} max={30} unit="kb" longLabel mobile dark={false} />) :
        <Gel id="pmf-frag-d" x={115} y={211} w={680} h={410} markers={sizes} lanes={[marker, ...lanes]} min={.4} max={30} unit="kb" longLabel dark={false} />}
    </Svg>;
  }} />;
}

function RhoNorthern() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840, sizes = [.5, 1, 1.5, 2, 3];
    return <Svg w={w} h={m ? 1110 : 625} title="Northern בזן rho רגיש-טמפרטורה, עם גששים לגנים X ו-Y">
      <Heading w={w}>זן rho רגיש-טמפרטורה</Heading>
      {["X", "Y"].map((gene, i) => <g key={gene} transform={`translate(${m ? 0 : i * 420} ${m ? i * 520 : 0})`}>
        <He x={210} y={83} size={21} bold>{`גשש לגן ${gene}`}</He>
        <Gel id={`pmf-rho-${m}-${gene}`} x={76} y={148} w={320} h={395} mobile={m} dark={false} unit="kb" min={.4} max={3.5} markers={sizes} lanes={[
          markerLane(sizes),
          { label: ["30°C"], bands: [{ size: i === 0 ? 1.2 : .9, thickness: 8 }] },
          { label: ["42°C"], bands: i === 0 ? [{ size: 1.9, thickness: 9 }, { size: 1.2, thickness: 5, intensity: .3 }] : [{ size: .9, thickness: 8 }] },
        ]} />
      </g>)}
    </Svg>;
  }} />;
}

const EMSA_ROWS = [
  { label: ["גשש מסומן"], values: [1, 1, 1, 1, 1, 1] },
  { label: ["תמצית מתאים מחוממים"], values: [0, 1, 1, 1, 1, 0] },
  { label: ["תמצית מתאים", "לא מחוממים"], values: [0, 0, 0, 0, 0, 1] },
  { label: ["עודף גשש לא מסומן"], values: [0, 0, 1, 0, 0, 0] },
  { label: ["עודף גשש מוטנטי", "לא מסומן"], values: [0, 0, 0, 1, 0, 0] },
  { label: ["נוגדן נגד HSF1"], values: [0, 0, 0, 0, 1, 0] },
];
function EmsaPanel({ mobile, group = 0 }: { mobile: boolean; group?: number }) {
  const m = mobile, start = m ? group * 3 : 0, n = m ? 3 : 6, pitch = m ? 49 : 85;
  const first = m ? 40 : 65, gelTop = m ? 427 : 376, gelHeight = m ? 260 : 300;
  const free = gelTop + gelHeight - 40, shift = gelTop + 112, high = gelTop + 50;
  const id = `pmf-emsa-${m}-${group}`;
  return <g>
    <defs><filter id={`${id}-soft`} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="1" /></filter></defs>
    {Array.from({ length: n }, (_, j) => <La key={j} x={first + j * pitch} y={m ? 66 : 80} bold size={20}>{start + j + 1}</La>)}
    {EMSA_ROWS.map((row, i) => {
      const yy = (m ? 110 : 122) + i * (m ? 51 : 42);
      return <g key={i}>
        {row.label.map((s, j) => <He key={s} x={m ? 402 : 815} y={yy + (j - (row.label.length - 1) / 2) * 20} anchor="start" size={m ? 18 : 16}>{s}</He>)}
        {row.values.slice(start, start + n).map((v, j) => <La key={j} x={first + j * pitch} y={yy} size={20}>{v ? "+" : "−"}</La>)}
      </g>;
    })}
    <rect x={m ? 16 : 24} y={gelTop} width={pitch * n} height={gelHeight} rx={10} fill="#e9edf0" />
    {Array.from({ length: n }, (_, j) => {
      const lane = start + j + 1, cx = first + j * pitch, bw = m ? 30 : 48;
      const bands = [{ y: free, opacity: [1, 3, 6].includes(lane) ? .95 : .4 }, ...([2, 4, 5].includes(lane) ? [{ y: shift, opacity: lane === 5 ? .2 : .85 }] : []), ...(lane === 5 ? [{ y: high, opacity: .9 }] : [])];
      return <g key={lane}>
        <rect x={cx - bw * .65} y={gelTop + 10} width={bw * 1.3} height={gelHeight - 20} rx={12} fill="#73818e" opacity={.055} />
        {bands.map((b, k) => <g key={k}><rect x={cx - bw / 2 - 1} y={b.y - 5} width={bw + 2} height={10} rx={3} fill="#26303b" opacity={b.opacity * .5} filter={`url(#${id}-soft)`} /><rect x={cx - bw / 2} y={b.y - 3} width={bw} height={6} rx={3} fill="#26303b" opacity={b.opacity} /></g>)}
      </g>;
    })}
    <He x={m ? 285 : 690} y={free + 6} size={18} color={MUTED}>גשש חופשי</He>
  </g>;
}
function HsfEmsa() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 1430 : 715} title="EMSA עם גשש מסומן, תמציות תאים ותוספות לפי מסלולים 1–6">
    <Heading w={m ? 420 : 840}>EMSA</Heading>
    {m ? [0, 1].map(group => <g key={group} transform={`translate(0 ${group * 710})`}><EmsaPanel mobile group={group} /></g>) : <EmsaPanel mobile={false} />}
  </Svg>} />;
}

function Primer({ x, y, reverse = false }: { x: number; y: number; reverse?: boolean }) {
  const end = x + (reverse ? -42 : 42);
  return <g><S d={`M${x} ${y} H${end}`} c={BLUE} w={3} /><path d={reverse ? `M${end + 8} ${y - 5} L${end} ${y} L${end + 8} ${y + 5}Z` : `M${end - 8} ${y - 5} L${end} ${y} L${end - 8} ${y + 5}Z`} fill={BLUE} /></g>;
}
function Gene({ mobile }: { mobile: boolean }) {
  const m = mobile, x2 = m ? 22 : 70, x3 = m ? 171 : 362, x4 = m ? 321 : 675, ew = m ? 76 : 95;
  const yy = m ? 150 : 145, center = yy + 40;
  return <g>
    <He x={m ? 209 : 420} y={m ? 65 : 64} size={20} bold>אזור הגן שנבדק</He>
    <He x={m ? 72 : 120} y={104} size={m ? 18 : 16} color={BLUE}>פריימר קדמי</He>
    <He x={m ? 348 : 725} y={104} size={m ? 18 : 16} color={BLUE}>פריימר אחורי</He>
    <He x={(x2 + ew + x3) / 2} y={yy - 15}>אינטרון 2</He>
    <He x={(x3 + ew + x4) / 2} y={yy - 15}>אינטרון 3</He>
    {[x2, x3, x4].map((x, i) => <g key={x}>
      <rect x={x} y={yy} width={ew} height={80} rx={7} fill={i === 1 ? "#f3eaff" : "#e4effa"} stroke={i === 1 ? PURPLE : BLUE} strokeWidth={1.5} />
      <He x={x + ew / 2} y={yy + 26} size={m ? 18 : 16} bold>{`אקסון ${i + 2}`}</He>
      {i === 1 && <La x={x + ew / 2} y={yy + 60} color={PURPLE}>121</La>}
    </g>)}
    <Primer x={x2 + 14} y={yy + 56} /><Primer x={x4 + ew - 14} y={yy + 56} reverse />
    <S d={`M${x2 + ew} ${center} H${(x2 + ew + x3) / 2 - 10} M${(x2 + ew + x3) / 2 + 10} ${center} H${x3}`} c={MUTED} />
    <S d={`M${(x2 + ew + x3) / 2 - 5} ${center + 7} l5 -14 M${(x2 + ew + x3) / 2 + 3} ${center + 7} l5 -14`} c={MUTED} />
    <S d={`M${x3 + ew} ${center} H${x4}`} c={MUTED} />
    <circle cx={x3 + ew + 6} cy={center} r={4} fill={ORANGE} />
    <S d={`M${x3 + ew + 6} ${center + 9} V${yy + 110}`} c={ORANGE} w={1.5} />
    <He x={m ? 210 : 420} y={yy + 143}>בריא: GU</He>
    <He x={m ? 210 : 420} y={yy + 173} color={ORANGE}>בילד: G→A</He>
  </g>;
}
function SpliceRtpcr() {
  return <Responsive draw={m => {
    const w = m ? 420 : 840, sizes = [100, 200, 300, 400, 500];
    return <Svg w={w} h={m ? 930 : 900} title="אקסונים 2–4 ואתר המוטציה, ותוצאות RT-PCR מתאי בריא והילד">
      <Heading w={w}>RT-PCR</Heading><Gene mobile={m} />
      <Gel id={`pmf-splice-${m}`} x={m ? 67 : 143} y={m ? 503 : 478} w={m ? 305 : 620} h={m ? 380 : 375} mobile={m} min={85} max={580} markers={sizes} lanes={[
        markerLane(sizes),
        { label: ["בריא"], bands: [{ size: 300, thickness: 9 }] },
        { label: ["הילד"], bands: [{ size: 179, thickness: 5, intensity: .25 }] },
        { label: m ? ["הילד +", "cycloheximide", "4 שעות"] : ["הילד + cycloheximide", "4 שעות"], bands: [{ size: 179, thickness: 10, intensity: .95 }] },
      ]} />
    </Svg>;
  }} />;
}

export const PRACTICE_MOL_FIGURES: Record<string, { el: () => React.ReactElement; captionHe: string }> = {
  "pr-mnase-gel": { el: MnaseGel, captionHe: "DNA שהופק מכרומטין לאחר עיכול קצר וארוך ב-MNase, לצד סמן גדלים. תוצאות סכמטיות להמחשה." },
  "pr-mnase-h1": { el: MnaseH1, captionHe: "DNA לאחר עיכול קצר ב-MNase בטיפוס בר ובשמר ללא H1; גדלי הפסים מצוינים ב-bp. תוצאות סכמטיות להמחשה." },
  "pr-rep-curves": { el: RepCurves, captionHe: "כמות DNA שסונתז לאורך זמן לאחר מעבר ל-42°C בטיפוס בר ובשלושה מוטנטים. תוצאות סכמטיות להמחשה." },
  "pr-rep-fragments": { el: RepFragments, captionHe: "DNA חדש מסומן מטיפוס בר וממוטנט 1 לאחר פולס וצ'ייס, בג'ל מפרק בסיסי. תוצאות סכמטיות להמחשה." },
  "pr-rho-northern": { el: RhoNorthern, captionHe: "Northern של תעתיקי הגנים X ו-Y בזן rho רגיש-טמפרטורה, ב-30°C וב-42°C. תוצאות סכמטיות להמחשה." },
  "pr-hsf-emsa": { el: HsfEmsa, captionHe: "EMSA בשישה מסלולים עם גשש מסומן, תמציות תאים והתוספות המפורטות בטבלה. תוצאות סכמטיות להמחשה." },
  "pr-splice-rtpcr": { el: SpliceRtpcr, captionHe: "אזור הגן ומיקום המוטציה לצד RT-PCR מתאי בריא ומהילד, ללא טיפול ולאחר cycloheximide. תוצאות סכמטיות להמחשה." },
};
