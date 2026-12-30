type Product = {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  position: string;
  tags: string[];
  audience: string;
  problem: string;
  workflow: string[];
  features: [string, string][];
  stage: 'In development' | 'Beta' | 'Available';
  action: string;
};

export const flagship: Product = {
  id: 'guad-books',
  name: 'Guad Books',
  category: 'Accounting & tax compliance',
  headline: 'Smarter accounting. Simpler compliance.',
  description:
    'We’re building an AI-assisted accounting platform for Rwandan businesses to bring bookkeeping, payroll and tax preparation together.',
  image: '/optimised/guad-books.webp',
  imageAlt: 'An illustration of a shop owner reviewing accounts on a tablet',
  position: '69% center',
  tags: ['Bookkeeping', 'Payroll', 'Tax preparation'],
  stage: 'In development',
  action: 'Request a demo',
  audience: 'Shop owners, growing businesses and the accountants who support them in Rwanda.',
  problem:
    'A sale might appear on an EBM receipt, in a bank statement and again in a spreadsheet. At month end, someone has to work out which records match. We’re designing Guad Books around that daily work.',
  workflow: [
    'Set up a business and its accounts.',
    'Record sales, expenses and receipts.',
    'Match bank entries and review payroll and tax obligations.',
    'Turn reviewed records into reports.',
    'Use those reports to plan the next month.',
  ],
  features: [
    [
      'Bookkeeping',
      'Record income and expenses, organise receipts and track amounts owed by customers and to suppliers.',
    ],
    [
      'Tax preparation',
      'Organise EBM records and prepare figures for VAT, PAYE, withholding tax and corporate income tax. Track upcoming deadlines.',
    ],
    [
      'Payroll',
      'Maintain employee records, review salary deductions and RSSB contributions, and prepare payslips.',
    ],
    [
      'Financial reports',
      'Review profit and loss, cash flow and the balance sheet alongside revenue and expense trends.',
    ],
    [
      'Bank reconciliation',
      'Import bank statements, match payments to transactions and investigate differences.',
    ],
    [
      'AI assistance',
      'Ask questions about the books in plain language and review suggested document entries before accepting them.',
    ],
  ],
};
export const products: Product[] = [
  flagship,
  {
    id: 'organizeme',
    name: 'OrganizeMe',
    category: 'Focus & organisation',
    headline: 'Everything important. Beautifully organised.',
    description: 'Keep useful links, notes and reminders together, organised around your projects.',
    image: '/optimised/organizeme-v2.webp',
    imageAlt: 'OrganizeMe illustration of a laptop and project folders',
    position: 'center center',
    tags: ['Link collections', 'Notes', 'Reminders'],
    stage: 'In development',
    action: 'Ask about early access',
    audience: 'Students, researchers and professionals juggling several projects.',
    problem:
      'A scholarship link saved in a chat is easy to lose before the deadline. OrganizeMe is designed to keep the link, your application notes and a reminder in one place.',
    workflow: [
      'Save a useful link.',
      'Add a note and choose a project folder.',
      'Set a reminder to pick up where you left off.',
    ],
    features: [
      ['Quick save', 'Collect bookmarks while you research.'],
      ['Folders and notes', 'Group related resources and record why each one matters.'],
      ['Reminders', 'Connect a deadline to the information you need to act on it.'],
    ],
  },
  {
    id: 'habconnect',
    name: 'HabConnect',
    category: 'Community & connection',
    headline: 'Find your community, wherever you live.',
    description:
      'A platform for the Ethiopian diaspora to explore country guides, find local services and connect with people nearby.',
    image: '/optimised/habconnect.webp',
    imageAlt: 'HabConnect illustration of a community meeting across cities',
    position: 'center center',
    tags: ['Country guides', 'Professional services', 'Community'],
    stage: 'In development',
    action: 'Enquire about HabConnect',
    audience: 'Ethiopians moving abroad, established diaspora communities and local professionals.',
    problem:
      'Moving to a new country often starts with the same questions. Where can I find local information? Who offers the service I need? HabConnect aims to make those answers easier to find.',
    workflow: [
      'Choose a country.',
      'Explore local guides and professional listings.',
      'Connect with people in your community.',
    ],
    features: [
      ['Country guides', 'Find practical resources for settling into a new place.'],
      ['Local services', 'Discover professionals by location and area of expertise.'],
      ['Community', 'Meet people with shared interests and local experience.'],
    ],
  },
];
export const productPath = (p: Product) => `/products/${p.id}/`;
export const enquiryPath = (p: Product) => `/contact/?product=${encodeURIComponent(p.name)}`;
