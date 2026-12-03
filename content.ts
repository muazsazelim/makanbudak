// All site copy lives here. Replace the [BRACKETED] placeholders with real details.

export const site = {
  name: "Makan Budak Studios",
  description: "A small studio that builds whatever you want: apps, websites, software, and anything else.",
  email: "hello@example.com", // [hello@yourdomain.com]
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
  ],
};

export const hero = {
  kicker: "Makan Budak Studios",
  titleStart: "You want it.",
  titleUnderlined: "We build it.",
  sub: "Apps, websites, software, tools, whatever you need. We're a small studio and we don't miss.",
};

export const about = {
  kicker: "About",
  title: "Small team. We build everything.",
  body: "We're based in Selangor, Malaysia. Startups and small businesses come to us with an idea, and we build it, whatever it is, from the first sketch to the finished thing. You don't need to babysit us.",
  services: [
    { icon: "web", title: "Web apps", body: "Websites, and the dashboards behind them. Done right." },
    { icon: "mobile", title: "Mobile apps", body: "iOS and Android apps people actually keep on their phones." },
    { icon: "design", title: "Product design", body: "Give us a rough sketch. You get a prototype you can click." },
    { icon: "prototype", title: "Prototypes", body: "Test the idea before you spend real money on it." },
    { icon: "backend", title: "Backends", body: "APIs, databases and the servers behind your app." },
    { icon: "more", title: "And everything else", body: "If it's not listed here, ask. We probably build it." },
  ] as const,
};

export const work = {
  kicker: "Work",
  title: "See for yourself",
  cta: "Want yours here?",
  projects: [
    { name: "Personal portfolio", tag: "Live", blurb: "Muaz's own site, built like a 2000s homepage. Profile, experience, education and contact.", href: "https://namasayamuaz.pages.dev" as string | null, image: "/work/portfolio.png" as string | null },
    { name: "Incoming project", tag: "In progress", blurb: "Still in the works. You'll see it when it's ready.", href: null as string | null, image: null as string | null },
    { name: "Incoming project", tag: "In progress", blurb: "Still in the works. You'll see it when it's ready.", href: null as string | null, image: null as string | null },
  ],
};

type Social = { kind: "threads" | "linkedin"; label: string; href: string };
type Member = { name: string; role: string | null; photo: string | null; socials: Social[]; cta?: { label: string; href: string } };

export const team: { kicker: string; title: string; members: Member[] } = {
  kicker: "Team",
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

export const contact = {
  kicker: "Contact",
  titleLine1: "Got an idea?",
  titleLine2: "We'll build it.",
  body: "Tell us what you want built. A rough idea is enough. We reply within a few working days. Don't chase us.",
};
