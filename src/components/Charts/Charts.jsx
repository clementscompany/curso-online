import { motion } from 'framer-motion';
import styles from './Charts.module.scss';

const VIEW_WIDTH = 640;

/**
 * Smooth line chart built with plain SVG (no charting dependency).
 * @param {{label:string,value:number}[]} data
 */
export function LineChart({
  data = [],
  height = 240,
  color = '#022b9c',
  showGrid = true,
  showLabels = true,
}) {
  const padding = { top: 18, right: 18, bottom: showLabels ? 32 : 12, left: 40 };
  const innerW = VIEW_WIDTH - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const max = Math.max(...data.map((item) => item.value), 1);
  const stepX = data.length > 1 ? innerW / (data.length - 1) : innerW;

  const points = data.map((item, index) => ({
    ...item,
    x: padding.left + index * stepX,
    y: padding.top + innerH - (item.value / max) * innerH,
  }));

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x},${point.y}`).join(' ');
  const areaPath = `${linePath} L${points.at(-1)?.x ?? 0},${padding.top + innerH} L${points[0]?.x ?? 0},${
    padding.top + innerH
  } Z`;

  return (
    <svg className={styles.chart} viewBox={`0 0 ${VIEW_WIDTH} ${height}`} role="img" aria-label="Grafico de progresso">
      {showGrid &&
        [0, 0.25, 0.5, 0.75, 1].map((ratio) => (
          <line
            key={ratio}
            className={styles.gridLine}
            x1={padding.left}
            x2={VIEW_WIDTH - padding.right}
            y1={padding.top + innerH * ratio}
            y2={padding.top + innerH * ratio}
          />
        ))}

      <path d={areaPath} fill={color} fillOpacity="0.1" />

      <motion.path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      />

      {points.map((point, index) => (
        <motion.g
          key={point.label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + index * 0.06, type: 'spring', stiffness: 320, damping: 20 }}
          style={{ transformOrigin: `${point.x}px ${point.y}px` }}
        >
          <circle cx={point.x} cy={point.y} r="5" fill="#fff" stroke={color} strokeWidth="3" />
          <title>{`${point.label}: ${point.value}`}</title>
        </motion.g>
      ))}

      {showLabels &&
        points.map((point) => (
          <text key={`label-${point.label}`} className={styles.axisLabel} x={point.x} y={height - 8} textAnchor="middle">
            {point.label}
          </text>
        ))}
    </svg>
  );
}

/**
 * Vertical bar chart.
 */
export function BarChart({ data = [], height = 240, color = '#022b9c', showLabels = true }) {
  const padding = { top: 18, right: 12, bottom: showLabels ? 32 : 12, left: 12 };
  const innerW = VIEW_WIDTH - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const max = Math.max(...data.map((item) => item.value), 1);
  const slot = innerW / Math.max(data.length, 1);
  const barWidth = Math.min(46, slot * 0.55);

  return (
    <svg className={styles.chart} viewBox={`0 0 ${VIEW_WIDTH} ${height}`} role="img" aria-label="Grafico de atividade">
      {data.map((item, index) => {
        const barHeight = (item.value / max) * innerH;
        const x = padding.left + slot * index + (slot - barWidth) / 2;
        const y = padding.top + innerH - barHeight;
        return (
          <g key={item.label}>
            <rect
              x={x}
              y={padding.top}
              width={barWidth}
              height={innerH}
              rx="8"
              className={styles.barTrack}
            />
            <motion.rect
              x={x}
              width={barWidth}
              rx="8"
              fill={color}
              initial={{ height: 0, y: padding.top + innerH }}
              animate={{ height: barHeight, y }}
              transition={{ duration: 0.8, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            />
            {showLabels && (
              <text className={styles.axisLabel} x={x + barWidth / 2} y={height - 8} textAnchor="middle">
                {item.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Radial progress indicator.
 */
export function DonutChart({ value = 0, max = 100, size = 160, strokeWidth = 12, color = '#022b9c', label }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = Math.min(1, Math.max(0, value / max));

  return (
    <div className={styles.donut} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - percent) }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className={styles.donutContent}>
        <strong>{Math.round(percent * 100)}%</strong>
        {label && <span>{label}</span>}
      </div>
    </div>
  );
}

export default LineChart;
