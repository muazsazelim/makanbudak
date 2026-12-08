// All site copy and contact details live here.

const whatsappNumber = "601123239058"; // country code + number, digits only

export const site = {
  name: "Makan Budak Studios",
  description: "A small studio that builds whatever you want: apps, websites, software, and anything else.",
  email: "muazsazelim@gmail.com",
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Makan Budak Studios, I want to build something.")}`,
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  titleStart: "You want it.",
  titleUnderlined: "We build it.",
  sub: "Apps, websites, software, tools, whatever you need. We're a small studio and we don't miss.",
};

export const about = {
  title: "Small team. We build everything.",
  body: "We're based in Selangor, Malaysia. Startups and small businesses come to us with an idea, and we build it, whatever it is, from the first sketch to the finished thing. You don't need to babysit us.",
  services: [
    { icon: "web", title: "Web apps", body: "Websites, and the dashboards behind them. Done right." },
    { icon: "mobile", title: "Mobile apps", body: "iOS and Android apps people actually keep on their phones." },
    { icon: "design", title: "Product design", body: "Give us a rough sketch. You get a prototype you can click." },
  ] as const,
};

export const work = {
  title: "See for yourself",
  cta: "Want yours here?",
  projects: [
    { name: "Personal portfolio", tag: "Live", blurb: "Muaz's own site, built like a 2000s homepage. Profile, experience, education and contact.", href: "https://namasayamuaz.pages.dev" as string | null, image: "/work/portfolio.png" as string | null },
    { name: "Incoming project", tag: "In progress", blurb: "Still in the works. You'll see it when it's ready.", href: null as string | null, image: null as string | null },
    { name: "Incoming project", tag: "In progress", blurb: "Still in the works. You'll see it when it's ready.", href: null as string | null, image: null as string | null },
  ],
};

export const howWeWork = {
  title: "From your idea to the real thing",
  steps: [
    { title: "Tell us the idea", body: "Message us on WhatsApp or email. We reply within a few working days." },
    { title: "Agree on the plan", body: "We work out what to build first, what it costs and how long it takes." },
    { title: "Try it early", body: "You click through a prototype or preview and tell us what to change." },
    { title: "Launch", body: "We finish it, test it and put it live." },
  ],
};

type Social = { kind: "threads" | "linkedin"; label: string; href: string };
type Member = { name: string; role: string | null; photo: string | null; socials: Social[]; cta?: { label: string; href: string } };

export const team: { title: string; members: Member[] } = {
  title: "The ones who build it",
  members: [
    {
      name: "Muaz Sazelim",
      role: "Founder",
      photo: "/team/muaz.png",
      socials: [
        { kind: "threads", label: "namasayamuaz", href: "https://www.threads.com/@namasayamuaz" },
        { kind: "linkedin", label: "muazsazelim", href: "https://www.linkedin.com/in/muazsazelim" },
      ],
    },
    { name: "Claude", role: "Developer", photo: "/team/claude.png", socials: [] },
    { name: "Could be you", role: null, photo: null, socials: [], cta: { label: "Get in touch", href: "#contact" } },
    { name: "Could be you", role: null, photo: null, socials: [], cta: { label: "Get in touch", href: "#contact" } },
  ],
};

export const faq = {
  title: "Before you ask",
  items: [
    { q: "I only have a rough idea. Is that enough?", a: "Yes. A sketch or an example of something you like helps, but it isn't required." },
    { q: "What can you build?", a: "Web apps and websites, mobile apps, and product design." },
    { q: "How much does it cost?", a: "It depends on what you want built. Send us the idea and we'll talk about scope and price." },
    { q: "How soon will you reply?", a: "Within a few working days." },
    { q: "Where are you based?", a: "Selangor, Malaysia." },
  ],
};

export const contact = {
  titleLine1: "Got an idea?",
  titleLine2: "We'll build it.",
  body: "Tell us what you want built. A rough idea is enough. We reply within a few working days. Don't chase us.",
};
