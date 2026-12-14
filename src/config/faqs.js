export const HOME_FAQS = [
  { id: "what-we-do", question: "What does Weblery do?", answer: "Weblery is a website design and WhatsApp automation studio based in Kampala, Uganda. We build sites people can find through search and set up WhatsApp to answer questions, collect leads and take booking requests after hours." },
  { id: "included-search", question: "Do I need to pay extra for SEO, AEO or GEO?", answer: "No. Every Weblery website includes search engine optimization (SEO), answer engine optimization (AEO) and generative engine optimization (GEO). We build these into the page structure, content and code from the start." },
  { id: "after-hours", question: "What happens when someone messages after hours?", answer: "Your WhatsApp assistant can answer questions, collect contact details and book an available time if it has access to your calendar. When it needs your input, it passes the conversation to your team with the details already collected." },
  { id: "existing-site", question: "Can you work with my current website?", answer: "Yes. Share the link with us. We can review what is worth keeping, plan a redesign or connect your current site to WhatsApp." },
  { id: "project-cost", question: "How much will my project cost?", answer: "Weblery quotes each project based on the number of pages, the booking or payment tools you use and the conversations you want to automate. Send a short brief and we’ll outline the scope, price and delivery schedule before work begins." },
];

export const PLANNING_FAQS = [
  { id: "first-service", question: "Should I start with a website or WhatsApp automation?", answer: "Start with a website if people struggle to find your business or understand what you offer. Start with WhatsApp automation if you already get messages but lose leads while your team is busy or offline." },
  { id: "connect-services", question: "How can my website and WhatsApp work together?", answer: "A service page can open WhatsApp with a ready-to-edit message about that service. Once the visitor sends it, the assistant can ask for the missing details and pass the request to the right person." },
  { id: "project-brief", question: "What should I send for a project quote?", answer: "Tell us what you sell, what a customer should be able to do and where they get stuck. If you have a website, include the link. For automation, a typical question with personal details removed is a useful starting point." },
  { id: "before-launch", question: "How can we check the experience before launch?", answer: "Try a complete enquiry on your phone. Find a service, open WhatsApp, ask an unexpected question and request a person. We check together what the customer sees and what reaches your team." },
];

export const WEBSITE_SCOPE = "Weblery plans the pages, designs the mobile and desktop layouts, builds the site and tests the forms and links. Every website includes SEO, AEO and GEO. We agree on features such as reservations or online payments when we scope the work.";

export const SERVICE_FAQS = {
  website: [
    { id: "website-scope", question: "What is included in a new website?", answer: WEBSITE_SCOPE },
    { id: "search-differences", question: "What is the difference between SEO, AEO and GEO?", answer: "SEO helps someone find a page in search results. AEO makes a specific answer easy to extract from that page. GEO gives AI systems facts and examples they can use when comparing options or recommending a service. One well-written page can do all three." },
    { id: "ranking-guarantee", question: "Can you guarantee a first-place ranking or an AI mention?", answer: "No. Search engines and AI systems decide which sources appear. We make your pages easier to find and understand, and give readers clear answers they can act on." },
    { id: "redesign-links", question: "Will my existing links still work?", answer: "For a redesign, we map existing pages to their new locations. We keep useful URLs and redirect changed ones so visitors can still reach the right information." },
    { id: "measure-search", question: "How can I tell if search is bringing in customers?", answer: "Use Google Search Console to see which questions bring people to each page. Compare those visits with real enquiries and bookings. A page that gets clicks but few enquiries is a good place to check the offer and the contact steps." },
  ],
  whatsapp: [
    { id: "automatic-replies", question: "What is WhatsApp automation?", answer: "WhatsApp automation uses rules or an AI assistant to respond to incoming messages. It can answer a routine question, collect the details of a request and send it to a person or a connected booking system." },
    { id: "approved-answers", question: "What can an AI assistant answer?", answer: "We use your approved services, prices, opening hours and policies. You decide which topics the assistant can cover and which questions should go straight to a person." },
    { id: "booking-requests", question: "Can customers book without calling?", answer: "Yes. We can connect a supported calendar, offer available times and send confirmations. If your team approves bookings manually, the assistant collects preferred times and explains that the booking is pending." },
    { id: "human-handover", question: "Can my team take over a chat?", answer: "Yes. Customers can ask for a person. We can also route exceptions or complex requests to your team with the conversation history and pause automated replies." },
    { id: "away-message", question: "How is this different from an away message?", answer: "An away message tells someone you’re closed. A WhatsApp assistant can ask a follow-up question based on their reply. By morning, your team could have the service, preferred date and customer’s name ready for a call back." },
  ],
};

export const GENERAL_FAQS = [
  {
    title: "Getting started",
    items: [
      { id: "first-conversation", question: "Can we talk before I decide what to build?", answer: "Yes. Send a WhatsApp message or use the three-step brief and choose “I’m still deciding” when we ask about your goal. Tell us where customers get stuck and we’ll suggest a starting point." },
      { id: "new-business", question: "Can I start without a website or a domain name?", answer: "Yes. We can plan the pages around your business first and choose a domain before launch. If you already own a domain, tell us where it’s registered so we can plan how to connect it." },
      { id: "time-to-launch", question: "How long will my project take?", answer: "We give you a delivery schedule with the proposal. The number of pages, the content you have ready and any booking or payment connections all affect timing. If you have an opening date or a campaign coming up, mention it in your first message." },
    ],
  },
  {
    title: "Working together",
    items: [
      { id: "remote-projects", question: "Can we work together remotely?", answer: "Yes. Our studio is based in Kampala, Uganda. We can agree on meeting times, share a working preview and collect feedback online so your team can review the project from wherever you work." },
      { id: "project-materials", question: "Do I need finished copy and photos before we start?", answer: "An outline of your services, a few customer questions and any existing brand materials are enough for the first conversation. We’ll identify the missing pieces together and agree on who will provide each one." },
      { id: "review-process", question: "How do I give feedback on a preview?", answer: "Try the steps your customers would take. For example, find a service on your phone and ask about a booking. Send us the page link or the step where you got stuck, what you expected and a screenshot if it helps." },
    ],
  },
  {
    title: "Launch and support",
    items: [
      { id: "recurring-costs", question: "What costs should I plan for after launch?", answer: "Depending on your setup, you may have recurring fees for a domain, hosting, WhatsApp messaging or a booking tool. Ask us to separate those costs from the build fee in your proposal so you can compare options." },
      { id: "team-handover", question: "Will my team know how to use the finished setup?", answer: "We walk your team through the parts they’ll manage. That could mean updating a service page, reviewing a booking request or taking over a WhatsApp conversation." },
      { id: "future-changes", question: "Can I add features later?", answer: "Yes. You can launch with the pages or replies you need first. When you’re ready to add a service, a booking calendar or another automation, we’ll review what needs to change and agree on the scope and cost with you." },
    ],
  },
];
