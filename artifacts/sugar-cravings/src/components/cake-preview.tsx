import { useId } from 'react';
import { flavourById, icings, type SizeId } from '@/lib/collection';

interface TierSpec {
  w: number;
  h: number;
}

const CX = 300;
const BASE = 478;

const shapes: Record<SizeId, TierSpec[]> = {
  petite: [{ w: 250, h: 130 }],
  classic: [{ w: 330, h: 185 }],
  'two-tier': [{ w: 360, h: 145 }, { w: 230, h: 120 }],
  'three-tier': [{ w: 390, h: 130 }, { w: 270, h: 108 }, { w: 164, h: 92 }],
};

function splitInscription(text: string): string[] {
  const clean = text.trim();
  if (clean.length <= 13 || !clean.includes(' ')) return clean ? [clean] : [];
  let best = clean.indexOf(' ');
  for (let i = 0; i < clean.length; i += 1) {
    if (clean[i] === ' ' && Math.abs(i - clean.length / 2) < Math.abs(best - clean.length / 2)) best = i;
  }
  return [clean.slice(0, best), clean.slice(best + 1)];
}

const drips = [30, 52, 24, 62, 38, 70, 28, 48, 34, 58, 26];

interface Props {
  size?: SizeId | '';
  flavour?: string;
  icing?: string;
  inscription?: string;
  className?: string;
}

export function CakePreview({ size, flavour, icing, inscription = '', className = '' }: Props) {
  const uid = useId().replace(/:/g, '');
  const sizeKey: SizeId = size || 'classic';
  const tiers = shapes[sizeKey];
  const coat = icings.find((i) => i.id === icing) ?? icings[0];
  const taste = flavourById(flavour ?? '') ?? flavourById('vanilla')!;
  const glaze = coat.id === 'hibiscus' ? '#f8c8bf' : coat.id === 'cocoa' ? '#a81040' : '#a81040';
  const lines = splitInscription(inscription);

  let bottom = BASE;
  const placed = tiers.map((tier) => {
    const top = bottom - tier.h;
    const spec = { ...tier, top, bottom, rx: tier.w / 2, ry: tier.w * 0.075 };
    bottom = top + spec.ry * 0.35;
    return spec;
  });
  const first = placed[0];
  const last = placed[placed.length - 1];
  const longest = Math.max(1, ...lines.map((l) => l.length));
  const fontSize = Math.min(lines.length > 1 ? 46 : 58, (first.w * 0.84) / (longest * 0.39));
  const textMid = first.top + first.ry + (first.h - first.ry) * 0.56;

  const rim = (cy: number, rx: number, ry: number, count: number, full = false) =>
    Array.from({ length: count }, (_, i) => {
      const a = full ? (i / count) * Math.PI * 2 : (i / (count - 1)) * Math.PI;
      return { x: CX - Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
    }).sort((a, b) => a.y - b.y);

  const label = `Preview of a ${sizeKey.replace('-', ' ')} ${taste.name.toLowerCase()} cake in ${coat.name.toLowerCase()} icing${inscription ? `, inscribed ${inscription}` : ''}`;

  return (
    <svg viewBox="40 20 560 570" className={className} role="img" aria-label={label} data-testid="img-cake-preview">
      <defs>
        <linearGradient id={`${uid}v`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".24" stopColor="#fff" stopOpacity=".34" />
          <stop offset=".58" stopColor="#630926" stopOpacity=".02" />
          <stop offset="1" stopColor="#360819" stopOpacity=".34" />
        </linearGradient>
        <radialGradient id={`${uid}b`} cx=".34" cy=".28">
          <stop offset="0" stopColor="#ff8a86" />
          <stop offset=".35" stopColor="#d51f3c" />
          <stop offset="1" stopColor="#7c0721" />
        </radialGradient>
        {lines.map((_, i) => {
          const y = textMid + (i - (lines.length - 1) / 2) * fontSize * 0.86 + fontSize * 0.18;
          return <path key={i} id={`${uid}t${i}`} d={`M${CX - first.rx} ${y} Q${CX} ${y + first.ry * 1.6} ${CX + first.rx} ${y}`} />;
        })}
      </defs>

      <ellipse cx={CX} cy="568" rx="190" ry="15" fill="#630926" opacity=".18" />
      <path d="M270 494h60l14 62c28 3 44 8 44 14H212c0-6 16-11 44-14z" fill="#d9650d" />
      <ellipse cx={CX} cy={BASE + 8} rx="232" ry="29" fill="#c9550a" />
      <ellipse cx={CX} cy={BASE} rx="232" ry="29" fill="#f58423" />
      <ellipse cx={CX} cy={BASE - 1} rx="218" ry="24" fill="#ff9d4c" />

      {placed.map((t, index) => (
        <g key={`${sizeKey}${index}`} className="tier" style={{ animationDelay: `${index * 110}ms` }}>
          <path d={`M${CX - t.rx} ${t.top}V${t.bottom}A${t.rx} ${t.ry} 0 0 0 ${CX + t.rx} ${t.bottom}V${t.top}Z`} fill={coat.color} />
          <path d={`M${CX - t.rx} ${t.top}V${t.bottom}A${t.rx} ${t.ry} 0 0 0 ${CX + t.rx} ${t.bottom}V${t.top}Z`} fill={`url(#${uid}v)`} />
          <ellipse cx={CX} cy={t.top} rx={t.rx} ry={t.ry} fill={coat.color} />
          <ellipse cx={CX} cy={t.top} rx={t.rx} ry={t.ry} fill="#fff" opacity=".24" />
          {rim(t.bottom - 4, t.rx, t.ry, Math.round(t.w / 17)).map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="11" fill={coat.color} />
              <circle cx={p.x} cy={p.y} r="11" fill="#360819" opacity=".1" />
              <circle cx={p.x - 2} cy={p.y - 2.5} r="7.5" fill="#fff" opacity=".28" />
            </g>
          ))}
          {t === last && (
            <g>
              <ellipse cx={CX} cy={t.top} rx={t.rx} ry={t.ry} fill={glaze} />
              {rim(t.top, t.rx - 7, t.ry, 11).map((p, i) => {
                const order = Math.round(((p.x - CX + t.rx) / t.w) * 10);
                return <path key={i} d={`M${p.x} ${p.y}v${drips[order] * (tiers.length === 1 ? 0.62 : 0.8)}`} stroke={glaze} strokeWidth={t.w / 13} strokeLinecap="round" />;
              })}
              <path d={`M${CX - t.rx + 5} ${t.top}A${t.rx - 5} ${t.ry} 0 0 0 ${CX + t.rx - 5} ${t.top}`} fill="none" stroke={glaze} strokeWidth="13" />
              <path d={`M${CX - t.rx * 0.8} ${t.top + t.ry * 0.7}Q${CX - t.rx * 0.45} ${t.top + t.ry * 1.05} ${CX} ${t.top + t.ry * 1.08}`} fill="none" stroke="#fff" strokeOpacity=".38" strokeWidth="4" strokeLinecap="round" />
              {rim(t.top - 7, t.rx * 0.74, t.ry * 0.62, 13, true).map((p, i) => (
                <g key={i}>
                  {i % 2 === 0 ? (
                    <>
                      <path d={`M${p.x - 14} ${p.y + 6}q3-10 14-22q11 12 14 22q-14 12-28 0z`} fill="#fff4e8" />
                      <path d={`M${p.x - 9} ${p.y + 4}q9 5 19 0M${p.x - 5} ${p.y - 3}q6 4 11 0`} fill="none" stroke="#e9bdb0" strokeWidth="2" />
                    </>
                  ) : (
                    <>
                      <path d={`M${p.x} ${p.y - 10}q3-14 12-18`} fill="none" stroke="#630926" strokeWidth="2" />
                      <circle cx={p.x} cy={p.y - 2} r="11.5" fill={`url(#${uid}b)`} />
                    </>
                  )}
                </g>
              ))}
            </g>
          )}
        </g>
      ))}

      {lines.map((line, i) => (
        <text key={i} fontFamily="'Grand Hotel', cursive" fontSize={fontSize} fill={coat.script} textAnchor="middle">
          <textPath href={`#${uid}t${i}`} startOffset="50%">{line}</textPath>
        </text>
      ))}

      <g transform="translate(428 418)">
        <ellipse cx="78" cy="124" rx="92" ry="17" fill="#630926" opacity=".2" />
        <ellipse cx="78" cy="116" rx="92" ry="17" fill="#fff8f3" />
        <ellipse cx="78" cy="113" rx="72" ry="11" fill="#f4d3ca" />
        <path d="M10 24 118 2l28 18v84L10 112z" fill={taste.sponge} />
        <path d="M118 2l28 18v84l-28 4z" fill={coat.color} />
        <path d="M118 2l28 18v84l-28 4z" fill="#360819" opacity=".12" />
        <path d="M10 46l108-15v9L10 55zM10 76l108-7v9L10 85z" fill={taste.cream} />
        <path d="M10 24 118 2l28 18-28 5L10 33z" fill={coat.color} />
        <path d="M10 24 118 2l28 18-28 1z" fill="#fff" opacity=".3" />
        {[[30, 65], [52, 58], [80, 62], [100, 52], [40, 98], [70, 94], [96, 98], [26, 40], [88, 24]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill="#360819" opacity=".18" />
        ))}
        <circle cx="112" cy="2" r="12" fill={`url(#${uid}b)`} />
      </g>
    </svg>
  );
}
