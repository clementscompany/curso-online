// ============================================================
// Formatting helpers
// ============================================================

export const formatNumber = (value) => new Intl.NumberFormat('pt-PT').format(value ?? 0);

export const formatCompact = (value) =>
  new Intl.NumberFormat('pt-PT', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value ?? 0,
  );

export const formatHours = (hours) => `${formatNumber(hours)} h`;

export const formatDate = (date, options = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  new Intl.DateTimeFormat('pt-PT', options).format(new Date(date));

export const formatRelative = (date) => {
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.round(diff / 86400000);
  if (days <= 0) return 'Hoje';
  if (days === 1) return 'Ontem';
  if (days < 30) return `${days} dias atras`;
  const months = Math.round(days / 30);
  return months <= 1 ? '1 mes atras' : `${months} meses atras`;
};

export const formatPercent = (value) => `${Math.round(value ?? 0)}%`;

export const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

export const levelFromXp = (xp, step = 1000) => Math.max(1, Math.floor((xp ?? 0) / step) + 1);

export const xpProgressInLevel = (xp, step = 1000) => {
  const remainder = (xp ?? 0) % step;
  return { current: remainder, required: step, percent: (remainder / step) * 100 };
};

export const pluralize = (count, singular, plural) =>
  `${count} ${count === 1 ? singular : plural ?? `${singular}s`}`;
