/* Schematic experimental results for Technion 134128 practice questions.
   Intensities, cell outlines and point coordinates are illustrative, not measurements.
   Visual conventions checked against local Alberts, Molecular Biology of the Cell 7e:
   Fig. 16-75, printed p.1017 / PDF p.1056: irregular fibroblast contours, peripheral
   actin mesh for Rac and long dense bundles for Rho; fluorescence on a dark field.
   Fig. 17-7, printed p.1031 / PDF p.1070: filled DNA-content density with two peaks
   and a low connecting population. Question data replace all textbook annotations. */
import type React from "react";
import { BLUE, GREEN, INK, MUTED } from "./biochemFigures";

const PAPER = "#fbfcfe", DARK = "#080e1a", MAGENTA = "#fb4a89", FLUOR = "#54f59a";
type Tx = { x: number; y: number; children: string | number; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end" };
const LATIN = /\d+(?:[.,]\d+)?\s?(?:kDa|bp|kb)|\d+(?:[.,]\d+)?\s?[–-]\s?\d+(?:[.,]\d+)?|[A-Za-z][A-Za-z0-9₀-₉²³⁰-ⁿ']*(?:[ /+→×()·-]*[A-Za-z0-9₀-₉²³⁰-ⁿ')]+)*\)?/g;
function He({ x, y, children, size = 18, color = INK, bold, anchor = "middle" }: Tx) {
  const s = String(children).replace(/[\u200e\u200f\u2066-\u2069]/g, "");
  return <text x={x} y={y} direction="rtl" textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} style={{ fontFamily: "var(--font-hebrew), Arial, sans-serif" }}>{"\u200f" + s.replace(LATIN, m => "\u200e" + m + "\u200e")}</text>;
}
function La({ x, y, children, size = 18, color = INK, bold, anchor = "middle" }: Tx) {
  return <text x={x} y={y} direction="ltr" textAnchor={anchor} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} style={{ fontFamily: "Arial, sans-serif" }}>{"\u200e" + children + "\u200e"}</text>;
}
function S({ d, c = INK, w = 2 }: { d: string; c?: string; w?: number }) { return <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />; }
function Svg({ w, h, title, children }: { w: number; h: number; title: string; children: React.ReactNode }) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} style={{ width: "100%", height: "auto", display: "block", background: PAPER, borderRadius: 12 }}><title>{title}</title>{children}</svg>;
}
const css = `.pcf{width:100%;min-width:0;background:${PAPER};border-radius:12px}.pcf .pcf-mobile{display:none}@media(max-width:600px){.pcf .pcf-desktop{display:none}.pcf .pcf-mobile{display:block}}`;
function Responsive({ draw }: { draw: (mobile: boolean) => React.ReactNode }) { return <div className="pcf"><style>{css}</style><div className="pcf-desktop">{draw(false)}</div><div className="pcf-mobile">{draw(true)}</div></div>; }

// Every random-looking texture uses a fixed seed, including both responsive layouts.
function rng(seed: number) { let a = seed >>> 0; return () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return (a + .5) / 4294967296; }; }
function Noise({ seed, width, height }: { seed: number; width: number; height: number }) {
  const rand = rng(seed);
  return <g fill="#d3e2ef" opacity={.12}>{Array.from({ length: 140 }, (_, i) => <circle key={i} cx={rand() * width} cy={rand() * height} r={.35 + rand() * .5} />)}</g>;
}

function Localization() {
  return <Responsive draw={m => {
    const pw = m ? 194 : 198, ph = 190, id = `pcf-loc-${m ? "m" : "d"}`;
    const headings = [["בלי S"], ["15 דק' אחרי S"], ["30 דק' אחרי", "הסרת S"], ["הסרת S +", "leptomycin B"]];
    return <Svg w={m ? 420 : 840} h={m ? 590 : 325} title="מיקום Z-GFP וצביעת DAPI בארבעה תנאים">
      <defs>
        <radialGradient id={`${id}-cyto`}><stop stopColor="#48dc72" /><stop offset=".7" stopColor="#25b94c" /><stop offset="1" stopColor="#137338" /></radialGradient>
        <radialGradient id={`${id}-dapi`}><stop stopColor="#446cf7" /><stop offset=".8" stopColor="#2549d7" /><stop offset="1" stopColor="#182d79" /></radialGradient>
        <radialGradient id={`${id}-overlap`}><stop stopColor="#71f3db" /><stop offset=".75" stopColor="#34cebf" /><stop offset="1" stopColor="#1b778f" /></radialGradient>
      </defs>
      {headings.map((lines, i) => <g key={i} transform={`translate(${m ? 12 + i % 2 * 202 : 12 + i * 206} ${m ? 12 + Math.floor(i / 2) * 260 : 12})`}>
        {lines.map((s, j) => <He key={s} x={pw / 2} y={24 + j * 24} size={m ? 18 : 17} bold>{s}</He>)}
        <g transform="translate(0 64)"><rect width={pw} height={ph} rx={10} fill={DARK} />
          <path d="M24 99 C14 64 41 29 73 32 C102 13 158 34 170 66 C195 96 162 145 137 151 C103 179 56 154 36 138Z" fill={i % 2 ? "#133a2d" : `url(#${id}-cyto)`} fillOpacity={i % 2 ? .5 : .8} stroke="#71b79a" strokeOpacity={.35} strokeWidth={1.4} />
          <ellipse cx={99} cy={91} rx={37} ry={45} transform="rotate(-17 99 91)" fill={`url(#${id}-${i % 2 ? "overlap" : "dapi"})`} />
          <g fill={i % 2 ? "#b0e8ff" : "#6284ff"} opacity={.3}>{Array.from({ length: 48 }, (_, k) => { const r = rng(Math.imul(k + 44, 2654435761)); const a = r() * 6.28, d = Math.sqrt(r()) * 28; return <circle key={k} cx={99 + Math.cos(a) * d} cy={91 + Math.sin(a) * d * 1.15} r={.7 + r() * 2} />; })}</g>
          <Noise seed={70} width={pw} height={ph} />
        </g>
      </g>)}
      <g transform={`translate(0 ${m ? 562 : 302})`}><circle cx={65} cy={-6} r={6} fill={GREEN} /><La x={110} y={0}>Z-GFP</La><circle cx={219} cy={-6} r={6} fill={BLUE} /><He x={306} y={0}>DAPI (גרעין)</He></g>
    </Svg>;
  }} />;
}

function dnaHistogram(drug: boolean) {
  // Smooth density on a linear DNA axis; the two normal peaks have areas 60:15.
  const gaussian = (x: number, mean: number) => Math.exp(-.5 * ((x - mean) / 10) ** 2) / (10 * Math.sqrt(2 * Math.PI));
  let d = "M0 210";
  for (let x = 0; x <= 292; x += 2) {
    const between = (1 / (1 + Math.exp(-(x - 81) / 4)) - 1 / (1 + Math.exp(-(x - 174) / 4))) / 93;
    const density = (drug ? .1 : .6) * gaussian(x, 56) + (drug ? .85 : .15) * gaussian(x, 199) + (drug ? .05 : .25) * between;
    d += ` L${x} ${(210 - density * (drug ? 5500 : 7400)).toFixed(2)}`;
  }
  return d + " L292 210Z";
}
function DnaHistograms() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 700 : 355} title="התפלגות תכולת DNA בתרבית רגילה ולאחר nocodazole">
    {[false, true].map((drug, i) => <g key={i} transform={`translate(${m ? 0 : (1 - i) * 420} ${m ? i * 350 : 0})`}>
      <He x={220} y={32} size={m ? 20 : 19} bold>{drug ? "16 שעות עם nocodazole" : "תרבית רגילה"}</He>
      <g transform="translate(82 64)">
        <path d={dnaHistogram(drug)} fill={drug ? "#bfc9ee" : "#a4ced9"} stroke={drug ? "#576cb1" : "#367c90"} strokeWidth={2} />
        <S d="M0 0 V210 H300" />
        <S d="M56 210 v8 M199 210 v8 M-6 55 H0 M-6 130 H0" w={1.5} />
        <La x={56} y={243}>2C</La><La x={199} y={243}>4C</La>
        {!drug && <><La x={56} y={22} bold>60%</La><La x={199} y={147} bold>15%</La></>}
      </g>
      <g transform="translate(30 166) rotate(-90)"><He x={0} y={0}>מספר תאים</He></g>
      <He x={228} y={338} size={m ? 19 : 18}>תכולת DNA · צביעת PI</He>
    </g>)}
  </Svg>} />;
}

function Fibroblast({ kind }: { kind: number }) {
  const rand = rng(134128 + kind);
  const fibers = kind === 2 ? 15 : kind === 0 ? 5 : 0;
  return <g>
    <rect width={250} height={250} rx={12} fill={DARK} />
    <path d={kind === 1 ? "M29 130 C14 67 63 23 122 24 C193 17 234 76 225 136 C236 198 173 233 114 225 C62 235 17 184 29 130Z" : "M23 188 C31 147 55 95 96 56 C140 19 203 32 226 70 C239 96 210 133 176 156 C133 182 74 214 23 213Z"} fill="#34172b" stroke="#b23865" strokeWidth={1.2} strokeOpacity={.6} />
    {kind !== 2 && <g stroke={MAGENTA} fill="none" strokeWidth={1.1} opacity={.72}>{Array.from({ length: kind === 1 ? 110 : 62 }, (_, i) => {
      const a = kind === 1 ? i / 110 * Math.PI * 2 : -1.65 + i / 62 * 1.65;
      const cx = kind === 1 ? 126 : 153, cy = kind === 1 ? 125 : 102, rx = kind === 1 ? 99 : 72, ry = kind === 1 ? 100 : 61;
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      return <path key={i} d={`M${x} ${y} q${-Math.cos(a) * (12 + rand() * 12)} ${-Math.sin(a) * 22} ${-Math.cos(a) * 29 + Math.sin(a) * 8} ${-Math.sin(a) * 31 - Math.cos(a) * 8}`} />;
    })}</g>}
    {kind !== 2 && <g stroke={MAGENTA} fill="none" strokeWidth={.8} opacity={.38}>{Array.from({ length: kind === 1 ? 170 : 85 }, (_, i) => {
      const a = kind === 1 ? rand() * Math.PI * 2 : -1.65 + rand() * 1.65;
      const radius = .72 + rand() * .24, cx = kind === 1 ? 126 : 153, cy = kind === 1 ? 125 : 102;
      const x = cx + Math.cos(a) * (kind === 1 ? 99 : 72) * radius, y = cy + Math.sin(a) * (kind === 1 ? 100 : 61) * radius;
      return <path key={i} d={`M${x} ${y} l${Math.sin(a) * 10 - Math.cos(a) * 6} ${-Math.cos(a) * 10 - Math.sin(a) * 6} m${-Math.sin(a) * 5} ${Math.cos(a) * 5} l${-Math.cos(a) * 8} ${-Math.sin(a) * 8}`} />;
    })}</g>}
    {Array.from({ length: fibers }, (_, i) => {
      const x1 = 37 + i * (kind === 2 ? 5 : 14), y1 = 196 + i * (kind === 2 ? -1 : -2), x2 = 115 + i * (kind === 2 ? 6 : 20), y2 = 64 + i * (kind === 2 ? 2 : 5);
      return <g key={i}><path d={`M${x1} ${y1} Q${(x1 + x2) / 2 + 11} ${(y1 + y2) / 2} ${x2} ${y2}`} fill="none" stroke={MAGENTA} strokeWidth={kind === 2 ? 3.2 : 1.5} opacity={.76} />{[[x1, y1], [x2, y2]].map(([x, y], j) => <ellipse key={j} cx={x} cy={y} rx={kind === 2 ? 7 : 3.5} ry={kind === 2 ? 3 : 2} transform={`rotate(-55 ${x} ${y})`} fill={FLUOR} />)}</g>;
    })}
    {kind === 1 && Array.from({ length: 16 }, (_, i) => { const a = i * 6.28 / 16; return <circle key={i} cx={126 + Math.cos(a) * 86} cy={125 + Math.sin(a) * 86} r={2} fill={FLUOR} opacity={.8} />; })}
    <Noise seed={15} width={250} height={250} />
  </g>;
}
function RacRho() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 1080 : 360} title="צביעת אקטין ו־vinculin בפיברובלסטים">
    {["ביקורת", "Rac פעיל תמיד", "Rho פעיל תמיד"].map((s, i) => <g key={s} transform={`translate(${m ? 70 : 20 + (2 - i) * 277} ${m ? i * 330 : 0})`}><He x={m ? 140 : 125} y={32} size={20} bold>{s}</He><g transform={`translate(0 50)${m ? " scale(1.12)" : ""}`}><Fibroblast kind={i} /></g></g>)}
    <g transform={`translate(0 ${m ? 1030 : 333})`}><circle cx={m ? 100 : 153} cy={-6} r={6} fill={MAGENTA} /><He x={m ? 146 : 206} y={0}>אקטין</He><circle cx={m ? 40 : 330} cy={m ? 25 : -6} r={6} fill={FLUOR} /><La x={m ? 223 : 492} y={m ? 31 : 0}>focal adhesions (vinculin)</La></g>
  </Svg>} />;
}

function PigmentCell({ dispersed }: { dispersed: boolean }) {
  const rand = rng(42);
  return <g>
    <circle cx={200} cy={210} r={145} fill="#eef4f3" stroke="#c2d5d1" strokeWidth={2} />
    {Array.from({ length: 26 }, (_, i) => { const a = i * Math.PI * 2 / 26; return <S key={i} d={`M${200 + Math.cos(a) * 17} ${210 + Math.sin(a) * 17} L${200 + Math.cos(a) * 123} ${210 + Math.sin(a) * 123}`} c="#96babb" w={1.3} />; })}
    {Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return <La key={i} x={200 + Math.cos(a) * 137} y={217 + Math.sin(a) * 137} size={20} color={MUTED}>+</La>; })}
    {Array.from({ length: 190 }, (_, i) => { const a = rand() * 6.28, r = Math.sqrt(rand()) * (dispersed ? 124 : 40); const x = 200 + Math.cos(a) * r, y = 210 + Math.sin(a) * r; return <circle key={i} cx={x} cy={y} r={2 + rand() * 2.2} fill="#30333c" opacity={.65 + rand() * .3} />; })}
    <rect x={188} y={198} width={24} height={24} rx={12} fill={PAPER} /><La x={200} y={217} size={22} color={MUTED}>−</La>
  </g>;
}
function Melanophore() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 775 : 395} title="פיזור גרגרי פיגמנט בשני ריכוזי cAMP">
    {[true, false].map((dispersed, i) => <g key={i} transform={`translate(${m ? 10 : 10 + (1 - i) * 420} ${m ? i * 380 : 0})`}><He x={200} y={35} size={21} bold>{dispersed ? "cAMP גבוה" : "cAMP נמוך"}</He><PigmentCell dispersed={dispersed} /></g>)}
  </Svg>} />;
}

function Band({ x, y, width = 46, intensity = .85 }: { x: number; y: number; width?: number; intensity?: number }) {
  return <g fill="#252931"><rect x={x - width / 2 - 2} y={y - 6} width={width + 4} height={12} rx={5} opacity={intensity * .10} /><rect x={x - width / 2} y={y - 4.5} width={width} height={9} rx={3.5} opacity={intensity * .22} /><rect x={x - width / 2 + 1} y={y - 3} width={width - 2} height={6} rx={2.5} opacity={intensity} /></g>;
}
function Lane({ x, y, height, width = 57 }: { x: number; y: number; height: number; width?: number }) {
  return <rect x={x - width / 2} y={y} width={width} height={height} rx={width / 2} fill="#cbd0d5" opacity={.16} />;
}
function TmxWestern() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 790 : 480} title="Western של TMX עם נוגדנים לקצוות N ו־C">
    {["N", "C"].map((end, i) => <g key={end} transform={`translate(${m ? 0 : i * 420} ${m ? i * 330 : 0})`}>
      <He x={220} y={34} size={21} bold>{`נוגדן לקצה ${end}`}</He>
      <rect x={93} y={89} width={291} height={215} rx={10} fill="#edf0f2" />
      {[144, 238, 332].map((x, j) => <g key={j}><La x={x} y={73} bold>{j + 1}</La><Lane x={x} y={100} height={191} /></g>)}
      <La x={47} y={78} color={MUTED}>kDa</La>
      {[[40, 116], [36, 166], [33, 224], [30, 278]].map(([mass, y]) => <g key={mass}><La x={51} y={y + 6}>{mass}</La><S d={`M76 ${y} H86`} c={MUTED} w={1.5} /></g>)}
      <Band x={144} y={224} /><Band x={238} y={166} />{end === "C" && <Band x={332} y={224} />}
    </g>)}
    <g transform={`translate(0 ${m ? 680 : 350})`}>
      {["1 · בלי מיקרוזומים", "2 · עם מיקרוזומים", "3 · עם מיקרוזומים + פרוטאז"].map((s, i) => <He key={s} x={m ? 210 : 420} y={22 + i * 30} size={19}>{s}</He>)}
    </g>
  </Svg>} />;
}

// Exactly 800 events per plot. Quadrant counts are exact multiples of eight.
// Corner label areas are excluded from the generated point coordinates.
function DotCloud({ percentages, seed }: { percentages: number[]; seed: number }) {
  const rand = rng(seed);
  return <g fill="#416c8c" opacity={.56}>{percentages.map((percent, q) => {
    const right = q === 1 || q === 2, top = q >= 2;
    const cx = right ? 232 : 70, cy = top ? 68 : 232;
    let d = "";
    for (let n = 0; n < percent * 8; n++) {
      let x = 0, y = 0;
      do { x = cx + (rand() + rand() + rand() - 1.5) * 36; y = cy + (rand() + rand() + rand() - 1.5) * 37; } while (x < 7 || x > 293 || y < 7 || y > 293 || (y < 39 || y > 261) && (x < 73 || x > 227));
      d += `M${x.toFixed(1)} ${y.toFixed(1)}a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0`;
    }
    return <path key={q} d={d} />;
  })}</g>;
}
function AnnexinFacs() {
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 880 : 445} title="FACS בצביעת Annexin V ו־PI לאחר 12 שעות">
    {[[94, 3, 2, 1], [40, 45, 13, 2]].map((perc, i) => <g key={i} transform={`translate(${m ? 0 : (1 - i) * 420} ${m ? i * 440 : 0})`}>
      <He x={225} y={32} size={21} bold>{i ? "D7 · אחרי 12 שעות" : "ביקורת"}</He>
      <g transform="translate(80 60)">
        <rect width={300} height={300} fill="#f1f5f7" />
        <DotCloud percentages={perc} seed={900 + i} />
        <S d="M0 0 V300 H300 M150 0 V300 M0 150 H300" c="#7c8e9c" w={1.3} />
        <S d="M65 300 v6 M235 300 v6 M-6 65 H0 M-6 235 H0" c={MUTED} w={1.3} />
        {perc.map((p, q) => { const x = q === 1 || q === 2 ? 266 : 34, y = q >= 2 ? 25 : 285; return <g key={q}><rect x={x - 29} y={y - 18} width={58} height={27} rx={6} fill="white" /><La x={x} y={y + 2} size={19} bold>{`${p}%`}</La></g>; })}
        <La x={65} y={329}>low</La><La x={235} y={329}>high</La>
        <La x={-28} y={71}>high</La><La x={-28} y={241}>low</La>
      </g>
      <La x={230} y={423} size={20}>Annexin V</La><La x={24} y={205} size={20}>PI</La>
    </g>)}
  </Svg>} />;
}

type BlotRow = { label: string[]; bands: number[] };
function FourLaneBlot({ mobile, rows, fraction = false }: { mobile: boolean; rows: BlotRow[]; fraction?: boolean }) {
  const start = mobile ? 20 : 315, step = mobile ? 95 : 123, laneW = mobile ? 60 : 72;
  const top = 108, rowStep = mobile ? 116 : 88;
  return <>
    {Array.from({ length: 4 }, (_, i) => {
      const x = start + step * i + step / 2;
      return <g key={i}><He x={x} y={fraction ? 64 : 44} size={mobile ? 18 : 19} bold>{fraction ? i < 2 ? "ביקורת" : "D7" : i % 2 ? "D7" : "ביקורת"}</He><He x={x} y={fraction ? 89 : 72} size={mobile ? 18 : 19}>{fraction ? i % 2 ? "ציטוזול" : "מיטוכונדריה" : i < 2 ? "4 ש'" : "6 ש'"}</He></g>;
    })}
    {rows.map((row, r) => {
      const y = top + r * rowStep;
      const bandY = y + (mobile ? 73 : 30);
      return <g key={r}>
        {row.label.map((s, j) => <He key={s} x={mobile ? 210 : 155} y={mobile ? y + 15 + j * 23 : y + 25 + j * 24} size={mobile ? 18 : 19}>{s}</He>)}
        <rect x={start} y={bandY - 23} width={4 * step} height={46} rx={7} fill="#edf0f2" />
        {row.bands.map((intensity, lane) => <g key={lane}><Lane x={start + step * (lane + .5)} y={bandY - 20} height={40} width={laneW} />{intensity > 0 && <Band x={start + step * (lane + .5)} y={bandY} width={laneW - 15} intensity={intensity} />}</g>)}
      </g>;
    })}
  </>;
}
function CaspWestern() {
  const rows: BlotRow[] = [
    { label: ["PARP (116 kDa)"], bands: [.88, .88, .88, .58] },
    { label: ["PARP חתוך (89 kDa)"], bands: [0, 0, 0, .86] },
    { label: ["קספאזה-3 (35 kDa)"], bands: [.88, .88, .88, .58] },
    { label: ["קספאזה-3 חתוכה (17 kDa)"], bands: [0, 0, 0, .86] },
    { label: ["actin"], bands: [.8, .8, .8, .8] },
  ];
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 710 : 550} title="Western של PARP, קספאזה-3 ו־actin לאחר 4 ו־6 שעות"><FourLaneBlot mobile={m} rows={rows} /></Svg>} />;
}
function CytcFraction() {
  const rows: BlotRow[] = [
    { label: ["ציטוכרום c"], bands: [.95, 0, .25, .78] },
    { label: ["TOM20", "(סמן מיטוכונדריה)"], bands: [.85, 0, .85, 0] },
    { label: ["GAPDH", "(סמן ציטוזול)"], bands: [0, .85, 0, .85] },
  ];
  return <Responsive draw={m => <Svg w={m ? 420 : 840} h={m ? 480 : 385} title="Western בשברי מיטוכונדריה וציטוזול אחרי 4 שעות"><He x={m ? 210 : 420} y={27} size={21} bold>אחרי 4 שעות</He><FourLaneBlot mobile={m} rows={rows} fraction /></Svg>} />;
}

export const PRACTICE_CELL_FIGURES: Record<string, { el: () => React.ReactElement; captionHe: string }> = {
  "pr-z-localization": { el: Localization, captionHe: "מיקום Z-GFP וצביעת הגרעין ב־DAPI לפני ואחרי S, לאחר הסרתו ובנוכחות leptomycin B. תוצאות סכמטיות להמחשה." },
  "pr-facs-dna": { el: DnaHistograms, captionHe: "התפלגות תכולת DNA בצביעת PI בתרבית רגילה ולאחר 16 שעות עם nocodazole. תוצאות סכמטיות להמחשה." },
  "pr-rac-rho": { el: RacRho, captionHe: "צביעת אקטין ו־vinculin בתאי ביקורת ובתאים המבטאים Rac או Rho פעילים תמיד. תוצאות סכמטיות להמחשה." },
  "pr-melanophore": { el: Melanophore, captionHe: "מיקום גרגרי פיגמנט בתאי דג בריכוזי cAMP גבוה ונמוך; מסומנים המיקרוטובולים וקצותיהם. תוצאות סכמטיות להמחשה." },
  "pr-tmx-western": { el: TmxWestern, captionHe: "זיהוי TMX בנוגדנים לקצוות N ו־C לאחר תרגום ללא מיקרוזומים, עם מיקרוזומים ועם מיקרוזומים ופרוטאז. תוצאות סכמטיות להמחשה." },
  "pr-annexin-facs": { el: AnnexinFacs, captionHe: "צביעת Annexin V ו־PI בתאי ביקורת ובתאים שטופלו ב־D7 במשך 12 שעות; האחוזים מציינים את שיעור התאים בכל רביע. תוצאות סכמטיות להמחשה." },
  "pr-casp-western": { el: CaspWestern, captionHe: "זיהוי PARP, קספאזה-3 ותוצרי החיתוך שלהם בתאי ביקורת ובתאים שטופלו ב־D7 במשך 4 ו־6 שעות, לצד actin. תוצאות סכמטיות להמחשה." },
  "pr-cytc-fraction": { el: CytcFraction, captionHe: "זיהוי ציטוכרום c, TOM20 ו־GAPDH בשברי מיטוכונדריה וציטוזול מתאי ביקורת ומתאים שטופלו ב־D7 במשך 4 שעות. תוצאות סכמטיות להמחשה." },
};
