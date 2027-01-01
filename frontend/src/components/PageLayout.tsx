import type { ReactNode } from "react";
import { FaGear } from "react-icons/fa6";
import { Link } from "react-router";
import "../pages/Incidents.css";
import { Logo } from "./Logo";

type Props = {
  children: ReactNode;
  nav?: ReactNode;
};

export function PageLayout({ children, nav }: Props) {
  return (
    <div className="page">
      <header className="incidents-header">
        <Logo />
        <Link className="settings-link" to="/settings" aria-label="Settings">
          <FaGear aria-hidden="true" />
        </Link>
      </header>
      <div className="page-body">
        {nav}
        <main className="incidents">{children}</main>
      </div>
    </div>
  );
}
