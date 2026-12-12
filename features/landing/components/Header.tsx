"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, serviceTicker } from "../data/content";
import { Arrow } from "./Arrow";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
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
    <header className="mast">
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
        >
          <Image
            src="/brand/it-techfusion-logo.png"
            alt="IT TechFusion"
            width={1536}
            height={1024}
            priority
          />
        </Link>
        <MobileMenu pathname={pathname} />
        <nav aria-label="Main" className="links">
          {navigation.map(([name, url]) => (
            <Link
              key={name}
              href={url}
              aria-current={pathname === url ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link className="navquote" href="/quote">
          Get a quote <Arrow diagonal />
        </Link>
      </div>
    </header>
  );
}
