"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { SITE, OPD_LABEL, OPD_HOURS_CONFIRM } from "@/lib/site-config";
import { GUT_UNIT, WOMENS_UNIT, DOCTORS } from "@/lib/nav";
import { bookUrl } from "@/lib/whatsapp";
import { imgDims } from "@/lib/img-dims";
import { Spot } from "@/components/illustrations";
import { Close, Phone } from "@/components/ui/icons";
import { Confirm } from "@/components/ui/Confirm";

// Lazy-mounted navigation sheet: the Radix Dialog code loads on first
// open instead of with every page's initial JS bundle.
export default function Sheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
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
