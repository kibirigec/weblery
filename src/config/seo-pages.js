import { REGIONS } from "./regions";

export const SEO_PAGES = {
  "/": { name: "Weblery" },
  "/about": { title: "About Our Website & Automation Studio", name: "About us", type: "AboutPage" },
  "/faq": { title: "Website Design and WhatsApp Project FAQs", name: "FAQs",
    description: "Find out how to start a Weblery project, plan your timeline, review a website or WhatsApp assistant, and make changes after launch." },
  "/services": { title: "Website Design & WhatsApp Automation Services", name: "Services", type: "CollectionPage",
    description: "Should you start with a website or WhatsApp automation? Compare the two, see how they work together and find out what to prepare for a quote." },
  "/services/website-design": { name: "Website Design", service: "website" },
  "/services/whatsapp-automation": { name: "WhatsApp Automation", service: "whatsapp" },
  "/our-work": { title: "Website Design Portfolio", name: "Our work", type: "CollectionPage",
    description: "Explore six Weblery projects, from hotel bookings and restaurant reservations to online shops. See the designs and the customer questions behind them." },
  "/contact": { title: "Contact Us About a Website or WhatsApp Automation", name: "Contact", type: "ContactPage",
    description: "Talk to Weblery about a website or WhatsApp automation. Send a three-step brief, start a WhatsApp chat or email hello@weblery.com for a project quote." },
  "/privacy": { title: "Privacy Policy", description: "Read how Weblery collects, uses and protects information shared through its website and services." },
  "/terms": { title: "Terms of Service", description: "Read Weblery’s terms covering project proposals, payments, intellectual property and use of our digital services." },
  "/visual-lab": { title: "Visual Lab", description: "Weblery’s internal design system preview.", noindex: true },
};

// Derive the head and the page's structured data from the same regional copy.
export function pageInfo(path, market, project) {
  const region = REGIONS[market];
  const place = { ug: "Uganda", us: "the US", ae: "the UAE" }[market];
  const page = SEO_PAGES[path];
  if (project) return {
    name: project.client, title: `${project.client} — ${project.design}`,
    description: project.fullDescription, image: project.image, imageAlt: project.imageAlt,
  };
  if (path === "/") return {
    ...page, title: `Website Design & WhatsApp Automation in ${place}`,
    description: `Weblery designs websites with SEO, AEO and GEO for businesses in ${place}. Automate WhatsApp replies and capture booking requests after hours.`,
  };
  if (path === "/about") return { ...page, description: region.location };
  if (page.service) return {
    ...page, title: `${page.name} in ${place}${page.service === "website" ? " with SEO, AEO & GEO" : " for Leads & Bookings"}`,
    description: region[page.service],
  };
  return page;
}
