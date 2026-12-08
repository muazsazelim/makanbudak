"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, site } from "@/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // Close the menu if the screen grows past the phone layout.
    const wide = window.matchMedia("(min-width: 601px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <a href="#top" className="brand" onClick={close}>
          <Image src="/logo.svg" alt="" width={44} height={42} priority unoptimized />
          <span>{site.name}</span>
        </a>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? "is-open" : undefined}>
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={close}>{n.label}</a>
          ))}
          <a href="#contact" className="btn btn--primary btn--small" onClick={close}>Say hi</a>
        </nav>
      </div>
    </header>
  );
}
