import { motion } from "framer-motion";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function LineChart({ data, width = 520, height = 180, color = "var(--color-brand-500)", fillId }) {
  const max = Math.max(...data) * 1.15;
  const min = 0;
  const stepX = width / (data.length - 1);
  const points = data.map((d, i) => {
    const x = i * stepX;
    const y = height - ((d - min) / (max - min)) * height;
    return [x, y];
  });
  const path = points.map((p, i) => (i === 0 ? `M ${p[0]},${p[1]}` : `L ${p[0]},${p[1]}`)).join(" ");
  const areaPath = `${path} L ${width},${height} L 0,${height} Z`;
  const gradientId = fillId || "lineFill";

  return (
    <svg viewBox={`0 0 ${width} ${height + 24}`} className="w-full" role="img" aria-label="Trend chart">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((t) => (
        <line key={t} x1="0" x2={width} y1={height * t} y2={height * t} stroke="var(--color-line-100)" strokeWidth="1" />
      ))}
      <motion.path
        d={areaPath}
        fill={`url(#${gradientId})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      {points.map((p, i) =>
        i === points.length - 1 ? (
          <motion.circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r="4.5"
            fill={color}
            stroke="white"
            strokeWidth="2"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 1.1 }}
          />
        ) : null
      )}
      {points.map((p, i) =>
        i % 2 === 0 ? (
          <text key={i} x={p[0]} y={height + 18} fontSize="10" textAnchor="middle" fill="var(--color-ink-300)">
            {MONTHS[i]}
          </text>
        ) : null
      )}
    </svg>
  );
}

export function BarChart({ data, labels, height = 180, color = "var(--color-brand-500)" }) {
  const max = Math.max(...data) * 1.15;
  return (
    <div className="flex h-[--h] items-end gap-2" style={{ "--h": `${height}px`, height }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-full w-full items-end">
            <motion.div
              className="w-full rounded-t-[4px]"
              style={{ background: color }}
              initial={{ height: 0 }}
              whileInView={{ height: `${(d / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          {labels && <span className="text-[10px] text-ink-300">{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

export function DonutChart({ segments, size = 176, thickness = 22 }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-line-100)" strokeWidth={thickness} />
        {segments.map((seg, i) => {
          const fraction = seg.value / total;
          const dash = fraction * circumference;
          const gap = circumference - dash;
          const rotation = (offsetAcc / total) * 360;
          offsetAcc += seg.value;
          return (
            <motion.circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={thickness}
              strokeDasharray={`${dash} ${gap}`}
              strokeLinecap="butt"
              initial={{ strokeDasharray: `0 ${circumference}` }}
              whileInView={{ strokeDasharray: `${dash} ${gap}` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: "easeInOut" }}
              style={{ transform: `rotate(${rotation}deg)`, transformOrigin: "50% 50%" }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-num text-xl font-semibold text-navy-900">{total}%</span>
        <span className="text-[10px] uppercase tracking-wide text-ink-300">Allocated</span>
      </div>
    </div>
  );
}
