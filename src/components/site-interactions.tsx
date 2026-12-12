"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Dialog } from "radix-ui";
import franceAvatar from "../../public/images/france-avatar.jpg";
import { contactEmail, linkedInUrl, navigation } from "@/lib/site-content";

export function HeaderNavigation() {
  const pathname = usePathname();
  return (
    <header className="site-header" style={{ viewTransitionName: "site-header" }}>
      <Link href="/" className="publication-brand" aria-label="Oh France — home">
        <span className="brand-name" translate="no">Oh France</span>
        <span className="brand-byline" translate="no">Olga France Blas-Obias</span>
      </Link>
      <nav className="desktop-navigation" aria-label="Main navigation">
        {navigation.filter(item => item.label !== "Contact").map(item => (
          <Link
            href={item.href}
            key={item.label}
            aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-contact" data-magnetic="0.25" href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact <ArrowUpRight size={17} aria-hidden="true" /></Link>
      <MobileNavigation pathname={pathname} />
    </header>
  );
}

function isCurrentPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Phone menu: the header pill unfolds into a full-screen ember panel (globals.css, "Phone menu"). The panel's
 * top bar sits exactly over the header's, so the brand stays put and "Menu" turns into "Close". Radix Dialog
 * supplies the focus trap, Escape, the scroll lock and the return of focus to the trigger.
 */
function MobileNavigation({ pathname }: { pathname: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="menu-trigger">
        Menu
        <MenuIcon />
      </Dialog.Trigger>
      <Dialog.Portal>
        {/* data-lenis-prevent: Lenis ignores the dialog's scroll lock, so it must not take the wheel here. */}
        <Dialog.Overlay className="menu-overlay" data-lenis-prevent />
        <Dialog.Content className="menu-panel" aria-describedby={undefined} data-lenis-prevent>
          <div className="menu-glow" aria-hidden="true" />
          <div className="menu-top">
            <Dialog.Close asChild>
              <Link href="/" className="publication-brand" aria-label="Oh France — home">
                <span className="brand-name" translate="no">Oh France</span>
              </Link>
            </Dialog.Close>
            <Dialog.Close className="menu-close">
              Close
              <MenuIcon />
            </Dialog.Close>
          </div>
          <div className="menu-body">
            <div className="menu-main">
              <Dialog.Title className="menu-title">Menu</Dialog.Title>
              <nav className="menu-nav" aria-label="Mobile navigation">
                <ol>
                  {navigation.map((item, index) => (
                    <li key={item.href} style={{ "--i": index } as CSSProperties}>
                      <Dialog.Close asChild>
                        <Link href={item.href} aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}>
                          <span className="menu-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                          <span className="menu-label">
                            <span>{item.label}</span>
                          </span>
                          <ArrowUpRight className="menu-arrow" size={24} aria-hidden="true" />
                        </Link>
                      </Dialog.Close>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
            <div className="menu-foot">
              <div className="contact-person">
                <span className="contact-avatar"><Image src={franceAvatar} alt="" fill sizes="64px" /></span>
                <span><strong translate="no">Olga France Blas-Obias</strong><span>Speaker, advisor and mentor</span></span>
              </div>
              <div className="menu-contact">
                <a href={`mailto:${contactEmail}`}>Email France</a>
                <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Two strokes in a gold disc: offset on "Menu", crossed on "Close". */
function MenuIcon() {
  return (
    <span className="menu-icon" aria-hidden="true">
      <i />
      <i />
    </span>
  );
}
