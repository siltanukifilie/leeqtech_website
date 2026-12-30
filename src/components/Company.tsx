import { Mail, Phone, MapPin } from 'lucide-react';
import { company, mail, leadership, milestones } from '@/config/company';

export function Contacts() {
  return (
    <div className="contact-details">
      <a className="contact-detail" href={'tel:' + company.phone.replaceAll(' ', '')}>
        <Phone size={16} aria-hidden />
        {company.phone}
      </a>
      <a className="contact-detail" href={mail()}>
        <Mail size={16} aria-hidden />
        {company.email}
      </a>
      <div className="contact-detail">
        <MapPin size={17} aria-hidden />
        {company.location}
      </div>
    </div>
  );
}
export function Team() {
  if (!leadership.length) return null;
  return (
    <section className="container section" id="leadership">
      <h2>Leadership</h2>
      {leadership.map((person) => (
        <article key={person.name}>
          <h3>{person.name}</h3>
          {person.photo && <img loading="lazy" width="240" src={person.photo} alt={person.name} />}
          <p className="eyebrow">{person.role}</p>
          <p>{person.bio}</p>
          {person.linkedin && (
            <a className="text-link" href={person.linkedin}>
              {person.name} on LinkedIn
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
export function Recognition() {
  if (!milestones.length) return null;
  return (
    <section className="container section">
      <h2>Milestones</h2>
      {milestones.map((item) => (
        <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          {item.url && (
            <a className="text-link" href={item.url}>
              Read about {item.title}
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
