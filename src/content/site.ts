// Shared site content. Facts about Eject Solutions are kept deliberately small: only what the owner has provided.

/*
  Confirm written permission to name PP Savani University and keep supporting records
  (admission data, campaign reports) before publishing.
*/
export const proof = {
  statement: 'Eject Solutions served PP Savani University on student admissions and achieved 350+ admissions through digital and offline marketing strategies.',
  challenge: 'Student admissions.',
  approach: 'Digital and offline marketing strategies, working together.',
  outcome: '350+ admissions.',
  note: 'Every project is different, and we do not promise specific results for other institutions.',
  button: 'Talk to us about admissions',
  waText: 'Hello Eject Solutions, I would like to talk about admissions.',
};

export const experienceLine = 'We have worked across almost every business domain and bring that experience to each new project.';

/** Industries shown in the "Experience across domains" strip. Experience, not a client list. */
export const domains: { name: string; href?: string }[] = [
  { name: 'Education', href: '/industries/education' },
  { name: 'Healthcare', href: '/industries/healthcare' },
  { name: 'Real estate', href: '/industries/real-estate' },
  { name: 'Retail and e-commerce', href: '/industries/retail-ecommerce' },
  { name: 'Professional services', href: '/industries/professional-services' },
  { name: 'Startups and small businesses', href: '/industries/startups-small-business' },
  { name: 'And many others' },
];

export const challenges: { q: string; a: string; services: string[]; service: string }[] = [
  { q: "I'm getting enquiries, but not enough customers.", a: 'Review where enquiries drop off, then tighten replies, follow-up and targeting.', services: ['ai-whatsapp-automation', 'seo-lead-generation'], service: 'ai-whatsapp-automation' },
  { q: 'My team spends too much time doing repetitive work.', a: 'List the repeated tasks and automate the most frequent one first.', services: ['ai-whatsapp-automation', 'custom-software'], service: 'ai-whatsapp-automation' },
  { q: "My website looks outdated and isn't generating leads.", a: 'Rebuild around what visitors need, then make it easy to find.', services: ['website-development', 'seo-lead-generation'], service: 'website-development' },
  { q: 'Our business data is scattered everywhere.', a: 'Map where data lives and bring it into one controlled system.', services: ['custom-software', 'data-protection'], service: 'custom-software' },
  { q: "I'm worried about protecting customer information.", a: 'Check what you collect, who can access it and what to fix first.', services: ['data-protection'], service: 'data-protection' },
  { q: 'I need the right people to grow my business.', a: 'Define the role clearly before searching.', services: ['hr-solutions', 'research-internships'], service: 'hr-solutions' },
];

export const homeFaqs: [string, string][] = [
  ['How does Eject Solutions work?', 'We listen first, identify priorities, agree a scope, then build, launch and improve.'],
  ['Where is Eject Solutions based?', 'We are based in Kukatpally, Hyderabad, and work with businesses in Hyderabad and across India.'],
  ['Can I choose individual services?', 'Yes. Start with one service and add others only if they help.'],
  ['Do you work with startups and small businesses?', 'Yes. Scope is set around your stage and budget.'],
  ['Can you integrate automation into existing systems?', 'Often, depending on what your current tools allow. We check this before proposing work.'],
  ['Do you provide ongoing website support?', 'Maintenance can be included and is defined in the proposal.'],
  ['How do you approach data privacy?', 'Collect only what is needed, limit access and be clear about use. This is not a guarantee of legal compliance.'],
  ['How can I request a project quotation?', 'Use the project brief builder or the contact form, or message us on WhatsApp.'],
];

export const why: string[] = [
  'Business-first thinking',
  'Integrated technology and marketing',
  'Solutions built around real requirements',
  'Transparent communication',
  'Responsible data handling',
  'Long-term partnership approach',
  'Continuous improvement',
  'Human-centred problem solving',
];

export const timeline: [string, string][] = [
  ['Listen', 'We understand your business, your challenges and what you want to achieve.'],
  ['Discover', 'We identify the opportunities that can make the biggest difference.'],
  ['Design', 'We develop a solution around your business requirements.'],
  ['Build', 'We bring the solution to life through technology and creativity.'],
  ['Launch', 'We integrate, test and deploy the solution.'],
  ['Evolve', 'We measure progress and identify opportunities for continuous improvement.'],
];

export const beforeAfter = {
  before: ['Unanswered enquiries', 'Manual follow-ups', 'Scattered spreadsheets', 'Inconsistent marketing', 'Limited visibility'],
  after: ['Connected customer enquiries', 'Automated workflows', 'Centralised information', 'Consistent brand presence', 'Clear performance reporting'],
};

export const aboutStory = `
Eject Solutions is a Hyderabad-based company. Our tagline, "You Reveal, We Resolve.", describes how we like to work: you tell us what is getting in the way of your business, and we work out what to do about it.

We bring together the things that small and growing organisations usually have to buy from several places: intelligent automation, custom software, websites, search and social media marketing, data protection, hiring support and research and internship programmes. Having these under one roof means the website, the WhatsApp reply, the CRM and the campaign are planned to work together, not just delivered separately.

We begin with listening. Before recommending any technology, we want to understand who your customers are, how your team works today and what you want to be different in six months. Sometimes the answer is a new website. Sometimes it is a simple change to how enquiries are answered. Occasionally it is a recommendation that you do not need to buy anything from us yet, and we would rather say so.

We have worked across almost every business domain and bring that experience to each new project. That breadth helps us see patterns, such as how an admissions team and a real estate sales team face the same follow-up problem, while still respecting what is specific to your field.

We handle information responsibly, we explain our work in plain language and we do not make promises that nobody could keep. We do not guarantee rankings, leads, admissions, publication or jobs. We commit to careful work, honest reporting and clear communication.
`;

export const budgetOptions = ['Not sure yet', 'Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – 5 lakh', 'Above ₹5 lakh'];
export const timelineOptions = ['Flexible', 'Within 1 month', '1 – 3 months', '3 – 6 months'];

/** Solution finder: [slug, name, first step, benefit] */
export const finderNeeds: [string, string][] = [
  ['seo-lead-generation', 'I need more customers'],
  ['ai-whatsapp-automation', 'I want to automate my business'],
  ['website-development', 'I need a better website'],
  ['custom-software', 'I want to build custom software'],
  ['data-protection', 'I want to protect my business data'],
  ['social-media', 'I want to strengthen my brand'],
  ['hr-solutions', 'I need the right talent'],
  ['research-internships', 'I want to learn and grow'],
  ['education-marketing', 'I want more student admissions'],
];
export const finderFirstSteps: Record<string, string> = {
  'ai-whatsapp-automation': 'Map your enquiry journey',
  'seo-lead-generation': 'Audit the site and listings',
  'website-development': 'Plan pages and content',
  'custom-software': 'Document the workflow',
  'data-protection': 'List the data you hold',
  'social-media': 'Define audience and voice',
  'hr-solutions': 'Understand the role',
  'research-internships': 'Share your goals',
  'education-marketing': 'Review your intake and enquiry process',
};
