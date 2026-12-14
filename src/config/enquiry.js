export const SERVICES = {
  website: "Website design",
  whatsapp: "WhatsApp automation",
  both: "Both services",
};

export const GOALS = {
  website: ["Launch a new site", "Redesign my site", "Get found in search and AI"],
  whatsapp: ["Reply after hours", "Qualify and follow up with leads", "Book appointments"],
  both: ["Launch my business online", "Turn more visits into bookings", "Get found and reply faster"],
};

export function validContact(value) {
  if (typeof value !== "string" || value.length > 160) return false;
  const input = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)
    || (/^\+?[\d ().-]+$/.test(input) && /^\d{7,15}$/.test(input.replace(/\D/g, "")));
}

export function briefMessage({ service, goal, note, contact }) {
  return [
    "Hi Weblery! I’m interested in " + SERVICES[service].toLowerCase().replace("whatsapp", "WhatsApp") + ".",
    goal && "My goal is to " + goal[0].toLowerCase() + goal.slice(1) + ".",
    note?.trim(),
    contact?.trim() && "You can reach me at " + contact.trim() + ".",
  ].filter(Boolean).join("\n");
}
