"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { SITE, OPD_LABEL, OPD_HOURS_CONFIRM } from "@/lib/site-config";
import { GUT_UNIT, WOMENS_UNIT, DOCTORS, MAIN_LINKS } from "@/lib/nav";
import { bookUrl } from "@/lib/whatsapp";
import { imgDims } from "@/lib/img-dims";
import { Spot } from "@/components/illustrations";
import { Arrow, ChevronDown, Close, Menu, Phone } from "@/components/ui/icons";
import { Confirm } from "@/components/ui/Confirm";

// localStorage-backed text-size preference, shared by the A/A+ switch.
const sizeListeners = new Set<() => void>();
const sizeStore = {
  subscribe(cb: () => void) {
    sizeListeners.add(cb);
    return () => {
      sizeListeners.delete(cb);
    };
  },
  get() {
    try {
      return localStorage.getItem("ht-big") === "1";
    } catch {
      return false;
    }
  },
  set(v: boolean) {
    document.documentElement.classList.toggle("big", v);
    try {
      localStorage.setItem("ht-big", v ? "1" : "0");
    } catch {}
    sizeListeners.forEach((cb) => cb());
  },
};

export function TextSize() {
  const big = useSyncExternalStore(sizeStore.subscribe, sizeStore.get, () => false);
  const set = (v: boolean) => sizeStore.set(v);
  return (
    <span className="size-switch" role="group" aria-label="Text size">
      <button type="button" aria-pressed={!big} onClick={() => set(false)}>
        A
      </button>
      <button type="button" aria-pressed={big} onClick={() => set(true)}>
        A+
      </button>
    </span>
  );
}

export function MobileSheet() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="menu-btn" type="button" aria-label="Open menu">
          <Menu />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content className="msheet" id="sheet" aria-label="Main menu">
          <Dialog.Description className="sr">
            Site menu: doctors, services, booking and contact.
          </Dialog.Description>
          <div className="s-top">
            <Dialog.Title asChild>
              <b style={{ fontFamily: "var(--display)", fontSize: 22 }}>{SITE.shortName}</b>
            </Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close menu">
                <Close />
              </button>
            </Dialog.Close>
          </div>
          <nav aria-label="Menu">
            <Link href="/">Home<span aria-hidden="true">→</span></Link>
            <Link href="/services/">Services<span aria-hidden="true">→</span></Link>
            <Link href="/doctors/">Doctors<span aria-hidden="true">→</span></Link>
            <Link href="/hospital/">The hospital<span aria-hidden="true">→</span></Link>
            <Link href="/guides/">Patient guides<span aria-hidden="true">→</span></Link>
            <Link href="/contact/">Contact<span aria-hidden="true">→</span></Link>
            <div className="s-sub">
              <p className="mm-h">Doctors</p>
              {DOCTORS.map((dr) => (
                <a className="mm-item" href={dr.href} key={dr.href}>
                  <span className="mm-ava">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={dr.avatar} alt="" {...imgDims(dr.avatar)} />
                  </span>
                  <span>
                    <b>{dr.name}</b>
                    <small>{dr.unit}</small>
                  </span>
                </a>
              ))}
            </div>
            <div className="s-sub">
              <p className="mm-h">Services</p>
              {[...GUT_UNIT.slice(0, 4), ...WOMENS_UNIT.slice(0, 3)].map((s) => (
                <a className="mm-item" href={s.href} key={s.href}>
                  <span className="mm-ico">
                    <Spot k={s.icon} cls="mi" draw={false} />
                  </span>
                  <span>
                    <b>{s.title}</b>
                  </span>
                </a>
              ))}
            </div>
          </nav>
          <div className="s-cta">
            <a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
              Book on WhatsApp
            </a>
            <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
              <Phone />
              Call {SITE.phones[0].label}
            </a>
            <small>
              {OPD_LABEL} {!OPD_HOURS_CONFIRM && <Confirm>hours</Confirm>}
            </small>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function ServicesPanel() {
  return (
    <div className="mm-grid">
      <div>
        <p className="mm-h">Gut unit · Dr. Kanwal Jeet Singh</p>
        {GUT_UNIT.slice(0, 5).map((s) => (
          <a className="mm-item" href={s.href} key={s.href}>
            <span className="mm-ico">
              <Spot k={s.icon} cls="mi" draw={false} />
            </span>
            <span>
              <b>{s.title}</b>
              <small>{s.sub}</small>
            </span>
          </a>
        ))}
      </div>
      <div>
        <p className="mm-h">Women&apos;s unit · Dr. Nivedita Singh</p>
        {WOMENS_UNIT.map((s) => (
          <a className="mm-item" href={s.href} key={s.href}>
            <span className="mm-ico">
              <Spot k={s.icon} cls="mi" draw={false} />
            </span>
            <span>
              <b>{s.title}</b>
              <small>{s.sub}</small>
            </span>
          </a>
        ))}
        <p className="mm-h" style={{ marginTop: 14 }}>
          Gut unit, continued
        </p>
        {GUT_UNIT.slice(5).map((s) => (
          <a className="mm-item" href={s.href} key={s.href}>
            <span className="mm-ico">
              <Spot k={s.icon} cls="mi" draw={false} />
            </span>
            <span>
              <b>{s.title}</b>
              <small>{s.sub}</small>
            </span>
          </a>
        ))}
      </div>
      <Link className="mm-feature" href="/services/">
        <span className="mm-feature-ill">
          <Spot k="gall" cls="mi" draw={false} />
          <Spot k="preg" cls="mi" draw={false} />
        </span>
        <b>All services</b>
        <small>Every condition and treatment, grouped by unit.</small>
        <span className="more">
          See all <Arrow size={18} />
        </span>
      </Link>
    </div>
  );
}

function DoctorsPanel() {
  return (
    <div className="mm-dr-grid">
      {DOCTORS.map((dr) => (
        <div className="mm-dr" key={dr.href} style={{ ["--dc" as string]: dr.color }}>
          <a className="mm-dr-top" href={dr.href}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dr.avatar} alt="" {...imgDims(dr.avatar)} />
            <span>
              <small>{dr.unit}</small>
              <b>{dr.name}</b>
              <em>{dr.role}</em>
            </span>
          </a>
          <div className="mm-dr-links">
            {dr.links.map((l) => (
              <a href={l.href} key={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <a className="mm-dr-more" href={dr.href}>
            Full profile <Arrow size={18} />
          </a>
        </div>
      ))}
      <Link className="mm-feature" href="/doctors/">
        <span className="mm-feature-ill">
          <Spot k="heart" cls="mi" draw={false} />
        </span>
        <b>Meet both doctors</b>
        <small>Two specialists, one roof, since {SITE.founded.year}.</small>
        <span className="more">
          The team <Arrow size={18} />
        </span>
      </Link>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState("");
  // W3C menubar pattern: Down Arrow on a closed trigger opens its panel and
  // moves focus to the first item inside it.
  const openFromKey = (value: string) => (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    setOpen(value);
    requestAnimationFrame(() => {
      const panel = document.querySelector<HTMLElement>("nav.main .mm");
      (panel?.querySelector<HTMLElement>("a,button") ?? panel)?.focus();
    });
  };
  return (
    <>
      <div className="utility">
        <div className="wrap">
          <span>
            Medical emergency? Call <b>108</b> or <b>112</b>
          </span>
          <div className="u-right">
            <span>
              {OPD_LABEL} {!OPD_HOURS_CONFIRM && <Confirm>hours</Confirm>}
            </span>
            <a href={`tel:${SITE.phones[0].tel}`}>{SITE.phones[0].label}</a>
            <TextSize />
          </div>
        </div>
      </div>
      <header className="site" id="hdr">
        <div className="wrap">
          <Link className="brand" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src="/images/brand/logo-emblem.svg" alt="" width="48" height="61" />
            <div>
              <b>{SITE.shortName}</b>
              <span>{SITE.tagline}</span>
            </div>
          </Link>
          <NavigationMenu.Root
            className="main"
            aria-label="Main"
            delayDuration={120}
            skipDelayDuration={220}
            value={open}
            onValueChange={setOpen}
          >
            <NavigationMenu.List>
              <NavigationMenu.Item className="dd" value="svc">
                <NavigationMenu.Trigger className="dd-btn" onKeyDown={openFromKey("svc")}>
                  Services
                  <ChevronDown />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="mm">
                  <ServicesPanel />
                </NavigationMenu.Content>
              </NavigationMenu.Item>
              <NavigationMenu.Item className="dd" value="dr">
                <NavigationMenu.Trigger className="dd-btn" onKeyDown={openFromKey("dr")}>
                  Doctors
                  <ChevronDown />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="mm mm-narrow">
                  <DoctorsPanel />
                </NavigationMenu.Content>
              </NavigationMenu.Item>
              {MAIN_LINKS.map((l) => (
                <NavigationMenu.Item key={l.href}>
                  <NavigationMenu.Link asChild>
                    <Link href={l.href}>{l.label}</Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>
          <a className="btn primary hdr-book" href={bookUrl()} target="_blank" rel="noopener">
            Book a consultation{" "}
            <span className="end">
              <Arrow />
            </span>
          </a>
          <MobileSheet />
        </div>
      </header>
    </>
  );
}
