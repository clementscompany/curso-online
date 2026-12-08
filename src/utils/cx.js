/**
 * Tiny class-name combinator (avoids an extra dependency).
 * Accepts strings, arrays and objects: cx('a', ['b'], { c: isActive })
 */
export function cx(...args) {
  const out = [];
  args.forEach((arg) => {
    if (!arg) return;
    if (typeof arg === 'string') {
      out.push(arg);
    } else if (Array.isArray(arg)) {
      const inner = cx(...arg);
      if (inner) out.push(inner);
    } else if (typeof arg === 'object') {
      Object.entries(arg).forEach(([key, value]) => {
        if (value) out.push(key);
      });
    }
  });
  return out.join(' ');
}

export default cx;
