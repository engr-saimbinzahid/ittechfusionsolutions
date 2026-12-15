"use client";

import Link from "next/link";
import { useId, useRef, type ReactNode } from "react";
import { Arrow } from "@/features/landing/components/Arrow";

export function ServiceDetailsDialog({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const id = useId();

  function close() {
    modal.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className="service-details-trigger"
        aria-label={`View details for ${title}`}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          modal.current?.showModal();
        }}
      >
        View details
      </button>
      <dialog
        ref={modal}
        id={id}
        className="service-dialog"
        aria-labelledby={`${id}-title`}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <header className="service-dialog-header">
          <h2 id={`${id}-title`}>{title}</h2>
          <button
            type="button"
            aria-label="Close service details"
            onClick={close}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className="service-dialog-body">{children}</div>
        <div className="service-dialog-actions">
          <Link className="pill" href="/quote" onNavigate={close}>
            Request a quote <Arrow diagonal />
          </Link>
        </div>
      </dialog>
    </>
  );
}
