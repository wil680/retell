import { NavLink, useLocation } from "react-router";
import "./SettingsNav.css";

export function SettingsNav() {
  const { state } = useLocation();

  return (
    <nav className="settings-nav" aria-label="Settings">
      <NavLink to="/settings/profile" state={state} replace>
        Profile
      </NavLink>
      <NavLink to="/settings/apps" state={state} replace>
        Configure Apps
      </NavLink>
    </nav>
  );
}
