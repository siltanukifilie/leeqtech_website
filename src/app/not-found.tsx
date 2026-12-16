import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">404 / Page not found</p>
      <h1>
        Let’s find
        <br />
        <span>a better starting point.</span>
      </h1>
      <p>This page may have moved. Explore LeeqTech from the home page.</p>
      <Link href="/" className="button button-primary">
        Return home
      </Link>
    </section>
  );
}
