export const company = {
  legalName: 'Leeq Technologies LTD',
  brand: 'LeeqTech',
  slogan: 'Digitalize. Automate. Transform.',
  origin: 'https://www.leeqtech.org',
  location: 'Kigali, Rwanda',
  email: 'sltanu@leeqtech.org',
  phone: '+250 792 468 681',
  get whatsapp() {
    return 'https://wa.me/' + this.phone.replace(/[^0-9]/g, '');
  },
  social: [] as { label: string; url: string }[],
};

export const absolute = (path: string) => new URL(path, company.origin).href;
export const mail = (subject?: string) =>
  `mailto:${company.email}${subject ? '?subject=' + encodeURIComponent(subject) : ''}`;

type Profile = { name: string; role: string; bio: string; photo?: string; linkedin?: string };
type Milestone = { title: string; description: string; url?: string };
// Publish only confirmed public profiles and milestones.
export const leadership: Profile[] = [];
export const milestones: Milestone[] = [];
