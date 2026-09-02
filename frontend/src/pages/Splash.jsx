import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-page">
      <div className="splash-bubble splash-bubble-1"></div>
      <div className="splash-bubble splash-bubble-2"></div>
      <div className="splash-bubble splash-bubble-3"></div>

      <div className="splash-content">
        <div className="splash-logo">
          📝
        </div>

        <h1>NoteNest</h1>

        <p>
          Your thoughts. Your notes. Your space.
        </p>

        <div className="splash-loader">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default Splash;