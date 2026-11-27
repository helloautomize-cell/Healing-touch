"use client";

import { useEffect } from "react";
import { SITE } from "@/lib/site-config";
import { readBookingForm, bookingWhatsappUrl } from "@/lib/booking";
import { track } from "@/lib/analytics";

/**
 * Global decorative effects, ported from the preview's site.js.
 * All motion is decorative: content is real HTML and visible without JavaScript.
 * Everything is skipped under prefers-reduced-motion.
 */
export default function SiteEffects() {
  useEffect(() => {
    const d = document;
    const root = d.documentElement;
    root.classList.add("js");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const $ = (s: string, c?: Element | Document) => (c ?? d).querySelector(s);
    const $$ = (s: string, c?: Element | Document) => Array.from((c ?? d).querySelectorAll(s));
    const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
    // Defer non-critical setup (DOM surgery, pointer FX) off the first-paint path.
    const defer = (fn: () => void) => {
      const ric = (
        window as Window & {
          requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
        }
      ).requestIdleCallback;
      if (ric) ric(fn, { timeout: 1500 });
      else setTimeout(fn, 150);
    };
    const afterCritical = (fn: () => void) => {
      const run = () => defer(fn);
      if (d.readyState === "complete") run();
      else addEventListener("load", run, { once: true });
    };

    /* ---------- scroll loop: progress bar, header state, registered tickers ---------- */
    const prog = $("#progress");
    const hdr = $("#hdr");
    const tickers: (() => void)[] = [];
    function frame() {
      const h = root.scrollHeight - innerHeight;
      if (prog) (prog as HTMLElement).style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      if (hdr) hdr.classList.toggle("scrolled", scrollY > 30);
      tickers.forEach((f) => f());
    }
    let queued = false;
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          frame();
        });
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", frame);

    afterCritical(() => {
      /* ---------- reveals: fade-up once, waterfall cascade ---------- */
      $$("[data-cascade]").forEach((p) => {
        const step = +(p.getAttribute("data-cascade") || 90);
        Array.from(p.children).forEach((c, i) => {
          c.classList.add("fall");
          (c as HTMLElement).style.setProperty("--i", String(i));
          (c as HTMLElement).style.setProperty("--step", `${step}ms`);
        });
      });
      const rv = $$(".reveal,.fall,.wipe,.draw,.rule-draw,[data-count]");
      const count = (el: Element) => {
        const to = +(el.getAttribute("data-count") || 0);
        const from = +(el.getAttribute("data-from") || 0);
        let t0: number | null = null;
        const dur = 1400;
        const f = (t: number) => {
          if (!t0) t0 = t;
          let p = clamp((t - t0) / dur, 0, 1);
          p = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(from + (to - from) * p));
          if (p < 1) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      };
      // years since founding, real arithmetic
      $$("[data-years-since]").forEach((el) => {
        const p = (el.getAttribute("data-years-since") || `${SITE.founded.year}-${SITE.founded.month}`).split("-");
        const now = new Date();
        let y = now.getFullYear() - +p[0];
        if (now.getMonth() + 1 < +p[1]) y--;
        el.setAttribute("data-count", String(y));
        el.textContent = String(y);
      });
      if ("IntersectionObserver" in window && !reduce) {
        const tops = rv.map((el) => el.getBoundingClientRect().top);
        rv.forEach((el, i) => {
          if (tops[i] > innerHeight * 0.92) el.classList.add("pre");
        });
        const io = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                const el = e.target;
                el.classList.remove("pre");
                el.classList.add("in");
                io.unobserve(el);
                if (el.hasAttribute("data-count")) count(el);
              }
            });
          },
          { rootMargin: "0px 0px -8% 0px" },
        );
        rv.forEach((el) => io.observe(el));
        setTimeout(() => rv.forEach((el) => (el.classList.remove("pre"), el.classList.add("in"))), 9000);
      } else {
        rv.forEach((el) => el.classList.add("in"));
        if (reduce) $$("[data-count]").forEach((el) => (el.textContent = el.getAttribute("data-count")));
      }

    });

    /* ---------- parallax photos ---------- */
    const px = $$("[data-parallax]");
    if (px.length && !reduce) {
      tickers.push(() => {
        const rects = px.map((el) => el.parentElement!.getBoundingClientRect());
        px.forEach((el, i) => {
          const r = rects[i];
          if (r.bottom < 0 || r.top > innerHeight) return;
          const s = +(el.getAttribute("data-parallax") || 0.12);
          const c = r.top + r.height / 2 - innerHeight / 2;
          (el as HTMLElement).style.transform = `translate3d(0,${(-c * s).toFixed(1)}px,0) scale(1.14)`;
        });
      });
    }

    /* ---------- scroll-lit words ---------- */
    defer(() => $$(".scrub").forEach((p) => {
      if (reduce) return;
      const walker = d.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      let n: Node | null;
      while ((n = walker.nextNode())) nodes.push(n as Text);
      nodes.forEach((tn) => {
        const frag = d.createDocumentFragment();
        tn.textContent!.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) frag.appendChild(d.createTextNode(w));
          else {
            const s = d.createElement("span");
            s.className = "w";
            s.textContent = w;
            frag.appendChild(s);
          }
        });
        tn.parentNode!.replaceChild(frag, tn);
      });
      const ws = $$(".w", p);
      tickers.push(() => {
        const r = p.getBoundingClientRect();
        const start = innerHeight * 0.85;
        const end = innerHeight * 0.35;
        const pr = clamp((start - r.top) / (start - end + r.height * 0.6), 0, 1);
        const lit = Math.round(pr * ws.length);
        ws.forEach((w, i) => w.classList.toggle("lit", i < lit));
      });
    }));

    /* ---------- stacking cards ---------- */
    $$(".stack").forEach((st) => {
      if (reduce) return;
      const cards = $$(".stack-card", st) as HTMLElement[];
      tickers.push(() => {
        if (innerWidth < 900) {
          cards.forEach((c) => (c.style.transform = ""));
          return;
        }
        const rects = cards.map((c) => c.getBoundingClientRect());
        const tops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 100);
        cards.forEach((c, i) => {
          const r = rects[i + 1];
          if (!r) {
            c.style.transform = "";
            return;
          }
          const p = clamp(1 - (r.top - tops[i]) / innerHeight, 0, 1);
          c.style.transform = `scale(${(1 - p * 0.06).toFixed(3)})`;
          c.style.filter = `brightness(${(1 - p * 0.08).toFixed(3)})`;
        });
      });
    });

    /* ---------- sideways pinned scroll ---------- */
    const hPairs = $$(".hscroll")
      .map((w) => {
        const row = $(".h-row", w) as HTMLElement | null;
        return row ? ([w as HTMLElement, row] as [HTMLElement, HTMLElement]) : null;
      })
      .filter((p): p is [HTMLElement, HTMLElement] => !!p);
    if (hPairs.length) {
      const size = () => {
        if (reduce || innerWidth < 900) {
          hPairs.forEach(([w, row]) => {
            w.style.height = "";
            row.style.transform = "";
            w.classList.add("off");
          });
          return;
        }
        const widths = hPairs.map(([, row]) => row.scrollWidth);
        hPairs.forEach(([w], i) => {
          w.classList.remove("off");
          w.style.height = `${widths[i] - innerWidth + innerHeight + 80}px`;
        });
      };
      afterCritical(size);
      addEventListener("resize", size);
      hPairs.forEach(([w, row]) => {
        tickers.push(() => {
          if (w.classList.contains("off")) return;
          const r = w.getBoundingClientRect();
          const total = w.offsetHeight - innerHeight;
          const p = clamp(-r.top / total, 0, 1);
          row.style.transform = `translate3d(${(-p * (row.scrollWidth - innerWidth + 64)).toFixed(1)}px,0,0)`;
          const bar = $(".h-bar i", w) as HTMLElement | null;
          if (bar) bar.style.width = `${p * 100}%`;
        });
      });
    }

    /* ---------- spotlight, glow, tilt, magnetic ---------- */
    if (fine && !reduce) defer(() => {
      $$(".spot-light,.glowy").forEach((p) => {
        p.addEventListener("pointermove", (e) => {
          const r = p.getBoundingClientRect();
          const pe = e as PointerEvent;
          (p as HTMLElement).style.setProperty("--mx", `${pe.clientX - r.left}px`);
          (p as HTMLElement).style.setProperty("--my", `${pe.clientY - r.top}px`);
        });
      });
      $$(".tilt").forEach((c) => {
        const el = c as HTMLElement;
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const pe = e as PointerEvent;
          const x = (pe.clientX - r.left) / r.width - 0.5;
          const y = (pe.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg) translateY(-4px)`;
        });
        el.addEventListener("pointerleave", () => (el.style.transform = ""));
      });
      $$(".btn.primary").forEach((b) => {
        const el = b as HTMLElement;
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const pe = e as PointerEvent;
          el.style.transform = `translate(${((pe.clientX - r.left - r.width / 2) * 0.12).toFixed(1)}px,${((pe.clientY - r.top - r.height / 2) * 0.2).toFixed(1)}px)`;
        });
        el.addEventListener("pointerleave", () => (el.style.transform = ""));
      });
    });

    /* ---------- doctor spreads reveal ---------- */
    const drs = $$(".drx,.dr3");
    if (drs.length) {
      if (reduce || !("IntersectionObserver" in window)) {
        drs.forEach((x) => x.classList.add("on"));
      } else {
        const io = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("on");
                io.unobserve(e.target);
              }
            });
          },
          { threshold: 0.22 },
        );
        drs.forEach((x) => io.observe(x));
      }
    }

    /* ---------- OPD lists: highlight today ---------- */
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })).getDay();
    $$(".opd-week span[data-day]").forEach((chip) => {
      if ((chip as HTMLElement).dataset.day === dayNames[today]) chip.classList.add("today");
    });
    $$(".opd li[data-days]").forEach((li) => {
      const days = ((li as HTMLElement).dataset.days ?? "").split(",").flatMap((t) => {
        const [a, b] = t.split("-").map(Number);
        return b === undefined ? [a] : Array.from({ length: b - a + 1 }, (_, i) => a + i);
      });
      if (days.includes(today)) li.classList.add("today");
    });

    /* ---------- table of contents highlight ---------- */
    const toc = $$(".toc a") as HTMLElement[];
    if (toc.length && "IntersectionObserver" in window) {
      const secs = toc
        .map((a) => $(a.getAttribute("href") ?? ""))
        .filter((s): s is Element => !!s);
      const tio = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              toc.forEach((a) =>
                a.classList.toggle("on", a.getAttribute("href") === `#${(e.target as HTMLElement).id}`),
              );
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px" },
      );
      secs.forEach((s) => tio.observe(s));
    }

    /* ---------- years ring ---------- */
    $$(".yr-ring").forEach((r) => {
      const holder = $("[data-years-since]");
      const y = +(holder?.getAttribute("data-count") || 15);
      const ln = r.querySelector(".ln") as SVGPathElement | null;
      if (!ln) return;
      const off = 1 - Math.min(y / 25, 1);
      ln.style.strokeDashoffset = reduce ? String(off) : "1";
      if (!reduce && "IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                ln.style.strokeDashoffset = String(off);
                io.disconnect();
              }
            });
          },
          { threshold: 0.4 },
        );
        io.observe(r);
      }
    });

    /* ---------- WhatsApp booking form (kit Part 9.1) ---------- */
    const bf = $("#bookForm") as HTMLFormElement | null;
    if (bf) {
      // booking context prefill: /contact/?u=<unit>&r=<reason>#book
      const q = new URLSearchParams(location.search);
      const uSel = bf.querySelector<HTMLSelectElement>('select[name="unit"]');
      const rSel = bf.querySelector<HTMLSelectElement>('select[name="reason"]');
      const u = q.get("u");
      const r = q.get("r");
      if (u && uSel) uSel.value = u;
      if (r && rSel) {
        if (![...rSel.options].some((o) => o.value === r)) {
          const o = d.createElement("option");
          o.value = o.textContent = r;
          rSel.appendChild(o);
        }
        rSel.value = r;
      }
      // under-18: reveal the guardian row and make it required
      const u18 = bf.querySelector<HTMLInputElement>('input[name="under18"]');
      const gRow = $("#guardianRow") as HTMLElement | null;
      const gInput = bf.querySelector<HTMLInputElement>('input[name="guardian"]');
      const syncU18 = () => {
        if (!gRow || !u18 || !gInput) return;
        gRow.hidden = !u18.checked;
        gInput.required = u18.checked;
      };
      u18?.addEventListener("change", syncU18);
      syncU18();

      bf.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(bf);
        if (fd.get("company")) return; // honeypot: silently ignore
        const { values, errors } = readBookingForm(fd);
        $$(".err", bf).forEach((x) => (x.textContent = ""));
        const entries = Object.entries(errors) as [string, string][];
        if (entries.length) {
          entries.forEach(([k, msg]) => {
            const el = $(`#err-${k}`, bf);
            if (el) el.textContent = msg;
          });
          // error summary with focus + links to each field (kit 9.1)
          let sum = $(".err-summary", bf.parentElement!) as HTMLElement | null;
          if (!sum) {
            sum = d.createElement("div");
            sum.className = "err-summary";
            sum.setAttribute("role", "alert");
            sum.tabIndex = -1;
            bf.parentElement!.insertBefore(sum, bf);
          }
          sum.innerHTML =
            "<b>Please check:</b> " +
            entries.map(([k, m]) => `<a href="#err-${k}">${m}</a>`).join(" ");
          sum.focus();
          return;
        }
        $(".err-summary", bf.parentElement!)?.remove();
        const url = bookingWhatsappUrl(values);
        const send = $("#bookSend") as HTMLAnchorElement | null;
        if (send) send.href = url;
        // open synchronously inside the submit handler: keeps the user
        // gesture so popup blockers stay quiet (kit Part 9 pitfalls)
        if (matchMedia("(pointer: coarse)").matches || innerWidth < 900) {
          location.href = url;
        } else if (!window.open(url, "_blank")) {
          location.href = url;
        }
        track("whatsapp_click", { placement: "booking_form" });
        track("generate_lead", { form_type: "booking_whatsapp" });
        bf.hidden = true;
        const sent = $("#bookSent") as HTMLElement | null;
        if (sent) {
          sent.hidden = false;
          sent.focus();
        }
      });
      // "Edit details" brings the filled form back (kit 9.1 sent state)
      const sent = $("#bookSent") as HTMLElement | null;
      sent?.addEventListener("click", (e) => {
        if (!(e.target as HTMLElement).closest("[data-edit-book]")) return;
        sent.hidden = true;
        bf.hidden = false;
        bf.querySelector("input")?.focus();
      });
    }

    /* ---------- analytics click events (consent-gated via gtag) ---------- */
    const onClickTrack = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (!href) return;
      const where = a.closest("header")
        ? "header"
        : a.closest("footer")
          ? "footer"
          : a.closest(".mbar")
            ? "mobile_bar"
            : a.closest("section")?.id || "body";
      if (href.startsWith("tel:")) track("call_click", { placement: where });
      else if (href.includes("wa.me"))
        track(/book|consult|appointment/i.test(a.textContent || "") ? "book_click" : "whatsapp_click", {
          placement: where,
        });
      else if (/google\.com\/maps|maps\.google/.test(href))
        track("directions_click", { placement: where });
    };
    d.addEventListener("click", onClickTrack);

    afterCritical(frame);
    return () => {
      d.removeEventListener("click", onClickTrack);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", frame);
    };
  }, []);

  return <div className="progress" id="progress" aria-hidden="true"></div>;
}
