import { Fragment } from "react";

// Estimate widths in em on the server so both fonts can share one set of
// line breaks. The browser can still wrap long lines at larger text sizes.
function wordWidth(word) {
  let width = 0;
  for (const char of word) {
    if ("ilj.,’".includes(char)) width += 0.23;
    else if ("frt-".includes(char)) width += 0.31;
    else if ("mMWw".includes(char)) width += 0.82;
    else width += /[A-Z]/.test(char) ? 0.65 : 0.52;
  }
  return width;
}

// Find word boundaries close to a widening triangle. Prefer a slightly
// uneven slope over a row that's narrower than the one above it.
function breaks(widths, maxWidth) {
  const total = widths.reduce((sum, width) => sum + width + 0.25, 0);
  const rows = Math.max(2, Math.ceil(total / (maxWidth * 0.76)));
  if (rows > 7) return new Set();
  const ends = [];
  let best = Infinity;
  let result = [];
  function fit(start, previous, cost) {
    const row = ends.length;
    const target = total / rows * (0.65 + 0.7 * row / (rows - 1));
    let width = 0;
    for (let i = start; i < widths.length; i++) {
      width += widths[i] + (i === start ? 0 : 0.25);
      const score = cost + (width - target) ** 2
        + 35 * Math.max(0, previous + 1.1 - width) ** 2
        + 55 * Math.max(0, width - maxWidth) ** 2;
      if (score >= best) continue;
      if (row === rows - 1) {
        if (i === widths.length - 1) {
          best = score;
          result = [...ends];
        }
      } else {
        ends.push(i);
        fit(i + 1, width, score);
        ends.pop();
      }
    }
  }
  fit(0, 0, 0);
  return new Set(result);
}

export function HeroCopy({ children: text, compact = false }) {
  const words = text.split(" ");
  const widths = words.map(wordWidth);
  const narrow = breaks(widths, compact ? 15 : 18.5);
  const wide = compact ? narrow : breaks(widths, 33);
  const ends = [...new Set([...wide, ...narrow, words.length - 1])].sort((a, b) => a - b);
  return <p className="hero-copy">
    {ends.map((end, i) => {
      const line = words.slice(i ? ends[i - 1] + 1 : 0, end + 1).join(" ");
      if (end === words.length - 1) return line;
      const shared = wide.has(end) && narrow.has(end);
      const breakpoint = wide.has(end) ? "wide-break" : "narrow-break";
      return <Fragment key={end}>
        {line + " "}<br className={shared ? undefined : breakpoint} />
      </Fragment>;
    })}
  </p>;
}

export function HeroTitle({ lines }) {
  return <h1 className="hero-title">
    {lines.map((line, index) => <Fragment key={line}>
      {index > 0 && " "}<span>{line}</span>
    </Fragment>)}
  </h1>;
}

export default function PageIntro({ title, children, label, actions }) {
  return <header className="page-intro shell">
    {label && <div className="page-label">{label}</div>}
    <HeroTitle lines={Array.isArray(title) ? title : title.split(" ")} />
    {children && <HeroCopy>{children}</HeroCopy>}
    {actions}
  </header>;
}
