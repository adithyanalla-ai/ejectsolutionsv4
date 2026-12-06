export type IconName =
  | 'chat' | 'search' | 'layout' | 'code' | 'shield' | 'megaphone' | 'users' | 'book' | 'cap' | 'pin'
  | 'chart' | 'phone' | 'check' | 'clock' | 'link' | 'mail' | 'store' | 'doc' | 'target' | 'lock' | 'video' | 'building';

export type Service = {
  slug: string;
  name: string;
  /** Short brand line used on cards and in the hero. */
  promise: string;
  /** One-paragraph card summary. */
  summary: string;
  bullets: string[];
  tint: 'green' | 'blue' | 'lavender' | 'cream';
  image: string;
  alt: string;
  h1: string;
  title: string;
  description: string;
  /** 300 to 500 words, markdown subset. */
  intro: string;
  includes: [title: string, text: string, icon: IconName][];
  steps: [title: string, text: string][];
  who: string[];
  faqs: [q: string, a: string][];
  related: string[];
  articles: string[];
  /** Show the "Proof of work" block on this page. */
  proof?: boolean;
};

export const services: Service[] = [
  {
    slug: 'ai-whatsapp-automation',
    name: 'AI & WhatsApp Automation',
    promise: "Be there for every customer. Even when you're busy.",
    summary: 'Never lose a lead to a late reply. We connect your website, ads and WhatsApp to automated responses, follow-ups and your CRM.',
    bullets: ['AI chatbots', 'Lead capture', 'Automated follow-up flows', 'CRM setup'],
    tint: 'green',
    image: 'ai-whatsapp-automation',
    alt: 'Boutique owner reading messages on her phone',
    h1: 'WhatsApp automation and AI chatbots for businesses in Hyderabad',
    title: 'WhatsApp Automation Hyderabad | Eject Solutions',
    description: 'WhatsApp automation for business: chatbots, lead capture and follow-up flows set up by a Hyderabad team, with clear advice on the WhatsApp Business API.',
    intro: `
Most businesses in Hyderabad already talk to customers on WhatsApp. The trouble starts when the messages pile up. An enquiry arrives at nine in the evening, the owner replies the next afternoon, and by then the customer has spoken to someone else. WhatsApp automation for business closes that gap without turning every conversation into a script.

We are a Hyderabad-based team that sets up WhatsApp chatbots, lead capture and follow-up flows around the way you already sell. Sometimes that means an instant reply that asks two or three useful questions and then hands the conversation to a person. Sometimes it means appointment reminders, a quotation follow-up a few days later, or a message that sends a new enquiry straight into your CRM so nobody has to copy details from one place to another.

Automated messaging at any scale needs the WhatsApp Business API, which is accessed through an approved provider and follows Meta's rules. Customers must have agreed to hear from you, messages sent outside the 24-hour reply window need pre-approved templates, and messaging charges set by Meta and the provider apply. We explain these requirements before you commit, because they affect both cost and design. If all you need is a click-to-chat button or a set of quick replies in the WhatsApp Business app, we will tell you so rather than sell you more than you need.

We also plan for the awkward moments: what the chatbot should do when it does not understand, how a person takes over, and how a customer can stop receiving messages. AI can help read free-text questions and draft answers from information you have approved, but it can also get things wrong, so we keep it inside clear boundaries and test it against your real customer questions before launch.

The aim is a calmer inbox and fewer lost enquiries. We cannot promise a particular number of leads or sales, because that depends on your offer and your market. What we can do is make sure every enquiry gets a prompt, consistent reply and a clear next step. If you are weighing an AI automation company in Hyderabad against simply hiring another person to answer messages, the first step is a short conversation about how enquiries reach you today.
`,
    includes: [
      ['WhatsApp chatbot', 'Guided replies for common questions, with a simple route to a real person.', 'chat'],
      ['WhatsApp Business API setup', 'Help choosing a provider, applying for access and preparing message templates.', 'link'],
      ['Lead capture', 'Questions that collect the details you need from website, ad and WhatsApp enquiries.', 'target'],
      ['Follow-up flows', 'Reminders and follow-up messages sent only to people who agreed to hear from you.', 'clock'],
      ['CRM connection', 'Enquiries sent into a CRM or sheet so the whole team sees the same information.', 'chart'],
      ['Testing and handover', 'Testing with your real questions, a short guide for your team and a review after launch.', 'check'],
    ],
    steps: [
      ['Map your enquiry journey', 'We follow an enquiry from the first message to the final sale and note where replies are slow.'],
      ['Agree messages and consent', 'We write the replies with you and set out how customers agree to receive messages.'],
      ['Connect channels and CRM', 'We link WhatsApp, your website forms and your CRM or sheet.'],
      ['Test with real questions', 'We run your common questions through the flow and fix the gaps.'],
      ['Launch and refine', 'We go live, review the conversations and adjust what customers actually ask.'],
    ],
    who: [
      'Businesses that answer the same questions on WhatsApp all day',
      'Clinics, coaching centres and service firms that book appointments',
      'Shops and brands that get enquiries from ads, Instagram and Google',
      'Teams that lose track of leads in chat threads and notebooks',
      'Education teams handling a rush of admission enquiries',
    ],
    faqs: [
      ['Do I need the WhatsApp Business API for automation?', 'For automated messaging at scale, yes. The API is available through approved providers. A click-to-chat link or the free WhatsApp Business app with quick replies works without it, and we will say honestly which one fits your volume.'],
      ['Can a WhatsApp chatbot replace my team?', 'No, and it should not try to. It handles repeated questions and collects details so your team can spend time on conversations that need a person.'],
      ['Will customers be messaged without agreeing to it?', 'No. We design opt-in into the flow, only send follow-ups to people who agreed, and make it easy to stop messages.'],
      ['What does WhatsApp Business API cost in India?', 'Costs come from the provider and from Meta messaging charges, and they change over time. We explain what applies to your use case before you commit, rather than quoting a figure here.'],
      ['Is the AI accurate?', 'AI can misunderstand. We limit it to information you have approved, give it a clear fallback to a person, and test it with real questions before it goes live.'],
      ['Can this connect to my CRM or website?', 'Often, depending on the tools you use. We check what your current systems allow before proposing any work.'],
    ],
    related: ['custom-software', 'seo-lead-generation', 'website-development'],
    articles: ['whatsapp-automation-small-business', 'spreadsheet-to-custom-software'],
  },
  {
    slug: 'seo-lead-generation',
    name: 'SEO & Lead Generation',
    promise: 'Be found by the people looking for you.',
    summary: 'Get found on Google and in AI search answers. We improve your visibility and report the enquiries it brings.',
    bullets: ['Technical SEO', 'Local SEO', 'Content', 'Ad campaigns'],
    tint: 'blue',
    image: 'seo-lead-generation',
    alt: 'Man searching on his phone on a street',
    h1: 'SEO services and lead generation in Hyderabad',
    title: 'SEO Services Hyderabad | Eject Solutions',
    description: 'Local SEO, Google Business Profile optimisation and lead generation for Hyderabad businesses, with plain reporting on the enquiries you actually receive.',
    intro: `
When someone in Hyderabad searches for a dentist near Kukatpally, a CA firm, a coaching centre or an interior designer, they usually look at the first few results and a map. If your business is not there, or is there but looks unfinished, the enquiry goes elsewhere. SEO services are the work of making sure the right people can find you and then choose you.

We approach SEO and lead generation as one job, not two. Search visibility only matters if it ends in a phone call, a WhatsApp message or a form. So we start with the enquiry you want, work backwards to the searches that lead to it, and then fix what stands in the way. That can be page speed and mobile layout, clear service pages, a properly completed Google Business Profile, consistent business details across listings, and content that answers the questions customers really ask.

For businesses that serve a local area, local SEO usually comes first. We review your Google Business Profile, categories, photos, services and reviews process, and make sure your name, address and phone number match everywhere they appear. We help you ask real customers for honest reviews and respond to them. We never write fake reviews or buy them, and we would advise you against it.

Some businesses also need performance marketing, such as Google Ads or Meta ads, to bring enquiries while organic search builds up. We set up campaigns with a clear target for what counts as a good enquiry, track calls and form submissions, and report in plain language: what was spent, what came in, and what we will change next.

Search results are not something anyone can control or guarantee, and rankings move for reasons outside our hands. We will not promise a position or a number of leads. What we can promise is careful work, honest reporting and a clear explanation of what we are doing and why. If you are comparing agencies, ask each one how they will measure enquiries, not just rankings. Our approach is to measure what reaches your phone.
`,
    includes: [
      ['SEO audit', 'A review of your site, listings and search presence with a short list of what to fix first.', 'search'],
      ['Local SEO', 'Google Business Profile optimisation, local listings and consistent business details.', 'pin'],
      ['Content and pages', 'Service and location pages written around the questions customers search for.', 'doc'],
      ['Technical SEO', 'Speed, mobile layout, structured data, sitemaps and fixes for crawl errors.', 'code'],
      ['Performance marketing', 'Google and Meta ad campaigns with enquiry tracking set up from day one.', 'target'],
      ['Reporting', 'Monthly updates on visits, calls, form enquiries and the next actions.', 'chart'],
    ],
    steps: [
      ['Audit the site and listings', 'We review what searchers see today and where enquiries are lost.'],
      ['Agree priorities and tracking', 'We choose the services and areas to focus on and set up call and form tracking.'],
      ['Fix the foundations', 'We correct technical issues, listings and key pages first.'],
      ['Publish and promote', 'We add helpful content, profile updates and, where it fits, ad campaigns.'],
      ['Report and improve', 'We share what came in, what changed and what we will do next.'],
    ],
    who: [
      'Local businesses that want more calls and visits from nearby searches',
      'Clinics, schools, colleges and professional firms that depend on enquiries',
      'Online stores and service brands that rely on organic search and ads',
      'Companies with a website that gets visits but few enquiries',
      'Teams that want reporting they can actually read',
    ],
    faqs: [
      ['How long does SEO take to show results?', 'It varies with your competition, your starting point and how much needs fixing. Local improvements can show earlier than competitive national searches. We do not promise timelines or positions.'],
      ['Do you guarantee first-page rankings?', 'No. Nobody outside the search engine can guarantee a ranking. We commit to careful work and honest reporting.'],
      ['What is Google Business Profile optimisation?', 'It is completing and maintaining your free Google listing: correct categories, services, hours, photos, posts and a steady process for genuine reviews.'],
      ['Do I need ads as well as SEO?', 'Not always. Ads can bring enquiries sooner while SEO builds up, but some businesses do well with search and referrals alone. We recommend based on your goals.'],
      ['What will I see in your reports?', 'Visits, calls, form and WhatsApp enquiries, the pages and searches that brought them, and a short list of what we will do next.'],
      ['Do you buy reviews or links?', 'No. We help you collect real reviews from real customers and earn links through useful content.'],
    ],
    related: ['website-development', 'social-media', 'ai-whatsapp-automation'],
    articles: ['local-seo-checklist-hyderabad', 'choose-digital-marketing-agency-hyderabad'],
    proof: true,
  },
  {
    slug: 'website-development',
    name: 'Website Design & Development',
    promise: 'Make your first impression impossible to forget.',
    summary: 'Fast, mobile-friendly websites built to turn visitors into enquiries.',
    bullets: ['Business websites', 'Landing pages', 'Online stores', 'Maintenance'],
    tint: 'lavender',
    image: 'website-development',
    alt: 'Designer comparing layouts on laptop and phone',
    h1: 'Website design and development company in Hyderabad',
    title: 'Website Development Company Hyderabad | Eject Solutions',
    description: 'Business website design, e-commerce websites and landing pages built fast, mobile-friendly and ready for search, by a Hyderabad web development team.',
    intro: `
A website has one job before it has any other: help a visitor decide whether you are the right business to contact. Most visitors will be on a phone, many on a slow connection, and nearly all of them are in a hurry. A site that loads slowly, hides your phone number or buries your services loses them quietly, and you never hear about it.

As a website development company in Hyderabad, we build business websites, landing pages and online stores that start from that visitor. We begin by asking what people need to know, what they worry about, and what you want them to do next. Then we plan the pages, write clear content with you, design a layout that works on a small screen first, and build it so that it is quick to load and straightforward to update.

Design and development are not separate steps for us. A good business website design depends on real content, so we agree the words and the page structure early instead of pouring text into a finished template. Behind the scenes, we pay attention to the things search engines and screen readers rely on: proper headings, descriptive links, image descriptions, fast loading and clean markup. This gives your site a sound base for SEO and makes it easier to use for everyone.

For landing pages, the focus is narrower. One offer, one audience and one clear action, whether that is a WhatsApp message, a call or a form. For e-commerce, we help you set up product pages, categories, payment and delivery options that suit how your customers buy, and explain the day-to-day work of running a store before you commit to one.

Websites also need care after launch. Plugins age, content goes stale and forms break. We can include maintenance, backups and small updates in the agreement, so the site you pay for keeps working. We do not promise a specific volume of enquiries, since that depends on your market and offer, but we can make sure that the site is quick, clear and ready to convert the interest you already have.
`,
    includes: [
      ['Business websites', 'Clear, mobile-first sites that explain your services and make contact easy.', 'layout'],
      ['Landing pages', 'Focused pages for a campaign or offer, built around a single action.', 'target'],
      ['E-commerce websites', 'Product pages, categories, payment and delivery set up for your customers.', 'store'],
      ['Speed and accessibility', 'Optimised images, readable text and keyboard-friendly navigation.', 'clock'],
      ['SEO-ready build', 'Headings, titles, descriptions, sitemaps and structured data in place at launch.', 'search'],
      ['Maintenance', 'Backups, security updates and small content changes after launch.', 'shield'],
    ],
    steps: [
      ['Plan pages and content', 'We agree who the site is for, what they need and what action you want.'],
      ['Write and design', 'We draft the content with you and design a layout that works on small screens first.'],
      ['Build and connect', 'We build the site and connect forms, WhatsApp, analytics and your tools.'],
      ['Test on real devices', 'We check speed, layout and forms on phones and desktops before launch.'],
      ['Launch and look after it', 'We go live, set up search tools and agree ongoing maintenance.'],
    ],
    who: [
      'Businesses with an outdated site that is not bringing in enquiries',
      'New ventures that need a credible first website',
      'Brands moving from social media pages to their own online store',
      'Teams running ads that need a focused landing page',
      'Organisations that want a site they can update themselves',
    ],
    faqs: [
      ['How long does a business website take?', 'It depends on the number of pages and how quickly content is ready. We agree a timeline in the proposal once the scope is clear.'],
      ['Will my website work well on mobile?', 'Yes. We design for small screens first and test on real phones as well as desktops.'],
      ['Can you build an e-commerce website?', 'Yes. We set up product pages, payments and delivery options and explain the ongoing work of running a store before you decide.'],
      ['Will the website be ready for SEO?', 'We build in the technical basics: headings, titles, descriptions, fast loading, sitemaps and structured data. Ongoing SEO is a separate, optional service.'],
      ['Can I update the content myself?', 'Usually yes. We choose a setup that suits your team and show you how to make common changes.'],
      ['Do you offer maintenance after launch?', 'Yes. Maintenance, backups and small updates can be included in the agreement.'],
    ],
    related: ['seo-lead-generation', 'ai-whatsapp-automation', 'social-media'],
    articles: ['website-mistakes-that-cost-enquiries', 'local-seo-checklist-hyderabad'],
  },
  {
    slug: 'custom-software',
    name: 'Custom Software & App Development',
    promise: 'Less complexity. More control.',
    summary: 'Replace scattered spreadsheets with one system built around how you work.',
    bullets: ['Web applications', 'Mobile applications', 'Portals', 'Dashboards'],
    tint: 'blue',
    image: 'custom-software',
    alt: 'Colleagues reviewing a dashboard',
    h1: 'Custom software and mobile app development in Hyderabad',
    title: 'Custom Software Development Hyderabad | Eject Solutions',
    description: 'Custom software, mobile apps, CRM and ERP tools and student portals built around how your team works, by a Hyderabad development team.',
    intro: `
Many growing businesses run on a mix of spreadsheets, chat groups, paper registers and a few off-the-shelf tools that do not talk to each other. It works until it does not: someone leaves, a file is overwritten, a customer is promised something that nobody recorded. Custom software development is the answer when the way you work is specific enough that ready-made tools keep getting in the way.

We build web applications, mobile apps, internal tools and dashboards for businesses in Hyderabad and across India. Typical projects include a CRM that matches your sales process, a small ERP for orders, stock and invoices, a booking or service-request app, and a student portal for admissions, documents and communication. We do not start by choosing technology. We start by watching how the work actually happens, writing it down, and asking which part costs the most time or causes the most mistakes.

That part usually becomes the first release. Instead of a long project that delivers everything at the end, we build in reviewable stages, so you see working screens early and can correct course before more money is spent. You keep the right to know how the system is built, where your data lives and who can access it. We document the system and train your team, so you are not dependent on one person's memory.

Before choosing custom software, it is fair to ask whether an existing product would do. Sometimes a well-configured CRM or a subscription tool is the better choice, and we will say so. Custom work makes sense when your process is a real advantage, when you need several systems to work as one, or when the cost and limits of off-the-shelf tools are holding you back.

Software also carries responsibility. Roles and permissions, backups, secure hosting and careful handling of personal data are part of the design, not an afterthought. We cannot promise there will never be a bug, but we plan testing, support and improvement into the project from the start. The first step is a conversation about the workflow that is hurting most.
`,
    includes: [
      ['Web applications', 'Browser-based systems for orders, bookings, approvals, records and reports.', 'code'],
      ['Mobile app development', 'Apps for your customers or field team, designed for everyday phone use.', 'phone'],
      ['CRM and ERP development', 'Systems for leads, customers, stock, invoices and operations shaped around your process.', 'chart'],
      ['Portals and student portal software', 'Secure logins for students, clients or partners to submit, track and receive updates.', 'users'],
      ['Dashboards and reports', 'One clear view of the numbers that matter, built from your own data.', 'layout'],
      ['Integrations and support', 'Links to WhatsApp, payments and other tools, plus support after release.', 'link'],
    ],
    steps: [
      ['Document the workflow', 'We follow the work as it happens and record who does what and where it goes wrong.'],
      ['Prioritise the first release', 'We choose the smallest useful version that solves the biggest problem.'],
      ['Design the screens', 'We show you simple mock screens so you can react before development starts.'],
      ['Build in reviewable stages', 'You see working software at regular points and give feedback as we go.'],
      ['Train and improve', 'We train your team, hand over documentation and plan the next improvements.'],
    ],
    who: [
      'Teams juggling spreadsheets, chat threads and tools that do not connect',
      'Businesses whose process does not fit ready-made software',
      'Institutions that need a portal for students, staff or parents',
      'Companies that want a mobile app for customers or field staff',
      'Owners who want one reliable view of orders, leads and money',
    ],
    faqs: [
      ['Do we need to replace everything at once?', 'No. We can start with the workflow that costs the most time and add to it over time.'],
      ['Should I buy software or build custom software?', 'It depends on how unusual your process is. If an existing product fits, we will say so. Custom work makes sense when ready-made tools keep getting in the way.'],
      ['Can you build a mobile app as well as a web app?', 'Yes. We help decide whether you need a mobile app, a mobile-friendly web app or both.'],
      ['Who owns the software and the data?', 'This is agreed in writing before work starts, and your data stays accessible to you. We explain the options in plain language.'],
      ['How do you handle security?', 'We build in roles, permissions, backups and careful handling of personal data, and test before release. No system is risk-free, so we plan for monitoring and updates.'],
      ['What happens after launch?', 'We can provide support and improvements under an agreed arrangement, and we document the system so it is not tied to one person.'],
    ],
    related: ['ai-whatsapp-automation', 'data-protection', 'website-development'],
    articles: ['spreadsheet-to-custom-software', 'data-protection-steps-small-business'],
  },
  {
    slug: 'data-protection',
    name: 'Data Protection & Cybersecurity',
    promise: "Protect the trust you've worked hard to earn.",
    summary: "Prepare for India's DPDP rules and close common security gaps, with a clear list of what to fix first.",
    bullets: ['Consent review', 'Data handling checks', 'Website security review'],
    tint: 'green',
    image: 'data-protection',
    alt: 'Specialist working through a checklist',
    h1: 'Cybersecurity and data protection services in Hyderabad',
    title: 'Cybersecurity Services Hyderabad | Eject Solutions',
    description: 'Security assessments and data protection support for Hyderabad small businesses: a practical review, a clear fix list and help preparing for the DPDP Act.',
    intro: `
Every business holds information that someone would like to misuse: customer phone numbers, student records, payment details, staff files, quotations. A single weak password, an old plugin or a shared spreadsheet can be enough for that information to leak. For small and growing businesses the damage is rarely a headline. It is a lost customer's trust, a stalled week of work and an uncomfortable conversation.

Our data protection and cybersecurity work is deliberately practical. We start with a security assessment that looks at the things most businesses actually get wrong. Who has access to what, how passwords and devices are handled, whether your website and software are kept up to date, where personal data is collected and stored, and what happens if something goes wrong. At the end, you get a clear, prioritised list of what to fix first, written in plain language rather than a thick report that nobody opens.

India's Digital Personal Data Protection Act, 2023 sets out how organisations should handle personal data, including asking for consent and being clear about why information is collected. We help you understand what that means for your forms, your WhatsApp messages and your records, and we help you put sensible habits in place: collect only what you need, limit who can see it, delete what you no longer need, and know how to respond to a request or an incident. We are a technology team, not a law firm, and this is not legal advice. Where a legal opinion is needed, we say so and work alongside your adviser.

For websites and software, we review common weaknesses such as outdated components, weak logins, exposed admin pages, missing backups and unsafe form handling. We can then help fix them, or give your developer a clear brief.

No one can promise that a business will never be attacked, and we will not claim to. What we can do is help you reduce the risk, notice problems sooner and recover faster. If you handle customer or student data and have never reviewed how you protect it, a first assessment is a sensible place to begin.
`,
    includes: [
      ['Security assessment', 'A practical review of accounts, devices, website and software, with findings ranked by urgency.', 'shield'],
      ['Data protection review', 'A look at what personal data you collect, why, where it is kept and who can see it.', 'doc'],
      ['Consent and notice review', 'Checks on forms, WhatsApp opt-ins and privacy notices so they are clear and honest.', 'check'],
      ['Website security checks', 'Review of updates, logins, admin access, backups and form handling.', 'lock'],
      ['Policies and staff habits', 'Simple written rules and a short briefing on passwords, phishing and sharing files.', 'users'],
      ['Incident readiness', 'A plain plan for what to do, and whom to tell, if something goes wrong.', 'clock'],
    ],
    steps: [
      ['List the data you hold', 'We map what personal and business data you collect and where it lives.'],
      ['Review access and systems', 'We check accounts, devices, website and software against common weaknesses.'],
      ['Rank what to fix first', 'We give you a short, prioritised list written in plain language.'],
      ['Help fix and document', 'We help fix the urgent items and write down simple procedures.'],
      ['Review again', 'We agree a regular check so protections do not quietly slip.'],
    ],
    who: [
      'Small businesses that store customer phone numbers, emails or payment details',
      'Schools, colleges and training centres that hold student records',
      'Clinics and professional firms that handle sensitive information',
      'Online stores and service brands that run their own website',
      'Teams that share files and passwords informally and want a safer routine',
    ],
    faqs: [
      ['Does this make us compliant with the DPDP Act?', 'We help you understand and prepare, but we do not certify compliance and this is not legal advice. For legal questions, you should consult a qualified adviser.'],
      ['What is a security assessment?', 'A practical review of how your accounts, devices, website and data are handled, ending in a ranked list of what to fix.'],
      ['Is data protection only a problem for large companies?', 'No. Small businesses often hold customer details and have fewer safeguards, which is why basic habits matter.'],
      ['Can you guarantee we will not be hacked?', 'No one can. We help reduce risk, spot problems sooner and prepare to recover quickly.'],
      ['Do you also fix the issues you find?', 'We can help fix them, or give your own developer a clear brief, whichever suits you.'],
      ['Will you see our private data during the review?', 'We aim to review settings and processes rather than read your records, and we agree access and confidentiality terms first.'],
    ],
    related: ['custom-software', 'website-development', 'ai-whatsapp-automation'],
    articles: ['data-protection-steps-small-business', 'whatsapp-automation-small-business'],
  },
  {
    slug: 'social-media',
    name: 'Social Media & Content Marketing',
    promise: 'Give people a reason to remember your brand.',
    summary: 'Stay visible with consistent content that reflects your brand and gives customers a reason to get in touch.',
    bullets: ['Content calendar', 'Creatives', 'Page management'],
    tint: 'lavender',
    image: 'social-media',
    alt: 'Team filming a product with a phone',
    h1: 'Social media marketing and content for Hyderabad brands',
    title: 'Social Media Marketing Hyderabad | Eject Solutions',
    description: 'Social media marketing, content planning, Meta and Instagram ads and video content for Hyderabad businesses, planned around the enquiries you want.',
    intro: `
Social media is where many customers first notice a business, and where they check whether it is still active before getting in touch. A page that posts three times in a week and then goes silent for a month sends the wrong message. A page with a steady, honest rhythm says that people are home and the doors are open.

We run social media marketing for brands in Hyderabad and beyond, and we treat content as a tool for getting enquiries, not just collecting likes. That means starting with your audience and offer: who you want to reach, what they ask before they buy, and what proof you can honestly show. From there, we build a content calendar with a sensible mix of posts, short videos, stories and useful explainers, and we produce the creatives to match your brand.

Content marketing is the longer game. A short guide, a clear comparison or a well-answered customer question can work on your website, on social channels and on WhatsApp, long after the day it is posted. We plan content so that each piece has a job: introducing you, answering a doubt, showing how you work or inviting a conversation. Video content is a large part of this. We help plan, shoot and edit short videos that show your product, your team at work or your process in a clear and natural way, without pretending to be something you are not.

Paid promotion can help the right content reach more people. We set up Meta and Instagram ads with clear audiences, simple lead forms or WhatsApp links, and honest tracking, so that you can see which posts lead to messages and which only attract attention. We do not buy followers or engagement.

Results vary with your category, budget, consistency and offer. We do not promise a number of followers or leads. What you can expect is a regular schedule, content that looks and sounds like your brand, and monthly reporting in plain language. If you want your page to feel alive and bring in better enquiries, we can start with a short review of what you post today.
`,
    includes: [
      ['Content strategy and calendar', 'A monthly plan of posts, videos and stories tied to your offers and audience.', 'doc'],
      ['Creatives and design', 'On-brand graphics, carousels and templates your team can reuse.', 'layout'],
      ['Video content', 'Short videos planned, shot and edited for Reels, Shorts and your website.', 'video'],
      ['Page management', 'Posting, community replies and routine updates on your main channels.', 'chat'],
      ['Meta and Instagram ads', 'Targeted campaigns with lead forms or WhatsApp links and enquiry tracking.', 'megaphone'],
      ['Reporting', 'A monthly summary of reach, messages, enquiries and what we will adjust.', 'chart'],
    ],
    steps: [
      ['Define audience and voice', 'We agree who you speak to, what you offer and how you want to sound.'],
      ['Plan the content', 'We build a calendar with topics, formats and the action each post should invite.'],
      ['Create and approve', 'We produce creatives and videos and share them with you before posting.'],
      ['Publish and respond', 'We post on schedule and help with comments and messages.'],
      ['Review and adjust', 'We share what worked and change the plan for the next month.'],
    ],
    who: [
      'Brands that post unevenly and want a steady, planned presence',
      'Shops and service businesses that get enquiries from Instagram and WhatsApp',
      'Schools, colleges and institutions that need to reach students and parents',
      'Founders who want to show their work through short videos',
      'Businesses running ads that need better creatives and tracking',
    ],
    faqs: [
      ['Which social platforms do you work on?', 'Mainly Instagram, Facebook, YouTube and LinkedIn, depending on where your customers are. We recommend a few channels done well instead of every channel done thinly.'],
      ['Do you buy followers or engagement?', 'No. We focus on real audiences and enquiries, and we advise against paid followers.'],
      ['Can you make video content for us?', 'Yes. We plan, shoot and edit short videos, and we agree the scope and approvals before filming.'],
      ['How do you run Meta and Instagram ads?', 'We set clear audiences, simple lead forms or WhatsApp links, and tracking, then review results regularly and adjust.'],
      ['Will you promise a number of leads or followers?', 'No. Results depend on your category, budget and offer. We commit to consistent work and honest reporting.'],
      ['Do I approve content before it goes live?', 'Yes. You see and approve creatives and videos before they are published.'],
    ],
    related: ['seo-lead-generation', 'website-development', 'education-marketing'],
    articles: ['meta-lead-ads-for-education', 'choose-digital-marketing-agency-hyderabad'],
    proof: true,
  },
  {
    slug: 'hr-solutions',
    name: 'HR Solutions',
    promise: 'Great businesses begin with great people.',
    summary: 'Support for finding and managing the right people as your team grows.',
    bullets: ['Recruitment support', 'HR consulting'],
    tint: 'cream',
    image: 'hr-solutions',
    alt: 'Candidate speaking during an interview',
    h1: 'Recruitment services and HR consulting in Hyderabad',
    title: 'Recruitment Services Hyderabad | Eject Solutions',
    description: 'Hiring support and HR consulting for growing Hyderabad teams: clear role briefs, shortlisting, interview coordination and simple people processes.',
    intro: `
Hiring is one of the most expensive decisions a small business makes, and one of the least planned. A vacancy appears, a job post goes out in a hurry, a pile of résumés arrives and the owner spends evenings sorting through them. A few months later, the new hire is not the right fit, and the cycle begins again.

Our recruitment services in Hyderabad are built to slow down the part that matters and speed up the part that does not. We begin by understanding the role: what the person will actually do in the first ninety days, which skills are essential and which can be learnt, who they will work with and what makes the job difficult. That conversation becomes a clear role brief, which makes everything after it easier: a better job post, sharper screening questions and a fairer interview.

From there, we support hiring in the way that suits you. We can source and shortlist candidates, coordinate interviews, collect structured feedback and help you explain the offer clearly. We can also help with onboarding, so that a new colleague knows what to do in the first week and who to ask for help. Hiring decisions always stay with you. We do not guarantee a hire or any particular timeline, because candidates, markets and salaries all affect the outcome.

HR consulting is for the other side of growth: managing the people you already have. Many small teams have no written role descriptions, no consistent leave or attendance process and no simple way to review performance. We help you put in place light, practical foundations such as job descriptions, an onboarding checklist, a feedback rhythm and basic HR records, without burying a ten-person team in paperwork. For employment law questions, we recommend you consult a qualified adviser.

Candidate and employee information is personal data, and we handle it carefully, collecting only what is needed for the hiring process. If you are hiring for the first time or fixing a process that has not worked, a short call about the role is a good place to start.
`,
    includes: [
      ['Role briefs and job posts', 'A clear description of the role, skills and expectations that attracts suitable applicants.', 'doc'],
      ['Sourcing and shortlisting', 'Searching, screening and presenting candidates who fit the brief.', 'search'],
      ['Interview coordination', 'Scheduling, structured questions and consistent feedback collection.', 'clock'],
      ['Onboarding support', 'A simple first-week plan and checklist for new joiners.', 'check'],
      ['HR consulting', 'Job descriptions, simple policies, review rhythms and basic HR records.', 'users'],
      ['Process review', 'A look at how you hire today and where time and good candidates are lost.', 'chart'],
    ],
    steps: [
      ['Understand the role', 'We talk through the work, the team and what success looks like.'],
      ['Agree the hiring process', 'We set stages, questions, timelines and who decides.'],
      ['Shortlist and coordinate', 'We find and screen candidates and arrange interviews.'],
      ['Support the decision', 'We collect feedback and help you communicate the offer clearly.'],
      ['Support onboarding', 'We help the new joiner start well and check in afterwards.'],
    ],
    who: [
      'Growing teams hiring for the first time or hiring more than they used to',
      'Founders who run hiring alongside everything else',
      'Small businesses with no written job descriptions or HR routine',
      'Teams that keep re-hiring for the same role',
      'Organisations that want a fairer, more consistent interview process',
    ],
    faqs: [
      ['Do you guarantee a hire?', 'No. We support the search and the process; hiring decisions are yours.'],
      ['What kinds of roles do you recruit for?', 'We discuss each role first. We take on roles where we can search well and are honest where we cannot.'],
      ['Can you help with HR even if we are not hiring?', 'Yes. HR consulting covers job descriptions, onboarding, review routines and basic records.'],
      ['How do you handle candidate data?', 'We collect only what the hiring process needs, limit who sees it and explain how it is used.'],
      ['Can I use you for just one part, such as shortlisting?', 'Yes. You can start with one stage and add others if they help.'],
      ['Do you give legal advice on employment matters?', 'No. For employment law questions, you should consult a qualified adviser.'],
    ],
    related: ['research-internships', 'data-protection', 'custom-software'],
    articles: ['how-to-write-a-job-brief', 'how-internships-and-project-mentoring-work'],
  },
  {
    slug: 'research-internships',
    name: 'Research & Internship Programs',
    promise: 'Turn curiosity into capability.',
    summary: 'Guidance on research writing and publication, plus hands-on internships for students.',
    bullets: ['Research support', 'Project mentoring', 'Internships'],
    tint: 'cream',
    image: 'research-internships',
    alt: 'Group discussing a project around a laptop',
    h1: 'Internship programs and research mentoring in Hyderabad',
    title: 'Internship Programs Hyderabad | Eject Solutions',
    description: 'Internship programs, project mentoring and research writing support for students in Hyderabad. Guidance only: publication or placement is never promised.',
    intro: `
For many students, the gap between a degree and a first job is practical experience. Classrooms teach concepts, but working on a real problem teaches how to plan, ask questions, accept feedback and finish what you start. Our internship programs in Hyderabad are designed to help students build exactly that experience, with guidance from people who work with technology, marketing and business projects every day.

An internship with us is structured around a project, not around fetching coffee. Together we agree a topic that matches the student's interests, such as a small web application, a social media content plan, a data analysis exercise or a research question, break it into stages and set regular check-ins. Along the way, students learn how to write a short brief, work with deadlines, document what they did and present it. The result is a piece of work they can explain in an interview, along with a better idea of what they enjoy.

Project mentoring follows the same approach for students working on a college project, a final-year project or a competition entry. We help you narrow the question, choose a method, organise the work and review drafts. The work stays yours, and we guide the thinking rather than doing it for you.

Research paper writing support is about method and clarity. We can help students and early researchers structure a paper, understand how to find and cite sources properly, improve the way arguments are written and prepare for submission. We do not write papers to be passed off as your own, and we do not fabricate data or sources. Whether a paper is accepted or published is decided by reviewers and editors, so we never promise publication.

We also never promise a job or placement. An internship is a learning experience, and what follows depends on the student, the market and the employer. If you are a student, a parent or a college looking for a thoughtful, practical programme, start by telling us your goals and your timeline, and we will tell you honestly what we can offer.
`,
    includes: [
      ['Internship programs', 'Project-based internships in technology, marketing and business tasks.', 'cap'],
      ['Project mentoring', 'Regular guidance for college, final-year and personal projects.', 'users'],
      ['Research writing support', 'Help with structure, method, referencing and clear writing.', 'book'],
      ['Review and feedback', 'Written feedback on drafts, plans and presentations.', 'doc'],
      ['Presentation practice', 'Rehearsal and feedback so students can explain their work with confidence.', 'chat'],
      ['College partnerships', 'Discussion of programmes for departments and student groups.', 'building'],
    ],
    steps: [
      ['Share your goals', 'You tell us your interests, level, time available and what you want to learn.'],
      ['Agree scope and mentoring', 'We define a project, the stages and how often we meet.'],
      ['Work on the project', 'You do the work with regular check-ins and feedback.'],
      ['Review and present', 'We review the outcome together and prepare you to present it.'],
    ],
    who: [
      'Students who want practical project experience',
      'Final-year students working on a major project',
      'Early researchers who want help structuring a paper',
      'Colleges and departments looking for a mentoring partner',
      'Parents who want to understand what an internship involves',
    ],
    faqs: [
      ['Is publication or a job guaranteed?', 'No. Publication and employment are never guaranteed. Decisions rest with journals, reviewers and employers.'],
      ['Do you write research papers for students?', 'No. We guide structure, method and writing, and the work remains yours. We do not fabricate data or sources.'],
      ['Who can apply for an internship?', 'Students who are keen to learn and can commit time to a project. Use the internship application form to tell us about your interests.'],
      ['Are internships paid?', 'Terms are agreed in writing for each programme before it starts, and we explain them in plain language.'],
      ['Can a college partner with you?', 'Yes. Contact us with your department, student numbers and goals, and we will discuss what is possible.'],
      ['Can I choose individual services?', 'Yes. You can take project mentoring, research support or an internship separately.'],
    ],
    related: ['hr-solutions', 'education-marketing', 'custom-software'],
    articles: ['how-internships-and-project-mentoring-work', 'how-to-write-a-job-brief'],
  },
  {
    slug: 'education-marketing',
    name: 'Education Marketing & Admissions',
    promise: 'Turn interest in your institution into admission enquiries.',
    summary: 'Digital and offline admissions campaigns for universities and colleges, with student enquiry handling that does not drop the ball.',
    bullets: ['Admissions campaigns', 'Student enquiry generation', 'Digital and offline planning'],
    tint: 'green',
    image: 'education',
    alt: 'Counsellor showing a course brochure to a student and a parent',
    h1: 'Admissions marketing for universities and colleges',
    title: 'Admissions Marketing for Universities | Eject Solutions',
    description: 'Admissions marketing for universities and colleges: student enquiry generation and digital and offline campaigns, run by a Hyderabad team.',
    intro: `
Admissions is a race against the calendar. A university or college has a fixed intake, a limited window and a family that is comparing several options at once. The institutions that do well are rarely the ones that shout loudest. They are the ones that are easy to find, easy to understand and quick to respond when a student or parent makes an enquiry.

We provide admissions marketing for universities and colleges, built around that reality. Our work covers student enquiry generation through search, social media and paid campaigns, and it also covers the offline side that admissions teams know matters: school and community outreach, printed material, events, local media and counselling support. Digital and offline admission campaigns work best when they are planned together, with the same message and one way of tracking where each enquiry came from.

Every campaign begins with the basics. Who are you trying to reach, and what do students and parents need to know before they apply? Courses, fees where you choose to share them, eligibility, campus, facilities and next steps must be accurate and easy to find. We help turn that into landing pages, enquiry forms, WhatsApp responses and follow-up routines, so that an enquiry received at night is acknowledged promptly and reaches the right counsellor in the morning.

We are careful about claims. Statements about approvals, accreditation, rankings, placements and results need to be accurate and backed by records, and we only use claims you can support. We do not promise a number of enquiries or admissions, because decisions depend on the institution, the course, the season and the family.

Our work on student admissions is the strongest reason to speak to us. You will find a short summary below. If you are planning an intake, the best time to talk is before the campaign needs to start, so that tracking and follow-up are in place from the first enquiry. Tell us the courses, the intake and your current process, and we will suggest a plan.
`,
    includes: [
      ['Admissions campaign planning', 'A joined-up plan for digital and offline channels, matched to your intake calendar.', 'target'],
      ['Student enquiry generation', 'Search, social and lead-form campaigns that bring student and parent enquiries.', 'megaphone'],
      ['Landing pages and forms', 'Clear course pages and enquiry forms that work on a phone.', 'layout'],
      ['Counselling follow-up', 'WhatsApp and call follow-up routines so enquiries are answered quickly.', 'chat'],
      ['Offline outreach support', 'Material and planning for school visits, events, print and local media.', 'building'],
      ['Tracking and reporting', 'Source tracking from first enquiry to application, reported in plain language.', 'chart'],
    ],
    steps: [
      ['Understand the intake', 'We review courses, seats, calendar, audience and how admissions work today.'],
      ['Plan digital and offline together', 'We agree channels, messages, budgets and how enquiries will be tracked.'],
      ['Prepare pages and follow-up', 'We build landing pages, forms and the response routine for your counsellors.'],
      ['Run the campaigns', 'We launch digital campaigns and support outreach activities on the ground.'],
      ['Review and adjust', 'We review enquiries and quality with your team and refine the plan.'],
    ],
    who: [
      'Universities and colleges planning a new or upcoming intake',
      'Institutions whose enquiries are not being followed up quickly enough',
      'Admissions teams that want to combine digital and offline outreach',
      'Schools and training institutes that need a simple enquiry system',
      'Management teams that want clear reporting on where enquiries come from',
    ],
    faqs: [
      ['Do you work with universities and colleges?', 'Yes. Admissions marketing for higher education is a core area of our work, and we explain our experience in the proof of work section.'],
      ['Do you cover both digital and offline campaigns?', 'Yes. We plan both together so that the message is consistent and enquiries from every source can be tracked.'],
      ['Can you guarantee a number of admissions?', 'No. Admissions depend on many factors beyond marketing, including the course, the season and each family. We do not promise outcomes.'],
      ['How do you handle student and parent data?', 'We collect only what is needed, explain how it is used and help you follow sensible data protection practices.'],
      ['When should we start planning an intake campaign?', 'As early as possible, ideally before the campaign needs to launch, so that tracking and follow-up are ready for the first enquiry.'],
      ['Can you help with WhatsApp enquiries from students?', 'Yes. We can set up WhatsApp responses and routing so that enquiries reach the right counsellor, with consent handled properly.'],
    ],
    related: ['seo-lead-generation', 'social-media', 'ai-whatsapp-automation'],
    articles: ['university-admission-enquiries-online', 'meta-lead-ads-for-education'],
    proof: true,
  },
];

export const serviceBySlug = (slug: string): Service => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
};
