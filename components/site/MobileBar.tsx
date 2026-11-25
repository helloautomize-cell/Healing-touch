"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { SITE } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import { bookingContextFor } from "@/lib/booking-context";
import { Calendar, Close, Phone, WhatsApp } from "@/components/ui/icons";

const FIELD = "input,textarea,select,[contenteditable='true']";

/**
 * Book / Call / WhatsApp bar below 1024px, safe-area padded (M2 3.1).
 * Call opens a chooser when there is more than one number. The bar hides
 * while a form field has focus so it never covers what is being typed.
 */
export default function MobileBar() {
  const [typing, setTyping] = useState(false);
  const [ctx, setCtx] = useState<{ unit: string; reason: string } | undefined>();
  const [title, setTitle] = useState("");
  useEffect(() => {
    const t = setTimeout(() => {
      setCtx(bookingContextFor(location.pathname));
      setTitle(document.title.replace(/ \| Healing Touch Hospital.*$/, ""));
    }, 0);
    const check = () => {
      const ae = document.activeElement as HTMLElement | null;
      setTyping(
        !!ae?.matches?.(FIELD) ||
          !!(ae && (ae.id === "bookSent" || ae.closest?.("#bookSent"))),
      );
    };
    const onOut = () => setTimeout(check, 0);
    document.addEventListener("focusin", check);
    document.addEventListener("focusout", onOut);
    return () => {
      clearTimeout(t);
      document.removeEventListener("focusin", check);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  return (
    <>
      <nav className="mbar" aria-label="Quick actions" hidden={typing}>
        <a
          href={
            ctx
              ? `/contact/?u=${encodeURIComponent(ctx.unit)}${ctx.reason ? `&r=${encodeURIComponent(ctx.reason)}` : ""}#book`
              : "/contact/#book"
          }
        >
          <Calendar />
          Book
        </a>
        {SITE.phones.length <= 1 ? (
          <a href={`tel:${SITE.phones[0].tel}`}>
            <Phone />
            Call
          </a>
        ) : (
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button">
                <Phone />
                Call
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="cs-ov" />
              <Dialog.Content className="cs" aria-label="Call the hospital">
                <Dialog.Title>Call the hospital</Dialog.Title>
                <Dialog.Description className="sr">
                  Choose which number to call.
                </Dialog.Description>
                <div className="cs-nums">
                  {SITE.phones.map((p, i) => (
                    <a key={p.tel} href={`tel:${p.tel}`}>
                      <Phone />
                      <span>
                        <b>{p.label}</b>
                        <small>{i === 0 ? "Main line" : "Second line"}</small>
                      </span>
                    </a>
                  ))}
                </div>
                <Dialog.Close asChild>
                  <button type="button" className="btn" aria-label="Close">
                    <Close />
                    Close
                  </button>
                </Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        )}
        <a
          href={bookUrl(title || undefined)}
          target="_blank"
          rel="noopener"
        >
          <WhatsApp />
          WhatsApp
        </a>
      </nav>
    </>
  );
}
