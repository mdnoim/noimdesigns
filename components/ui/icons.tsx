type P = React.SVGProps<SVGSVGElement>;
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const ArrowLeft = (p: P) => (
  <svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
);
export const Check = (p: P) => (
  <svg {...base} {...p}><path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Plus = (p: P) => (
  <svg {...base} {...p}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
);
export const Play = (p: P) => (
  <svg {...base} {...p}><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg>
);
/** Pointing hand / "click" cursor */
export const Click = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 11.5V5.2a1.7 1.7 0 0 1 3.4 0v5.3m0-.8a1.7 1.7 0 0 1 3.4 0v1m0-.2a1.7 1.7 0 0 1 3.2.8v3.4a6 6 0 0 1-6 6h-.9a6 6 0 0 1-4.6-2.2L4.4 15a1.7 1.7 0 0 1 2.5-2.3L9 14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.5 4.5 3 3M8 2.2V1M2.2 8H1" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);
export const Menu = (p: P) => (
  <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
);
export const WhatsApp = (p: P) => (
  <svg {...base} {...p}><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" /></svg>
);
export const LinkedIn = (p: P) => (
  <svg {...base} {...p}><path fill="currentColor" d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.7-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Zm1.8 13.1H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" /></svg>
);
export const Instagram = (p: P) => (
  <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></svg>
);
export const Facebook = (p: P) => (
  <svg {...base} {...p}><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a20 20 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21h3.1Z" /></svg>
);
export const Behance = (p: P) => (
  <svg {...base} {...p}><path fill="currentColor" d="M8.2 11.4c.8-.4 1.3-1.1 1.3-2.2C9.5 7 7.9 6 5.9 6H1v12h5c2.2 0 4.2-1 4.2-3.5 0-1.5-.7-2.6-2-3.1ZM3.3 8h2.2c.8 0 1.6.2 1.6 1.2 0 .9-.6 1.3-1.4 1.3H3.3V8Zm2.5 8H3.3v-3.2h2.6c1 0 1.7.5 1.7 1.6 0 1.2-.8 1.6-1.8 1.6ZM20.6 8.3h-5.5V7h5.5v1.3Zm2.4 6.2c0-2.7-1.6-4.9-4.4-4.9-2.8 0-4.6 2.1-4.6 4.8 0 2.8 1.7 4.7 4.6 4.7 2.1 0 3.5-1 4.2-3h-2.2c-.2.8-1.2 1.1-1.9 1.1-1.4 0-2.1-.8-2.1-2.2H23v-.5Zm-6.5-1.1c.1-1.1.8-1.8 2-1.8s1.8.7 1.9 1.8h-3.9Z" /></svg>
);

export const SocialIcon = ({ name, ...p }: P & { name: string }) => {
  const map: Record<string, (p: P) => React.ReactElement> = { instagram: Instagram, facebook: Facebook, behance: Behance, linkedin: LinkedIn, whatsapp: WhatsApp };
  const C = map[name];
  return C ? <C {...p} /> : null;
};
