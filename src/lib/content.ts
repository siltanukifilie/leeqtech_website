export type ServiceId = 'consulting' | 'development' | 'ai' | 'data' | 'it' | 'automation';

export interface Service {
  id: ServiceId;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  description: string;
  includes: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  url?: string;
  features?: string[];
  goal?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageSrcSet: string;
  imageAlt: string;
  readTime: string;
  sections: ArticleSection[];
}

export const mission =
  'To equip organisations and people across Africa with practical digital solutions and skills that solve real challenges, unlock opportunity and support lasting growth.';

export const vision =
  'To be a light for Africa’s digital future—where people have the confidence, skills and tools to innovate, build thriving organisations and shape their own progress.';

export const services: Service[] = [
  {
    id: 'consulting',
    title: 'Consulting',
    shortTitle: 'Consulting',
    headline: 'Clarity for your next move.',
    summary: 'A clear plan for your next technology decision.',
    description:
      'Know what to build next, and why. A clear starting point, priorities and a practical plan for your next investment.',
    includes: [
      'Technology assessments',
      'Digital transformation roadmaps',
      'Solution architecture',
    ],
    image: '/assets/photos/services/consulting-v3.webp',
    imageAlt:
      'AI-generated scene of a young Rwandan male technology consultant wearing a suit with a small LeeQ logo and discussing a roadmap with two clients in a Kigali office',
    imagePosition: 'center 34%',
  },
  {
    id: 'development',
    title: 'Web & mobile development',
    shortTitle: 'Development',
    headline: 'Your idea. Built for people.',
    summary: 'Web and mobile apps built around your users.',
    description:
      'Turn your idea into a web or mobile application. From your first prototype to development, testing and launch, with features shaped around your users and goals.',
    includes: ['Web applications', 'Mobile applications', 'User experience and interface design'],
    image: '/assets/photos/services/development-v2.webp',
    imageAlt:
      'AI-generated scene of two Ethiopian developers wearing LeeQ T-shirts and reviewing an app prototype in a bright creative loft',
    imagePosition: '55% 38%',
  },
  {
    id: 'ai',
    title: 'AI technology',
    shortTitle: 'AI',
    headline: 'Put intelligence to work.',
    summary: 'Practical AI tools for everyday business needs.',
    description:
      'Make everyday knowledge easier to use. Useful AI capabilities designed around a specific business need.',
    includes: ['AI opportunity discovery', 'Knowledge assistants', 'Application integration'],
    image: '/assets/photos/services/ai-v2.webp',
    imageAlt:
      'AI-generated scene of two Rwandan researchers working in a teal innovation lab with a LeeQ wordmark on the wall',
    imagePosition: 'center top',
  },
  {
    id: 'data',
    title: 'Data engineering',
    shortTitle: 'Data',
    headline: 'Turn data into decisions.',
    summary: 'Connected, reliable data for better decisions.',
    description:
      'Bring scattered information into focus. A dependable foundation for reporting, analytics and AI.',
    includes: [
      'Data integration and pipelines',
      'Warehousing and modelling',
      'Analytics-ready datasets',
    ],
    image: '/assets/photos/services/data-v1.webp',
    imageAlt:
      'AI-generated scene of two African analysts reviewing information in a dark analytics room',
    imagePosition: 'center 36%',
  },
  {
    id: 'it',
    title: 'IT solutions',
    shortTitle: 'IT',
    headline: 'Technology that works together.',
    summary: 'Systems that keep your business working together.',
    description:
      'Connect the systems behind your business. Connected technology that supports your day-to-day work.',
    includes: ['Business applications', 'Cloud and infrastructure planning', 'System integration'],
    image: '/assets/photos/services/it-v2.png',
    imageAlt: 'AI-generated scene of two African technicians working in a clean server aisle',
    imagePosition: 'center 38%',
  },
  {
    id: 'automation',
    title: 'Automation',
    shortTitle: 'Automation',
    headline: 'Less repetition. More progress.',
    summary: 'Simpler workflows. Less repetitive work.',
    description:
      'Give repetitive work a smarter workflow. Simpler processes with fewer repetitive tasks and clearer handoffs.',
    includes: ['Workflow design', 'Application connections', 'Reporting automation'],
    image: '/assets/photos/services/automation-v2.webp',
    imageAlt:
      'AI-generated scene of two African operators coordinating work in a modern distribution facility, with the man wearing a LeeQ cap',
    imagePosition: 'center 18%',
  },
];

export const products: Product[] = [
  {
    id: 'habconnect',
    name: 'HabConnect',
    category: 'Community & connection',
    description:
      'A platform designed to help the Ethiopian diaspora find useful country information, discover professional services and connect with a supportive community.',
    tags: ['Country guides', 'Professional discovery', 'Community'],
  },
  {
    id: 'organizeme',
    name: 'OrganizeMe',
    category: 'Focus & organisation',
    description:
      'Keep links, notes and priorities in one place. Organise resources into folders and stay on top of deadlines with reminders.',
    tags: ['Link collections', 'Quick save', 'Reminders'],
  },
  {
    id: 'guad-books',
    name: 'Guad Books',
    category: 'Accounting & tax compliance',
    description:
      'Accounting and tax compliance for African businesses, starting in Rwanda. Manage bookkeeping, banking, payroll and taxes with clear reports and AI-assisted guidance.',
    tags: ['Bookkeeping', 'Payroll', 'Tax compliance'],
    url: 'https://guadtax.lovable.app/',
    features: [
      'Bookkeeping for income, expenses, EBM and withholding tax.',
      'Bank imports, reconciliation, attachments and balances.',
      'Payroll with PAYE, RSSB, maternity, medical and hazard calculations.',
      'Support for VAT, quarterly income tax, corporate income tax and trading licences.',
      'Financial statements, reports, exports, reminders and document storage.',
      'AI-assisted accounting and tax guidance.',
    ],
    goal: 'Simpler, more accurate financial management for African businesses.',
  },
];

export const faqs: FAQ[] = [
  {
    question: 'What does LeeqTech do?',
    answer:
      'We build our own digital products, including HabConnect, OrganizeMe and Guad Books. We also help organisations through technology consulting, web and mobile development, AI, data engineering, IT solutions and automation.',
  },
  {
    question: 'How do we start a project?',
    answer:
      'Start by describing your goal, current challenge and preferred timeline. We can then discuss requirements, define the scope and agree on the next steps before implementation.',
  },
  {
    question: 'Can you work with our existing systems?',
    answer:
      'Integration is part of our service offering. The approach depends on your systems, available interfaces and access requirements, which need to be assessed during discovery.',
  },
  {
    question: 'Do you build both web and mobile applications?',
    answer:
      'Yes. We build web and mobile applications around your goals and the people who will use them. We can help define the features, design the experience and plan development and launch.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Pricing depends on scope, complexity, integrations and delivery requirements. A proposal can be prepared after these details are understood; there is no fixed price listed here.',
  },
  {
    question: 'How do you approach data privacy and security?',
    answer:
      'Access needs, data sensitivity and appropriate safeguards should be agreed during planning. Please avoid sending passwords, confidential records or sensitive personal information through the enquiry form.',
  },
  {
    question: 'Can we start with a small project?',
    answer:
      'Yes. A focused assessment, workshop or pilot can help clarify the opportunity before committing to a wider implementation.',
  },
  {
    question: 'Do you offer support after delivery?',
    answer:
      'Discuss your handover, maintenance and ongoing support needs during scoping so that responsibilities and any support arrangements are clearly agreed.',
  },
];

const blogImageSrcSet = (name: string) =>
  [768, 1152, 1536].map((width) => `/assets/photos/${name}-${width}.webp ${width}w`).join(', ');

export const articles: Article[] = [
  {
    slug: 'ai-starting-point',
    title: 'Where should your business start with AI?',
    category: 'AI & business',
    description: 'A useful AI project starts with a business problem, not a tool.',
    image: '/assets/photos/blog-ai-ethiopian.png',
    imageSrcSet: blogImageSrcSet('blog-ai-ethiopian'),
    imageAlt:
      'Two professionals reviewing an illustrated business AI workflow on a monitor, with LeeQ branding on the laptop and cup.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Find a specific, recurring challenge',
        paragraphs: [
          'Look for work that happens often and consumes time: searching internal guidance, drafting routine material or organising incoming requests. Define who does the work, where the friction occurs and what a better outcome would look like.',
        ],
      },
      {
        heading: 'Check the information it needs',
        paragraphs: [
          'An assistant is only useful if it can access relevant, reliable information. Identify the sources, their owners and any access restrictions. Avoid using sensitive information in a pilot before the appropriate permissions and safeguards are in place.',
        ],
      },
      {
        heading: 'Keep the first pilot small',
        paragraphs: [
          'Choose one workflow and a limited group of users. Test realistic examples, including ambiguous questions and missing information. Keep a person responsible for reviewing outputs where mistakes could affect customers or business decisions.',
        ],
      },
      {
        heading: 'Measure usefulness, not novelty',
        paragraphs: [
          'Agree on evaluation criteria before the pilot. These might include time spent on a task, the quality of answers, how often people need to correct an output and whether the team actually uses the tool. A pilot is a way to learn, not a guarantee of success.',
        ],
      },
      {
        heading: 'Decide what happens next',
        paragraphs: [
          'Review the results with the people doing the work. Improve the design, expand carefully or stop if the tool does not solve the problem. Training and clear ownership are as important as the technology.',
        ],
      },
    ],
  },
  {
    slug: 'data-foundations',
    title: 'Better decisions start with better data.',
    category: 'Data engineering',
    description:
      'A dashboard can show a number. Reliable data helps you understand what that number means.',
    image: '/assets/photos/blog-data-foundations.png',
    imageSrcSet: blogImageSrcSet('blog-data-foundations'),
    imageAlt:
      'Two data professionals reviewing analytics dashboards on a large monitor and a LeeQ-branded laptop, with charts fitted inside the laptop screen.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Start with the decision',
        paragraphs: [
          'Identify the questions your team needs to answer. For example, which requests are taking longest to resolve, or where is a process slowing down? Work backwards from those decisions to the information needed.',
        ],
      },
      {
        heading: 'Give important data an owner',
        paragraphs: [
          'Someone should be responsible for defining each important field, resolving discrepancies and maintaining quality. Agree on common definitions so that teams are not using the same label for different things.',
        ],
      },
      {
        heading: 'Connect sources deliberately',
        paragraphs: [
          'Spreadsheets, business applications and operational systems often hold different parts of the picture. A pipeline can bring them together, but it needs clear rules for matching records, handling duplicates and responding to failures.',
        ],
      },
      {
        heading: 'Build checks into the process',
        paragraphs: [
          'Look for missing values, unexpected changes, duplicate records and inconsistent formats. Make failed checks visible to the people who can investigate them. An automated process should not quietly turn unreliable inputs into confident-looking reports.',
        ],
      },
      {
        heading: 'Keep access and maintenance in view',
        paragraphs: [
          'Limit access to what each person needs and document how information moves between systems. Plan for changes in source systems, reporting requirements and ownership. Data foundations need ongoing attention, not just an initial setup.',
        ],
      },
    ],
  },
  {
    slug: 'automation-first-workflow',
    title: 'Choose the right first workflow to automate.',
    category: 'Automation',
    description:
      'The best starting point is often a small, repeatable process that everyone already understands.',
    image: '/assets/photos/blog-automation-workflow.png',
    imageSrcSet: blogImageSrcSet('blog-automation-workflow'),
    imageAlt:
      'Three professionals mapping a workflow with four labeled icon cards: Submit request, Send notification, Automate tasks, and Complete, beside a LeeQ-branded notebook.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Map the work as it happens',
        paragraphs: [
          'Write down the trigger, inputs, steps, people and final outcome. Include the informal handoffs and exceptions. This often reveals opportunities to simplify the process before automating anything.',
        ],
      },
      {
        heading: 'Look for clear rules',
        paragraphs: [
          'A good first candidate has consistent inputs and predictable decisions. Routing a request based on a selected category is easier to automate than resolving a complicated disagreement that requires judgement.',
        ],
      },
      {
        heading: 'Make exceptions explicit',
        paragraphs: [
          'Decide what should happen when information is missing, an integration is unavailable or a request does not match any rule. Send uncertain cases to a person rather than forcing an automated decision.',
        ],
      },
      {
        heading: 'Test before expanding',
        paragraphs: [
          'Use sample cases and review the results with the team. Check that retries do not create duplicate records or repeated notifications. Start with a limited rollout and keep a way to pause the workflow.',
        ],
      },
      {
        heading: 'Assign ownership',
        paragraphs: [
          'Someone should monitor errors, maintain connections and review changes to the process. Measure whether the automation reduces repetition and improves reliability, then use what you learn to choose the next workflow.',
        ],
      },
    ],
  },
];
