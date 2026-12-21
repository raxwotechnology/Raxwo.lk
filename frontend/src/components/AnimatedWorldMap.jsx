import { memo, useEffect, useId, useRef, useState } from 'react';
import { worldMapDots } from '../data/worldMapDots';
import { connectionPath, getMapMarkers, mapViewBox } from '../data/worldMapGeometry';
import './AnimatedWorldMap.css';

const LandDots = memo(function LandDots({ immediate }) {
  if (immediate) {
    // A round cap on a zero-length subpath draws a dot centered at the original coordinates.
    const path = worldMapDots.map(([x, y]) => `M${x} ${y}h0`).join('');
    return <path className="awm-land" aria-hidden="true" d={path} style={{ fill: 'none' }} stroke="currentColor" strokeWidth="4.7" strokeLinecap="round" />;
  }

  return <g className="awm-land" aria-hidden="true">{worldMapDots.map(([x, y], index) => (
    <circle key={index} cx={x} cy={y} r="2.35" className="awm-dot" style={{ '--dot-delay': `${(x / 1200 * 1.15 + y / 470 * .2).toFixed(3)}s` }} />
  ))}</g>;
});

export default function AnimatedWorldMap({ lang = 'en', className = '', immediateLand = false }) {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const id = useId().replace(/:/g, '');
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [pinScale, setPinScale] = useState(1);
  const [active, setActive] = useState(null);
  const isSi = lang === 'si';

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(query.matches);
    query.addEventListener('change', syncMotion);
    const root = rootRef.current;
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setStarted(true);
    }, { threshold: .12 }) : null;
    let fallbackFrame;
    if (observer) observer.observe(root);
    else fallbackFrame = window.requestAnimationFrame(() => { setVisible(true); setStarted(true); });
    const resize = () => setPinScale(Math.max(1, Math.min(2.7, 850 / root.clientWidth)));
    const initialResize = window.requestAnimationFrame(resize);
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(root);
    window.addEventListener('resize', resize);
    return () => { observer?.disconnect(); resizeObserver?.disconnect(); window.cancelAnimationFrame(initialResize); if (fallbackFrame !== undefined) window.cancelAnimationFrame(fallbackFrame); query.removeEventListener('change', syncMotion); window.removeEventListener('resize', resize); };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (visible && !reducedMotion) svg.unpauseAnimations?.();
    else svg.pauseAnimations?.();
  }, [visible, reducedMotion]);

  const markers = getMapMarkers(pinScale);
  const hub = markers[0].tip;
  return <div ref={rootRef} className={`animated-world-map ${started ? 'awm-started' : ''} ${visible ? 'awm-visible' : ''} ${className}`.trim()}>
    <svg ref={svgRef} viewBox={mapViewBox} role="group" aria-labelledby={`${id}-title ${id}-description`} onPointerLeave={(event) => { if (event.pointerType !== 'touch') setActive(null); }} onPointerDown={(event) => { if (!event.target.closest('.awm-pin')) setActive(null); }}>
      <title id={`${id}-title`}>{isSi ? 'ශ්‍රී ලංකාවේ සිට ලොව පුරා අපගේ සම්බන්ධතා' : 'Our connections from Sri Lanka to the world'}</title>
      <desc id={`${id}-description`}>{isSi ? 'රටේ නම බැලීමට ධජ සලකුණක් තෝරන්න.' : 'Hover, tap, or focus a flag marker to see the country name and highlight its connection.'}</desc>
      <defs>
        <clipPath id={`${id}-flag`}><circle cx="0" cy="-27" r="13" /></clipPath>
      </defs>
      <LandDots immediate={immediateLand} />
      <g className="awm-connections" aria-hidden="true">{markers.slice(1).map((country, index) => {
        const path = connectionPath(markers[0], country);
        return <g key={country.id} className={`awm-connection ${active === country.id || active === 'lk' ? 'awm-highlighted' : ''}`} style={{ '--route-delay': `${.65 + index * .1}s` }}>
          <path d={path} className="awm-route" />
          <circle r="1.8" className="awm-particle"><animateMotion path={path} dur={`${4 + index * .12}s`} begin={`${1.6 + index * .16}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.85;1" calcMode="linear" /></circle>
        </g>;
      })}</g>
      <g transform={`translate(${hub.join(' ')})`} className="awm-hub" aria-hidden="true"><circle r="4" /><circle r="9" className="awm-hub-ring" /></g>
      {markers.map((country, index) => {
        const [x, y] = country.location;
        const [markerX, markerY] = country.tip;
        const name = isSi ? country.nameSi : country.name;
        const selected = active === country.id;
        // Keep tooltips inside the viewBox, even for long Sinhala names.
        const tooltipScale = Math.max(1, pinScale * 1.3);
        const tooltipWidth = Math.min(1184, Math.max(92, name.length * (isSi ? 9 : 6.8) + 22) * tooltipScale);
        const tooltipX = Math.max(8, Math.min(1200 - tooltipWidth - 8, markerX - tooltipWidth / 2));
        return <g key={country.id} className={`awm-marker ${selected ? 'awm-selected' : ''}`} style={{ '--marker-delay': `${.8 + index * .08}s` }}>
          <g aria-hidden="true"><line className="awm-leader" x1={x} y1={y} x2={markerX} y2={markerY} /><circle cx={x} cy={y} r="2" className="awm-anchor" /></g>
          <g transform={`translate(${markerX} ${markerY}) scale(${pinScale})`}>
            <g className="awm-pin-entrance">
            <g className="awm-pin" role="button" tabIndex={0} aria-label={name} aria-pressed={selected} onPointerEnter={(event) => { if (event.pointerType !== 'touch') setActive(country.id); }} onPointerLeave={(event) => { if (event.pointerType !== 'touch') setActive(null); }} onFocus={() => setActive(country.id)} onBlur={() => setActive(null)} onClick={() => setActive(country.id)} onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setActive(country.id); }
              if (event.key === 'Escape') setActive(null);
            }}>
              <circle cx="0" cy="-23" r="24" fill="transparent" />
              <path className="awm-pin-body" d="M 0 0 C -5 -9 -18 -23 -18 -28 A 18 18 0 1 1 18 -28 C 18 -23 5 -9 0 0 Z" />
              <circle cx="0" cy="-27" r="14" fill="white" />
              <image href={`/flags/${country.id}.svg`} x="-13" y="-40" width="26" height="26" clipPath={`url(#${id}-flag)`} />
            </g>
            </g>
          </g>
          {selected && <g className="awm-tooltip" role="tooltip" transform={`translate(${tooltipX} ${Math.max(5, markerY - 59 * pinScale - 26 * (tooltipScale - 1))})`} pointerEvents="none"><rect width={tooltipWidth} height={26 * tooltipScale} rx="6" /><text x={tooltipWidth / 2} y={17 * tooltipScale} style={{ fontSize: 12 * tooltipScale }}>{name}</text></g>}
        </g>;
      })}
    </svg>
  </div>;
}
