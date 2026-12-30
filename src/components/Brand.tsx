'use client';
import Link from 'next/link';

export default function Brand() {
  return (
    <Link
      href="/"
      className="brand"
      aria-label="LeeqTech home"
      onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
    >
      <span className="brand-crop">
        <img src="/optimised/leeq-wordmark-right-q.webp" width="2172" height="724" alt="LeeQ" />
      </span>
    </Link>
  );
}
