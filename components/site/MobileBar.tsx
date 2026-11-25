"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SITE } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import { bookingContextFor } from "@/lib/booking-context";
import { Calendar, Phone, WhatsApp } from "@/components/ui/icons";

const FIELD = "input,textarea,select,[contenteditable='true']";

// Radix Dialog code loads on first open, not with the initial bundle.
const CallSheet = dynamic(() => import("./CallSheet"));

/**
 * Book / Call / WhatsApp bar below 1024px, safe-area padded (M2 3.1).
 * Call opens a chooser when there is more than one number. The bar hides
 * while a form field has focus so it never covers what is being typed.
 */
export default function MobileBar() {
  const [typing, setTyping] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const [callMounted, setCallMounted] = useState(false);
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
          <>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setCallMounted(true);
                setCallOpen(true);
              }}
            >
              <Phone />
              Call
            </button>
            {callMounted && <CallSheet open={callOpen} onOpenChange={setCallOpen} />}
          </>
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
