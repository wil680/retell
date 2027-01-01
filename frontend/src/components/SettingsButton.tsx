import { FaGear, FaXmark } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router";
import "./SettingsButton.css";

export function SettingsButton() {
  const { pathname, state } = useLocation();
  const navigate = useNavigate();

  function close() {
    if (state?.openedFromApp) {
      navigate(-1);
    } else {
      navigate("/incidents", { replace: true });
    }
  }

  if (pathname.startsWith("/settings")) {
    return (
      <button
        className="settings-button"
        type="button"
        aria-label="Close settings"
        onClick={close}
      >
        <FaXmark aria-hidden="true" />
      </button>
    );
  }

  return (
    <Link
      className="settings-button"
      to="/settings/profile"
      state={{ openedFromApp: true }}
      aria-label="Settings"
    >
      <FaGear aria-hidden="true" />
    </Link>
  );
}
