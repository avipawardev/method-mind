import { companyInfo, type CompanyId } from "../data/companies";

export function BrainMark() {
  return (
    <svg className="brain" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.2 4.8A2.7 2.7 0 0 0 6.6 7.2 2.5 2.5 0 0 0 4.4 9.6c0 1 .6 1.9 1.5 2.3a2.4 2.4 0 0 0 1.1 2.6A2.8 2.8 0 0 0 10 17.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.8 4.8A2.7 2.7 0 0 1 17.4 7.2 2.5 2.5 0 0 1 19.6 9.6c0 1-.6 1.9-1.5 2.3a2.4 2.4 0 0 1-1.1 2.6A2.8 2.8 0 0 1 14 17.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 4.6v12.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.1 8.8c.5.4.9 1.1.8 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.9 8.8c-.5.4-.9 1.1-.8 1.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CompanyMarks({ ids }: { ids?: CompanyId[] }) {
  if (!ids || ids.length === 0) return null;
  const shown = ids.slice(0, 4);
  const extra = ids.slice(4);
  return (
    <span className="company-marks">
      {shown.map((id) => (
        <span key={id} className={`company-mark ${id}`} title={`Often asked at ${companyInfo[id].name}`}>
          {id === "microsoft" ? <MicrosoftMark /> : <b>{companyInfo[id].mark}</b>}
        </span>
      ))}
      {extra.length > 0 ? (
        <span className="company-mark more" title={extra.map((id) => companyInfo[id].name).join(", ")}>
          +{extra.length}
        </span>
      ) : null}
    </span>
  );
}

function MicrosoftMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1" y="1" width="6" height="6" fill="#f25022" />
      <rect x="9" y="1" width="6" height="6" fill="#7fba00" />
      <rect x="1" y="9" width="6" height="6" fill="#00a4ef" />
      <rect x="9" y="9" width="6" height="6" fill="#ffb900" />
    </svg>
  );
}

export function PlatformGlyph({ kind }: { kind: "leetcode" | "youtube" | "gfg" }) {
  if (kind === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M9.2 7.6v8.8l7.4-4.4-7.4-4.4Z" />
      </svg>
    );
  }
  if (kind === "gfg") return <b>g</b>;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M13.8 4.6 7.2 12l6.6 7.4-1.7 1.5L3.8 12l8.3-8.9 1.7 1.5Zm3.1 3.2h2.3v8.4h-2.3V7.8Z" />
    </svg>
  );
}

export function BulbIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3.2a5.6 5.6 0 0 0-3 10.3c.4.3.6.7.7 1.1v.5h4.6v-.5c.1-.4.3-.8.7-1.1A5.6 5.6 0 0 0 12 3.2Zm-1.8 13.2h3.6v1.1h-3.6v-1.1Zm.5 1.8h2.6v1.3h-2.6v-1.3Z"
      />
    </svg>
  );
}

export function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        d="M7 3.8h10a1 1 0 0 1 1 1V20.2l-6-3.2-6 3.2V4.8a1 1 0 0 1 1-1Z"
      />
    </svg>
  );
}
