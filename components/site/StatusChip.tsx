"use client";

import { useState, useSyncExternalStore } from "react";
import { opdStatus, fmtHour, DAY_FULL, WEEK_ORDER, WEEK_START, WEEK_SPAN, OPD_SESSION_LABELS } from "@/lib/hours";
import { OPD_HOURS, OPD_HOURS_CONFIRM } from "@/lib/site-config";
import { Confirm } from "@/components/ui/Confirm";

// OPD status as an external store: a JSON snapshot recomputed once per minute.
let statusCache: string | null = null;
let statusMinute = -1;
function statusKey() {
  const m = Math.floor(Date.now() / 60000);
  if (statusCache === null || m !== statusMinute) {
    statusMinute = m;
    statusCache = JSON.stringify(opdStatus());
  }
  return statusCache;
}
function statusSubscribe(cb: () => void) {
  const t = setInterval(cb, 30000);
  return () => clearInterval(t);
}
function useOpdStatus() {
  const key = useSyncExternalStore(statusSubscribe, statusKey, () => "");
  return key ? (JSON.parse(key) as { open: boolean; until?: number }) : null;
}

/** Live OPD status chip ("Open now until 7 pm" / "Closed now"). */
export default function StatusChip({ long = false, id }: { long?: boolean; id?: string }) {
  const st = useOpdStatus();
  const open = st?.open ?? true;
  return (
    <span
      role="status"
      className={`status${st && !open ? " closed" : ""}`}
      id={id}
      {...(long ? { "data-long": true } : {})}
    >
      <span className="dot"></span>
      <strong>{st ? (open ? "Open now" : "Closed now") : "Open now"}</strong>
      <span>
        {st
          ? open
            ? st.until === 24
              ? `24 hours${long ? ", every day" : ""}`
              : `until ${fmtHour(st.until!)}`
            : `opens at the next OPD session`
          : `Open 24 hours`}
      </span>
      {!OPD_HOURS_CONFIRM && <Confirm>Example hours</Confirm>}
    </span>
  );
}

function istDay() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })).getDay();
}
const noSub = () => () => {};
const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** OPD week bar chart (Mon first) with hover/focus tips, like the preview. */
export function WeekChart() {
  const today = useSyncExternalStore(noSub, istDay, () => -1);
  const [tip, setTip] = useState("Point at a day to see the hours.");
  return (
    <>
      <div className="week" id="week">
        {WEEK_ORDER.map((i) => {
          const ranges = OPD_HOURS[i] ?? [];
          const show = () =>
            setTip(`${DAY_FULL[i]}: ${ranges.length ? `${OPD_SESSION_LABELS.map((l) => l.replace(" pm to ", " to ")).join(" and ")} (example)` : "closed"}`);
          return (
            <div
              key={i}
              className={`${i === today ? "today " : ""}${ranges.length ? "" : "off"}`}
              tabIndex={0}
              onMouseEnter={show}
              onFocus={show}
            >
              <span className="bar">
                {ranges.map(([a, b]) => (
                  <i
                    key={a}
                    style={{
                      top: `${((a - WEEK_START) / WEEK_SPAN) * 100}%`,
                      height: `${((b - a) / WEEK_SPAN) * 100}%`,
                    }}
                  />
                ))}
              </span>
              {DAY_SHORT[i]}
            </div>
          );
        })}
      </div>
      <p className="week-tip" id="weekTip" aria-live="polite">
        {tip}
      </p>
    </>
  );
}
