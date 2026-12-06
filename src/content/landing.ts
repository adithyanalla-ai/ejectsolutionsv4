export type Landing = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  tint: 'green' | 'blue' | 'lavender' | 'cream';
  /** Short text for cards. */
  card: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  intro: string;
  momentsTitle: string;
  moments: [string, string][];
  planTitle: string;
  plan: [string, string][];
  watchTitle: string;
  watch: string[];
  faqs: [string, string][];
  services: string[];
  articles: string[];
  proof?: boolean;
};

export const industries: Landing[] = [
  {
    slug: 'education',
    name: 'Education',
    image: 'education',
    alt: 'Counsellor showing a course brochure to a student and a parent',
    tint: 'green',
    card: 'Student enquiries, admissions campaigns, student portals and research programmes.',
    h1: 'Digital marketing for education and universities in Hyderabad',
    title: 'Education Digital Marketing Hyderabad | Eject Solutions',
    description: 'Digital marketing for universities, colleges and schools in Hyderabad: enquiry generation, counselling follow-up, student portals and admissions.',
    lead: 'Students and parents compare several institutions before they pick up the phone. We help you be the one that is clear, findable and quick to reply.',
    intro: `
Choosing a college is a family decision. A student may start the search on Instagram or YouTube, a parent may ask relatives and check Google, and somebody will eventually send a WhatsApp message asking about fees, eligibility or hostel facilities. Whether that message gets a clear answer within the hour often matters more than any advertisement.

Education marketing in Hyderabad is also seasonal. Enquiries bunch up around results, entrance exams and counselling dates, and then thin out. Institutions that prepare before the peak, with landing pages for each course, enquiry forms that work on a phone and a counselling team that knows who to call first, handle the rush far better than those that scramble once it begins.

We work with universities, colleges, schools and training institutes on the digital side of this: search visibility for course and city searches, social media and video content for the courses you offer, Meta and Google campaigns that collect enquiries, and WhatsApp routines that acknowledge each student promptly. We also build student portals and admission workflows for institutions that want applications, documents and communication in one place.

Digital marketing for education works best with ground work. Our experience on admissions combines both, and you can read the summary further down this page. If you want to see how the full service is structured, the [education marketing and admissions service page](/services/education-marketing) sets out what is included.

One caution applies to every institution. Claims about approvals, accreditation, rankings, placements and fees must be accurate and supported by records. We help you present your strengths clearly, and we avoid claims you cannot document.
`,
    momentsTitle: 'Where admission enquiries are won or lost',
    moments: [
      ['The first search', 'A parent searches for a course and a city. Clear course pages and an up-to-date Google profile decide whether you are even considered.'],
      ['The social scroll', 'Students see short videos and reels about campus life and courses. Honest, specific content builds familiarity before an enquiry is made.'],
      ['The first message', 'An enquiry arrives on WhatsApp late in the evening. A prompt acknowledgement and clear next step keep the family engaged.'],
      ['The counselling call', 'Counsellors need to know the course, source and questions before calling. A shared record saves time and avoids repeated questions.'],
      ['The application', 'Forms, documents and reminders can be simplified so that interested students are not lost at the paperwork stage.'],
    ],
    planTitle: 'A sensible plan for an intake season',
    plan: [
      ['Set up the basics early', 'Course pages, forms, tracking and WhatsApp responses should be ready before campaigns start.'],
      ['Start with the strongest courses', 'Promote what you can deliver well, then widen once enquiry handling is working.'],
      ['Combine digital and ground activity', 'Match school visits, events and print with search, social and ads so each supports the other.'],
      ['Review enquiry quality weekly', 'Count how many enquiries are serious, not just how many arrive, and adjust.'],
    ],
    watchTitle: 'Points to be careful about',
    watch: [
      'Only publish approval, accreditation, ranking and placement claims you can document.',
      'Collect student and parent data with clear consent and keep it limited to what is needed.',
      'Do not publish photos or videos of students without their permission, and parents\' where required.',
      'Avoid promising admissions, scholarships or jobs in advertising.',
    ],
    faqs: [
      ['Can you help a college that is new to digital marketing?', 'Yes. We begin with the basics: clear course pages, a Google profile, enquiry forms and a way to answer messages quickly.'],
      ['Do you work with schools as well as universities?', 'Yes. The approach is similar, with different audiences and messages. We tailor it to each institution.'],
      ['Can you build a student portal?', 'Yes. We build portals for applications, documents and communication. See our custom software service for more.'],
      ['Do you run offline campaigns?', 'We plan and support offline outreach alongside digital campaigns, so that messages and tracking stay consistent.'],
    ],
    services: ['education-marketing', 'seo-lead-generation', 'custom-software'],
    articles: ['university-admission-enquiries-online', 'meta-lead-ads-for-education'],
    proof: true,
  },
  {
    slug: 'healthcare',
    name: 'Healthcare and clinics',
    image: 'healthcare',
    alt: 'Reception desk where a staff member helps an older visitor with paperwork',
    tint: 'blue',
    card: 'Appointment enquiries, reminders, local visibility and careful handling of patient data.',
    h1: 'Digital marketing for clinics and healthcare providers in Hyderabad',
    title: 'Healthcare Marketing Hyderabad | Eject Solutions',
    description: 'Marketing and appointment systems for Hyderabad clinics and healthcare providers: Google profiles, WhatsApp bookings and careful handling of patient data.',
    lead: 'People choose a doctor or clinic on trust. We help you show that trust clearly, make booking easy and handle information with care.',
    intro: `
A patient looking for a clinic usually does three things: they search on their phone, they look at the Google listing and reviews, and they call or message to check whether they can be seen soon. A clinic with a complete profile, clear opening hours and a quick, polite reply has a real advantage over one with an outdated listing and an unanswered phone.

Healthcare marketing is different from marketing a shop. Medical advertising in India is regulated, and rules differ between doctors, hospitals, diagnostic centres and pharmacies. Claims about cures, promised outcomes or comparisons with other practitioners can cause serious trouble. We keep to a simple principle: describe what you do, who you do it for and how to reach you, and leave it at that. We cannot give legal advice, so we ask clinics to check the rules of their professional council before anything is published.

Within those limits, there is plenty of useful work. A properly completed Google Business Profile with correct specialties, timings, photos of the premises and directions. A clean website with doctor profiles, services and an easy way to ask for an appointment. WhatsApp responses for the questions staff answer every day, such as timings, location, fees for consultation where you choose to share them, and how to prepare for a visit. Appointment reminders that reduce missed visits.

Patient information is sensitive. Names, phone numbers, symptoms and records deserve more care than an ordinary sales lead, so we collect only what is needed for a booking, avoid placing medical details in marketing tools and explain where information goes. Our [data protection service](/services/data-protection) can review how your clinic handles this.

We do not promise a certain number of patients. We help you be easy to find, easy to trust and easy to book.
`,
    momentsTitle: 'What a patient notices before booking',
    moments: [
      ['The map listing', 'Correct specialties, timings, phone number and photos on Google. Wrong hours create unhappy first visits.'],
      ['The doctor profile', 'Qualifications, areas of practice and languages spoken, stated plainly and accurately.'],
      ['The first question', 'Timings, location, parking and what to bring. Quick, consistent answers cut repeated phone calls.'],
      ['The booking', 'A simple way to ask for an appointment by call, form or WhatsApp, with confirmation.'],
      ['The reminder', 'A short message the day before reduces missed appointments and helps patients prepare.'],
    ],
    planTitle: 'How a clinic can start',
    plan: [
      ['Fix the listing', 'Complete and verify the Google profile, and make sure details match everywhere.'],
      ['Clarify the website', 'One page per main service, doctor profiles and a visible way to book.'],
      ['Set up message replies', 'Prepare approved answers for common questions, with a route to staff.'],
      ['Add reminders carefully', 'Send reminders only to patients who agreed, with minimal personal detail.'],
    ],
    watchTitle: 'Points to be careful about',
    watch: [
      'Do not claim cures, guaranteed outcomes or superiority over other practitioners.',
      'Check the advertising rules of your professional council before publishing.',
      'Keep medical details out of ads, forms and chat messages wherever you can.',
      'Get consent before sharing patient photos, stories or reviews.',
    ],
    faqs: [
      ['Can you run ads for a clinic?', 'Yes, within the advertising rules that apply to your practice. We keep claims factual and avoid promises about treatment results.'],
      ['Can patients book on WhatsApp?', 'Yes. We can set up enquiry and booking flows, with consent and minimal personal information.'],
      ['Do you handle patient records?', 'We do not need to read patient records for marketing work. If we build a system that holds them, we design access and security carefully.'],
      ['Do you help with Google reviews?', 'We help you ask patients for honest feedback and reply politely. We never write or buy reviews.'],
    ],
    services: ['seo-lead-generation', 'ai-whatsapp-automation', 'data-protection'],
    articles: ['local-seo-checklist-hyderabad', 'whatsapp-automation-small-business'],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    image: 'real-estate',
    alt: 'Agent showing an empty apartment to a couple while holding a floor plan',
    tint: 'lavender',
    card: 'Lead capture, quick follow-up, local visibility and clear project pages.',
    h1: 'Digital marketing for real estate developers and agents in Hyderabad',
    title: 'Real Estate Digital Marketing Hyderabad | Eject Solutions',
    description: 'Lead capture, project pages, local SEO and WhatsApp follow-up for real estate developers and agents in Hyderabad. Honest tracking, no inflated claims.',
    lead: 'Property buyers take their time and ask many questions. We help you collect good enquiries and follow up without losing them.',
    intro: `
Buying a home or plot is a slow decision. A buyer may look at projects for months, ask family, visit a few sites on weekends and compare prices across localities. In that time, a developer or agent has dozens of small chances to be useful, and just as many chances to be forgotten.

Most real estate marketing in Hyderabad starts with leads from ads, portals and referrals. The harder part is what happens afterwards. An enquiry for a flat near Kondapur comes in on a Saturday evening; a brochure is sent on Monday; nobody calls again until the buyer has booked a site visit with someone else. The work we do is mainly about the gaps between the first enquiry and the site visit.

For developers, that includes a clear page for each project with floor plans, amenities, location, status and contact, a WhatsApp reply that sends the brochure and asks about budget and timing, and a simple record so every lead has an owner and a next action. For independent agents and brokers, a good website, a complete Google Business Profile and a way to keep an organised list of properties and buyers can make a real difference.

Local search is important, since buyers search by area. Our [SEO service](/services/seo-lead-generation) builds locality pages that give genuinely helpful information and not just a list of keywords. Meta and Google ads can bring enquiries quickly, but quality matters more than quantity, so we help you agree what a serious enquiry looks like and track how many reach a site visit.

Real estate is regulated in India, including rules on how projects are advertised and what must be disclosed. We ask developers to confirm the registration and approval details they wish to publish, and to follow the requirements of the relevant authority.
`,
    momentsTitle: 'From enquiry to site visit',
    moments: [
      ['The portal or ad enquiry', 'A buyer shows interest. A fast, relevant reply separates serious builders from the crowd.'],
      ['The brochure request', 'Floor plans and price information are sent in an organised way, with a gentle question about budget and timing.'],
      ['The locality search', 'Buyers look up the area. Helpful locality pages and a Google profile make you easier to find.'],
      ['The site visit booking', 'A simple way to choose a date and time reduces back-and-forth and no-shows.'],
      ['The follow-up', 'A few well-timed check-ins after the visit, from a person, keep the conversation alive.'],
    ],
    planTitle: 'A practical starting plan',
    plan: [
      ['Create project pages', 'One accurate page per project with plans, status, location and contact options.'],
      ['Capture enquiries in one place', 'Bring ad, portal and WhatsApp enquiries into one list with an owner for each.'],
      ['Respond quickly and consistently', 'Set up first replies and a follow-up rhythm that sales staff actually use.'],
      ['Review lead quality', 'Compare sources by site visits, not just by enquiries.'],
    ],
    watchTitle: 'Points to be careful about',
    watch: [
      'Publish only registration, approval and possession details you can document.',
      'Keep prices, offers and availability current, and remove expired offers.',
      'Do not use images that look like completed buildings if the project is under construction, unless clearly labelled.',
      'Obtain consent before messaging or calling enquirers repeatedly.',
    ],
    faqs: [
      ['Do you generate leads for real estate projects?', 'We run campaigns that aim to bring enquiries and we track them to site visits. We do not promise numbers, since demand and pricing vary.'],
      ['Can you build a website for one project?', 'Yes. A focused project website or landing page is a common request.'],
      ['Can WhatsApp send brochures automatically?', 'Yes, to people who have messaged you or agreed to receive them, and within WhatsApp\'s rules.'],
      ['Do you help independent agents?', 'Yes. A clear website, a Google profile and an organised enquiry list are useful at any size.'],
    ],
    services: ['seo-lead-generation', 'website-development', 'ai-whatsapp-automation'],
    articles: ['local-seo-checklist-hyderabad', 'website-mistakes-that-cost-enquiries'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail and e-commerce',
    image: 'retail',
    alt: 'Shop owner packing a parcel at a counter in a home décor store',
    tint: 'cream',
    card: 'Online stores, product content, WhatsApp order updates and repeat customers.',
    h1: 'Websites and digital marketing for retail and e-commerce brands',
    title: 'Retail & E-commerce Marketing | Eject Solutions',
    description: 'E-commerce websites, product content, Instagram and WhatsApp support for retail and online brands in Hyderabad and across India.',
    lead: 'Shoppers decide quickly and on their phones. We help your store load fast, look trustworthy and keep customers coming back.',
    intro: `
Many Indian retail brands begin on Instagram and WhatsApp. A customer sees a product in a reel, messages to ask the price, sends a payment screenshot and waits for a parcel. It works for a while, and then orders multiply, messages get missed and nobody is sure which parcels have shipped.

Moving from that to a proper online store is less about technology and more about habits. Product photos need to be clear and consistent. Descriptions must say what the buyer needs to know: size, material, care, delivery time and return terms. Checkout has to work on a mid-range phone on a patchy connection. We build e-commerce websites with these details in mind and tell you honestly how much day-to-day work an online store involves, so you can decide whether to start with a full store or a simple catalogue plus WhatsApp ordering.

Marketing for retail is equally practical. Short videos that show the product being used, not just posed. Instagram and Meta ads aimed at the people who already show interest. Google Shopping and search for products that people look for by name. Email and WhatsApp messages to past customers, sent only to those who agreed, to let them know about new arrivals or restocks.

Customer messaging deserves care. Order confirmation, dispatch and delivery updates can be automated so that fewer customers have to ask where their parcel is, and a simple FAQ can answer returns and exchange questions. Our [WhatsApp automation service](/services/ai-whatsapp-automation) can connect these messages to your order system.

We do not promise sales or a particular return on ad spend. We help you build a store that is quick, clear and easy to buy from, and marketing that you can measure.
`,
    momentsTitle: 'What shoppers check before buying',
    moments: [
      ['Does it load quickly?', 'Shoppers on mobile data leave slow pages. Light images and a clean layout matter.'],
      ['Is the product clear?', 'Photos from several angles, honest descriptions and sizes help buyers decide without messaging.'],
      ['Can I trust the seller?', 'Contact details, return terms and real customer feedback, shown honestly, build confidence.'],
      ['Is checkout simple?', 'Fewer steps and familiar payment options mean fewer abandoned carts.'],
      ['What happens after I pay?', 'Order and delivery updates reduce anxiety and support calls.'],
    ],
    planTitle: 'From social orders to a steady store',
    plan: [
      ['Organise the catalogue', 'Photos, descriptions, prices and stock in one tidy list.'],
      ['Choose the right setup', 'Pick between a simple catalogue, WhatsApp ordering and a full online store.'],
      ['Connect orders and messages', 'Send confirmations and updates automatically to customers who opted in.'],
      ['Promote what already sells', 'Put ad spend behind products with steady interest, and measure it.'],
    ],
    watchTitle: 'Points to be careful about',
    watch: [
      'State delivery times and return terms clearly and keep to them.',
      'Do not show reviews or ratings that are not from real customers.',
      'Message customers only if they agreed, and let them opt out easily.',
      'Keep customer addresses and phone numbers protected.',
    ],
    faqs: [
      ['Should I start with a full online store?', 'Not always. If you have few products or low volume, a catalogue with WhatsApp ordering can be a good first step. We help you decide.'],
      ['Can you manage Instagram for my brand?', 'Yes. We plan content, create the visuals and videos and can handle posting and replies.'],
      ['Can order updates be sent on WhatsApp?', 'Yes, for customers who agreed, using approved message templates via the WhatsApp Business API.'],
      ['Do you promise a return on ad spend?', 'No. We set up tracking, test carefully and report honestly on what the ads bring.'],
    ],
    services: ['website-development', 'social-media', 'ai-whatsapp-automation'],
    articles: ['website-mistakes-that-cost-enquiries', 'whatsapp-automation-small-business'],
  },
  {
    slug: 'professional-services',
    name: 'Professional services',
    image: 'professional-services',
    alt: 'Two people reviewing documents together at a desk',
    tint: 'blue',
    card: 'Clear websites, search visibility and client workflows for firms and consultants.',
    h1: 'Digital marketing for professional services firms in Hyderabad',
    title: 'Professional Services Marketing | Eject Solutions',
    description: 'Websites, local search visibility and client workflows for accountants, consultants, lawyers and other professional firms in Hyderabad.',
    lead: 'Clients hire professionals on credibility. We help your website and search presence show your expertise without overselling it.',
    intro: `
People rarely hire a professional on impulse. A business owner looking for a chartered accountant, a lawyer, an architect or a consultant wants to know three things quickly: does this person handle my kind of problem, can I trust them, and how do I reach them? Most professional firms have the answers, but their websites often hide them behind a generic home page and a list of services.

The best thing a firm can do online is be specific. A page for each main area of work, written in plain language, explaining who it helps, what the process looks like and what a client should bring to the first meeting. Profiles of the people who will actually do the work. Straightforward contact options. This is useful to the client and helps search engines understand what you do and where, which supports both local SEO and visibility for specific searches.

Content also matters, but professionals do not need to publish daily. A small number of well-written guides on questions your clients really ask can bring in enquiries for years and show how you think. We help plan and draft them, and your own review keeps them accurate.

Many professions have rules on advertising and solicitation, and these vary between bar councils, accounting bodies, architecture councils and others. We cannot advise on these rules, so we ask each firm to confirm what is permitted and we write accordingly. Confidentiality is equally important. We never ask for client information to market a firm, and we advise against sharing client names or case details online without consent.

Behind the scenes, many firms spend hours on intake: collecting documents, sending reminders, chasing missing details. Simple portals, forms and WhatsApp routines can reduce that, and our [custom software service](/services/custom-software) can build the right workflow.

We do not promise clients or rankings. We help you present your expertise clearly and make it easy to get in touch.
`,
    momentsTitle: 'What a prospective client wants to know',
    moments: [
      ['Do you handle my kind of problem?', 'Dedicated pages for each area of work answer this immediately.'],
      ['Who will I be working with?', 'Plain profiles of the people involved, with relevant experience described accurately.'],
      ['What happens at the first meeting?', 'A short explanation of the process and what to bring reduces hesitation.'],
      ['How do I contact you?', 'Phone, WhatsApp and a simple form, with realistic information about response time.'],
      ['Can I trust you with documents?', 'Clear handling of confidential information and a safe way to share files.'],
    ],
    planTitle: 'How a firm can improve its presence',
    plan: [
      ['List the core services', 'Choose the three to five areas of work you most want enquiries for.'],
      ['Write a page for each', 'Explain who it helps, the steps and what clients should bring.'],
      ['Complete the local profile', 'Add accurate details, categories, hours and services to Google.'],
      ['Tidy client intake', 'Use forms, checklists and reminders for the documents you request most often.'],
    ],
    watchTitle: 'Points to be careful about',
    watch: [
      'Check what your professional body allows in advertising and testimonials before publishing.',
      'Never publish client names, matters or documents without written consent.',
      'Avoid promising outcomes in legal, tax or financial work.',
      'Share documents through secure channels, not open links.',
    ],
    faqs: [
      ['Can you write content for a professional firm?', 'We draft guides and pages with you, and your own review keeps them accurate. We do not invent cases or credentials.'],
      ['Do you work with solo practitioners?', 'Yes. A clear website and a complete Google profile are often the most useful steps.'],
      ['Can clients upload documents safely?', 'Yes. We can build a secure portal or a controlled sharing process, with permissions and logging.'],
      ['Do you follow professional advertising rules?', 'We write what you confirm is permitted. Final responsibility for compliance with professional rules rests with the firm.'],
    ],
    services: ['website-development', 'seo-lead-generation', 'custom-software'],
    articles: ['choose-digital-marketing-agency-hyderabad', 'website-mistakes-that-cost-enquiries'],
  },
  {
    slug: 'startups-small-business',
    name: 'Startups and small businesses',
    image: 'how-we-work',
    alt: 'Team arranging notes on a glass wall while planning a project',
    tint: 'green',
    card: 'A first website, one good channel and simple systems that grow with you.',
    h1: 'Digital marketing and software for startups and small businesses in Hyderabad',
    title: 'Startup & Small Business Marketing | Eject Solutions',
    description: 'A first website, focused marketing and simple automation for startups and small businesses in Hyderabad, scoped to your stage and budget.',
    lead: 'When time and money are tight, the right first step matters more than a long list. We help you pick it.',
    intro: `
A startup or small business in Hyderabad has plenty of advice available and very little time. Everyone says you need a website, social media, SEO, an app, a CRM and a chatbot. In practice, a team of three cannot do all of that well, and trying to usually produces six half-finished things.

Our advice is nearly always to choose one goal and one channel first. If customers mostly come by word of mouth, a clear website and a complete Google profile may be enough to make referrals easy to follow up. If your customers live on Instagram, a steady content rhythm and a simple WhatsApp reply may do more than any website redesign. If your business is mostly repeat orders, a small tool to keep track of customers could save more time than any marketing.

We scope work to your stage and budget. A first website might be five pages, written clearly, quick to load and easy to edit. Marketing might be a four-week content plan and a small test of ads, measured by the enquiries received. Automation might be a handful of quick replies and a form that drops enquiries into a sheet. As you grow, we add what the business has earned: a CRM, a booking system, a customer portal.

We are open about what we do not know. If your idea needs deep research into your market, we say so. If an existing tool will do the job, we recommend it and do not build something custom. If we think a plan is too ambitious for your budget, we explain what to cut.

Data and trust matter even in a very small business. Customer phone numbers, emails and payments should be handled carefully from day one, and it is far easier to start well than to repair later. Our [data protection service](/services/data-protection) includes light-touch reviews for small teams.

We do not promise growth or funding outcomes. We help you spend your limited time and money on the things most likely to help.
`,
    momentsTitle: 'Choosing what to do first',
    moments: [
      ['If customers find you by referral', 'Make it easy to forward your details: a clear page, a Google profile, one WhatsApp number.'],
      ['If customers find you on Instagram', 'Invest in a regular rhythm of short, honest content and quick replies.'],
      ['If customers search on Google', 'Fix the basics of local and service-page SEO before you consider ads.'],
      ['If you repeat the same task daily', 'Look at a simple automation or small internal tool to save hours.'],
      ['If you are hiring your first people', 'Write a clear role brief and a simple onboarding checklist.'],
    ],
    planTitle: 'A lean way to start',
    plan: [
      ['Pick one goal', 'More enquiries, more repeat orders, or less admin. Choose one for the next quarter.'],
      ['Build the smallest useful thing', 'A five-page site, a four-week content plan or a basic automation.'],
      ['Measure real enquiries', 'Track calls, messages and forms, not only visits or likes.'],
      ['Add the next layer when earned', 'Grow into CRM, booking or an app when the need is clear.'],
    ],
    watchTitle: 'Common traps to avoid',
    watch: [
      'Building an app before you have tested the idea with a simple form or sheet.',
      'Paying for followers, reviews or links that do not bring real customers.',
      'Running several channels thinly instead of one properly.',
      'Collecting customer data with no plan to protect it.',
    ],
    faqs: [
      ['Do you work with very small budgets?', 'We scope the work to your budget and are open about what is realistic. Starting small is a perfectly good approach.'],
      ['Should I build an app or a website first?', 'Usually a website or even a simple form. An app makes sense once you know people want what you offer.'],
      ['Can you help me decide what I need?', 'Yes. Our solution finder and a short conversation can help narrow down your first step.'],
      ['Do I need a long contract?', 'Scope, timing and fees are agreed in a written proposal before work starts, and we are happy to begin with one small project.'],
    ],
    services: ['website-development', 'ai-whatsapp-automation', 'social-media'],
    articles: ['choose-digital-marketing-agency-hyderabad', 'spreadsheet-to-custom-software'],
  },
];

export const industryBySlug = (slug: string): Landing => {
  const i = industries.find((x) => x.slug === slug);
  if (!i) throw new Error(`Unknown industry: ${slug}`);
  return i;
};

export const hyderabadPage = {
  slug: 'hyderabad-and-india',
  title: 'Digital Services in Hyderabad & India | Eject Solutions',
  description: 'Eject Solutions is based in Kukatpally, Hyderabad, and works with businesses, colleges and teams across India. See where and how we work.',
  h1: 'Digital marketing, software and automation in Hyderabad and across India',
  lead: 'We are based in Hyderabad. We work with local businesses in person where it makes sense, and with teams elsewhere in India remotely.',
  image: 'hero',
  alt: 'Three colleagues collaborating around a laptop',
  intro: `
Eject Solutions is a Hyderabad-based company. Our address is in Kukatpally, and most of our day-to-day thinking about marketing, software and automation comes from working with businesses in this city. We understand how Hyderabad customers search, how much of local business runs on WhatsApp, and how competitive the market is across sectors such as education, healthcare, real estate, retail and professional services.

We do not have branch offices in other cities, and we do not claim to. What we do have is a way of working that does not depend on sitting in the same room. Discovery calls, reviews and training can happen by phone, WhatsApp and video. Documents, designs and progress updates are shared online. For many projects, such as websites, SEO, social media, software and automation, this works well for clients anywhere in India.

## Businesses and areas in Hyderabad

Hyderabad is a large city with several business districts, and customers usually search by area. We can work with businesses in places such as Kukatpally, KPHB, Hitec City, Madhapur, Gachibowli, Kondapur, Ameerpet, Begumpet, Secunderabad, Banjara Hills and Jubilee Hills, and in the surrounding parts of Telangana. For a local business, the important thing is not the postcode in a heading but accurate information on Google, helpful pages for the areas you actually serve, and a way for nearby customers to reach you quickly.

## Working with teams across India

Many of our services are delivered remotely. A university in another state can work with us on an admissions campaign. A retail brand in another city can have us build its online store. A professional firm can ask for a security review of its website. We take care to agree communication times, responsibilities and approval steps at the start, so that distance does not become a source of confusion.

Some work is better in person, such as filming video content, school outreach or on-site workshops. Where travel is needed, we discuss it openly before agreeing anything, including who bears the cost.

## How to start

Send us a WhatsApp message or use the enquiry form and tell us what you are trying to achieve. We will reply, ask a few questions and suggest a sensible next step. Our full list of services is on the [services page](/services), and the sectors we have experience in are on the [industries page](/industries).
`,
  faqs: [
    ['Where is Eject Solutions based?', 'Our address is in Kukatpally, Hyderabad, Telangana. It is shown in the footer and on the contact page.'],
    ['Do you have offices in other cities?', 'No. We work with clients in other cities remotely, and we discuss travel openly whenever something needs to happen on site.'],
    ['Can you work with businesses outside Hyderabad?', 'Yes. Most of our services can be delivered by phone, WhatsApp and video call, and with shared documents.'],
    ['Can we meet in person?', 'For businesses in Hyderabad, an in-person discussion can usually be arranged. Contact us to agree a time.'],
    ['Do you serve areas outside the main business districts?', 'Yes. Tell us where your customers are, and we will plan around your service area.'],
  ] as [string, string][],
  services: ['seo-lead-generation', 'website-development', 'ai-whatsapp-automation'],
  articles: ['local-seo-checklist-hyderabad', 'choose-digital-marketing-agency-hyderabad'],
};
