export type GuideKey = 'gbp' | 'cloud' | 'free';

export interface GuideResource {
  label: string;
  url: string;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface SkillGuide {
  key: GuideKey;
  title: string;
  summaryPoints: string[];
  policySummary: string;
  kind: string;
  overview: string;
  howItWorks: string[];
  skillsNeeded: string[];
  beginnerFriendly: string;
  roadmap: string[];
  projectIdeas: string[];
  legitimateWaysToEarn: string[];
  commonMistakes: string[];
  policies: string[];
  resources: GuideResource[];
  faqs: GuideFaq[];
}

export const SKILL_GUIDES: SkillGuide[] = [
  {
    key: 'gbp',
    title: 'Google Maps Review Work',
    summaryPoints: [
      'Need Minimum 5 mails',
      'One mail = One review',
      'Keep 5 stars review for given location',
    ],
    policySummary:
      'Just Earn money in just 5 mins . just by keeping 5 star review.',
    kind: 'Freelance service: businesses pay you for your work',
    overview:
      'Local businesses need accurate, active Google profiles. You help them set up and maintain one, and the business pays you for your time and skill.',
    howItWorks: [
      'Find a local business with a missing, outdated or unverified profile.',
      'Agree scope, price and timeline in writing.',
      'Set up or clean up the profile: name, category, hours, services, photos and description.',
      'Show the owner how to reply to reviews and post updates, or offer a monthly maintenance plan.',
    ],
    skillsNeeded: [
      'Clear writing',
      'Basic local SEO',
      'Photo basics',
      'Honest, careful communication',
    ],
    beginnerFriendly:
      'Yes. Start with your own project or a friendly local shop, with the owner’s permission, and keep before and after screenshots as proof of your work.',
    roadmap: [
      'Learn how profiles, categories and attributes work in the official help center.',
      'Practice on a profile you own or have written permission to manage.',
      'Learn local SEO basics: consistent name, address and phone details.',
      'Write a one-page offer with a fixed setup price and a monthly price.',
      'Contact businesses honestly, showing real before and after work.',
    ],
    projectIdeas: [
      'Audit report for one local business',
      'Monthly profile update checklist',
      'Guide to replying to reviews politely',
    ],
    legitimateWaysToEarn: [
      'One-time setup fee',
      'Monthly maintenance plan',
      'Photo and service catalog updates as add-ons',
    ],
    commonMistakes: [
      'Promising rankings or more customers',
      'Editing a profile without the owner’s permission',
      'Pasting the same reply under every review',
    ],
    policies: [
      'Never offer money, discounts or gifts in exchange for reviews.',
      'Never buy, write or post fake reviews, and never write a review on a customer’s behalf.',
      'Never ask for five stars or only ask happy customers. People must be free to be honest.',
      'You earn from service work, never from the reviews themselves.',
    ],
    resources: [
      {
        label: 'Google Business Profile Help',
        url: 'https://support.google.com/business',
      },
      {
        label: 'Google Business Profile',
        url: 'https://business.google.com',
      },
    ],
    faqs: [
      {
        question: 'Can I be paid per review?',
        answer:
          'No. Payment for reviews breaks Google’s policies. Charge for your service work instead.',
      },
      {
        question: 'How much can I earn?',
        answer:
          'It depends on your market and skill, and nothing is guaranteed. Price by time and scope.',
      },
    ],
  },
  {
    key: 'cloud',
    title: 'Google Cloud',
    summaryPoints: [
      'Just need laptop .',
      'Make an account through our guides',
      'Earn upto 300 INR nearly',
    ],
    policySummary:
      'Just Earn Through Simple Process.',
    kind: 'Learning and certification first, freelance services once you can deliver',
    overview:
      'Google Cloud Accountis a set of services for running apps, storing data and analyzing it. Businesses value people who can deploy and maintain applications on it.',
    howItWorks: [
      'Learn the basics through official labs and courses.',
      'Build small projects on the free tier or approved credits.',
      'Earn a beginner certification if you want proof of skill.',
      'Offer deployment help to small businesses once you can do it reliably.',
    ],
    skillsNeeded: [
      'Linux and command line basics',
      'Networking basics',
      'One programming language',
      'Reading documentation',
    ],
    beginnerFriendly:
      'Yes for learning. Client work needs real hands-on practice first, so begin with your own projects.',
    roadmap: [
      'Cloud fundamentals and billing basics',
      'Compute Engine and Cloud Storage',
      'Cloud Run and app deployment',
      'Databases and BigQuery',
      'Security basics: IAM and least privilege',
      'Cloud Digital Leader or Associate Cloud Engineer certification',
    ],
    projectIdeas: [
      'Deploy a React app on Cloud Run',
      'Store and serve files from Cloud Storage',
      'Query a public dataset in BigQuery',
    ],
    legitimateWaysToEarn: [
      'Deployment and setup services',
      'Moving a small site to the cloud',
      'Cloud-related jobs',
      'Maintenance plans',
    ],
    commonMistakes: [
      'Leaving resources running and getting a surprise bill',
      'Skipping budget alerts',
      'Claiming certifications you do not hold',
    ],
    policies: [
      'Never sell accounts, logins or credits, and never transfer credits between accounts.',
      'Use only credits and programs offered through official Google channels, and follow their terms.',
      'Nothing here is a guaranteed reward or income.',
    ],
    resources: [
      {
        label: 'Google Cloud AccountSkills Boost',
        url: 'https://www.cloudskillsboost.google',
      },
      {
        label: 'Google Cloud Accounttraining',
        url: 'https://cloud.google.com/learn/training',
      },
      {
        label: 'Google Cloud Accountcertifications',
        url: 'https://cloud.google.com/learn/certification',
      },
    ],
    faqs: [
      {
        question: 'Are there free credits?',
        answer:
          'Google runs official free tiers and programs that change over time. Check the official pages for what is available to you now.',
      },
      {
        question: 'Do I need a certification to freelance?',
        answer:
          'No, but a real portfolio and honesty about what you can do matter more than any badge.',
      },
    ],
  },
  {
    key: 'free',
    title: 'Freelancing',
    summaryPoints: [
      'Websites, landing pages, UI/UX, automation',
      'Portfolio, pricing, client communication',
      'Written agreements and honest timelines',
    ],
    policySummary:
      'Learn, build projects, then offer services. Describe your skills accurately.',
    kind: 'Freelance services: clients pay you per project',
    overview:
      'Freelancing means selling your skills to clients project by project. For beginners the fastest route is to learn, build a few real projects, then offer one narrow service.',
    howItWorks: [
      'Pick one service, such as one-page websites for small shops.',
      'Build two or three sample projects.',
      'Publish a simple portfolio.',
      'Find first clients through people you know and local businesses.',
      'Agree scope, price and dates in writing, deliver, and ask for honest feedback.',
    ],
    skillsNeeded: [
      'HTML, CSS and JavaScript (React is a bonus)',
      'Basic UI design',
      'Clear communication',
      'Time management',
    ],
    beginnerFriendly:
      'Yes, if you build samples first and describe your skill level honestly.',
    roadmap: [
      'Learn web basics',
      'Build a portfolio site',
      'Make three sample client-style projects',
      'Write a one-page service and price sheet',
      'Take a small first project and ask for a testimonial',
    ],
    projectIdeas: [
      'Landing page for a local business',
      'Portfolio site',
      'Small menu or booking page',
      'Script that automates a repetitive task',
    ],
    legitimateWaysToEarn: [
      'Fixed-price website projects',
      'Monthly maintenance',
      'Automation and AI-assisted workflow setup',
    ],
    commonMistakes: [
      'Starting work without a written agreement',
      'Underpricing every project',
      'Promising deadlines you cannot meet',
      'Claiming skills you are still learning',
    ],
    policies: [
      'Use a written agreement covering scope, price, deadlines, revisions and payment.',
      'Describe your skill level honestly and credit any tools or assets you use.',
      'No income or client numbers are guaranteed.',
    ],
    resources: [
      {
        label: 'MDN Learn web development',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
      },
      {
        label: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org',
      },
      {
        label: 'React documentation',
        url: 'https://react.dev/learn',
      },
    ],
    faqs: [
      {
        question: 'How do I price my first project?',
        answer:
          'Estimate your hours, multiply by a modest hourly rate, and add buffer for revisions. Raise prices as your portfolio grows.',
      },
      {
        question: 'Where do I find clients?',
        answer:
          'Start with people and businesses near you, then try marketplaces. Results vary and nothing is guaranteed.',
      },
    ],
  },
];
