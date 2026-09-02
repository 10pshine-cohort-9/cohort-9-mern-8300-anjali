
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import RichTextEditor from "../components/RichTextEditor";

function NoteEditor() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const token = localStorage.getItem("token");

    console.log("TOKEN BEFORE SAVE:", token);

    if (!token) {
      setError("You are not logged in. Please login again.");
      return;
    }

    try {
      setSaving(true);

      console.log("Sending note request...");
      console.log("Token exists:", !!token);
      console.log("Title:", title.trim());

      const response = await api.post(
        "/notes",
        {
          title: title.trim(),
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("NOTE RESPONSE:", response.data);
      console.log("NOTE STATUS:", response.status);

      if (response.data.success) {
        console.log("Note saved successfully. Going to dashboard...");

        navigate("/dashboard");
      } else {
        setError(
          response.data.message || "Unable to save note."
        );
      }
    } catch (error) {
      console.error("SAVE ERROR:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);

      setError(
        error.response?.data?.message ||
          "Unable to save note. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
  <div className="note-editor-page">

    {/* Background bubbles */}
    <div className="note-editor-bubble note-editor-bubble-1"></div>
    <div className="note-editor-bubble note-editor-bubble-2"></div>
    <div className="note-editor-bubble note-editor-bubble-3"></div>
    <div className="note-editor-bubble note-editor-bubble-4"></div>

    <div className="note-editor-container">

        {/* Header */}
        <div className="note-editor-header">

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Notes
          </button>

          <div>
            <h1>Create Note</h1>

            <p>
              Capture something worth remembering.
            </p>
          </div>

        </div>

        {/* Editor */}
        <div className="note-editor-card">

          <form onSubmit={handleSave}>

            <label>Title</label>

            <input
              type="text"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label>Content</label>

            <RichTextEditor
              value={content}
              onChange={setContent}
            />

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <div className="note-editor-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/dashboard")}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn save-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Note"}
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  );
}

export default NoteEditor;
