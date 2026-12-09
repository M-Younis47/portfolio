import type { ServiceIcon as ServiceIconName } from "@/lib/content";

const PATHS: Record<ServiceIconName, React.ReactNode> = {
  app: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  rocket: (
    <>
      <path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2-.1-2.8-.8-.8-2.1-.8-2.9-.2z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </>
  ),
  bag: (
    <>
      <path d="M6 7h12l-1 13H7z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </>
  ),
  link: (
    <>
      <path d="M9 15l6-6" />
      <path d="M11 6l1-1a4 4 0 0 1 6 6l-1 1" />
      <path d="M13 18l-1 1a4 4 0 0 1-6-6l1-1" />
    </>
  ),
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
};

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg className="svc-glyph" viewBox="0 0 24 24" width="24" height="24" aria-hidden focusable="false">
      {PATHS[name]}
    </svg>
  );
}

export function Check() {
  return (
    <svg className="check" viewBox="0 0 20 20" width="20" height="20" aria-hidden focusable="false">
      <path d="m4 10 4 4 8-8" />
    </svg>
  );
}

export function Plus() {
  return (
    <svg className="plus-glyph" viewBox="0 0 14 14" width="14" height="14" aria-hidden focusable="false">
      <path d="M7 1v12M1 7h12" />
    </svg>
  );
}
