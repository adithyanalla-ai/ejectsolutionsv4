export type Article = {
  slug: string;
  title: string;
  /** <title> tag, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, under 155 characters. */
  description: string;
  category: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  image: string;
  alt: string;
  services: string[];
  body: string;
};

export const articles: Article[] = [
  {
    slug: 'choose-digital-marketing-agency-hyderabad',
    seoTitle: 'How to Choose a Digital Marketing Agency, Hyderabad',
    title: 'How to choose a digital marketing agency in Hyderabad',
    description: 'A practical guide to choosing a digital marketing agency in Hyderabad: what to ask, which promises to avoid and how to compare proposals fairly.',
    category: 'Marketing',
    date: '2026-11-03',
    image: 'how-we-work',
    alt: 'Team arranging notes on a glass wall while planning a project',
    services: ['seo-lead-generation', 'social-media', 'website-development'],
    body: `
Hiring a digital marketing agency is a little like hiring a builder. The work is hard to judge in advance, the proposals all sound similar and the cost of a wrong choice shows up months later. Hyderabad has a large number of agencies, from solo freelancers to big teams, and a business owner who is short of time needs a simple way to compare them. This guide sets out the questions that help most.

## Start with your own goal

Before you speak to any agency, write down what you want in one sentence. "More calls from people near Kukatpally" is a goal. "Be on social media" is not. A goal like this gives you a way to judge every proposal, because you can ask how each activity leads to it.

It also helps to know your current position. How do enquiries reach you today, and how many of them become customers? If you do not know, say so, and treat setting up simple tracking as part of the first month's work.

## What a good agency should ask you

Pay attention to the questions an agency asks in the first meeting. A good one wants to know who your customers are, what they ask before buying, how your sales process works, who answers enquiries and what happens to a lead after the first call. An agency that jumps straight to a package and a price has not yet understood your business.

## Questions to ask before you sign

- **How will you measure success?** Look for answers that talk about enquiries, calls and messages, not only followers, impressions or rankings.
- **Who will actually do the work?** Ask whether it is a named team or whether the work is passed to someone you will never meet.
- **What will I own?** Your website, ad accounts, social pages, Google Business Profile and analytics should be in your name, with you as the admin.
- **How often will you report, and in what form?** A short monthly summary in plain language is better than a long document full of charts.
- **What do you need from me?** Marketing stalls when approvals take weeks. A realistic agency tells you what it needs and by when.

## Promises to be wary of

Some promises should make you slow down. Be cautious of guaranteed rankings, guaranteed leads or a fixed number of followers. Nobody outside a search engine or an advertising platform controls those outcomes, and an agency that guarantees them may be using shortcuts that harm you later, such as bought followers or low-quality links.

Be wary too of very low prices combined with big promises, of reluctance to explain methods and of requests to put your accounts under the agency's ownership. Fake reviews are a particular danger. They can breach platform rules and mislead customers, and they do not build a business.

## Comparing proposals fairly

When you receive proposals, put them side by side and compare what is actually included. One may offer twelve posts a month and another twenty, but only one may include video, reporting or ad management. Ask each agency to explain, in a sentence, why each item is there and what it should achieve.

Check whether the proposal separates agency fees from ad spend. Money paid to an advertising platform should go to the platform, and you should be able to see where it was spent.

### Look at the process, not only the portfolio

Case studies and samples are useful, but they show what happened for someone else. Ask how the agency would approach your situation, what it would do in the first thirty days and what it would stop doing if something was not working.

## Think about fit

A good agency for a university may not be the best for a neighbourhood clinic. Ask whether the agency has experience in businesses like yours, and what it learnt from that experience. Experience across several fields is a strength when it brings useful ideas, but it should not be used to avoid learning your specifics.

Consider the working relationship as well. You will be in regular contact, so check that the people are responsive, that they explain things clearly and that they are comfortable telling you when something has not worked.

## Start small if you can

If you are unsure, start with a defined project, such as an SEO audit, a landing page or a three-month campaign, before committing to a long retainer. This gives both sides a chance to see how the collaboration works, and it gives you something concrete to evaluate.

## A short checklist

- You can state your goal in one sentence.
- The agency asked about your customers and process.
- Success is measured in enquiries.
- You will own your accounts and assets.
- Reports are regular and readable.
- Nothing is guaranteed that nobody could guarantee.

If you would like to talk about what you need, our [SEO and lead generation](/services/seo-lead-generation) and [social media and content marketing](/services/social-media) teams are happy to discuss your goals. We are a Hyderabad-based team, and we will tell you honestly if another approach would suit you better.
`,
  },
  {
    slug: 'whatsapp-automation-small-business',
    seoTitle: 'WhatsApp Automation for Small Business Explained',
    title: 'WhatsApp automation for small business: what it can and cannot do',
    description: 'What WhatsApp automation can do for a small business, what it cannot, and what to know about the WhatsApp Business API, consent and AI before you start.',
    category: 'Automation',
    date: '2026-11-07',
    image: 'ai-whatsapp-automation',
    alt: 'Boutique owner reading messages on her phone',
    services: ['ai-whatsapp-automation', 'custom-software', 'data-protection'],
    body: `
For many small businesses in India, WhatsApp is the main way customers ask questions, request quotes and confirm orders. That is convenient, until the number of messages outgrows the time available to answer them. Automation promises relief, but it is often described in a way that sounds more magical than it is. This article explains in plain terms what WhatsApp automation can do, what it cannot, and what you need to know before you start.

## Three different things people call "WhatsApp automation"

The term covers quite different levels of tooling, and the right one depends on your volume and needs.

### The WhatsApp Business app

The free WhatsApp Business app, designed for small businesses, offers a business profile, a catalogue, labels, quick replies, a greeting message and an away message. For a shop or clinic with a manageable number of chats, these features alone can save a surprising amount of typing.

### Click-to-chat links and buttons

A click-to-chat link opens a conversation with your number, with a pre-filled message if you like. You can place it on your website, your Google profile and your ads. It does not automate anything, but it makes it easy for customers to start a chat, and it lets you see which source they came from if each link carries a different starter message.

### The WhatsApp Business API

For automated replies, chatbots, bulk notifications and connections to a CRM, you need the WhatsApp Business API. It is accessed through approved business solution providers, and messaging is governed by Meta's rules. This is the option that allows a chatbot to answer at night, route a conversation to the right person and send order updates.

## What automation does well

- **Instant first replies.** An immediate acknowledgement, with a clear next step, stops an enquiry from going cold.
- **Answering repeated questions.** Opening hours, location, course details or delivery areas rarely change, so there is no reason for a person to type them each time.
- **Collecting details.** A short sequence of questions can gather name, requirement and preferred time, so that your team starts the conversation better informed.
- **Reminders and updates.** Appointment reminders and order status messages reduce no-shows and "where is my parcel?" queries.
- **Keeping records.** When conversations are connected to a CRM or a sheet, details no longer live only in someone's phone.

## What it cannot do

Automation cannot understand your business for you. A chatbot only knows what it has been given, and a badly planned one is worse than none. It cannot handle every situation, and it cannot build trust by itself.

It also cannot fix a weak offer. If customers do not want what you sell, faster replies will not change that. And it cannot replace judgement. Complaints, negotiations and sensitive questions should reach a person quickly.

### On AI chatbots

AI can read free-text questions and draft sensible answers, which is useful when customers do not use the exact words you expect. But AI can also be wrong. Good practice is to restrict it to information you have approved, to test it with real questions before launch and to give customers an easy way to reach a person. Never let an AI answer questions about prices, medical advice or legal matters without clear limits.

## Rules you need to respect

WhatsApp has policies, and ignoring them can get your number restricted.

- **Consent.** Customers should have agreed to receive messages from you. Collect that agreement clearly, for example on a form or when they first message you.
- **The reply window.** When a customer messages you, you can reply freely for a limited period, which WhatsApp sets at 24 hours. Outside that window, you generally need to use pre-approved message templates.
- **Templates.** Notification messages go through an approval step, and content that looks like spam or breaks the rules may be rejected.
- **Opting out.** Make it simple for people to stop receiving messages, and respect their choice.
- **Costs.** The provider and Meta charge for messaging, and the rules change from time to time. Ask for an explanation of the current charges before you commit.

Personal data also comes into play. Phone numbers and chat content are personal information, so decide who can see them, how long you keep them and how customers can ask you to delete them. Our article on [basic data protection steps for small businesses](/blog/data-protection-steps-small-business) is a good starting point.

## A sensible way to begin

1. Write down the ten questions customers ask most often, and the best answer to each.
2. Set up the free business app features: profile, greeting, quick replies.
3. Add click-to-chat links on your website and listings.
4. Only when volume justifies it, move to the API for chatbots and follow-ups.
5. Review real conversations every few weeks and update the replies.

## When to talk to someone

If you are unsure which level you need, or you want to connect WhatsApp to a CRM, it can help to talk it through before spending money. Our [AI and WhatsApp automation service](/services/ai-whatsapp-automation) starts with a review of how your enquiries arrive today, and we will tell you honestly if a simpler setup is enough. If your plans involve a larger system, see also our piece on [moving from spreadsheets to custom software](/blog/spreadsheet-to-custom-software).
`,
  },
  {
    slug: 'local-seo-checklist-hyderabad',
    seoTitle: 'Local SEO Checklist for Hyderabad Businesses',
    title: 'A local SEO checklist for Hyderabad businesses',
    description: 'A step-by-step local SEO checklist for Hyderabad businesses: Google Business Profile, listings, reviews, service pages and tracking, in plain language.',
    category: 'SEO',
    date: '2026-11-11',
    image: 'seo-lead-generation',
    alt: 'Man searching on his phone on a street',
    services: ['seo-lead-generation', 'website-development', 'ai-whatsapp-automation'],
    body: `
Local SEO is the work of making your business easy to find when someone nearby searches for what you offer. In a city as large as Hyderabad, customers search by area as much as by service: a dentist in Kukatpally, a tuition centre near Ameerpet, a caterer in Madhapur. This checklist covers the steps that matter most, in an order that makes sense for a small business.

## 1. Claim and complete your Google Business Profile

Your Google Business Profile is the listing that appears on Google Search and Maps. For many local searches, it is the first thing people see.

- Claim and verify the profile, so that you control it.
- Choose a primary category that matches your main service, and add secondary categories where they honestly apply.
- Fill in your business name exactly as it appears on your signboard. Do not add extra keywords to the name.
- Add your address, service areas, phone number, website and opening hours, including holiday hours.
- Add services or products with short, clear descriptions.
- Upload real photos of your premises, team at work and products.

## 2. Keep your name, address and phone number consistent

Search engines compare your details across the web. If one listing says "Plot 40C" and another says "Plot 40 C", or one has an old phone number, it creates doubt. Pick one version of your name, address and phone number, and use it everywhere: your website, Google, social profiles, directories and printed material.

## 3. Build service pages that answer real questions

A single home page that lists everything is rarely enough. Create a page for each main service, and write it for a customer.

- State clearly what the service is and who it is for.
- Explain how it works, what it involves and what the customer should prepare.
- Mention the areas you serve, where it is true, in natural language.
- Include a clear way to call, message on WhatsApp or request a visit.
- Add a short set of frequently asked questions.

### Avoid copying text between pages

If every area page says the same thing with only the locality changed, it adds little value to customers or search engines. Write each page only where you have something useful to say about that area or service.

## 4. Make the website quick and mobile-friendly

Most local searches happen on phones. Check your site on a mobile connection. Does it load quickly? Can you tap the phone number? Is the text readable without zooming? Compress large images, remove features nobody uses and make sure buttons are large enough to press. Our article on [website mistakes that cost enquiries](/blog/website-mistakes-that-cost-enquiries) goes into more detail.

## 5. Ask for reviews, honestly

Reviews influence both rankings and decisions.

- Ask satisfied customers to share their experience, ideally soon after a good interaction.
- Make it easy by sharing a direct review link, by WhatsApp or in person.
- Reply to every review politely, including critical ones.
- Never write fake reviews, pay for reviews or offer rewards that breach platform rules.

## 6. Add useful local content

Content that matches local needs can bring in people at the beginning of their search. Examples include a guide to choosing a service, a simple explanation of costs and factors that affect them, or answers to questions customers often ask on the phone. Write from experience, and keep the claims accurate and verifiable.

## 7. Set up the technical basics

- A sitemap and a robots file so search engines can find your pages.
- Clear page titles and descriptions that include what you do and where.
- Structured data, such as your business name, address and opening hours, added to the site where appropriate.
- A secure connection (HTTPS) on every page.
- Descriptive text for images, which also helps visitors who use screen readers.

## 8. Track the enquiries, not only the visits

Visits are interesting, but enquiries matter. Track calls from your Google profile, clicks on the WhatsApp link, form submissions and, if you can, the source of each. Even a simple notebook that records how each customer found you is useful. Review it monthly and note which actions seem to lead to enquiries.

## 9. Review monthly

Local SEO is steady work and not a one-time task. Once a month, check your profile for new questions and reviews, update hours or services, add a few photos, and look at which pages bring enquiries. Small, regular improvements add up.

## What to expect

Search results depend on competition, the completeness of your profile and many factors outside anyone's control. Be cautious of anyone who guarantees a ranking. What you can control is the quality of your information and how well you serve customers.

## A quick checklist

- Google Business Profile claimed, verified and complete
- Consistent name, address and phone number everywhere
- A page for each main service
- Fast, mobile-friendly website
- A routine for asking and answering reviews
- Titles, descriptions and a sitemap in place
- Enquiry tracking set up

If you would like help with any of this, our [SEO and lead generation service](/services/seo-lead-generation) includes Google Business Profile optimisation and local SEO, and we are a Hyderabad-based team that knows the local market. You can also read our guide to [choosing a digital marketing agency in Hyderabad](/blog/choose-digital-marketing-agency-hyderabad) if you are comparing options.
`,
  },
  {
    slug: 'university-admission-enquiries-online',
    seoTitle: 'How Universities Generate Admission Enquiries Online',
    title: 'How universities can generate admission enquiries online',
    description: 'How universities and colleges can generate admission enquiries online, from course pages and search to ads, WhatsApp follow-up and counselling.',
    category: 'Education',
    date: '2026-11-15',
    image: 'education',
    alt: 'Counsellor showing a course brochure to a student and a parent',
    services: ['education-marketing', 'seo-lead-generation', 'ai-whatsapp-automation'],
    body: `
Every university and college wants to fill its seats with students who are a good fit. The path from a student first hearing about an institution to submitting an application is long, and much of it now happens online. This article describes the main steps in that path and what an admissions team can do at each stage. It is general guidance, and each institution will need to adapt it to its courses, audience and rules.

## Understand how students and parents decide

Choosing a university is rarely a solo decision. A student may research courses and campus life on Instagram and YouTube, while parents focus on fees, safety, reputation and outcomes. Both groups compare several institutions, ask relatives and often look for reviews.

That means an institution's online presence must serve two audiences: students who want to know what life and learning will feel like, and parents who want clear, reliable information.

## Start with accurate course pages

For most institutions, the single most useful step is a dedicated page for each course. Each page should cover:

- what the course teaches and how long it lasts
- eligibility and the admissions process
- fees, if the institution chooses to publish them, or how to ask
- facilities, faculty and campus information relevant to that course
- important dates
- a simple way to enquire by form, call or WhatsApp

Every claim must be accurate and current. Statements about approvals, accreditation, rankings and placements should only appear if they can be supported with records. Outdated or inflated claims damage trust and can create problems with regulators.

## Be findable in search

Parents and students search for courses and cities: "BBA colleges in Hyderabad" or "B.Tech admission process." Course pages, clear titles and a well-maintained Google Business Profile help institutions appear for these searches. Technical details such as fast loading, mobile layout and sitemaps also matter. For deeper guidance, see our [local SEO checklist](/blog/local-seo-checklist-hyderabad).

## Use social media and video to build familiarity

Short videos, campus tours, faculty introductions and explanations of how a course works help students picture themselves at the institution. The most effective content is specific and honest, such as a lab session, a project demonstration or a clear answer to a common question. Always seek permission before featuring students, and follow the institution's guidelines on photographs.

## Run campaigns that collect enquiries

Paid campaigns on Google and Meta can reach people who have not yet heard of the institution. Some points to keep in mind:

- Send people to a page that matches the advertisement, not a generic home page.
- Keep forms short. Name, phone number, course of interest and city are often enough to begin.
- State clearly how the information will be used and obtain consent to contact.
- Track which campaigns lead to qualified enquiries, not only to form submissions.

Our article on [running Meta lead ads for education](/blog/meta-lead-ads-for-education) covers this in more detail.

## Respond quickly and consistently

Many admission enquiries are lost between the first message and the first reply. A student who asks a question at nine at night and gets an answer the next afternoon may already have heard from another institution. Useful steps include:

- an immediate acknowledgement, perhaps by WhatsApp, with a clear next step
- a shared record of enquiries so counsellors know who has been contacted
- a follow-up routine, with reminders for pending calls
- clear ownership, so every enquiry has a named counsellor

Automation can help with the first reply and with reminders, but counselling should remain personal. Students and parents have real concerns, and a human conversation often decides the outcome.

## Combine digital and offline work

Admissions marketing is more than online activity. School visits, education fairs, local media, printed material and word of mouth remain important in many communities. The strongest approach plans both together, with the same message and one way of tracking where each enquiry comes from. A simple question on the enquiry form, such as "How did you hear about us?", helps compare channels.

## Simplify the application

Interested students are sometimes lost at the application stage. Review the process from a student's point of view. How many steps does it take? Which documents are needed? Can it be done on a phone? Where do people stop? A student portal or an application tracker can reduce confusion and repeated questions, and it also gives staff a clear view of progress.

## Handle data carefully

Student and parent information is personal data. Collect only what you need, explain why and keep it secure. Decide who can see it and for how long it is kept. India's data protection law applies to such information, and institutions should seek proper advice on their obligations. Our guide to [basic data protection steps](/blog/data-protection-steps-small-business) is a useful starting point.

## Measure what matters

Count enquiries, but also count how many are serious, how many attend counselling, how many apply and how many enrol. These numbers show which channels bring real students. Share them in a short monthly review, and use them to decide where to invest next.

## Where to begin

If your institution is preparing for an intake, begin early. Set up course pages, forms, tracking and follow-up before campaigns start, and review the results with your counselling team each week.

Eject Solutions has worked with a university on student admissions through digital and offline marketing; you can read a short summary on our [education marketing page](/services/education-marketing). We do not promise a number of enquiries or admissions, but we can help you build a clear, trackable plan.
`,
  },
  {
    slug: 'website-mistakes-that-cost-enquiries',
    seoTitle: 'Website Mistakes That Cost You Enquiries',
    title: 'Website mistakes that cost you enquiries',
    description: 'Common website mistakes that quietly cost small businesses enquiries, from slow pages to hidden contact details, and how to fix each one.',
    category: 'Websites',
    date: '2026-11-19',
    image: 'website-development',
    alt: 'Designer comparing layouts on laptop and phone',
    services: ['website-development', 'seo-lead-generation', 'ai-whatsapp-automation'],
    body: `
Most business websites do not fail in a dramatic way. They simply fail to persuade. Visitors arrive, look around for a few seconds, cannot find what they need and leave without a word. You never hear about it, so the problem can last for years. This article lists the most common mistakes we see and how to fix each one.

## 1. The site is slow

Visitors are impatient, especially on phones. Large, uncompressed images are the most common cause. Other culprits include too many scripts, heavy animation and cheap hosting.

**How to fix it:** compress and resize images, remove plugins and widgets you do not use, load images below the fold only when needed, and test the site on a mobile connection rather than office Wi-Fi.

## 2. It does not work well on a phone

Many visitors use phones, yet some sites still look like shrunken desktop pages. Text is tiny, buttons are hard to tap and the menu covers the content.

**How to fix it:** design for small screens first. Make sure text is readable without zooming, tap targets are large, and nothing overflows the screen sideways.

## 3. The contact details are hard to find

Some websites bury the phone number in a footer or in an image that cannot be tapped. A visitor who is ready to call should not have to hunt.

**How to fix it:** show your phone number and a WhatsApp link at the top of every page, make them tappable on mobile and repeat them at the bottom of key pages.

## 4. The message is unclear

If a visitor cannot tell within a few seconds what you do, who it is for and where you operate, they will go somewhere clearer. Slogans and vague claims do not help.

**How to fix it:** put a plain statement at the top of the home page. For example: "We repair and service air conditioners for homes and offices in Hyderabad." Then say what to do next.

## 5. One page tries to do everything

A single page covering ten services is hard to read and hard for search engines to understand.

**How to fix it:** create a page for each main service, with a clear heading, a short explanation, who it helps, the process and a call to action. This also helps people who search for a specific service.

## 6. There is no clear next step

Pages that end without a call to action leave visitors unsure what to do. Too many options can be just as bad.

**How to fix it:** choose one main action per page, such as "Call us", "Message on WhatsApp" or "Request a quote", and make it visible at the top and bottom.

## 7. The forms are too long

Every extra field reduces the number of people who finish. A long form that asks for information you do not need right now is a common cause of abandoned enquiries.

**How to fix it:** ask only for what you need to respond: name, phone number and a short message. You can collect more detail in the conversation. Say clearly how the information will be used.

## 8. Nothing builds trust

Visitors need reasons to believe you. A site with no address, no names, no examples and no explanation of process feels risky.

**How to fix it:** show your real address and contact details, introduce the people who do the work, explain how you handle projects and show genuine examples of your work, where you have permission. Do not invent testimonials or numbers. If you cannot prove a claim, leave it out.

## 9. The site is hard to use for some visitors

Small grey text on a white background, images with no descriptions, menus that cannot be used with a keyboard and videos with no captions leave out some visitors, and they can also hurt search visibility.

**How to fix it:** use sufficient contrast, write short descriptions for images, make sure every link and button can be reached and used with a keyboard, and check that headings follow a logical order.

## 10. It is invisible to search engines

A site with missing page titles, duplicate descriptions, no sitemap or broken links makes it harder for search engines to understand and show your pages.

**How to fix it:** give every page a unique title and description, add a sitemap, fix broken links and make sure important pages can be reached from the menu. Our [local SEO checklist for Hyderabad businesses](/blog/local-seo-checklist-hyderabad) covers more.

## 11. It is out of date

Old offers, expired events, a copyright year from five years ago and a blog that stopped long ago all suggest that the business may no longer be active.

**How to fix it:** review the site every few months. Remove what is out of date and update hours, prices and services. If you cannot maintain a blog or news section, do not have one.

## 12. Nobody replies fast enough

Even a perfect website cannot help if enquiries are answered late. A message sent through a form at night and answered three days later is a lost customer.

**How to fix it:** decide who replies, and how quickly. Set up an automatic acknowledgement, and consider WhatsApp for quick conversations. Our [AI and WhatsApp automation](/services/ai-whatsapp-automation) service can help with this.

## A quick self-check

Open your own site on your phone and ask yourself these questions:

- Does it load in a few seconds?
- Can I tell what the business does without scrolling?
- Can I call or message in one tap?
- Is there a clear next step on every page?
- Would I trust this business with my money?

If you answered no to any of them, that is a good place to start. Our [website design and development service](/services/website-development) builds sites around these principles, and we are happy to review an existing site and suggest what to change first.
`,
  },
  {
    slug: 'data-protection-steps-small-business',
    seoTitle: 'Basic Data Protection Steps for Small Businesses',
    title: 'Basic data protection steps for small businesses',
    description: 'Basic data protection and security steps for small businesses in India: know your data, limit access, secure accounts, back up and prepare for problems.',
    category: 'Security',
    date: '2026-11-23',
    image: 'data-protection',
    alt: 'Specialist working through a checklist',
    services: ['data-protection', 'custom-software', 'website-development'],
    body: `
Small businesses often assume that data protection is a concern only for large companies. In practice, even a small shop, clinic or coaching centre holds information that matters: customer phone numbers, student records, quotations, invoices and staff details. If that information is lost, leaked or misused, the harm falls on real people and on the trust the business has earned. The steps below are not complicated, and most can be started this week. This is general information, not legal advice.

## Know what personal data you hold

Begin with a simple list. Where do you collect personal information, and what exactly do you collect? Common sources include enquiry forms, WhatsApp chats, billing, admissions, registers, CCTV and staff records. For each one, note what the data is, where it is kept, who can see it and why you need it.

Many owners are surprised by how many places hold the same information: a sheet on one laptop, a chat group, a paper register and a cloud folder. Seeing them together makes it clear where the risks are.

## Collect less

The safest data is data you never collected. For every field on every form, ask whether you really need it. A booking form may need a name, phone number and preferred time, but not an address or date of birth. Collecting less reduces risk, simplifies your work and builds trust.

## Be clear about why, and ask properly

India's Digital Personal Data Protection Act, 2023 sets out duties for organisations that process personal data, including being clear about why data is collected and, in many cases, obtaining consent. Rules and details can change, so it is wise to check current requirements with a qualified adviser.

In practice, this means writing a plain-language privacy notice, explaining on forms what you will do with the information, and not using it for unrelated purposes. For WhatsApp and other messaging, record that the person agreed to hear from you, and make it easy to opt out.

## Secure your accounts

Most incidents begin with weak accounts. A few habits help:

- Use long, unique passwords for important accounts, and keep them in a password manager rather than a notebook or a shared message.
- Turn on two-step verification for email, banking, social media, website admin and cloud storage.
- Never share one login among several staff. Give each person their own account so you can see who did what.
- Remove access promptly when someone leaves.
- Keep the recovery email and phone for each account up to date, and under your control.

## Control who can see what

Not everyone needs access to everything. A receptionist may need appointment details, but not financial records. Give people the access that their job requires, and review it regularly. When you share files, share with specific people instead of "anyone with the link", and set an expiry where possible.

## Keep software and devices updated

Updates fix known weaknesses. Keep operating systems, browsers, phones and business software up to date. If you run a website, update the platform, themes and plugins, and remove those you do not use. Old, unmaintained components are one of the most common ways websites are compromised.

## Be careful with email and messages

Phishing, which means fake messages that trick people into giving away passwords or paying money, is common. Teach your team to slow down when a message creates urgency, asks for payment details or contains an unexpected link. If someone claiming to be a supplier or a senior person asks for a payment change, confirm by calling a known number.

## Back up, and test the backup

Devices fail, laptops get stolen and files are overwritten. Keep copies of important data in a separate place, automatically if possible, and keep at least one copy that is not connected to your main systems. A backup you have never tested may not work when you need it, so try restoring a file from time to time.

## Protect your website and forms

If your website collects enquiries, use a secure connection (HTTPS), make sure forms send information safely and limit who can reach the admin area. Do not store more than you need in website databases, and delete old enquiries you no longer require. Our article on [website mistakes that cost enquiries](/blog/website-mistakes-that-cost-enquiries) mentions other site basics.

## Keep data only as long as needed

Decide how long you keep different types of records, and delete or anonymise them when you no longer need them. Some records, such as tax or accounting records, may have legal retention periods, so check what applies to you.

## Plan for when something goes wrong

Even careful businesses have incidents. A short plan makes a big difference:

1. Decide who leads the response.
2. Know how to disconnect affected devices and change passwords quickly.
3. Keep a list of the people and organisations you may need to contact, including your adviser.
4. Record what happened, when and what data may be affected.
5. Learn from it, and fix the cause.

## Train the team

Most protections depend on people. A short briefing once or twice a year, covering passwords, phishing, sharing files and what to do if something seems wrong, is more useful than a long policy nobody reads.

## Where to start this week

- Write the list of places you hold personal data.
- Turn on two-step verification for email and website admin.
- Remove accounts for people who have left.
- Check that your most important data is backed up.
- Add a short privacy notice to your forms.

No business can eliminate risk, and nobody should promise that it will never be attacked. But small steps reduce the chance and the damage. Our [data protection and cybersecurity service](/services/data-protection) offers a practical assessment that ends in a ranked list of what to fix first. If your work involves custom systems, read also about [moving from spreadsheets to custom software](/blog/spreadsheet-to-custom-software).
`,
  },
  {
    slug: 'meta-lead-ads-for-education',
    seoTitle: 'How to Run Meta Lead Ads for Education',
    title: 'How to run Meta lead ads for education',
    description: 'A practical guide to running Meta lead ads for schools, colleges and training institutes: audience, form design, consent, follow-up and measurement.',
    category: 'Education',
    date: '2026-11-27',
    image: 'social-media',
    alt: 'Team filming a product with a phone',
    services: ['social-media', 'education-marketing', 'ai-whatsapp-automation'],
    body: `
Meta lead ads let schools, colleges and training institutes collect enquiries from people on Facebook and Instagram without sending them to a website. The person taps the ad, sees a short form already filled in with details from their profile and submits it. This can work well for education, where many enquiries come from phones. It can also go badly if the follow-up is slow or the audience is wrong. This guide explains how to set up and run these campaigns sensibly.

## What lead ads are, and when they suit you

A lead ad is an ad with a built-in form. The advantage is convenience: fewer taps, no waiting for a page to load. The risk is that it is also easy to submit by accident or out of mild curiosity, so the quality of enquiries can vary. Lead ads suit situations where you have a clear offer, such as a counselling session, a campus visit, a free demo class or a brochure, and a team ready to respond quickly.

## Step 1: Decide the goal and the offer

Be specific about what you want to happen. "More enquiries" is vague. "Parents of Class 10 students booking a counselling call for the next batch" is better. The offer should match the stage of the decision. People who have only just started thinking about courses may prefer a brochure or guide. People who are further along may want a counselling call or a campus visit.

## Step 2: Choose the audience carefully

Describe who you are trying to reach in everyday terms: the age of the student, the location, the course and whether the decision-maker is the student or a parent. Often parents are the right audience for school and undergraduate admissions, while postgraduate and professional courses may be aimed at the student directly.

Start with a defined area, such as the city and nearby districts. Start small, watch the results and widen the audience only when you have learned what works. Meta's advertising policies apply, and some categories have restrictions, so read the current rules before you build the campaign.

## Step 3: Write the ad honestly

A good education ad is specific and truthful.

- Name the course and who it is for.
- Say what the person gets by responding, such as a call, a brochure or a visit.
- Use real images and videos of your campus, classrooms and activities, with permission from anyone shown.
- Avoid claims you cannot document, such as rankings, guaranteed placements or guaranteed admission.
- Keep text short and clear, and make sure it reads well on a phone.

## Step 4: Design the form

The form is where many campaigns lose or win quality.

- Ask for the minimum: name, phone number, course of interest and city.
- Add one question that helps you sort enquiries, such as the year the student plans to join or the class they are in.
- Consider an option that asks people to confirm before submitting, which reduces accidental submissions.
- Include a link to your privacy notice and say plainly how you will use the information.
- Write a clear thank-you message that explains what happens next and when.

Do not collect sensitive information, such as medical details or identity numbers, through ad forms.

## Step 5: Follow up quickly

Speed is the most important factor. A parent who submitted a form at lunchtime is thinking about it now. By evening, they may have submitted three more. Plan the follow-up before the campaign starts.

- Send an immediate acknowledgement, perhaps by WhatsApp, to people who agreed to be contacted.
- Assign each enquiry to a named counsellor.
- Aim to call within a short, defined time and record the outcome.
- If the person does not answer, try again at a different time and then send a message.
- Keep notes so nobody asks the same question twice.

You can read more about response routines in our guide on [generating admission enquiries online](/blog/university-admission-enquiries-online), and our [WhatsApp automation service](/services/ai-whatsapp-automation) can help with first replies and reminders.

## Step 6: Measure quality, not only numbers

The cost per enquiry is a common measure, but it can mislead. A cheap enquiry that never answers the phone is worth less than a more expensive one that attends counselling. Track what happens to each enquiry: reached, interested, attended, applied, enrolled. Review this each week with your counsellors, and compare campaigns on those outcomes.

### Ask counsellors for feedback

The people on the phone know which enquiries are serious. Ask them regularly what they notice: which ads bring better questions, which forms bring confused ones, and what parents say they expected.

## Step 7: Test, then scale

Run two or three variations of an ad, such as different images or offers, and let them run long enough to see a pattern. Pause what is not working and keep what is. Increase the budget gradually. Large jumps can unsettle delivery and make results harder to interpret.

## Common mistakes

- Sending people to a vague offer or a form with too many questions.
- Slow follow-up, or no follow-up on weekends.
- Making claims in the ad that the counsellor cannot support.
- Judging a campaign on cost per enquiry alone.
- Ignoring consent and privacy.
- Changing everything at once, so nothing can be learned.

## Keep it responsible

Education advertising speaks to students and families making important decisions. Be honest about what you offer, respectful in tone and careful with personal data. No platform or agency can guarantee a number of enquiries or admissions. What a well-run campaign can do is give your institution a fair chance to be heard by the right people at the right time.

If you would like help planning or running campaigns, see our [social media and content marketing service](/services/social-media) and our [education marketing and admissions page](/services/education-marketing). We are a Hyderabad-based team, and we are happy to discuss your intake and what is realistic.
`,
  },
  {
    slug: 'how-internships-and-project-mentoring-work',
    seoTitle: 'How Internships and Project Mentoring Work',
    title: 'How internships and project mentoring work',
    description: 'What a good internship or project mentoring programme looks like, what students should expect, and how to get the most from it. No promises of jobs.',
    category: 'Students',
    date: '2026-12-01',
    image: 'research-internships',
    alt: 'Group discussing a project around a laptop',
    services: ['research-internships', 'hr-solutions', 'education-marketing'],
    body: `
For students, an internship is often the first taste of real work. For colleges and parents, it is a way to see how classroom learning connects to practice. But internships vary widely, and some are little more than unpaid errands. This article explains what a good internship or project mentoring programme should look like, what students can expect and how to get the most from it. It is written for students and families in Hyderabad and elsewhere.

## What an internship is meant to be

An internship is a short, structured period of practical work, with guidance. Its main purpose is learning: how a real team works, how to plan a task, how to ask good questions and how to give and receive feedback. It also lets a student find out what they enjoy and what they do not, before committing to a career path.

An internship is not a guarantee of a job. Employers, markets and opportunities change, and decisions about hiring rest with the employer. Be wary of any programme that promises placement as part of the fee.

## How project-based internships work

The most useful internships centre on a project. Instead of scattered tasks, the intern takes on a defined piece of work, from a plan to a result, with a mentor who reviews progress. Typical examples include:

- building a small web application or a simple tool
- planning and producing a month of social media content for a sample brand
- cleaning and analysing a data set and presenting the findings
- researching a question and writing it up clearly

The project should be real enough to be interesting, small enough to finish and specific enough to explain in an interview.

## What project mentoring adds

Many students are not looking for an internship but need help with a college or final-year project. Project mentoring offers guidance on narrowing a topic, choosing a method, planning the work and reviewing drafts. The mentor guides the thinking, asks questions and gives feedback, but the work and the decisions remain the student's. A good mentor does not do the project for the student, and a good student does not ask them to.

## What happens, step by step

1. **A conversation about goals.** The student explains their interests, level, available time and what they hope to learn.
2. **Agreeing the scope.** The mentor and student define a project, set stages and decide how often they will meet.
3. **Working on the project.** The student does the work, with regular check-ins and written feedback.
4. **Review and presentation.** At the end, they review what was learnt, and the student prepares to explain the work to others.

Throughout, there should be clear expectations about time commitment, deadlines and communication.

## Research writing support, and what it should not be

Students and early researchers sometimes ask for help with academic writing. Appropriate support includes guidance on structuring a paper, finding and citing sources correctly, writing arguments clearly and understanding how journals expect submissions. It should never include writing a paper for someone to present as their own, inventing data or inventing references. Those practices harm the student and can have serious consequences.

Whether a paper is accepted and published is decided by reviewers and editors. No mentor can promise publication, and you should avoid anyone who does.

## Questions students and parents should ask

- What will the student work on, and who will guide them?
- How many hours per week are expected, and for how long?
- Will there be written feedback and a final review?
- What are the terms, including any fee, and are they in writing?
- What will the student have at the end, such as a project they can show?
- Is anything promised that nobody could promise, such as a job or publication?

## How students can get the most from it

- **Prepare.** Think about what you want to learn, and say it plainly.
- **Be reliable.** Turn up on time, meet deadlines and tell the mentor early if something is going wrong.
- **Ask questions.** Mentors would rather answer a question than correct a mistake later.
- **Keep notes.** Record what you did, what you tried and what you learnt. This makes it easier to explain the work later.
- **Ask for feedback.** Ask what you did well and what to improve.
- **Finish something.** A small, complete project is worth more than a large unfinished one.

## For colleges and departments

Colleges often want to give students exposure to real projects without building a programme from scratch. A partnership might involve a series of workshops, small group projects or mentoring for final-year teams. It helps to agree the goals, the number of students, the schedule and how progress will be assessed before starting.

## Privacy and respect

Students are often young adults, and their personal information should be handled carefully. A good programme collects only what it needs, explains how it is used and treats students respectfully, including clear rules about conduct and safety.

## Turning an internship into a next step

When the internship ends, students can list the project on a résumé, describe what they did and what they learnt, and ask the mentor for a reference if it is appropriate. The strength of the experience lies in the work itself and in the student's ability to talk about it honestly.

Our [research and internship programmes](/services/research-internships) follow this approach: guidance and practical project work, with no promises of publication or placement. If you are thinking about hiring interns or building a team, you may also like our guide to [writing a clear job brief](/blog/how-to-write-a-job-brief). To ask about a programme, contact us with your goals and timeline.
`,
  },
  {
    slug: 'how-to-write-a-job-brief',
    seoTitle: 'How to Write a Job Brief That Attracts Candidates',
    title: 'How to write a job brief that attracts the right candidates',
    description: 'How to write a clear job brief: define the role, separate essentials from nice-to-haves, plan the process and attract suitable applicants fairly.',
    category: 'Hiring',
    date: '2026-12-04',
    image: 'hr-solutions',
    alt: 'Candidate speaking during an interview',
    services: ['hr-solutions', 'research-internships', 'data-protection'],
    body: `
Most hiring problems begin before the first advertisement is posted. A vague idea of the role leads to a vague job post, which attracts a pile of mismatched résumés and a long, tiring screening process. A clear job brief is a short document that settles what you are looking for, and it improves every step that follows. This article describes how to write one, even if your business is small and you have never hired before.

## Why a brief helps

A job brief makes you decide, in writing, what the job is. It helps you explain the role to candidates, to colleagues and to any recruiter you use. It gives interviewers the same reference point, so they do not each judge candidates against a different picture. And it makes it easier to say no, fairly, to people who do not fit.

## Start with the purpose of the role

Begin with why the role exists. What problem will this person solve, or what will be different when they are doing the job well? For example, "Reply to all customer enquiries within an hour and keep our order records up to date" is clearer than "Customer support executive".

Describe the first ninety days. What should the person learn and deliver? This helps candidates imagine the job, and helps you judge whether the role is realistic.

## List the real work

Write the main tasks in plain words, in rough order of importance. Aim for five to eight. Include the unglamorous tasks as well. If the person will spend half their day on the phone or on data entry, say so. Honesty at this stage prevents disappointment and early resignations later.

## Separate essentials from nice-to-haves

Divide requirements into two lists.

### Essential

These are the things the person must be able to do on day one or within a very short time. Keep this list short. If you list twelve essentials, you will rule out good candidates, including people who could learn quickly.

### Helpful but not required

These are skills or experience that would be useful but can be learnt. Separating them widens the pool and keeps the process fair.

Be careful with requirements such as years of experience or particular degrees. Ask yourself whether the work really needs them. Focusing on skills and demonstrated ability is often a better filter.

## Describe the team and the setting

Candidates want to know who they will work with, where, and when. Mention the size of the team, who the person reports to, working hours, the location and whether any travel or remote work is involved. If there is a probation period or a training plan, mention it.

## Be open about pay where you can

Candidates are more likely to respond to a post that gives a salary range or at least an honest indication. If you cannot publish a range, be prepared to share it early in the conversation, so nobody wastes time. Ensure that the pay is fair for the work and in line with the market, and do not promise what you cannot deliver.

## Write the job post

With the brief ready, the post nearly writes itself. A good job post usually includes:

- a clear title that people would actually search for
- two or three sentences on the business and the role
- the main responsibilities
- essential requirements, and then helpful extras
- location, hours and type of employment
- how to apply, and what happens next

Avoid exaggerated language and avoid wording that excludes people without good reason. A post should invite suitable candidates, not scare them away or flatter the company.

## Plan the process before you start

Decide how you will screen and interview, who will be involved and how long each stage will take. A simple structure might be:

1. a quick review of applications against the essentials
2. a short phone or video call
3. a practical task or structured interview
4. a final conversation and reference checks
5. an offer

### Ask the same questions of every candidate

Prepare a short list of questions tied to the essentials, and ask each candidate the same ones. Take notes and score answers afterwards. This helps you compare people fairly, and it reduces the effect of first impressions and bias.

### Use a practical task, if it is reasonable

A small task related to the real work can tell you more than a long conversation. Keep it brief, relevant and respectful of the candidate's time. Do not use candidates to get free work done.

## Treat candidate information with care

Résumés and application forms contain personal data. Collect only what you need, keep it safe, share it only with people involved in the hiring and delete it when it is no longer needed. Tell candidates how their information will be used. Our article on [basic data protection steps](/blog/data-protection-steps-small-business) covers the essentials.

## Communicate clearly and promptly

Tell candidates what happens and when. If you reject someone, say so politely, rather than leaving them waiting. People remember how they were treated, and your reputation as an employer travels.

## Plan the first week

A good hire can leave quickly if the first week is chaotic. Prepare a simple onboarding checklist: who they meet, what they learn each day, what access they need and who to ask for help. Check in at the end of the first week and the first month.

## A one-page brief template

- Role title and purpose
- First ninety days
- Main tasks
- Essential skills
- Helpful extras
- Team, location, hours
- Pay range and benefits
- Hiring steps and timeline
- Who decides

If you would like a second pair of eyes, our [HR solutions service](/services/hr-solutions) includes role briefs, shortlisting and interview coordination. We cannot guarantee a hire, and the decision is always yours, but a clear brief gives you the best start. If you are considering interns or students for part of the work, read how [internships and project mentoring work](/blog/how-internships-and-project-mentoring-work).
`,
  },
  {
    slug: 'spreadsheet-to-custom-software',
    seoTitle: 'Spreadsheet or Custom Software? When to Switch',
    title: 'When to move from spreadsheets to custom software',
    description: 'How to tell when spreadsheets are holding your business back, what to try first and how to plan a custom CRM, ERP or portal in small, useful stages.',
    category: 'Software',
    date: '2026-12-05',
    image: 'custom-software',
    alt: 'Colleagues reviewing a dashboard',
    services: ['custom-software', 'ai-whatsapp-automation', 'data-protection'],
    body: `
Spreadsheets are wonderful tools. They are flexible, familiar and free to start with, and many successful businesses have run on them for years. But there comes a point when a spreadsheet stops being a tool and becomes a risk: files with five different versions, formulas nobody dares to touch and information that lives on one person's laptop. This article helps you recognise that point, and explains how to move to custom software in a sensible way, without overbuilding.

## Signs that spreadsheets are holding you back

Not every spreadsheet needs replacing. These signs suggest it may be time to consider something else:

- **Several people edit the same file**, and changes are lost or overwritten.
- **The same information is typed in more than one place**, such as an enquiry sheet, a quotation file and an invoice template.
- **One person understands the system**, and the business would struggle if they left.
- **You cannot see what is happening** without asking someone to prepare a report.
- **Mistakes cost money or customers**, such as a missed follow-up or a wrong price.
- **You need different people to see different things**, but a spreadsheet gives everyone access to everything.
- **Customers or students need to interact**, by submitting documents, checking status or booking, and a sheet cannot do that safely.

If you recognise two or three of these, it is worth looking at the alternatives.

## Try the simpler options first

Custom software is not always the answer. Before spending money, consider:

### Tidy what you have

Clean up the structure. Use one master file, simple data validation, clear column names and a short guide for the team. Shared online spreadsheets with proper permissions already solve many version problems.

### Use an existing tool

Ready-made CRMs, booking tools, accounting software and project trackers exist for a reason. If one fits ninety per cent of your process, adapting your process slightly is often cheaper than building. Many offer free or low-cost plans for small teams.

### Add small automation

Sometimes a form that drops enquiries into a sheet, plus an automatic acknowledgement on WhatsApp, removes most of the pain. See our guide to [what WhatsApp automation can and cannot do](/blog/whatsapp-automation-small-business).

## When custom software makes sense

Custom development becomes a good choice when:

- your process is specific and gives you an advantage that off-the-shelf tools cannot support
- you need several systems to work as one, such as enquiries, quotations, orders and invoices
- you want a portal for customers, students, partners or field staff
- the cost, limits or workarounds of existing tools exceed the cost of building
- you have a clear, stable process that you understand well

## What kinds of systems do small businesses build?

- **A CRM** that matches your sales steps, with reminders and ownership for every lead
- **A small ERP** that handles orders, stock, purchases and invoices
- **A booking or service-request app** for customers
- **A student or client portal** for applications, documents, status and messages
- **A dashboard** that pulls information together so you can see it at a glance
- **A mobile app** for staff in the field who need to record work quickly

## How to plan it well

### Describe the work as it really happens

Before anyone writes code, write down how the work flows today. Who does each step, what information is needed, where does it go wrong? Watching real work for an hour often reveals more than a long meeting.

### Choose the smallest useful first release

Pick the single workflow that costs the most time or causes the most mistakes, and build that first. A small system that people use is far better than a large one that nobody finishes. You can add to it as you learn what is useful.

### Look at real screens early

Ask to see simple mock screens or a working draft early. It is much cheaper to change a drawing than finished software. Involve the people who will use the system every day.

### Decide who owns what

Agree in writing who owns the software, the design and your data. Make sure you can get your data out, in a usable format, at any time. Ask where the system will be hosted, who can access it and how backups work.

### Plan for security and privacy

Customer and student data needs protection from the start. Define roles and permissions, use secure logins, keep backups and keep personal data to what is necessary. Our article on [basic data protection steps for small businesses](/blog/data-protection-steps-small-business) lists the essentials.

### Plan for support

Software needs care after launch. Bugs appear, needs change and platforms update. Agree how problems are reported and fixed, who will train your team and how the system is documented so it does not depend on one person.

## Questions to ask a developer

- Can you explain how you would approach my process in plain language?
- What would the first release include, and what would wait?
- How will I see progress, and how often?
- Who owns the code and the data?
- How is the system secured, and where is it hosted?
- What happens if we want to change developers later?
- How will you train my team?

## A realistic expectation

No software will fix a process that nobody understands, and no developer can promise a system that never has a problem. Good projects are made of small steps, honest conversations and regular testing with real users. The goal is less repeated typing, fewer lost enquiries and a clear view of what is happening.

If you are weighing up a spreadsheet, a ready-made tool and a custom system, our [custom software and app development service](/services/custom-software) starts with a conversation about the workflow that hurts most. We will tell you if an existing product would serve you better.
`,
  },
];

export const articleBySlug = (slug: string): Article => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown article: ${slug}`);
  return a;
};
