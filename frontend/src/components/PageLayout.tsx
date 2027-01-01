import type { ReactNode } from "react";
import "../pages/Incidents.css";
import { Logo } from "./Logo";
import { SettingsButton } from "./SettingsButton";

type Props = {
  children: ReactNode;
  nav?: ReactNode;
};

export function PageLayout({ children, nav }: Props) {
  return (
    <div className="page">
      <header className="incidents-header">
        <Logo />
        <SettingsButton />
      </header>
      <div className="page-body">
        {nav}
        <main className="incidents">{children}</main>
      </div>
    </div>
  );
}
