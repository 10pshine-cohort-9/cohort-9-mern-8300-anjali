
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    Authorization: `Bearer ${token}`,
  });

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadUser();
    loadNotes();
  }, []);

  // =========================
  // LOAD USER
  // =========================

  const loadUser = async () => {
    try {
      const response = await api.get("/users/me", {
        headers: getHeaders(),
      });

      if (response.data.success) {
        setUser(response.data.user);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }
    } catch (error) {
      console.error("User error:", error);

      // Fallback to saved user
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (parseError) {
          console.error("User parse error:", parseError);
        }
      }
    }
  };

  // =========================
  // LOAD NOTES
  // =========================

  const loadNotes = async () => {
    try {
      setLoading(true);

      const response = await api.get("/notes", {
        headers: getHeaders(),
      });

      if (response.data.success) {
        setNotes(response.data.notes || []);
      }
    } catch (error) {
      console.error("Notes error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // CREATE NOTE PAGE
  // =========================

  const openCreatePage = () => {
    navigate("/notes/new");
  };

  // =========================
  // EDIT NOTE PAGE
  // =========================

  const openEditPage = (note) => {
    navigate(`/notes/edit/${note.id}`);
  };

  // =========================
  // DELETE NOTE
  // =========================

  const handleDelete = async (noteId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/notes/${noteId}`, {
        headers: getHeaders(),
      });

      setNotes((currentNotes) =>
        currentNotes.filter(
          (note) => note.id !== noteId
        )
      );
    } catch (error) {
      console.error("Delete note error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete note."
      );
    }
  };

  // =========================
  // SEARCH
  // =========================

  const filteredNotes = notes.filter((note) => {
    const text =
      `${note.title} ${note.content || ""}`.toLowerCase();

    return text.includes(search.toLowerCase());
  });

  // =========================
  // UI
  // =========================

  return (
    <div className="dashboard-page">

      {/* =========================
          BACKGROUND BUBBLES
      ========================= */}

      <div className="dashboard-bubble bubble-a"></div>
      <div className="dashboard-bubble bubble-b"></div>
      <div className="dashboard-bubble bubble-c"></div>


      {/* =========================
          HEADER
      ========================= */}

      <header className="dashboard-header">

        <div>
          <p className="welcome-small">
            Welcome back 🌿
          </p>

          <h1>
            {user?.name || "My Notes"}
          </h1>

          <p className="header-subtitle">
            Keep your thoughts organized and close.
          </p>
        </div>


        {/* Profile */}

        <div className="header-actions">

          <button
            className="profile-btn"
            onClick={() => navigate("/profile")}
            title="My Profile"
          >
            {user?.name
              ?.charAt(0)
              .toUpperCase() || "A"}
          </button>

        </div>

      </header>


      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="dashboard-content">


        {/* Notes Topbar */}

        <div className="notes-topbar">

          <div>

            <h2>
              Your Notes
            </h2>

            <span>
              {notes.length}{" "}
              {notes.length === 1
                ? "note"
                : "notes"}
            </span>

          </div>


          {/* Add Note */}

          <button
            className="add-note-btn"
            onClick={openCreatePage}
          >
            <span>+</span>
            Add Note
          </button>

        </div>


        {/* =========================
            SEARCH
        ========================= */}

        <div className="search-box">

          <span>⌕</span>

          <input
            type="text"
            placeholder="Search your notes..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        {/* =========================
            LOADING
        ========================= */}

        {loading ? (

          <div className="empty-notes">

            <div className="empty-icon">
              🌿
            </div>

            <h3>
              Loading your notes...
            </h3>

            <p>
              Please wait a moment.
            </p>

          </div>


        ) : filteredNotes.length === 0 ? (

          /* =========================
             EMPTY STATE
          ========================= */

          <div className="empty-notes">

            <div className="empty-icon">
              📝
            </div>

            <h3>
              {search
                ? "No matching notes"
                : "No notes yet"}
            </h3>

            <p>
              {search
                ? "Try searching with another word."
                : "Start writing down your ideas, thoughts and important things."}
            </p>


            {!search && (

              <button
                className="primary-btn empty-btn"
                onClick={openCreatePage}
              >
                Create your first note
              </button>

            )}

          </div>


        ) : (

          /* =========================
             NOTES GRID
          ========================= */

          <div className="notes-grid">

            {filteredNotes.map((note) => (

              <div
                className="note-card"
                key={note.id}
              >

                {/* Top */}

                <div className="note-card-top">

                  <div className="note-icon">
                    📝
                  </div>


                  {/* Actions */}

                  <div className="note-actions">

                    {/* EDIT */}

                    <button
                      onClick={() =>
                        openEditPage(note)
                      }
                      title="Edit note"
                    >
                      ✏️
                    </button>


                    {/* DELETE */}

                    <button
                      onClick={() =>
                        handleDelete(note.id)
                      }
                      title="Delete note"
                    >
                      🗑️
                    </button>

                  </div>

                </div>


                {/* Title */}

                <h3>
                  {note.title}
                </h3>


                {/* Content */}

                <div
                  className="note-content"
                  dangerouslySetInnerHTML={{
                    __html:
                      note.content ||
                      "<p>No content</p>",
                  }}
                />


                {/* Date */}

                <small>
                  {note.updated_at
                    ? new Date(
                        note.updated_at
                      ).toLocaleDateString()
                    : ""}
                </small>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default Dashboard;
