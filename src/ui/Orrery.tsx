/** Hero: eleven bodies on tilted orbits around one star. */
export function Orrery({ count }: { count: number }) {
  return (
    <svg className="orrery" viewBox="-200 -200 400 400" aria-hidden="true">
      <defs><radialGradient id="glow"><stop offset="0" stopColor="#d6c38f" stopOpacity=".55" /><stop offset="1" stopColor="#d6c38f" stopOpacity="0" /></radialGradient></defs>
      <circle className="pulse" r="80" fill="url(#glow)" />
      <path className="star" d="M0-30C3-8 8-3 30 0C8 3 3 8 0 30C-3 8-8 3-30 0C-8-3-3-8 0-30Z" />
      {Array.from({ length: count }, (_, i) => {
        const r = 46 + i * 13.5
        return (
          <g key={i} transform={`rotate(${-24 + i * 2}) scale(1 .62)`}>
            <circle className="orbit" r={r} pathLength={1} style={{ animationDelay: `${i * 0.12}s` }} />
            <g className="spin" style={{ animationDuration: `${14 + i * 6}s`, animationDelay: `-${i * 7}s` }}>
              <circle className="body" cx={r} r={i % 4 === 0 ? 6 : 3.5} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
