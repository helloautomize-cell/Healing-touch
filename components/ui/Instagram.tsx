import { SITE } from "@/lib/site-config";

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Inline Instagram link with icon, for light backgrounds. */
export function InstagramLink() {
  if (!SITE.profiles.instagram) return null;
  return (
    <a className="ig-link" href={SITE.profiles.instagram} target="_blank" rel="noopener">
      <InstagramIcon />
      {SITE.profiles.instagramHandle}
    </a>
  );
}

/** Footer chip on the dark panel. */
export function InstagramChip() {
  if (!SITE.profiles.instagram) return null;
  return (
    <a
      className="f-social"
      href={SITE.profiles.instagram}
      target="_blank"
      rel="noopener"
      aria-label={`${SITE.name} on Instagram (opens in a new tab)`}
    >
      <span className="f-social-ico">
        <InstagramIcon />
      </span>
      <span>
        <small>Follow the hospital</small>
        <b>{SITE.profiles.instagramHandle}</b>
      </span>
    </a>
  );
}
