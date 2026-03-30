type Props = {
  patternKey: string | null;
  color: string;
};

function PatternDots({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: color,
            left: `${(i * 23 + 5) % 95}%`,
            top: `${(i * 31 + 10) % 85}%`,
          }}
        />
      ))}
    </div>
  );
}

function PatternGrid({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={`h${i}`} className="absolute h-px w-full" style={{ backgroundColor: color, top: `${i * 25}%` }} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={`v${i}`} className="absolute h-full w-px" style={{ backgroundColor: color, left: `${i * 14}%` }} />
      ))}
    </div>
  );
}

function PatternDiagonal({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-px"
          style={{
            backgroundColor: color,
            left: `${i * 15 - 10}%`,
            top: '-50%',
            height: '200%',
            transform: 'rotate(45deg)',
          }}
        />
      ))}
    </div>
  );
}

function PatternWaves({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      <svg className="h-full w-full" preserveAspectRatio="none">
        {[20, 40, 60, 80].map((y) => (
          <path
            key={y}
            d={`M0 ${y} Q 12 ${y - 10}, 25 ${y} T 50 ${y} T 75 ${y} T 100 ${y}`}
            fill="none"
            stroke={color}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}

function PatternCircles({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[
          { cx: 15, cy: 25, r: 8 },
          { cx: 50, cy: 50, r: 12 },
          { cx: 85, cy: 30, r: 6 },
          { cx: 30, cy: 75, r: 10 },
          { cx: 75, cy: 78, r: 7 },
        ].map((c, i) => (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill="none" stroke={color} strokeWidth="0.8" />
        ))}
      </svg>
    </div>
  );
}

function PatternTriangles({ color }: { color: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[
          { x: 10, y: 20, s: 12 },
          { x: 40, y: 10, s: 10 },
          { x: 70, y: 25, s: 14 },
          { x: 25, y: 60, s: 11 },
          { x: 60, y: 55, s: 9 },
          { x: 85, y: 70, s: 13 },
        ].map((t, i) => (
          <polygon
            key={i}
            points={`${t.x},${t.y + t.s} ${t.x + t.s / 2},${t.y} ${t.x + t.s},${t.y + t.s}`}
            fill="none"
            stroke={color}
            strokeWidth="0.8"
          />
        ))}
      </svg>
    </div>
  );
}

function PatternHexagons({ color }: { color: string }) {
  const hex = (cx: number, cy: number, r: number) => {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    });
    return pts.join(' ');
  };
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[
          { cx: 20, cy: 25, r: 10 },
          { cx: 50, cy: 15, r: 8 },
          { cx: 80, cy: 35, r: 11 },
          { cx: 35, cy: 60, r: 9 },
          { cx: 65, cy: 70, r: 10 },
          { cx: 15, cy: 80, r: 7 },
        ].map((h, i) => (
          <polygon key={i} points={hex(h.cx, h.cy, h.r)} fill="none" stroke={color} strokeWidth="0.8" />
        ))}
      </svg>
    </div>
  );
}

function PatternStars({ color }: { color: string }) {
  const star = (cx: number, cy: number, r: number) => {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const dist = i % 2 === 0 ? r : r * 0.4;
      return `${cx + dist * Math.cos(a)},${cy + dist * Math.sin(a)}`;
    });
    return pts.join(' ');
  };
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[
          { cx: 15, cy: 20, r: 7 },
          { cx: 45, cy: 12, r: 5 },
          { cx: 75, cy: 28, r: 8 },
          { cx: 30, cy: 55, r: 6 },
          { cx: 60, cy: 65, r: 7 },
          { cx: 88, cy: 75, r: 5 },
        ].map((s, i) => (
          <polygon key={i} points={star(s.cx, s.cy, s.r)} fill="none" stroke={color} strokeWidth="0.8" />
        ))}
      </svg>
    </div>
  );
}

export function EventBackground({ patternKey, color }: Props) {
  if (!patternKey || patternKey === 'none') return null;

  const patternColor = color + '30';

  switch (patternKey) {
    case 'dots':       return <PatternDots color={patternColor} />;
    case 'grid':       return <PatternGrid color={patternColor} />;
    case 'diagonal':   return <PatternDiagonal color={patternColor} />;
    case 'waves':      return <PatternWaves color={patternColor} />;
    case 'circles':    return <PatternCircles color={patternColor} />;
    case 'triangles':  return <PatternTriangles color={patternColor} />;
    case 'hexagons':   return <PatternHexagons color={patternColor} />;
    case 'stars':      return <PatternStars color={patternColor} />;
    default:           return null;
  }
}
