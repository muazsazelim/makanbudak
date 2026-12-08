import Image from "next/image";
import { about, contact, faq, hero, howWeWork, site, team, work } from "@/content";
import { ServiceIcon, SocialIcon, Squiggle } from "./Doodles";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div>
        <h1>
          {hero.titleStart}
          <br />
          <span className="squiggled">
            {hero.titleUnderlined}
            <Squiggle />
          </span>
        </h1>
        <p className="hero__sub">{hero.sub}</p>
        <div className="hero__ctas">
          <a href="#contact" className="btn btn--primary">Start a project</a>
          <a href="#work" className="btn">See our work</a>
        </div>
      </div>
      <Image className="hero__logo" src="/logo.svg" alt={`${site.name} hand-drawn logo`} width={840} height={810} priority unoptimized />
    </section>
  );
}

export function Work() {
  const [featured, ...rest] = work.projects;
  return (
    <section id="work" className="wrap section">
      <div className="head">
        <h2>{work.title}</h2>
        <a href="#contact" className="text-link">{work.cta}</a>
      </div>
      <article className="feature">
        {featured.image && (
          <Image src={featured.image} alt={`${featured.name} screenshot`} width={1560} height={936} />
        )}
        <div className="feature__text">
          <span className="tag">{featured.tag}</span>
          <h3>{featured.name}</h3>
          <p>{featured.blurb}</p>
          {featured.href && <a href={featured.href} className="text-link" {...external}>View project</a>}
        </div>
      </article>
      <div className="soon">
        {rest.map((p, i) => (
          <article key={i}>
            <span className="tag tag--quiet">{p.tag}</span>
            <h3>{p.name}</h3>
            <p>{p.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap section">
        <div className="head head--stack">
          <h2>{about.title}</h2>
          <p>{about.body}</p>
        </div>
        <div className="services">
          {about.services.map((s) => (
            <div key={s.title} className="service">
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="wrap section">
      <div className="head">
        <h2>{howWeWork.title}</h2>
      </div>
      <ol className="steps">
        {howWeWork.steps.map((s, i) => (
          <li key={s.title}>
            <span className="steps__number" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" className="band">
      <div className="wrap section">
        <div className="head">
          <h2>{team.title}</h2>
        </div>
        <div className="members">
          {team.members.map((m, i) => (
            <div key={i} className={m.photo ? "member" : "member member--empty"}>
              <div className="avatar">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name} width={192} height={192} />
                ) : (
                  <span aria-hidden="true">?</span>
                )}
              </div>
              <h3>{m.name}</h3>
              {m.role && <p>{m.role}</p>}
              {m.socials.length > 0 && (
                <ul>
                  {m.socials.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        className="member__link"
                        aria-label={`${s.label} on ${s.kind === "threads" ? "Threads" : "LinkedIn"}`}
                        {...external}
                      >
                        <SocialIcon kind={s.kind} />
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {m.cta && <a href={m.cta.href} className="text-link">{m.cta.label}</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="wrap section faq">
      <h2>{faq.title}</h2>
      <div className="faq__list">
        {faq.items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="wrap contact">
      <div className="contact__box">
        <div className="contact__info">
          <h2>
            {contact.titleLine1}
            <br />
            {contact.titleLine2}
          </h2>
          <p>{contact.body}</p>
          <div className="contact__buttons">
            <a href={site.whatsapp} className="btn btn--invert" {...external}>WhatsApp us</a>
            <CopyButton text={site.email} />
          </div>
        </div>
        <ContactForm email={site.email} />
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="wrap site-footer">
      <Image src="/logo.svg" alt="" width={36} height={35} unoptimized />
      <span>© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}
