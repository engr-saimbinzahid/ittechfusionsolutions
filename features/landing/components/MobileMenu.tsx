"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation } from "../data/content";
import { Arrow } from "./Arrow";
import styles from "./mobile-menu.module.css";

export function MobileMenu({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    dialog.current?.close();
  }

  useEffect(() => {
    const desktop = matchMedia("(min-width: 801px)");
    function closeOnDesktop() {
      if (desktop.matches) dialog.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <button
        type="button"
        className="menutoggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span className="sr-only">Open menu</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M2 5h20M2 12h20M2 19h20" />
        </svg>
      </button>
      <dialog
        id="mobile-menu"
        className={styles.dialog}
        aria-labelledby="mobile-menu-title"
        ref={dialog}
        onClose={() => setOpen(false)}
      >
        <div className={styles.top}>
          <h2 id="mobile-menu-title">IT TechFusion</h2>
          <button
            className={styles.close}
            type="button"
            onClick={close}
            aria-label="Close menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="m5 5 14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
        <nav aria-label="Main">
          <ul className={styles.links}>
            {navigation.map(([name, url], index) => (
              <li key={url} style={{ animationDelay: `${index * 45}ms` }}>
                <Link
                  href={url}
                  aria-current={pathname === url ? "page" : undefined}
                  onNavigate={close}
                >
                  {name}
                  <Arrow diagonal />
                </Link>
              </li>
            ))}
            <li
              className={styles.quote}
              style={{ animationDelay: `${navigation.length * 45}ms` }}
            >
              <Link
                href="/quote"
                aria-current={pathname === "/quote" ? "page" : undefined}
                onNavigate={close}
              >
                Get a quote <Arrow diagonal />
              </Link>
            </li>
          </ul>
        </nav>
      </dialog>
    </>
  );
}
