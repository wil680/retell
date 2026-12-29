import type { ReactNode } from "react";
import "../pages/Incidents.css";
import { Logo } from "./Logo";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      <header className="incidents-header">
        <Logo />
      </header>
      <main className="incidents">{children}</main>
    </div>
  );
}
