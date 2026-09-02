import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setUser(response.data.user);
      }
    } catch (error) {
      console.error("Profile error:", error);

      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          Loading profile... 🌿
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-bubble profile-bubble-1"></div>
      <div className="profile-bubble profile-bubble-2"></div>

      <div className="profile-container">
        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Notes
        </button>

        <div className="profile-card">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase() || "A"}
          </div>

          <h1>{user?.name || "User"}</h1>

          <p className="profile-subtitle">
            Your account details
          </p>

          <div className="profile-details">
            <div className="detail-item">
              <span className="detail-icon">👤</span>

              <div>
                <small>Name</small>
                <strong>{user?.name}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span className="detail-icon">✉️</span>

              <div>
                <small>Email</small>
                <strong>{user?.email}</strong>
              </div>
            </div>

            <div className="detail-item">
              <span className="detail-icon">🆔</span>

              <div>
                <small>User ID</small>
                <strong>{user?.id}</strong>
              </div>
            </div>

            {user?.created_at && (
              <div className="detail-item">
                <span className="detail-icon">📅</span>

                <div>
                  <small>Member since</small>
                  <strong>
                    {new Date(
                      user.created_at
                    ).toLocaleDateString()}
                  </strong>
                </div>
              </div>
            )}
          </div>

          <button
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;