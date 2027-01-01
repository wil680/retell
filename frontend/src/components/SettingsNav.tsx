import { NavLink } from "react-router";
import "./SettingsNav.css";

export function SettingsNav() {
  return (
    <nav className="settings-nav" aria-label="Settings">
      <NavLink to="/settings/profile">Profile</NavLink>
      <NavLink to="/settings/apps">Configure Apps</NavLink>
    </nav>
  );
}
