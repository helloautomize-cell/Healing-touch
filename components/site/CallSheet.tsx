"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { SITE } from "@/lib/site-config";
import { Close, Phone } from "@/components/ui/icons";

// Lazy-mounted call-chooser sheet (see MobileSheet for the pattern).
export default function CallSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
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
  );
}
