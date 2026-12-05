"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import { navigation } from "@/config/company";

export default function GlassNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => {
    setOpen(false);
    dialog.current?.close();
    trigger.current?.focus();
  };
  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > previous && y > 180);
      previous = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prior;
    };
  }, [open]);
  return (
    <>
      <header
        className={`nav-shell ${pathname === "/contact" || pathname === "/our-approach" ? "on-paper" : ""} ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}
      >
        <Link href="/" className="nav-brand" aria-label="Greensolve home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact#enquiry" className="nav-cta">
          Start a project <span className="cta-corner" aria-hidden="true" />
        </Link>
        <button
          ref={trigger}
          className="menu-trigger"
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => {
            setOpen(true);
            dialog.current?.showModal();
          }}
        >
          <Menu size={24} />
        </button>
      </header>
      <dialog
        id="mobile-navigation"
        ref={dialog}
        className="mobile-dialog"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
        aria-label="Main navigation"
      >
        <div className="mobile-menu-head">
          <Brand />
          <button
            className="icon-button"
            onClick={close}
            aria-label="Close navigation"
          >
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {navigation.map((item, i) => (
            <Link
              href={item.href}
              key={item.href}
              onClick={close}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <span className="menu-index">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="eyebrow">Sustainable innovation. Lasting value.</p>
      </dialog>
    </>
  );
}
