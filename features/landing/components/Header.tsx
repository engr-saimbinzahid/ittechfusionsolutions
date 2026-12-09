"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { navigation, site } from "../data/content";
import { Arrow } from "./Arrow";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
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
      <div className="announcement">
        <span>IT Academy</span> Practical courses &amp; technical workshops{" "}
        <a href="#academy" onClick={() => setOpen(false)}>
          Explore training <Arrow />
        </a>
      </div>
      <div className="container navrow">
        <a
          className="brand"
          href="#home"
          aria-label="IT TechFusion Solutions home"
          onClick={() => setOpen(false)}
        >
          <Image src="/landing/emblem.webp" alt="" width={62} height={32} />
          <span>
            IT TechFusion<small>SOLUTIONS</small>
          </span>
        </a>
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
            <a key={name} href={url} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <a className="navquote" href={site + "/quote.html"}>
          Get a quote <Arrow diagonal />
        </a>
      </div>
    </header>
  );
}
