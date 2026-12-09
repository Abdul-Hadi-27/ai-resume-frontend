import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "./logout-button.scss";

const LogoutButton = () => {
  const { handleLogout } = useAuth();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const onLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setError("");
    try {
      await handleLogout();
      navigate("/login", { replace: true });
    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="logout-action">
      <button
        className="logout-button"
        type="button"
        onClick={onLogout}
        disabled={isLoggingOut}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8M12.5 6.5 16 10l-3.5 3.5M7 10h9" />
        </svg>
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>
      {error && (
        <p className="logout-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default LogoutButton;
