// Remounts on every navigation, so each page fades and rises in (CSS only: no waiting on JavaScript, and the
// reduced-motion rule in globals.css turns it off). The fill mode drops the transform once it ends.
// Last changed: 2026-12-03

export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
