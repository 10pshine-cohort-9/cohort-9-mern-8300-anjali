
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import RichTextEditor from "../components/RichTextEditor";

function EditNote() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    Authorization: `Bearer ${token}`,
  });

  // =========================
  // LOAD NOTE
  // =========================

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    loadNote();
  }, [id]);

  const loadNote = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/notes/${id}`, {
        headers: getHeaders(),
      });

      if (response.data.success) {
        const note = response.data.note;

        setTitle(note.title || "");
        setContent(note.content || "");
      } else {
        setError(
          response.data.message ||
            "Unable to load note."
        );
      }
    } catch (error) {
      console.error("Load note error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      setError(
        error.response?.data?.message ||
          "Unable to load note."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UPDATE NOTE
  // =========================

  const handleUpdate = async (e) => {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(
        `/notes/${id}`,
        {
          title: title.trim(),
          content,
        },
        {
          headers: getHeaders(),
        }
      );

      if (response.data.success) {
        navigate("/dashboard");
      } else {
        setError(
          response.data.message ||
            "Unable to update note."
        );
      }
    } catch (error) {
      console.error("Update note error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      setError(
        error.response?.data?.message ||
          "Unable to update note. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="note-editor-page">

        {/* Background bubbles */}

        <div className="note-editor-bubble note-editor-bubble-1"></div>
        <div className="note-editor-bubble note-editor-bubble-2"></div>
        <div className="note-editor-bubble note-editor-bubble-3"></div>
        <div className="note-editor-bubble note-editor-bubble-4"></div>

        <div className="note-editor-container">

          <div className="empty-notes">
            <div className="empty-icon">
              🌿
            </div>

            <h3>
              Loading note...
            </h3>

            <p>
              Please wait a moment.
            </p>
          </div>

        </div>
      </div>
    );
  }

  // =========================
  // EDIT PAGE
  // =========================

  return (
    <div className="note-editor-page">

      {/* =========================
          BACKGROUND BUBBLES
      ========================= */}

      <div className="note-editor-bubble note-editor-bubble-1"></div>
      <div className="note-editor-bubble note-editor-bubble-2"></div>
      <div className="note-editor-bubble note-editor-bubble-3"></div>
      <div className="note-editor-bubble note-editor-bubble-4"></div>


      {/* =========================
          CONTAINER
      ========================= */}

      <div className="note-editor-container">


        {/* =========================
            HEADER
        ========================= */}

        <div className="note-editor-header">

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Notes
          </button>

          <div>

            <h1>
              Edit Note
            </h1>

            <p>
              Make changes to your note.
            </p>

          </div>

        </div>


        {/* =========================
            EDIT CARD
        ========================= */}

        <div className="note-editor-card">

          <form onSubmit={handleUpdate}>


            {/* Title */}

            <label>
              Title
            </label>

            <input
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              disabled={saving}
            />


            {/* Content */}

            <label>
              Content
            </label>

            <RichTextEditor
              value={content}
              onChange={setContent}
            />


            {/* Error */}

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}


            {/* Actions */}

            <div className="note-editor-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() =>
                  navigate("/dashboard")
                }
                disabled={saving}
              >
                Cancel
              </button>


              <button
                type="submit"
                className="primary-btn save-btn"
                disabled={saving}
              >
                {saving
                  ? "Updating..."
                  : "Update Note"}
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default EditNote;
