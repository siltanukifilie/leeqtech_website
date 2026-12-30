import { company, mail } from '@/config/company';
import Link from 'next/link';
export default function Policy({
  title,
  sections,
}: {
  title: string;
  sections: [string, string][];
}) {
  return (
    <article className="container article-body legal">
      <p className="eyebrow">
        {company.legalName} · {company.location}
      </p>
      <h1>{title}</h1>
      {sections.map(([heading, copy]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{copy}</p>
        </section>
      ))}
      <h2>Questions and requests</h2>
      <p>
        Email <a href={mail(title)}>{company.email}</a> to ask about this policy or your
        information. We publish changes on this page.
      </p>
      <p>
        <Link href="/privacy-policy/">Privacy policy</Link> ·{' '}
        <Link href="/terms-of-use/">Terms of use</Link> ·{' '}
        <Link href="/cookie-policy/">Cookie policy</Link>
      </p>
    </article>
  );
}
