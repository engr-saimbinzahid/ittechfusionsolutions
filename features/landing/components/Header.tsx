"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, serviceTicker, site } from "../data/content";
import { Arrow } from "./Arrow";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || announcementPaused) return;

    const timer = window.setInterval(() => {
      setActiveAnnouncement((current) => (current + 1) % serviceTicker.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [announcementPaused]);

  useEffect(() => {
    const updateAnnouncement = () => setShowAnnouncement(window.scrollY < 48);
    updateAnnouncement();
    window.addEventListener("scroll", updateAnnouncement, { passive: true });
    return () => window.removeEventListener("scroll", updateAnnouncement);
  }, []);

  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div
        className={showAnnouncement ? "announcement" : "announcement is-hidden"}
        role="region"
        aria-label="Featured services"
        onMouseEnter={() => setAnnouncementPaused(true)}
        onMouseLeave={() => setAnnouncementPaused(false)}
        onFocus={() => setAnnouncementPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setAnnouncementPaused(false);
          }
        }}
      >
        <div
          className="announcement-slide"
          aria-live="polite"
          key={serviceTicker[activeAnnouncement][0]}
        >
          <span className="announcement-label">
            {serviceTicker[activeAnnouncement][0]}
          </span>
          <span className="announcement-message">
            {serviceTicker[activeAnnouncement][1]}
          </span>
          <Link
            className="announcement-link"
            href={serviceTicker[activeAnnouncement][2]}
          >
            {serviceTicker[activeAnnouncement][3]} <Arrow />
          </Link>
        </div>
      </div>
      <div className="container navrow">
        <Link
          className="brand"
          href="/"
          aria-label="IT TechFusion Solutions home"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/it-techfusion-logo.png"
            alt="IT TechFusion"
            width={1536}
            height={1024}
            priority
          />
        </Link>
        <button
          ref={toggle}
          className="menutoggle"
          aria-expanded={open}
          aria-controls="primary"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? "Close" : "Menu"}</span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              d={open ? "m5 5 14 14M19 5 5 19" : "M2 5h20M2 12h20M2 19h20"}
            />
          </svg>
        </button>
        <nav
          aria-label="Main"
          id="primary"
          className={open ? "links open" : "links"}
        >
          {navigation.map(([name, url]) => (
            <Link
              key={name}
              href={url}
              aria-current={pathname === url ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <a className="navquote" href={site + "/quote.html"}>
          Get a quote <Arrow diagonal />
        </a>
      </div>
    </header>
  );
}
