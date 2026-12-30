"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, profile } from "@/lib/data";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="content-shell site-header__inner">
        <Link href="/" className="site-brand">
          anuj<span className="text-accent">.</span>sharma
        </Link>

        <nav aria-label="Primary navigation" className="site-nav site-nav--desktop">
          {nav.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a
            href={profile.links.resume.href}
            className="resume-link"
            download
          >
            Resume
          </a>
        </nav>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="menu-toggle"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`}
            />
            <span className={`absolute left-0 top-[6px] h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`absolute left-0 top-[12px] h-px w-4 bg-current transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="content-shell mobile-nav"
        hidden={!open}
      >
        {nav.map((item) => (
          <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <a href={profile.links.resume.href} onClick={() => setOpen(false)} className="resume-link" download>
          Resume
        </a>
      </nav>
    </header>
  );
}
