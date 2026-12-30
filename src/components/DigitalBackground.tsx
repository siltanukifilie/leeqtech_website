'use client';

import { useEffect, useRef, useState } from 'react';
import './digital-background.css';

const nodes = [
  [20, 80],
  [180, 35],
  [350, 110],
  [515, 45],
  [75, 240],
  [250, 205],
  [430, 280],
  [0, 410],
  [180, 375],
  [355, 440],
  [520, 390],
  [70, 590],
  [250, 545],
  [440, 625],
  [10, 790],
  [180, 745],
  [355, 820],
  [530, 760],
  [80, 940],
  [265, 915],
] as const;

const connections = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 4],
  [1, 5],
  [2, 3],
  [2, 5],
  [2, 6],
  [3, 6],
  [4, 5],
  [4, 7],
  [4, 8],
  [5, 6],
  [5, 8],
  [5, 9],
  [6, 9],
  [6, 10],
  [7, 8],
  [7, 11],
  [8, 9],
  [8, 11],
  [8, 12],
  [9, 10],
  [9, 12],
  [9, 13],
  [10, 13],
  [11, 12],
  [11, 14],
  [11, 15],
  [12, 13],
  [12, 15],
  [12, 16],
  [13, 16],
  [13, 17],
  [14, 15],
  [14, 18],
  [15, 16],
  [15, 18],
  [15, 19],
  [16, 17],
  [16, 19],
] as const;

const signalRoutes = [
  [0, 1, 5, 9, 13, 16, 19],
  [3, 2, 6, 10, 13, 17, 16, 15, 18],
  [7, 4, 8, 12, 15, 19],
  [0, 4, 5, 6, 9, 12, 11, 14, 18],
  [1, 2, 5, 8, 11, 15, 16, 17],
] as const;

function Network({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      className={`digital-network digital-network--${side}`}
      viewBox="0 0 560 900"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="digital-links" stroke="currentColor" strokeLinecap="round">
        {connections.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from][0]}
            y1={nodes[from][1]}
            x2={nodes[to][0]}
            y2={nodes[to][1]}
          />
        ))}
      </g>
      {signalRoutes.map((route, lane) => (
        <path
          key={lane}
          className={`digital-signal digital-signal--${lane + 1}`}
          d={route
            .map((node, index) => `${index === 0 ? 'M' : 'L'}${nodes[node].join(' ')}`)
            .join(' ')}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {nodes.map(([x, y], index) => (
        <g key={index}>
          {index % 4 === 1 && <circle className="digital-halo" cx={x} cy={y} r="10" />}
          <circle
            className={`digital-node${index % 4 === 1 ? ' digital-node--accent' : ''}`}
            cx={x}
            cy={y}
            r={index % 4 === 1 ? 3.5 : 2.5}
          />
        </g>
      ))}
    </svg>
  );
}

export default function DigitalBackground() {
  const [pageVisible, setPageVisible] = useState(false);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible');
    updateVisibility();
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    const background = backgroundRef.current;
    if (
      !background ||
      !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches
    )
      return;
    const moveBackground = (event: PointerEvent) => {
      const x = ((event.clientX / window.innerWidth) * 2 - 1) * 12;
      const y = ((event.clientY / window.innerHeight) * 2 - 1) * 10;
      background.style.setProperty('--pointer-x', `${x.toFixed(2)}px`);
      background.style.setProperty('--pointer-y', `${y.toFixed(2)}px`);
    };
    const resetBackground = () => {
      background.style.setProperty('--pointer-x', '0px');
      background.style.setProperty('--pointer-y', '0px');
    };
    window.addEventListener('pointermove', moveBackground, { passive: true });
    window.addEventListener('blur', resetBackground);
    return () => {
      window.removeEventListener('pointermove', moveBackground);
      window.removeEventListener('blur', resetBackground);
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="digital-background"
      data-motion={pageVisible ? 'running' : 'paused'}
      aria-hidden="true"
    >
      <Network side="left" />
      <Network side="right" />
    </div>
  );
}
